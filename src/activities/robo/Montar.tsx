import { useEffect, useState } from 'preact/hooks'
import { registrar } from '../../analytics'
import { guardarRobo, robo as avatar, temRoboProprio } from '../../robot/avatar'
import { CATEGORIAS, JEITOS, OPCOES_POR_PECA, PALETA, type Categoria, type Robo } from '../../robot/model'
import { Robot } from '../../robot/Robot'
import { sfx } from '../../sound'
import { t } from '../../strings'
import { TopBar } from '../../ui/TopBar'

// Montagem por etapas (Q15): uma categoria por tela, 4 opções + cor; depois o "jeito"; no fim, comemoração.
// Os pontinhos do topo levam direto a qualquer etapa (para editar sem refazer tudo).

type Passo = Categoria | 'jeito' | 'pronto'
const PASSOS: Passo[] = [...CATEGORIAS, 'jeito', 'pronto']
const ICONE_PASSO: Record<Passo, string> = {
  cabeca: '🙂',
  olhos: '👀',
  corpo: '🧥',
  bracos: '💪',
  locomocao: '🚗',
  jeito: '🎉',
  pronto: '✅',
}

export function Montar() {
  const [rascunho, setRascunho] = useState<Robo>(() => structuredClone(avatar.value))
  // Quem já tem robô volta para editar e cai direto no fim, com todas as etapas a um toque.
  const [i, setI] = useState(() => (temRoboProprio.value ? PASSOS.length - 1 : 0))
  const [danca, setDanca] = useState<number | null>(null)
  const passo = PASSOS[i]

  useEffect(() => {
    if (danca === null) return
    const id = setTimeout(() => setDanca(null), 1200)
    return () => clearTimeout(id)
  }, [danca])

  const irPara = (n: number) => {
    sfx.toque()
    setI(n)
    if (PASSOS[n] === 'pronto') {
      guardarRobo(rascunho)
      registrar({ tipo: 'robo_montado' })
      comemorar()
    }
  }
  const comemorar = () => {
    sfx.jeito(rascunho.jeito)
    setDanca(rascunho.jeito)
  }
  const mudar = (fn: (r: Robo) => void) => {
    const novo = structuredClone(rascunho)
    fn(novo)
    setRascunho(novo)
    sfx.toque()
  }

  return (
    <>
      <TopBar voltar="/robo" />
      <main class="pagina montar">
        <ol class="passos">
          {PASSOS.map((p, n) => (
            <li key={p}>
              <button
                type="button"
                class={`passo ${n === i ? 'atual' : ''}`}
                aria-label={t.montar.irPasso(n + 1)}
                aria-current={n === i ? 'step' : undefined}
                onClick={() => irPara(n)}
              >
                <span aria-hidden="true">{ICONE_PASSO[p]}</span>
              </button>
            </li>
          ))}
        </ol>

        <button type="button" class="palco" onClick={comemorar} aria-label="Ver a comemoração">
          <Robot robo={rascunho} danca={danca} rotulo="Seu robô" />
        </button>
        <p class="legenda">{t.montar.passos[passo]}</p>

        {passo !== 'jeito' && passo !== 'pronto' && (
          <>
            <div class="opcoes">
              {Array.from({ length: OPCOES_POR_PECA }, (_, n) => {
                const previa = structuredClone(rascunho)
                previa.pecas[passo] = n
                return (
                  <button
                    key={n}
                    type="button"
                    class={`opcao ${rascunho.pecas[passo] === n ? 'escolhida' : ''}`}
                    aria-label={t.montar.opcao(n + 1)}
                    aria-pressed={rascunho.pecas[passo] === n}
                    onClick={() => mudar((r) => (r.pecas[passo] = n))}
                  >
                    <Robot robo={previa} rotulo="" />
                  </button>
                )
              })}
            </div>
            <div class="cores" role="group" aria-label="Cores">
              {PALETA.map((c, n) => (
                <button
                  key={c.nome}
                  type="button"
                  class={`cor ${rascunho.cores[passo] === n ? 'escolhida' : ''}`}
                  style={{ '--c': c.hex }}
                  aria-label={t.montar.cor(c.nome)}
                  aria-pressed={rascunho.cores[passo] === n}
                  onClick={() => mudar((r) => (r.cores[passo] = n))}
                >
                  {rascunho.cores[passo] === n && <span aria-hidden="true">✔</span>}
                </button>
              ))}
            </div>
          </>
        )}

        {passo === 'jeito' && (
          <div class="opcoes">
            {Array.from({ length: JEITOS }, (_, n) => (
              <button
                key={n}
                type="button"
                class={`opcao jeito ${rascunho.jeito === n ? 'escolhida' : ''}`}
                aria-label={t.montar.jeito(n + 1)}
                aria-pressed={rascunho.jeito === n}
                onClick={() => {
                  mudar((r) => (r.jeito = n))
                  sfx.jeito(n)
                  setDanca(n)
                }}
              >
                <span aria-hidden="true">{['🦘', '🌀', '🎶', '🚀'][n]}</span>
              </button>
            ))}
          </div>
        )}

        {passo === 'pronto' ? (
          <a class="botao grande" href="/robo">
            {t.montar.brincar}
          </a>
        ) : (
          <nav class="navegar">
            <button
              type="button"
              class="botao-seta"
              disabled={i === 0}
              aria-label={t.montar.anterior}
              onClick={() => irPara(i - 1)}
            >
              <span aria-hidden="true">◀</span>
            </button>
            <button type="button" class="botao-seta principal" aria-label={t.montar.proximo} onClick={() => irPara(i + 1)}>
              <span aria-hidden="true">▶</span>
            </button>
          </nav>
        )}
      </main>
    </>
  )
}
