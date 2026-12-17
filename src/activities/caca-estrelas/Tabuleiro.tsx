import { useEffect, useState } from 'preact/hooks'
import { Estrela } from '../../art/icones'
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
          <Estrela classe={`estrela-alvo ${venceu ? 'apagada' : ''}`} />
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
