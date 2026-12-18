import { useEffect, useRef, useState } from 'preact/hooks'
import { registrar } from '../../analytics'
import { concluir } from '../../progress'
import { robo } from '../../robot/avatar'
import { sfx } from '../../sound'
import { t } from '../../strings'
import { executar, fimDoPrograma, MAX_VEZES, PASSO, proximoPasso, type Direcao, type Passo, type Pos } from './jogo'
import type { DefFase } from './mapas'
import { NOME_DIRECAO, Seta, Setas, useTeclado, type DicaBotao } from './Setas'
import { Tabuleiro } from './Tabuleiro'
import { Vitoria } from '../../ui/Vitoria'
import { TOTAL_FASES } from './fases'

// Blocos 2 a 5 (Q16): a criança monta a fila de setas e aperta ▶.
// - programa:  setas entram no fim da fila; ⌫ apaga a última.
// - consertar: a fila vem pronta com um passo errado; toca no passo e depois na seta certa.
//   Duas pistas sem entregar a resposta: seta antes do passo faz os passos pulsarem ("toque aqui
//   primeiro"); passo escolhido faz as quatro setas pulsarem ("agora a seta").
// - repetir:   poucos espaços; tocar num passo da fila muda o × dele (1 → 2 → … → 5 → 1).
// Errou (bateu ou parou longe da estrela): o robô volta ao início e a fila continua lá para ajustar.
// "tentativas" = quantas vezes apertou ▶ até chegar.

const MS_POR_PASSO = 380
const ESPERA_DICA_MS = 5000

type Estado = 'editando' | 'rodando' | 'errou' | 'venceu'

