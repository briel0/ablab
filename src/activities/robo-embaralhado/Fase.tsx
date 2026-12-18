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
import { NOME_DIRECAO, Seta, Setas, useTeclado, type DicaBotao } from '../caca-estrelas/Setas'
import { andarRobo, embaralhar, estaMontado, executarRobo, melhorSeta, mover, posBuraco, type Direcao, type Estado } from './jogo'

// Uma fase do Robô Embaralhado.
// Q46: toque na peça vizinha do buraco e ela desliza; a que não pode andar treme, sem contar erro.
// Q47: a única ajuda é a miniatura da figura montada, sempre à vista.
// Q49: embaralhamento novo a cada vez, sempre na distância exata da fase.
// Q51: ao montar, a peça que faltava entra e as linhas somem.
// Q53, Q57: a figura montada pulsa; o toque faz ela funcionar (ou o robô dançar). A estrela vem ao
// montar, e os botões ↺ ▶ só depois do primeiro toque, que pode se repetir à vontade.
//
// Bloco 5, "programe o robô" (Q64–68): as peças não respondem ao toque. O buraco é um robozinho, e a
// criança monta uma fila de setas (as do Caça-Estrelas) e aperta ▶. Ele anda trocando de lugar com as
// peças, com o passo da fila acendendo. Se sair do tabuleiro fica tonto; se a fila acabar sem montar,
// o tabuleiro volta ao embaralhamento do começo e a fila fica lá para consertar. Montar no meio vale.

type Situacao = 'jogando' | 'encaixando' | 'pronto'
type Execucao = 'editando' | 'rodando' | 'errou'

const ENCAIXE_MS = 380
const MS_POR_PASSO = 480
const ESPERA_DICA_MS = 5000
const LIMITE_FILA = 10

