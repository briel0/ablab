import { concluida } from '../../progress'
import { robo } from '../../robot/avatar'
import { Robot } from '../../robot/Robot'
import { t } from '../../strings'
import { TopBar } from '../../ui/TopBar'
import { BLOCOS, TOTAL_FASES } from './fases'
import { FaseImediata } from './FaseImediata'
import { FasePrograma } from './FasePrograma'
import { FASES } from './mapas'
import { Montar } from './Montar'

// Carregada sob demanda (Q7): nada disto entra no pacote da tela inicial.

export type TelaRobo = { tela: 'inicio' } | { tela: 'montar' } | { tela: 'fase'; fase: number }

export default function AtividadeRobo({ tela }: { tela: TelaRobo }) {
  if (tela.tela === 'montar') return <Montar />
  if (tela.tela === 'fase') return <Fase n={tela.fase} />
  return <Inicio />
}

function Inicio() {
  return (
    <>
      <TopBar voltar="/" />
      <main class="pagina">
        <p class="legenda">{t.robo.legenda}</p>
        <a class="montar-atalho" href="/robo/montar" aria-label={t.robo.montar}>
          <Robot robo={robo.value} class="flutua" rotulo="Seu robô" />
          <span class="montar-selo" aria-hidden="true">
            🔧
          </span>
        </a>
        <ol class="blocos">
          {BLOCOS.map((b) => (
            <li key={b.id} class="bloco">
              <span class="bloco-icone" aria-hidden="true">
                {b.icone}
              </span>
              <span class="sr">{b.titulo}</span>
              <ol class="fases">
                {b.fases.map((n) => {
                  const feita = concluida('robo', n)
                  return (
                    <li key={n}>
                      <a class={`fase ${feita ? 'feita' : ''}`} href={`/robo/${n}`} aria-label={t.robo.fase(n)}>
                        {n}
                        {feita && (
                          <span class="estrela" aria-hidden="true">
                            ⭐
                          </span>
                        )}
                      </a>
                    </li>
                  )
                })}
              </ol>
            </li>
          ))}
        </ol>
      </main>
    </>
  )
}

function Fase({ n }: { n: number }) {
  if (n > TOTAL_FASES) {
    return (
      <>
        <TopBar voltar="/robo" />
        <main class="pagina">
          <p class="legenda">Essa fase não existe.</p>
        </main>
      </>
    )
  }
  const def = FASES[n]
  if (def) {
    return (
      <>
        <TopBar voltar="/robo" />
        {def.modo === 'imediato' ? <FaseImediata key={n} n={n} mapa={def.mapa} /> : <FasePrograma key={n} n={n} def={def} />}
      </>
    )
  }
  // Fases ainda não construídas.
  return (
    <>
      <TopBar voltar="/robo" />
      <main class="pagina">
        <h1 class="titulo-fase">{t.robo.fase(n)}</h1>
        <div class="tabuleiro-vazio" aria-hidden="true">
          {Array.from({ length: 25 }, (_, i) => (
            <div key={i} class="casa">
              {i === 20 && <Robot robo={robo.value} />}
              {i === 4 && <span class="alvo">⭐</span>}
            </div>
          ))}
        </div>
        <p class="legenda">{t.robo.emConstrucao}</p>
      </main>
    </>
  )
}
