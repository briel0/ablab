import { useEffect, useState } from 'preact/hooks'
import { robo } from '../../robot/avatar'
import { Robot } from '../../robot/Robot'
import { igual, type Mapa, type Pos } from './jogo'

// Tabuleiro comum a todas as fases (e, no futuro, aos outros cards de setas).

interface Props {
  mapa: Mapa
  pos: Pos
  /** Muda a cada batida: reinicia a animação de "bonk". */
  batidas: number
  danca: number | null
  venceu: boolean
}

export function Tabuleiro({ mapa, pos, batidas, danca, venceu }: Props) {
  // Fica tonto por um instante a cada batida.
  const [tonto, setTonto] = useState(false)
  useEffect(() => {
    if (batidas === 0) return
    setTonto(true)
    const id = setTimeout(() => setTonto(false), 900)
    return () => clearTimeout(id)
  }, [batidas])
  const lugar = (p: Pos) => ({ transform: `translate(${p.x * 100}%, ${p.y * 100}%)` })
  return (
    <div class="tabuleiro" style={{ '--n': mapa.tamanho }}>
      <div class="grade">
        {Array.from({ length: mapa.tamanho * mapa.tamanho }, (_, i) => {
          const p = { x: i % mapa.tamanho, y: Math.floor(i / mapa.tamanho) }
          return <div key={i} class={`casa ${mapa.paredes.some((w) => igual(w, p)) ? 'parede' : ''}`} />
        })}
        <div class="peca" style={lugar(mapa.alvo)} aria-hidden="true">
          <Estrela apagada={venceu} />
        </div>
        <div class="peca robo-peca" style={lugar(pos)}>
          <div key={batidas} class={batidas > 0 ? 'bonk' : ''}>
            <Robot robo={robo.value} danca={danca} tonto={tonto} rotulo="Seu robô" />
          </div>
        </div>
      </div>
    </div>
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
