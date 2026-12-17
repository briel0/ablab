import { useEffect, useState } from 'preact/hooks'
import { MarcasJeito, Nenhum } from '../art/icones'
import { registrar } from '../analytics'
import { guardarRobo, robo as avatar } from './avatar'
import { CATEGORIAS, JEITOS, OPCOES, PALETA, SEM_ACESSORIO, corDe, type Categoria, type Robo } from './model'
import { Peca } from './Peca'
import { Robot } from './Robot'
import { sfx } from '../sound'
import { t } from '../strings'
import { TopBar } from '../ui/TopBar'

// Montagem por etapas (Q15, Q28): uma categoria por tela, até 6 opções (grade 3×2) + cor;
// cada opção mostra só a peça, o robô inteiro fica no palco (Q40);
// depois o enfeite, o "jeito" e, no fim, a comemoração.
// Os pontinhos do topo levam direto a qualquer etapa (para editar sem refazer tudo).

type Passo = Categoria | 'jeito' | 'pronto'
const PASSOS: Passo[] = [...CATEGORIAS, 'jeito', 'pronto']

export function Montar() {
  const [rascunho, setRascunho] = useState<Robo>(() => structuredClone(avatar.value))
  // Sempre começa pela cabeça, mesmo para quem já tem robô (Q41); a barrinha leva às outras etapas.
  const [i, setI] = useState(0)
  const [danca, setDanca] = useState<number | null>(null)
  const passo = PASSOS[i]

  useEffect(() => {
    if (danca === null) return
    const id = setTimeout(() => setDanca(null), 1200)
    return () => clearTimeout(id)
  }, [danca])

  const comemorar = (r: Robo = rascunho) => {
    sfx.jeito(r.jeito)
    setDanca(r.jeito)
  }
  const irPara = (n: number) => {
    sfx.toque()
    setI(n)
    if (PASSOS[n] === 'pronto') {
      registrar({ tipo: 'robo_montado' })
      comemorar()
    }
  }
  const mudar = (fn: (r: Robo) => void) => {
    const novo = structuredClone(rascunho)
    fn(novo)
    setRascunho(novo)
    guardarRobo(novo) // salva a cada toque: dá para sair no meio sem perder nada (Q41)
    sfx.toque()
    return novo
  }

  const ePeca = passo !== 'jeito' && passo !== 'pronto'
  const semCor = passo === 'acessorio' && rascunho.pecas.acessorio === SEM_ACESSORIO

  return (
    <>
      {/* Q37: etapas dentro da barra do topo, e o robô fica grudado logo abaixo dela,
          sempre inteiro na tela mesmo quando as opções rolam. */}
      <TopBar voltar="/" compacto>
        <ol class="etapas">
          {PASSOS.map((p, n) => (
            <li key={p}>
              <button
                type="button"
                class={`etapa ${n === i ? 'atual' : n < i ? 'feita' : ''}`}
                aria-label={t.montar.irPasso(n + 1)}
                aria-current={n === i ? 'step' : undefined}
                onClick={() => irPara(n)}
              />
            </li>
          ))}
        </ol>
      </TopBar>
      <main class="pagina montar">
        <div class="palco-fixo">
          <div class="palco-linha">
            <button
              type="button"
              class="botao-seta"
              disabled={i === 0}
              aria-label={t.montar.anterior}
              onClick={() => irPara(i - 1)}
            >
              <span aria-hidden="true">◀</span>
            </button>
            <button type="button" class="palco" onClick={() => comemorar()} aria-label="Ver a comemoração">
              <Robot robo={rascunho} danca={danca} rotulo="Seu robô" />
            </button>
            <button
              type="button"
              class="botao-seta principal"
              disabled={passo === 'pronto'}
              aria-label={t.montar.proximo}
              onClick={() => irPara(i + 1)}
            >
              <span aria-hidden="true">▶</span>
            </button>
          </div>
          <p class="legenda">{t.montar.passos[passo]}</p>
        </div>

        {ePeca && (
          <>
            <div class="opcoes">
              {Array.from({ length: OPCOES[passo] }, (_, n) => {
                const nenhum = passo === 'acessorio' && n === SEM_ACESSORIO
                return (
                  <button
                    key={n}
                    type="button"
                    class={`opcao ${rascunho.pecas[passo] === n ? 'escolhida' : ''}`}
                    aria-label={nenhum ? t.montar.semEnfeite : t.montar.opcao(n + 1)}
                    aria-pressed={rascunho.pecas[passo] === n}
                    onClick={() => mudar((r) => (r.pecas[passo] = n))}
                  >
                    {nenhum ? (
                      <span class="nenhum" aria-hidden="true">
                        <Nenhum />
                      </span>
                    ) : (
                      <Peca categoria={passo} n={n} cor={corDe(rascunho, passo)} />
                    )}
                  </button>
                )
              })}
            </div>
            <div class={`cores ${semCor ? 'oculta' : ''}`} role="group" aria-label="Cores" aria-hidden={semCor}>
              {PALETA.map((c, n) => (
                <button
                  key={c.nome}
                  type="button"
                  class={`cor ${rascunho.cores[passo] === n ? 'escolhida' : ''}`}
                  style={{ '--c': c.hex }}
                  tabIndex={semCor ? -1 : 0}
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
          <div class="opcoes jeitos">
            {Array.from({ length: JEITOS }, (_, n) => (
              <button
                key={n}
                type="button"
                class={`opcao jeito ${rascunho.jeito === n ? 'escolhida' : ''}`}
                aria-label={t.montar.jeito(n + 1)}
                aria-pressed={rascunho.jeito === n}
                onClick={() => comemorar(mudar((r) => (r.jeito = n)))}
              >
                <span class="jeito-icone" aria-hidden="true">
                  <Robot robo={rascunho} rotulo="" class={`pose-${n}`} />
                  <MarcasJeito n={n} />
                </span>
              </button>
            ))}
          </div>
        )}

        {passo === 'pronto' && (
          <a class="botao grande" href="/">
            {t.montar.brincar}
          </a>
        )}
      </main>
    </>
  )
}
