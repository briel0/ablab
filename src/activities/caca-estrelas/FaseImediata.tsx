import { useEffect, useRef, useState } from 'preact/hooks'
import { registrar } from '../../analytics'
import { concluir } from '../../progress'
import { robo } from '../../robot/avatar'
import { sfx } from '../../sound'
import { t } from '../../strings'
import { igual, mover, proximoPasso, type Direcao, type Mapa, type Pos } from './jogo'
import { Setas, useTeclado } from './Setas'
import { Tabuleiro } from './Tabuleiro'
import { Vitoria } from '../../ui/Vitoria'
import { TOTAL_FASES } from './fases'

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
        registrar({ tipo: 'fase_abandonada', atividade: 'caca-estrelas', fase: n, tentativas: 1 + batidasRef.current })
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
        concluir('caca-estrelas', n)
        registrar({ tipo: 'fase_concluida', atividade: 'caca-estrelas', fase: n, tentativas })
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

  useTeclado(andar)

  const dica = ocioso && !venceu ? proximoPasso(mapa, pos) : null

  return (
    <main class="pagina fase-pagina">
      <div class="area-tabuleiro">
        <Tabuleiro mapa={mapa} pos={pos} batidas={batidas} danca={danca} venceu={venceu} />
      </div>
      <div class="controles">
        {venceu ? (
          <Vitoria base="/caca-estrelas" n={n} total={TOTAL_FASES} titulo={t.cacaEstrelas.titulo} onDeNovo={reiniciar} />
        ) : (
          <>
            <p class="legenda">{t.cacaEstrelas.objetivo}</p>
            <Setas onSeta={andar} dica={dica} />
          </>
        )}
      </div>
    </main>
  )
}
