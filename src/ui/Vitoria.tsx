import { useEffect, useState } from 'preact/hooks'
import { t } from '../strings'

// Botões depois de vencer uma fase: ↺ de novo e ▶ próxima (na última, a bandeira volta para a lista).
// Aparecem onde estavam os controles, então só aceitam toque depois de um tempo
// (um toque a mais de empolgação não pode pular de fase sem querer).
// Os símbolos são SVG, não texto: os glifos ↺ ▶ 🏁 mudam de fonte para fonte e ficavam fora do centro.

interface Props {
  /** Rota da atividade, ex.: /caca-estrelas */
  base: string
  n: number
  total: number
  /** Nome da atividade, para o rótulo da bandeira. */
  titulo: string
  onDeNovo: () => void
}

const traco = { fill: 'none', stroke: 'currentColor', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' } as const

/** Seta circular no sentido anti-horário, com a ponta no alto. */
const DeNovo = () => (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M25 44 A28 28 0 1 0 50 28" {...traco} stroke-width="12" />
    <path d="M36 28 L53 16 L53 40 Z" fill="currentColor" stroke="currentColor" stroke-width="6" stroke-linejoin="round" />
  </svg>
)

/** Triângulo um pouco à direita do centro da caixa, o meio-termo que parece centralizado a olho. */
const Proxima = () => (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M31 22 L77 50 L31 78 Z" fill="currentColor" stroke="currentColor" stroke-width="10" stroke-linejoin="round" />
  </svg>
)

/** Bandeira de chegada quadriculada: a última fase volta para a lista. */
const Chegada = () => (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M24 12 V90" {...traco} stroke-width="9" />
    <path d="M24 14 H84 V56 H24 Z" fill="white" />
    <path d="M39 14 h15 v14 h-15 Z M69 14 h15 v14 h-15 Z M24 28 h15 v14 h-15 Z M54 28 h15 v14 h-15 Z M39 42 h15 v14 h-15 Z M69 42 h15 v14 h-15 Z" fill="var(--tinta)" />
    <path d="M24 14 H84 V56 H24 Z" fill="none" stroke="white" stroke-width="5" stroke-linejoin="round" />
  </svg>
)

export function Vitoria({ base, n, total, titulo, onDeNovo }: Props) {
  const [liberado, setLiberado] = useState(false)
  useEffect(() => {
    const id = setTimeout(() => setLiberado(true), 900)
    return () => clearTimeout(id)
  }, [])
  return (
    <div class={`vitoria ${liberado ? '' : 'esperando'}`} inert={!liberado}>
      <button type="button" class="botao-vitoria de-novo" aria-label={t.deNovo} onClick={onDeNovo}>
        <DeNovo />
      </button>
      {n < total ? (
        <a class="botao-vitoria proxima" href={`${base}/${n + 1}`} aria-label={t.proxima}>
          <Proxima />
        </a>
      ) : (
        <a class="botao-vitoria proxima" href={base} aria-label={titulo}>
          <Chegada />
        </a>
      )}
    </div>
  )
}
