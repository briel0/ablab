import { useEffect, useRef, useState } from 'preact/hooks'
import { registrar } from '../../analytics'
import { concluir } from '../../progress'
import { robo } from '../../robot/avatar'
import { Robot } from '../../robot/Robot'
import { sfx } from '../../sound'
import { t } from '../../strings'
import { TopBar } from '../../ui/TopBar'
import { Vitoria } from '../../ui/Vitoria'
import { TOTAL_FASES, type DefFase } from './fases'
import { Figura, somAtivar } from './Figura'
import { Seta } from '../caca-estrelas/Setas'
import { distancia, embaralhar, embaralharTruque, estaMontado, mover, posBuraco, truque, TRUQUE, type Estado } from './jogo'

// Uma fase do Robô Embaralhado.
// Q46: toque na peça vizinha do buraco e ela desliza; a que não pode andar treme, sem contar erro.
// Q47: a única ajuda é a miniatura da figura montada, sempre à vista.
// Q49: embaralhamento novo a cada vez, sempre na distância exata da fase.
// Q51: ao montar, a peça que faltava entra e as linhas somem.
// Q53, Q57: a figura montada pulsa; o toque faz ela funcionar (ou o robô dançar). A estrela vem ao
// montar, e os botões ↺ ▶ só depois do primeiro toque, que pode se repetir à vontade.
//
// Bloco 5, "o truque do robô" (Q64–68): além do toque, o botão ★ é uma função pronta e mostra o que
// guarda (↑ ← ↓ →). Ao apertar, o robô da criança aparece no buraco e dá a volta devagar, com cada seta
// acendendo. Roda sempre a partir de onde ele estiver; se a volta não cabe, ele bate e volta desfazendo.

type Situacao = 'jogando' | 'encaixando' | 'pronto'

const ENCAIXE_MS = 380
const MS_TRUQUE = 520
const ESPERA_DICA_MS = 6000