export function Fase({ def }: { def: DefFase }) {
  const { n, colunas, linhas } = def
  const W = colunas * 100
  const H = linhas * 100
  const buraco = colunas * linhas - 1
  // Nos tabuleiros maiores a peça fica pequena na tela: o número cresce para continuar legível.
  const escalaNumero = Math.max(colunas, linhas) >= 4 ? 1.5 : Math.max(colunas, linhas) >= 3 ? 1.2 : 1

  const [estado, setEstado] = useState<Estado>(() => embaralhar(def, def.distancia))
  const [situacao, setSituacao] = useState<Situacao>('jogando')
  const [tremendo, setTremendo] = useState<{ peca: number; vez: number } | null>(null)
  /** Quantas vezes a criança ativou a figura montada. Muda a chave da animação para ela recomeçar. */
  const [vez, setVez] = useState(0)
  // Estado também numa ref: toques rápidos chegam antes do próximo render e não podem se perder.
  const estadoRef = useRef(estado)
  const movimentos = useRef(0)
  const venceu = useRef(false)

  // Só no bloco 5.
  const programando = def.modo === 'programa'
  const inicio = useRef(estado)
  const [programa, setPrograma] = useState<Direcao[]>([])
  const [execucao, setExecucao] = useState<Execucao>('editando')
  const [passoAtual, setPassoAtual] = useState<number | null>(null)
  const [batidas, setBatidas] = useState(0)
  const [tonto, setTonto] = useState(false)
  const [cheio, setCheio] = useState(0)
  const [ocioso, setOcioso] = useState(false)
  const tentativas = useRef(0)
  const timers = useRef<number[]>([])
  const depois = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms))
  }
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  // Saiu da fase sem montar: conta como abandonada.
  useEffect(
    () => () => {
      if (!venceu.current && (movimentos.current > 0 || tentativas.current > 0)) {
        registrar({ tipo: 'fase_abandonada', atividade: 'robo-embaralhado', fase: n, movimentos: movimentos.current, minimo: def.distancia, ...(programando && { tentativas: tentativas.current }) })
      }
    },
    [n, def.distancia],
  )

  // Bloco 5: tonto por um instante a cada batida; dica depois de um tempo parado editando.
  useEffect(() => {
    if (batidas === 0) return
    setTonto(true)
    const id = setTimeout(() => setTonto(false), 900)
    return () => clearTimeout(id)
  }, [batidas])
  useEffect(() => {
    setOcioso(false)
    if (!programando || execucao !== 'editando' || venceu.current) return
    const id = setTimeout(() => setOcioso(true), ESPERA_DICA_MS)
    return () => clearTimeout(id)
  }, [programa, execucao, programando])

  useEffect(() => {
    if (situacao !== 'encaixando') return
    const id = setTimeout(() => setSituacao('pronto'), ENCAIXE_MS)
    return () => clearTimeout(id)
  }, [situacao])

  const montou = (movs: number) => {
    venceu.current = true
    concluir('robo-embaralhado', n)
    registrar({
      tipo: 'fase_concluida',
      atividade: 'robo-embaralhado',
      fase: n,
      movimentos: movs,
      minimo: def.distancia,
      ...(programando && { tentativas: tentativas.current }),
    })
    // Espera a última peça terminar de deslizar antes da que faltava entrar.
    setTimeout(() => setSituacao('encaixando'), 200)
  }

  const tocar = (pos: number) => {
    if (venceu.current || programando) return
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
    if (estaMontado(prox)) montou(movimentos.current)
  }

  // ---- Bloco 5: fila de setas ----
  const editavel = programando && execucao === 'editando' && !venceu.current

  const seta = (dir: Direcao) => {
    if (!editavel) return
    if (programa.length >= LIMITE_FILA) {
      sfx.bonk()
      setCheio((c) => c + 1)
      return
    }
    sfx.toque()
    setPrograma((p) => [...p, dir])
  }

  const apagar = () => {
    if (!editavel || programa.length === 0) return
    sfx.toque()
    setPrograma((p) => p.slice(0, -1))
  }

  const rodar = () => {
    if (!editavel || programa.length === 0) return
    tentativas.current++
    setExecucao('rodando')
    const { quadros, resultado } = executarRobo(def, inicio.current, programa)
    quadros.forEach((q, k) => {
      depois((k + 1) * MS_POR_PASSO, () => {
        setPassoAtual(q.passo)
        if (q.bateu) {
          sfx.bonk()
          setBatidas((b) => b + 1)
        } else {
          sfx.passo()
          estadoRef.current = q.estado
          setEstado(q.estado)
        }
      })
    })
    const fim = (quadros.length + 1) * MS_POR_PASSO
    if (resultado === 'montou') {
      depois(fim - MS_POR_PASSO + 120, () => {
        setPassoAtual(null)
        setExecucao('editando')
        montou(quadros.length)
      })
    } else {
      // Não montou: mostra onde parou e volta ao embaralhamento do começo, com a fila intacta.
      depois(fim, () => {
        setExecucao('errou')
        if (resultado === 'parou') sfx.nao()
      })
      depois(fim + 900, () => {
        estadoRef.current = inicio.current
        setEstado(inicio.current)
        setPassoAtual(null)
        setExecucao('editando')
      })
    }
  }

  useTeclado(programando ? seta : () => {}, programando ? { rodar, apagar } : undefined)

  // Dica: o ▶ pulsa se a fila já resolve; senão, a seta que aproxima da figura montada,
  // a partir de onde a fila termina (ou ⌫, se a fila já sai do tabuleiro).
  let dica: DicaBotao = null
  if (programando && ocioso && editavel) {
    let fimFila: Estado | null = inicio.current
    for (const d of programa) fimFila = fimFila && andarRobo(def, fimFila, d)
    if (!fimFila || programa.length >= LIMITE_FILA) dica = 'apagar'
    else if (executarRobo(def, inicio.current, programa).resultado === 'montou') dica = 'rodar'
    else dica = melhorSeta(def, fimFila)
  }

  const ativar = () => {
    somAtivar(def, robo.value)
    setVez((v) => v + 1)
  }

  const deNovo = () => {
    sfx.toque()
    const novo = embaralhar(def, def.distancia)
    estadoRef.current = novo
    movimentos.current = 0
    venceu.current = false
    setEstado(novo)
    setSituacao('jogando')
    setTremendo(null)
    setVez(0)
    inicio.current = novo
    tentativas.current = 0
    setPrograma([])
    setExecucao('editando')
    setPassoAtual(null)
    setBatidas(0)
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
        <div class={`re-tabuleiro ${situacao} ${programando && situacao !== 'pronto' ? 'programando' : ''}`} style={{ '--colunas': colunas, '--linhas': linhas, aspectRatio: `${colunas} / ${linhas}` }}>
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
                    disabled={programando}
                    onClick={() => tocar(pos)}
                  >
                    <div key={tremendo?.peca === peca ? tremendo.vez : 0} class={tremendo?.peca === peca ? 'bonk' : ''}>
                      {desenho(peca)}
                    </div>
                  </button>
                )
              })}
              {programando && situacao === 'jogando' && (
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
        {programando && situacao === 'jogando' && (
          <>
            <ol
              key={cheio}
              class={`fila ${cheio > 0 ? 'balanca' : ''} ${execucao === 'errou' ? 'errou' : ''}`}
              style={{ '--linhas-fila': Math.ceil(LIMITE_FILA / 5) }}
              aria-label="Programa"
            >
              {Array.from({ length: Math.min(LIMITE_FILA, programa.length + 1) }, (_, i) => {
                const d = programa[i]
                if (!d) {
                  return (
                    <li key={i} class="vaga" aria-label={t.cacaEstrelas.vazio}>
                      <span />
                    </li>
                  )
                }
                return (
                  <li key={i}>
                    <button
                      type="button"
                      class={`passo-fila ${passoAtual === i ? 'atual' : ''}`}
                      disabled
                      aria-label={t.cacaEstrelas.passo(i + 1, NOME_DIRECAO[d], 1)}
                    >
                      <Seta dir={d} />
                    </button>
                  </li>
                )
              })}
            </ol>
            <Setas
              onSeta={seta}
              dica={dica}
              desativado={!editavel}
              onRodar={rodar}
              onApagar={apagar}
              podeRodar={programa.length > 0}
              podeApagar={programa.length > 0}
            />
          </>
        )}
        {vez > 0 ? (
          <Vitoria base="/robo-embaralhado" n={n} total={TOTAL_FASES} titulo={t.roboEmbaralhado.titulo} onDeNovo={deNovo} />
        ) : (
          <p class="legenda">
            {situacao === 'pronto' ? t.roboEmbaralhado.legendaAtivar : programando ? t.roboEmbaralhado.objetivoPrograma : t.roboEmbaralhado.objetivo}
          </p>
        )}
      </main>
    </>
  )
}
