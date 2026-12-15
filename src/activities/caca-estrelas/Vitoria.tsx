import { useEffect, useState } from 'preact/hooks'
import { t } from '../../strings'
import { TOTAL_FASES } from './fases'

// Botões depois de chegar na estrela: ↺ de novo e ▶ próxima.
// Aparecem onde estavam as setas, então só aceitam toque depois de um tempo
// (um toque a mais de empolgação não pode pular de fase sem querer).

export function Vitoria({ n, onDeNovo }: { n: number; onDeNovo: () => void }) {
  const [liberado, setLiberado] = useState(false)
  useEffect(() => {
    const id = setTimeout(() => setLiberado(true), 900)
    return () => clearTimeout(id)
  }, [])
  return (
    <div class={`vitoria ${liberado ? '' : 'esperando'}`} inert={!liberado}>
      <button type="button" class="botao-seta" aria-label={t.cacaEstrelas.deNovo} onClick={onDeNovo}>
        <span aria-hidden="true">↺</span>
      </button>
      {n < TOTAL_FASES ? (
        <a class="botao-seta principal grande" href={`/caca-estrelas/${n + 1}`} aria-label={t.cacaEstrelas.proxima}>
          <span aria-hidden="true">▶</span>
        </a>
      ) : (
        <a class="botao-seta principal grande" href="/caca-estrelas" aria-label={t.cacaEstrelas.titulo}>
          <span aria-hidden="true">🏁</span>
        </a>
      )}
    </div>
  )
}