export function Fase({ def }: { def: DefFase }) {
  const { n, colunas, linhas } = def
  const W = colunas * 100
  const H = linhas * 100
  const buraco = colunas * linhas - 1
  // Nos tabuleiros maiores a peça fica pequena na tela: o número cresce para continuar legível.
  const escalaNumero = Math.max(colunas, linhas) >= 4 ? 1.5 : Math.max(colunas, linhas) >= 3 ? 1.2 : 1

  const comTruque = def.modo === 'truque'
  const sortear = () => (comTruque ? embaralharTruque(def, def.distancia) : embaralhar(def, def.distancia))
  const [estado, setEstado] = useState<Estado>(sortear)
  const [situacao, setSituacao] = useState<Situacao>('jogando')
  const [tremendo, setTremendo] = useState<{ peca: number; vez: number } | null>(null)
  /** Quantas vezes a criança ativou a figura montada. Muda a chave da animação para ela recomeçar. */
  const [vez, setVez] = useState(0)
  // Estado também numa ref: toques rápidos chegam antes do próximo render e não podem se perder.
  const estadoRef = useRef(estado)
  const movimentos = useRef(0)
  const venceu = useRef(false)
  // No truque a distância varia com o sorteio; para os eventos, o mínimo é medido no embaralhamento.
  const minimo = useRef(comTruque ? distancia(def, estado) : def.distancia)

  // Só no bloco 5: a volta do ★ em andamento (qual seta está acesa) e quantas vezes foi usado.
  const [passoTruque, setPassoTruque] = useState<number | null>(null)
  const [rodando, setRodando] = useState(false)
  const rodandoRef = useRef(false)
  const [batidas, setBatidas] = useState(0)
  const [tonto, setTonto] = useState(false)
  const [ocioso, setOcioso] = useState(false)
  const truques = useRef(0)
  const timers = useRef<number[]>([])
  const depois = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms))
  }
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const evento = () => ({
    atividade: 'robo-embaralhado' as const,
    fase: n,
    movimentos: movimentos.current,
    minimo: minimo.current,
    ...(comTruque && { truques: truques.current }),
  })

  // Saiu da fase sem montar: conta como abandonada.
  useEffect(
    () => () => {
      if (!venceu.current && (movimentos.current > 0 || truques.current > 0)) registrar({ tipo: 'fase_abandonada', ...evento() })
    },
    [n],
  )

  useEffect(() => {
    if (batidas === 0) return
    setTonto(true)
    const id = setTimeout(() => setTonto(false), 900)
    return () => clearTimeout(id)
  }, [batidas])

  // Dica do truque: parado um tempo, com o robô no canto (onde a volta conserta), o ★ pulsa.
  useEffect(() => {
    setOcioso(false)
    if (!comTruque || rodando) return
    const id = setTimeout(() => setOcioso(true), ESPERA_DICA_MS)
    return () => clearTimeout(id)
  }, [estado, rodando, comTruque])

  useEffect(() => {
    if (situacao !== 'encaixando') return
    const id = setTimeout(() => setSituacao('pronto'), ENCAIXE_MS)
    return () => clearTimeout(id)
  }, [situacao])

  const montou = () => {
    venceu.current = true
    concluir('robo-embaralhado', n)
    registrar({ tipo: 'fase_concluida', ...evento() })
    // Espera a última peça terminar de deslizar antes da que faltava entrar.
    setTimeout(() => setSituacao('encaixando'), 200)
  }

  const tocar = (pos: number) => {
    if (venceu.current || rodandoRef.current) return
    const prox = mover(def, estadoRef.current, pos)
    if (!prox) {
      sfx.nao()
      setTremendo((t) => ({ peca: estadoRef.current[pos], vez: (t?.vez ?? 0) + 1 }))
      return
    }
    sfx.passo()
    movimentos.current++
    estadoRef.current = prox
    setEstado(prox)
    if (estaMontado(prox)) montou()
  }

  // Q65, Q68: o ★. Anda seta por seta; se uma sai do tabuleiro, bate e volta pelo mesmo caminho.
  const apertarTruque = () => {
    if (venceu.current || rodandoRef.current) return
    truques.current++
    rodandoRef.current = true
    setRodando(true)
    const inicio = estadoRef.current
    const { passos, bateu, fim } = truque(def, inicio)
    const mostrar = (e: Estado, passo: number | null) => {
      estadoRef.current = e
      setEstado(e)
      setPassoTruque(passo)
    }
    passos.forEach((e, i) =>
      depois((i + 1) * MS_TRUQUE, () => {
        sfx.passo()
        mostrar(e, i)
      }),
    )
    let t = (passos.length + 1) * MS_TRUQUE
    if (bateu !== null) {
      depois(t, () => {
        sfx.bonk()
        setPassoTruque(bateu)
        setBatidas((b) => b + 1)
      })
      t += 900
      // De volta, desfazendo: os estados de trás para frente, até o do começo.
      const volta = [...passos.slice(0, -1).reverse(), inicio]
      volta.forEach((e, i) =>
        depois(t + i * (MS_TRUQUE * 0.7), () => {
          sfx.passo()
          mostrar(e, null)
        }),
      )
      t += volta.length * MS_TRUQUE * 0.7
    }
    depois(t, () => {
      rodandoRef.current = false
      setRodando(false)
      setPassoTruque(null)
      if (estaMontado(fim)) montou()
    })
  }

  const ativar = () => {
    somAtivar(def, robo.value)
    setVez((v) => v + 1)
  }

  const deNovo = () => {
    sfx.toque()
    const novo = sortear()
    minimo.current = comTruque ? distancia(def, novo) : def.distancia
    truques.current = 0
    estadoRef.current = novo
    movimentos.current = 0
    venceu.current = false
    setEstado(novo)
    setSituacao('jogando')
    setTremendo(null)
    setVez(0)
  }

  // Peça desenhada: a figura inteira, vista pela janela daquela peça, com o número no canto
  // (menos a que faltava, que só aparece no fim).
  const desenho = (peca: number, numero = true) => {
    const c = peca % colunas
    const l = Math.floor(peca / colunas)
    return (
      <svg class="re-face" viewBox={`${c * 100} ${l * 100} 100 100`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <Figura def={def} robo={robo.value} />
        {numero && (
          <>
            <g transform={`translate(${c * 100 + 4} ${l * 100 + 4}) scale(${escalaNumero})`}>
              <circle cx="12" cy="12" r="12" fill="#fff" stroke="#2b2d42" stroke-width="3" />
              <text x="12" y="17.5" class="re-numero">
                {peca + 1}
              </text>
            </g>
          </>
        )}
      </svg>
    )
  }

  // As peças ficam sempre na mesma ordem no DOM; só a posição muda, para o CSS animar o deslize.
  const posDe: number[] = []
  estado.forEach((peca, pos) => (posDe[peca] = pos))

  return (
    <>
      <TopBar voltar="/robo-embaralhado">
        {/* O número da fase e a miniatura ficam no meio da barra, sem gastar uma linha só para eles. */}
        <div class="re-topo">
          <span class="fase-numero">{t.fase(n)}</span>
          <svg class="re-miniatura" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t.roboEmbaralhado.modelo} style={{ aspectRatio: `${colunas} / ${linhas}` }}>
            <Figura def={def} robo={robo.value} />
          </svg>
        </div>
      </TopBar>
      <main class="pagina fase-pagina">
        <div class={`re-tabuleiro ${situacao}`} style={{ '--colunas': colunas, '--linhas': linhas, aspectRatio: `${colunas} / ${linhas}` }}>
          {situacao === 'pronto' ? (
            <button type="button" class="re-inteira" aria-label={t.roboEmbaralhado.ativar} onClick={ativar}>
              <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
                <Figura def={def} robo={robo.value} vez={vez} pulsar={vez === 0} />
              </svg>
            </button>
          ) : (
            <>
              {Array.from({ length: buraco }, (_, peca) => {
                const pos = posDe[peca]
                return (
                  <button
                    key={peca}
                    type="button"
                    class="re-peca"
                    style={{ '--c': pos % colunas, '--l': Math.floor(pos / colunas) }}
                    aria-label={pos === peca ? t.roboEmbaralhado.pecaNoLugar(peca + 1) : t.roboEmbaralhado.peca(peca + 1)}
                    disabled={rodando}
                    onClick={() => tocar(pos)}
                  >
                    <div key={tremendo?.peca === peca ? tremendo.vez : 0} class={tremendo?.peca === peca ? 'bonk' : ''}>
                      {desenho(peca)}
                    </div>
                  </button>
                )
              })}
              {rodando && (
                <div
                  class="re-peca re-robozinho"
                  style={{ '--c': posBuraco(estado) % colunas, '--l': Math.floor(posBuraco(estado) / colunas) }}
                >
                  <div key={batidas} class={batidas > 0 ? 'bonk' : ''}>
                    <Robot robo={robo.value} tonto={tonto} rotulo={t.roboEmbaralhado.robozinho} />
                  </div>
                </div>
              )}
              {situacao === 'encaixando' && (
                <div class="re-peca chegando" style={{ '--c': colunas - 1, '--l': linhas - 1 }} aria-hidden="true">
                  <div>{desenho(buraco, false)}</div>
                </div>
              )}
            </>
          )}
        </div>
        {comTruque && situacao === 'jogando' && (
          <button
            type="button"
            class={`re-truque ${ocioso && posBuraco(estado) === buraco ? 'dica' : ''}`}
            disabled={rodando}
            aria-label={t.roboEmbaralhado.truque}
            onClick={apertarTruque}
          >
            <svg class="re-truque-estrela" viewBox="0 0 100 100" aria-hidden="true">
              <path d="M50 6 L62 36 L94 38 L69 58 L78 90 L50 72 L22 90 L31 58 L6 38 L38 36 Z" />
            </svg>
            {/* Q65: o botão mostra o que guarda. */}
            <span class="re-truque-passos" aria-hidden="true">
              {TRUQUE.map((d, i) => (
                <span key={i} class={`passo-fila ${passoTruque === i ? 'atual' : ''}`}>
                  <Seta dir={d} />
                </span>
              ))}
            </span>
          </button>
        )}
        {vez > 0 ? (
          <Vitoria base="/robo-embaralhado" n={n} total={TOTAL_FASES} titulo={t.roboEmbaralhado.titulo} onDeNovo={deNovo} />
        ) : (
          <p class="legenda">
            {situacao === 'pronto' ? t.roboEmbaralhado.legendaAtivar : comTruque ? t.roboEmbaralhado.objetivoTruque : t.roboEmbaralhado.objetivo}
          </p>
        )}
      </main>
    </>
  )
}
