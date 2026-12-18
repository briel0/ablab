import { useEffect, useState } from 'preact/hooks'
import { t } from '../strings'

// Botões depois de vencer uma fase: ↺ de novo e ▶ próxima (na última, 🏁 volta para a lista).
// Aparecem onde estavam os controles, então só aceitam toque depois de um tempo
// (um toque a mais de empolgação não pode pular de fase sem querer).

interface Props {
  /** Rota da atividade, ex.: /caca-estrelas */
  base: string
  n: number
  total: number
  /** Nome da atividade, para o rótulo do 🏁. */
  titulo: string
  onDeNovo: () => void
}

export function Vitoria({ base, n, total, titulo, onDeNovo }: Props) {
  const [liberado, setLiberado] = useState(false)
  useEffect(() => {
    const id = setTimeout(() => setLiberado(true), 900)
    return () => clearTimeout(id)
  }, [])
  return (
    <div class={`vitoria ${liberado ? '' : 'esperando'}`} inert={!liberado}>
      <button type="button" class="botao-seta" aria-label={t.deNovo} onClick={onDeNovo}>
        <span aria-hidden="true">↺</span>
      </button>
      {n < total ? (
        <a class="botao-seta principal grande" href={`${base}/${n + 1}`} aria-label={t.proxima}>
          <span aria-hidden="true">▶</span>
        </a>
      ) : (
        <a class="botao-seta principal grande" href={base} aria-label={titulo}>
          <span aria-hidden="true">🏁</span>
        </a>
      )}
    </div>
  )
}
