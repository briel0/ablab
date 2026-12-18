import { useEffect, useRef, useState } from 'preact/hooks'
import { registrar } from '../../analytics'
import { concluir } from '../../progress'
import { robo } from '../../robot/avatar'
import { sfx } from '../../sound'
import { t } from '../../strings'
import { TopBar } from '../../ui/TopBar'
import { Vitoria } from '../../ui/Vitoria'
import { TOTAL_FASES, type DefFase } from './fases'
import { Figura, somAtivar } from './Figura'
import { embaralhar, estaMontado, mover, type Estado } from './jogo'

// Uma fase do Robô Embaralhado.
// Q46: toque na peça vizinha do buraco e ela desliza; a que não pode andar treme, sem contar erro.
// Q47: a única ajuda é a miniatura da figura montada, sempre à vista.
// Q49: embaralhamento novo a cada vez, sempre na distância exata da fase.
// Q51: ao montar, a peça que faltava entra e as linhas somem.
// Q53, Q57: a figura montada pulsa; o toque faz ela funcionar (ou o robô dançar). A estrela vem ao
// montar, e os botões ↺ ▶ só depois do primeiro toque, que pode se repetir à vontade.

type Situacao = 'jogando' | 'encaixando' | 'pronto'

const ENCAIXE_MS = 380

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

  // Saiu da fase sem montar: conta como abandonada.
  useEffect(
    () => () => {
      if (!venceu.current && movimentos.current > 0) {
        registrar({ tipo: 'fase_abandonada', atividade: 'robo-embaralhado', fase: n, movimentos: movimentos.current, minimo: def.distancia })
      }
    },
    [n, def.distancia],
  )

  useEffect(() => {
    if (situacao !== 'encaixando') return
    const id = setTimeout(() => setSituacao('pronto'), ENCAIXE_MS)
    return () => clearTimeout(id)
  }, [situacao])

  const tocar = (pos: number) => {
    if (venceu.current) return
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
    if (estaMontado(prox)) {
      venceu.current = true
      concluir('robo-embaralhado', n)
      registrar({ tipo: 'fase_concluida', atividade: 'robo-embaralhado', fase: n, movimentos: movimentos.current, minimo: def.distancia })
      // Espera a última peça terminar de deslizar antes da que faltava entrar.
      setTimeout(() => setSituacao('encaixando'), 200)
    }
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
                    onClick={() => tocar(pos)}
                  >
                    <div key={tremendo?.peca === peca ? tremendo.vez : 0} class={tremendo?.peca === peca ? 'bonk' : ''}>
                      {desenho(peca)}
                    </div>
                  </button>
                )
              })}
              {situacao === 'encaixando' && (
                <div class="re-peca chegando" style={{ '--c': colunas - 1, '--l': linhas - 1 }} aria-hidden="true">
                  <div>{desenho(buraco, false)}</div>
                </div>
              )}
            </>
          )}
        </div>
        {vez > 0 ? (
          <Vitoria base="/robo-embaralhado" n={n} total={TOTAL_FASES} titulo={t.roboEmbaralhado.titulo} onDeNovo={deNovo} />
        ) : (
          <p class="legenda">{situacao === 'pronto' ? t.roboEmbaralhado.legendaAtivar : t.roboEmbaralhado.objetivo}</p>
        )}
      </main>
    </>
  )
}