export function FasePrograma({ n, def }: { n: number; def: DefFase }) {
  const { mapa, modo } = def
  const limite = def.limite ?? def.programa?.length ?? 10
  const [programa, setPrograma] = useState<Passo[]>(() => def.programa?.map((p) => ({ ...p })) ?? [])
  const [selecionado, setSelecionado] = useState<number | null>(null)
  const [estado, setEstado] = useState<Estado>('editando')
  const [pos, setPos] = useState<Pos>(mapa.inicio)
  const [passoAtual, setPassoAtual] = useState<number | null>(null)
  const [batidas, setBatidas] = useState(0)
  const [danca, setDanca] = useState<number | null>(null)
  const [ocioso, setOcioso] = useState(false)
  const [cheio, setCheio] = useState(0)
  const [pistaPassos, setPistaPassos] = useState(false)
  const tentativas = useRef(0)
  const venceuRef = useRef(false)
  const timers = useRef<number[]>([])

  const depois = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms))
  }
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  // Saiu sem chegar, depois de tentar pelo menos uma vez: abandonada.
  useEffect(
    () => () => {
      if (!venceuRef.current && tentativas.current > 0) {
        registrar({ tipo: 'fase_abandonada', atividade: 'caca-estrelas', fase: n, tentativas: tentativas.current })
      }
    },
    [n],
  )

  // Dica depois de um tempo parado editando.
  useEffect(() => {
    setOcioso(false)
    if (estado !== 'editando') return
    const id = setTimeout(() => setOcioso(true), ESPERA_DICA_MS)
    return () => clearTimeout(id)
  }, [programa, selecionado, estado])

  const editavel = estado === 'editando'

  const seta = (dir: Direcao) => {
    if (!editavel) return
    if (modo === 'consertar') {
      if (selecionado === null) {
        setCheio((c) => c + 1) // a fila balança e os passos pulsam: "toque num passo primeiro"
        setPistaPassos(true)
        return
      }
      sfx.toque()
      setPrograma((prog) => prog.map((p, i) => (i === selecionado ? { ...p, dir } : p)))
      setSelecionado(null)
      return
    }
    if (programa.length >= limite) {
      sfx.bonk()
      setCheio((c) => c + 1)
      return
    }
    sfx.toque()
    setPrograma((prog) => [...prog, { dir, vezes: 1 }])
  }

  const apagar = () => {
    if (!editavel || programa.length === 0) return
    sfx.toque()
    setPrograma((prog) => prog.slice(0, -1))
  }

  const tocarPasso = (i: number) => {
    if (!editavel) return
    sfx.toque()
    if (modo === 'repetir') {
      setPrograma((prog) => prog.map((p, j) => (j === i ? { ...p, vezes: (p.vezes % MAX_VEZES) + 1 } : p)))
    } else if (modo === 'consertar') {
      setPistaPassos(false)
      setSelecionado((s) => (s === i ? null : i))
    }
  }

  const rodar = () => {
    if (!editavel || programa.length === 0) return
    tentativas.current++
    setSelecionado(null)
    setEstado('rodando')
    const { quadros, resultado } = executar(mapa, programa)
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
    const fim = (quadros.length + 1) * MS_POR_PASSO
    if (resultado === 'chegou') {
      venceuRef.current = true
      depois(fim - MS_POR_PASSO + 260, () => {
        setEstado('venceu')
        setPassoAtual(null)
        sfx.jeito(robo.value.jeito)
        setDanca(robo.value.jeito)
        concluir('caca-estrelas', n)
        registrar({ tipo: 'fase_concluida', atividade: 'caca-estrelas', fase: n, tentativas: tentativas.current })
      })
    } else {
      // Não chegou: mostra que errou e volta para o começo, com a fila intacta.
      depois(fim, () => {
        setEstado('errou')
        if (resultado === 'parou') setBatidas((b) => b + 1)
      })
      depois(fim + 900, () => {
        setPos(mapa.inicio)
        setPassoAtual(null)
        setEstado('editando')
      })
    }
  }

  const deNovo = () => {
    sfx.toque()
    venceuRef.current = false
    tentativas.current = 0
    setPrograma(def.programa?.map((p) => ({ ...p })) ?? [])
    setPos(mapa.inicio)
    setBatidas(0)
    setDanca(null)
    setPistaPassos(false)
    setEstado('editando')
  }

  useTeclado(seta, { rodar, apagar: modo === 'consertar' ? undefined : apagar })

  // Dicas: qual botão (ou passo da fila) pulsa quando a criança fica parada.
  let dica: DicaBotao = null
  let dicaPasso: number | null = null
  if (ocioso && editavel) {
    const resolve = programa.length > 0 && executar(mapa, programa).resultado === 'chegou'
    if (resolve) dica = 'rodar'
    else if (modo === 'consertar') {
      if (tentativas.current >= 2) dicaPasso = passoErrado(def, programa)
    } else {
      const fim = fimDoPrograma(mapa, programa)
      const prox = fim ? proximoPasso(mapa, fim) : null
      const ultimo = programa[programa.length - 1]
      if (!fim) dica = 'apagar'
      else if (modo === 'repetir' && prox && ultimo && ultimo.dir === prox && ultimo.vezes < MAX_VEZES)
        dicaPasso = programa.length - 1
      else if (programa.length >= limite) dica = 'apagar'
      else dica = prox
    }
  }

  // Consertar: pistas da mecânica em duas etapas (valem mais que a dica de ficar parado).
  if (modo === 'consertar' && editavel) {
    if (selecionado !== null) dica = 'setas'
  }
  const pulsaTodosPassos = modo === 'consertar' && editavel && pistaPassos && selecionado === null

  const legenda =
    modo === 'consertar' ? t.cacaEstrelas.objetivoConsertar : modo === 'repetir' ? t.cacaEstrelas.objetivoRepetir : t.cacaEstrelas.objetivoPrograma
  const vagas = modo === 'programa' ? Math.min(limite, programa.length + 1) : limite

  return (
    <main class="pagina fase-pagina">
      <div class="area-tabuleiro">
        <Tabuleiro mapa={mapa} pos={pos} batidas={batidas} danca={danca} venceu={estado === 'venceu'} />
      </div>

      {/* A fila reserva desde o início as linhas que o limite pede: crescer no meio da fase encolheria o tabuleiro. */}
      <ol
        key={cheio}
        class={`fila ${cheio > 0 ? 'balanca' : ''} ${estado === 'errou' ? 'errou' : ''}`}
        style={{ '--linhas-fila': Math.ceil(limite / 5) }}
        aria-label="Programa"
      >
        {Array.from({ length: vagas }, (_, i) => {
          const p = programa[i]
          if (!p) {
            return (
              <li key={i} class="vaga" aria-label={t.cacaEstrelas.vazio}>
                <span />
              </li>
            )
          }
          const classes = [
            'passo-fila',
            passoAtual === i ? 'atual' : '',
            selecionado === i ? 'selecionado' : '',
            dicaPasso === i || pulsaTodosPassos ? 'dica' : '',
          ].join(' ')
          const tocavel = modo === 'repetir' || modo === 'consertar'
          return (
            <li key={i}>
              <button
                type="button"
                class={classes}
                disabled={!tocavel || !editavel}
                aria-label={t.cacaEstrelas.passo(i + 1, NOME_DIRECAO[p.dir], p.vezes)}
                aria-pressed={modo === 'consertar' ? selecionado === i : undefined}
                onClick={() => tocarPasso(i)}
              >
                <Seta dir={p.dir} />
                {(p.vezes > 1 || modo === 'repetir') && <span class="vezes">×{p.vezes}</span>}
              </button>
            </li>
          )
        })}
      </ol>

      <div class="controles">
        {estado === 'venceu' ? (
          <Vitoria base="/caca-estrelas" n={n} total={TOTAL_FASES} titulo={t.cacaEstrelas.titulo} onDeNovo={deNovo} />
        ) : (
          <>
            <p class="legenda">{legenda}</p>
            <Setas
              onSeta={seta}
              dica={dica}
              desativado={!editavel}
              onRodar={rodar}
              onApagar={modo === 'consertar' ? undefined : apagar}
              podeRodar={programa.length > 0}
              podeApagar={programa.length > 0}
            />
          </>
        )}
      </div>
    </main>
  )
}

/** Consertar: o passo que, trocado, resolve (para a dica depois de 2 tentativas). */
function passoErrado(def: DefFase, programa: Passo[]): number | null {
  const dirs = Object.keys(PASSO) as Direcao[]
  for (let i = 0; i < programa.length; i++) {
    for (const d of dirs) {
      if (d === programa[i].dir) continue
      const teste = programa.map((p, j) => (j === i ? { ...p, dir: d } : p))
      if (executar(def.mapa, teste).resultado === 'chegou') return i
    }
  }
  return null
}
