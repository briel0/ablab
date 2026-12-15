import { useEffect, useRef, useState } from 'preact/hooks'
import { registrar } from '../../analytics'
import { concluir } from '../../progress'
import { robo } from '../../robot/avatar'
import { Robot } from '../../robot/Robot'
import { sfx } from '../../sound'
import { t } from '../../strings'
import { TOTAL_FASES } from './fases'
import { igual, mover, proximoPasso, type Direcao, type Mapa, type Pos } from './jogo'
import { Setas } from './Setas'

// Bloco 1 (Q16): cada toque numa seta move o robô na hora. Causa e efeito puro.
// Dica visual (Q6): se a criança fica parada, a seta certa começa a pulsar.
// "tentativas" = 1 + vezes que bateu (borda ou parede).

const ESPERA_DICA_MS = 4000

export function FaseImediata({ n, mapa }: { n: number; mapa: Mapa }) {
  const [pos, setPos] = useState<Pos>(mapa.inicio)
  const [batidas, setBatidas] = useState(0)
  const [venceu, setVenceu] = useState(false)
  const [danca, setDanca] = useState<number | null>(null)
  const [ocioso, setOcioso] = useState(false)
  // Os botões de vitória aparecem onde estavam as setas: só aceitam toque depois de um tempo,
  // para um toque a mais de empolgação não pular de fase sem querer.
  const [botoesLiberados, setBotoesLiberados] = useState(false)
  useEffect(() => {
    if (!venceu) return setBotoesLiberados(false)
    const id = setTimeout(() => setBotoesLiberados(true), 900)
    return () => clearTimeout(id)
  }, [venceu])
  // Posição também numa ref: toques rápidos chegam antes do próximo render e não podem se perder.
  const posRef = useRef<Pos>(mapa.inicio)
  const movimentos = useRef(0)
  const venceuRef = useRef(false)
  const batidasRef = useRef(0)

  // Dica depois de um tempo parado (na fase 1 vem mais cedo).
  useEffect(() => {
    setOcioso(false)
    if (venceu) return
    const id = setTimeout(() => setOcioso(true), n === 1 && movimentos.current === 0 ? 1500 : ESPERA_DICA_MS)
    return () => clearTimeout(id)
  }, [pos, batidas, venceu, n])

  // Saiu da fase sem chegar: conta como abandonada.
  useEffect(
    () => () => {
      if (!venceuRef.current && movimentos.current > 0) {
        registrar({ tipo: 'fase_abandonada', atividade: 'robo', fase: n, tentativas: 1 + batidasRef.current })
      }
    },
    [n],
  )

  const andar = (dir: Direcao) => {
    if (venceuRef.current) return
    movimentos.current++
    const r = mover(mapa, posRef.current, dir)
    if (r.bateu) {
      sfx.bonk()
      batidasRef.current++
      setBatidas(batidasRef.current)
      return
    }
    sfx.passo()
    posRef.current = r.pos
    setPos(r.pos)
    if (igual(r.pos, mapa.alvo)) {
      venceuRef.current = true
      const tentativas = 1 + batidasRef.current
      setTimeout(() => {
        setVenceu(true)
        sfx.jeito(robo.value.jeito)
        setDanca(robo.value.jeito)
        concluir('robo', n)
        registrar({ tipo: 'fase_concluida', atividade: 'robo', fase: n, tentativas })
      }, 260)
    }
  }

  const reiniciar = () => {
    sfx.toque()
    venceuRef.current = false
    movimentos.current = 0
    batidasRef.current = 0
    posRef.current = mapa.inicio
    setPos(mapa.inicio)
    setBatidas(0)
    setVenceu(false)
    setDanca(null)
  }

  // Teclado: o professor pode demonstrar no PC compartilhando a tela.
  useEffect(() => {
    const teclas: Record<string, Direcao> = { ArrowUp: 'cima', ArrowDown: 'baixo', ArrowLeft: 'esquerda', ArrowRight: 'direita' }
    const onKey = (e: KeyboardEvent) => {
      const dir = teclas[e.key]
      if (!dir) return
      e.preventDefault()
      andar(dir)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const dica = ocioso && !venceu ? proximoPasso(mapa, pos) : null
  const lugar = (p: Pos) => ({ transform: `translate(${p.x * 100}%, ${p.y * 100}%)` })

  return (
    <main class="pagina fase-pagina">
      <span class="fase-numero">{t.robo.fase(n)}</span>
      <div class="tabuleiro" style={{ '--n': mapa.tamanho }}>
        <div class="grade">
          {Array.from({ length: mapa.tamanho * mapa.tamanho }, (_, i) => {
            const p = { x: i % mapa.tamanho, y: Math.floor(i / mapa.tamanho) }
            return <div key={i} class={`casa ${mapa.paredes.some((w) => igual(w, p)) ? 'parede' : ''}`} />
          })}
          <div class="peca" style={lugar(mapa.alvo)} aria-hidden="true">
            <Estrela apagada={venceu} />
          </div>
          <div class={`peca robo-peca`} style={lugar(pos)}>
            <div key={batidas} class={batidas > 0 ? 'bonk' : ''}>
              <Robot robo={robo.value} danca={danca} rotulo="Seu robô" />
            </div>
          </div>
        </div>
      </div>

      {venceu ? (
        <div class={`vitoria ${botoesLiberados ? '' : 'esperando'}`} inert={!botoesLiberados}>
          <button type="button" class="botao-seta" aria-label={t.robo.deNovo} onClick={reiniciar}>
            <span aria-hidden="true">↺</span>
          </button>
          {n < TOTAL_FASES ? (
            <a class="botao-seta principal grande" href={`/robo/${n + 1}`} aria-label={t.robo.proxima}>
              <span aria-hidden="true">▶</span>
            </a>
          ) : (
            <a class="botao-seta principal grande" href="/robo" aria-label={t.robo.titulo}>
              <span aria-hidden="true">🏁</span>
            </a>
          )}
        </div>
      ) : (
        <>
          <p class="legenda">{t.robo.objetivo}</p>
          <Setas onSeta={andar} dica={dica} />
        </>
      )}
    </main>
  )
}

function Estrela({ apagada }: { apagada: boolean }) {
  return (
    <svg viewBox="0 0 100 100" class={`estrela-alvo ${apagada ? 'apagada' : ''}`}>
      <path
        d="M50 6 L62 36 L94 38 L69 58 L78 90 L50 72 L22 90 L31 58 L6 38 L38 36 Z"
        fill="#ffc53d"
        stroke="#2b2d42"
        stroke-width="5"
        stroke-linejoin="round"
      />
    </svg>
  )
}
