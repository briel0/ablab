import type { Direcao } from './jogo'

// Botões de seta em "T invertido": compacto, cabe embaixo do tabuleiro no celular em pé.
// Desenho próprio em SVG (emoji de seta muda de aparelho para aparelho).

const GIRO: Record<Direcao, number> = { cima: 0, direita: 90, baixo: 180, esquerda: 270 }
const NOME: Record<Direcao, string> = { cima: 'Para cima', baixo: 'Para baixo', esquerda: 'Para a esquerda', direita: 'Para a direita' }
const ORDEM: Direcao[] = ['cima', 'esquerda', 'baixo', 'direita']

export function Seta({ dir }: { dir: Direcao }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" style={{ transform: `rotate(${GIRO[dir]}deg)` }}>
      <path d="M50 12 L86 52 H62 V88 H38 V52 H14 Z" fill="currentColor" stroke-linejoin="round" />
    </svg>
  )
}

export function Setas({ onSeta, dica }: { onSeta: (d: Direcao) => void; dica: Direcao | null }) {
  return (
    <div class="setas">
      {ORDEM.map((d) => (
        <button
          key={d}
          type="button"
          class={`seta seta-${d} ${dica === d ? 'dica' : ''}`}
          aria-label={NOME[d]}
          onPointerDown={(e) => {
            // pointerdown responde na hora (o click espera o dedo subir)
            e.preventDefault()
            onSeta(d)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              e.stopPropagation()
              onSeta(d)
            }
          }}
        >
          <Seta dir={d} />
        </button>
      ))}
    </div>
  )
}
