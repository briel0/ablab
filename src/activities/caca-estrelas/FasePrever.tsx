import { useEffect, useRef, useState } from 'preact/hooks'
import { registrar } from '../../analytics'
import { concluir } from '../../progress'
import { robo } from '../../robot/avatar'
import { sfx } from '../../sound'
import { t } from '../../strings'
import { Vitoria } from '../../ui/Vitoria'
import { TOTAL_FASES } from './fases'
import { igual, simular, type Pos } from './jogo'
import type { DefFase } from './mapas'
import { Botao, NOME_DIRECAO, Seta, useTeclado } from './Setas'
import { Tabuleiro } from './Tabuleiro'

// Bloco 6, "prever" (Q60–63): o programa vem pronto e não muda. A criança toca na casa onde acha
// que o robô vai parar (o toque só marca) e aperta ▶. O robô roda o programa com cada passo da fila
// acendendo. Acertou: a estrela aparece ali. Errou: o robô fica um instante onde parou, volta ao
// começo e a casa do palpite fica riscada, para não chutar a mesma de novo.
// "tentativas" = quantos palpites até acertar (os errados são tentativas - 1).

const MS_POR_PASSO = 420
const MOSTRA_ERRO_MS = 1400
const ESPERA_DICA_MS = 5000

type Estado = 'palpite' | 'rodando' | 'errou' | 'venceu'

export function FasePrever({ n, def }: { n: number; def: DefFase }) {
  const { mapa } = def
  const programa = def.programa ?? []
  const [marcada, setMarcada] = useState<Pos | null>(null)
  const [riscadas, setRiscadas] = useState<Pos[]>([])
  const [estado, setEstado] = useState<Estado>('palpite')
  const [pos, setPos] = useState<Pos>(mapa.inicio)
  const [passoAtual, setPassoAtual] = useState<number | null>(null)
  const [batidas, setBatidas] = useState(0)
  const [danca, setDanca] = useState<number | null>(null)
  const [ocioso, setOcioso] = useState(false)
  const tentativas = useRef(0)
  const venceuRef = useRef(false)
  const timers = useRef<number[]>([])

  const depois = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms))
  }
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  useEffect(
    () => () => {
      if (!venceuRef.current && tentativas.current > 0) {
        registrar({ tipo: 'fase_abandonada', atividade: 'caca-estrelas', fase: n, tentativas: tentativas.current })
      }
    },
    [n],
  )

  // Dica: com a casa marcada e parado, o ▶ pulsa. Sem casa marcada não há dica: o palpite é dela.
  useEffect(() => {
    setOcioso(false)
    if (estado !== 'palpite') return
    const id = setTimeout(() => setOcioso(true), ESPERA_DICA_MS)
    return () => clearTimeout(id)
  }, [marcada, estado])

  const tocarCasa = (p: Pos) => {
    if (estado !== 'palpite') return
    if (riscadas.some((r) => igual(r, p))) {
      sfx.nao()
      return
    }
    sfx.toque()
    setMarcada((m) => (m && igual(m, p) ? null : p))
  }

  const rodar = () => {
    if (estado !== 'palpite' || !marcada) return
    tentativas.current++
    setEstado('rodando')
    const { quadros, fim } = simular(mapa, programa)
    quadros.forEach((q, k) => {
      depois((k + 1) * MS_POR_PASSO, () => {
        setPassoAtual(q.passo)
        if (q.bateu) {
          sfx.bonk()
          setBatidas((b) => b + 1)
        } else {
          sfx.passo()
          setPos(q.pos)
        }
      })
    })
    const fimMs = (quadros.length + 1) * MS_POR_PASSO
    if (igual(fim, marcada)) {
      venceuRef.current = true
      depois(fimMs, () => {
        setEstado('venceu')
        setPassoAtual(null)
        setMarcada(null)
        sfx.jeito(robo.value.jeito)
        setDanca(robo.value.jeito)
        concluir('caca-estrelas', n)
        registrar({ tipo: 'fase_concluida', atividade: 'caca-estrelas', fase: n, tentativas: tentativas.current })
      })
    } else {
      // Errou: o robô fica onde parou um instante (para ela ver onde era), depois volta e o palpite fica riscado.
      const errado = marcada
      depois(fimMs, () => {
        setEstado('errou')
        sfx.nao()
      })
      depois(fimMs + MOSTRA_ERRO_MS, () => {
        setRiscadas((r) => [...r, errado])
        setMarcada(null)
        setPos(mapa.inicio)
        setPassoAtual(null)
        setEstado('palpite')
      })
    }
  }

  const deNovo = () => {
    sfx.toque()
    venceuRef.current = false
    tentativas.current = 0
    setMarcada(null)
    setRiscadas([])
    setPos(mapa.inicio)
    setBatidas(0)
    setDanca(null)
    setEstado('palpite')
  }

  useTeclado(() => {}, { rodar })

  return (
    <main class="pagina fase-pagina">
      <div class="area-tabuleiro">
        <Tabuleiro
          mapa={mapa}
          pos={pos}
          batidas={batidas}
          danca={danca}
          venceu={estado === 'venceu'}
          palpite={{ marcada, riscadas, onCasa: tocarCasa, desativado: estado !== 'palpite' }}
        />
      </div>

      <ol class={`fila ${estado === 'errou' ? 'errou' : ''}`} style={{ '--linhas-fila': Math.ceil(programa.length / 5) }} aria-label="Programa">
        {programa.map((p, i) => (
          <li key={i}>
            <button
              type="button"
              class={`passo-fila ${passoAtual === i ? 'atual' : ''}`}
              disabled
              aria-label={t.cacaEstrelas.passo(i + 1, NOME_DIRECAO[p.dir], p.vezes)}
            >
              <Seta dir={p.dir} />
              {p.vezes > 1 && <span class="vezes">×{p.vezes}</span>}
            </button>
          </li>
        ))}
      </ol>

      <div class="controles">
        {estado === 'venceu' ? (
          <Vitoria base="/caca-estrelas" n={n} total={TOTAL_FASES} titulo={t.cacaEstrelas.titulo} onDeNovo={deNovo} />
        ) : (
          <>
            <p class="legenda">{t.cacaEstrelas.objetivoPrever}</p>
            <div class="setas so-rodar">
              <Botao
                class={`seta seta-rodar ${ocioso && marcada ? 'dica' : ''}`}
                label={t.cacaEstrelas.rodar}
                disabled={estado !== 'palpite' || !marcada}
                onAcao={rodar}
              >
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <path d="M30 16 L86 50 L30 84 Z" fill="currentColor" />
                </svg>
              </Botao>
            </div>
          </>
        )}
      </div>
    </main>
  )
}
