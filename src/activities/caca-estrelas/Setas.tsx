import { useEffect } from 'preact/hooks'
import { t } from '../../strings'
import type { Direcao } from './jogo'

// Botões de seta em "T invertido": compacto, cabe embaixo do tabuleiro no celular em pé.
// Nas fases de programa, ganham uma quarta coluna com ▶ (rodar) e ⌫ (apagar).
// Desenho próprio em SVG (emoji de seta muda de aparelho para aparelho).

const GIRO: Record<Direcao, number> = { cima: 0, direita: 90, baixo: 180, esquerda: 270 }
export const NOME_DIRECAO: Record<Direcao, string> = {
  cima: 'Para cima',
  baixo: 'Para baixo',
  esquerda: 'Para a esquerda',
  direita: 'Para a direita',
}
const ORDEM: Direcao[] = ['cima', 'esquerda', 'baixo', 'direita']

export function Seta({ dir }: { dir: Direcao }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" style={{ transform: `rotate(${GIRO[dir]}deg)` }}>
      <path d="M50 12 L86 52 H62 V88 H38 V52 H14 Z" fill="currentColor" stroke-linejoin="round" />
    </svg>
  )
}

/** 'setas' = as quatro setas pulsam juntas (consertar: "agora escolha a seta"). */
export type DicaBotao = Direcao | 'setas' | 'rodar' | 'apagar' | null

interface Props {
  onSeta: (d: Direcao) => void
  dica: DicaBotao
  desativado?: boolean
  /** Fases de programa: botões extras. */
  onRodar?: () => void
  onApagar?: () => void
  podeRodar?: boolean
  podeApagar?: boolean
}

/** Botão que responde no pointerdown (o click espera o dedo subir) e também no teclado. */
export function Botao(props: { class: string; label: string; disabled?: boolean; onAcao: () => void; children: preact.ComponentChildren }) {
  return (
    <button
      type="button"
      class={props.class}
      aria-label={props.label}
      disabled={props.disabled}
      onPointerDown={(e) => {
        e.preventDefault()
        props.onAcao()
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          e.stopPropagation()
          props.onAcao()
        }
      }}
    >
      {props.children}
    </button>
  )
}

export function Setas({ onSeta, dica, desativado, onRodar, onApagar, podeRodar, podeApagar }: Props) {
  const comExtras = Boolean(onRodar)
  return (
    <div class={`setas ${comExtras ? 'com-extras' : ''}`}>
      {ORDEM.map((d) => (
        <Botao
          key={d}
          class={`seta seta-${d} ${dica === d || dica === 'setas' ? 'dica' : ''}`}
          label={NOME_DIRECAO[d]}
          disabled={desativado}
          onAcao={() => onSeta(d)}
        >
          <Seta dir={d} />
        </Botao>
      ))}
      {onRodar && (
        <Botao
          class={`seta seta-rodar ${dica === 'rodar' ? 'dica' : ''}`}
          label={t.cacaEstrelas.rodar}
          disabled={desativado || !podeRodar}
          onAcao={onRodar}
        >
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <path d="M30 16 L86 50 L30 84 Z" fill="currentColor" />
          </svg>
        </Botao>
      )}
      {onApagar && (
        <Botao
          class={`seta seta-apagar ${dica === 'apagar' ? 'dica' : ''}`}
          label={t.cacaEstrelas.apagar}
          disabled={desativado || !podeApagar}
          onAcao={onApagar}
        >
          <svg viewBox="0 0 100 100" aria-hidden="true">
            {/* Centro óptico: o corpo com o ✕ pesa mais que a ponta, então o desenho vai um pouco à esquerda. */}
            <path d="M32 22 H86 V78 H32 L8 50 Z" fill="currentColor" />
            <path d="M45 39 L67 61 M67 39 L45 61"stroke="var(--apagar-fundo)" stroke-width="9" stroke-linecap="round" />
          </svg>
        </Botao>
      )}
    </div>
  )
}

/** Setas do teclado: o professor pode demonstrar no PC compartilhando a tela. */
export function useTeclado(onSeta: (d: Direcao) => void, extras?: { rodar?: () => void; apagar?: () => void }) {
  useEffect(() => {
    const teclas: Record<string, Direcao> = { ArrowUp: 'cima', ArrowDown: 'baixo', ArrowLeft: 'esquerda', ArrowRight: 'direita' }
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return
      const dir = teclas[e.key]
      if (dir) {
        e.preventDefault()
        onSeta(dir)
      } else if (e.key === 'Backspace' && extras?.apagar) {
        e.preventDefault()
        extras.apagar()
      } else if ((e.key === 'Enter' || e.key === ' ') && extras?.rodar && !(e.target instanceof HTMLButtonElement)) {
        e.preventDefault()
        extras.rodar()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
}
