import { useEffect, useState } from 'preact/hooks'
import { Estrela } from '../../art/icones'
import { robo } from '../../robot/avatar'
import { Robot } from '../../robot/Robot'
import { t } from '../../strings'
import { igual, type Mapa, type Pos } from './jogo'

// Tabuleiro comum a todas as fases (e, no futuro, aos outros cards de setas).

/** Bloco 6, "prever" (Q62): as casas viram botões para o palpite. */
export interface Palpite {
  marcada: Pos | null
  riscadas: Pos[]
  onCasa: (p: Pos) => void
  desativado: boolean
}

interface Props {
  mapa: Mapa
  pos: Pos
  /** Muda a cada batida: reinicia a animação de "bonk". */
  batidas: number
  danca: number | null
  venceu: boolean
  /** Prever: sem estrela no começo; ela aparece onde o robô parou quando o palpite acerta. */
  palpite?: Palpite
}

export function Tabuleiro({ mapa, pos, batidas, danca, venceu, palpite }: Props) {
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
          const parede = mapa.paredes.some((w) => igual(w, p))
          if (!palpite) return <div key={i} class={`casa ${parede ? 'parede' : ''}`} />
          const marcada = palpite.marcada !== null && igual(palpite.marcada, p)
          const riscada = palpite.riscadas.some((r) => igual(r, p))
          return (
            <button
              key={i}
              type="button"
              class={`casa ${parede ? 'parede' : ''} ${marcada ? 'marcada' : ''} ${riscada ? 'riscada' : ''}`}
              disabled={parede || palpite.desativado}
              aria-label={t.cacaEstrelas.casa(p.y + 1, p.x + 1)}
              aria-pressed={marcada}
              onClick={() => palpite.onCasa(p)}
            >
              {marcada && (
                <svg class="marca-casa" viewBox="0 0 100 100" aria-hidden="true">
                  <circle cx="50" cy="50" r="34" />
                  <circle cx="50" cy="50" r="12" />
                </svg>
              )}
              {riscada && (
                <svg class="marca-casa" viewBox="0 0 100 100" aria-hidden="true">
                  <path d="M28 28 L72 72 M72 28 L28 72" />
                </svg>
              )}
            </button>
          )
        })}
        {palpite ? (
          venceu && (
            <div class="peca peca-ganha" style={lugar(mapa.alvo)} aria-hidden="true">
              <div class="estrela-ganha">
                <Estrela classe="estrela-alvo" />
              </div>
            </div>
          )
        ) : (
          <div class="peca" style={lugar(mapa.alvo)} aria-hidden="true">
            <Estrela classe={`estrela-alvo ${venceu ? 'apagada' : ''}`} />
          </div>
        )}
        <div class="peca robo-peca" style={lugar(pos)}>
          <div key={batidas} class={batidas > 0 ? 'bonk' : ''}>
            <Robot robo={robo.value} danca={danca} tonto={tonto} rotulo="Seu robô" />
          </div>
        </div>
      </div>
    </div>
  )
}
