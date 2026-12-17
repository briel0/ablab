import { Estrela, IconeAtividade, IconeBloco } from '../../art/icones'
import { concluida } from '../../progress'
import { robo } from '../../robot/avatar'
import { Robot } from '../../robot/Robot'
import { t } from '../../strings'
import { TopBar } from '../../ui/TopBar'
import { BLOCOS, TOTAL_FASES } from './fases'
import { FaseImediata } from './FaseImediata'
import { FasePrograma } from './FasePrograma'
import { FASES } from './mapas'

// Atividade "Caça-Estrelas" (Q34, Q35): levar o robô da criança até a estrela com setas.
// Carregada sob demanda (Q7): nada disto entra no pacote da tela inicial.

export default function AtividadeCacaEstrelas({ fase }: { fase: number | null }) {
  return fase === null ? <Inicio /> : <Fase n={fase} />
}

// Cabeçalho próprio em vez do robô (Q42): o mesmo ícone do card que a criança tocou no início,
// e quantas estrelas ela já pegou. Só a quantidade: "4/15" é fração, e mostra o que falta.
function Inicio() {
  const fases = BLOCOS.flatMap((b) => b.fases)
  const estrelas = fases.filter((n) => concluida('caca-estrelas', n)).length
  // Sugestão para quem não lê: a primeira fase sem estrela pulsa. As outras continuam abertas (Q5).
  const proxima = fases.find((n) => !concluida('caca-estrelas', n))
  return (
    <>
      <TopBar voltar="/">
        <div class="cabecalho-atividade">
          <h1>
            <span class="cabecalho-icone" aria-hidden="true">
              <IconeAtividade id="caca-estrelas" />
            </span>
            {t.cacaEstrelas.titulo}
          </h1>
          {estrelas > 0 && (
            <p class="contador">
              <Estrela />
              <span aria-hidden="true">{estrelas}</span>
              <span class="sr">{t.cacaEstrelas.estrelas(estrelas)}</span>
            </p>
          )}
        </div>
      </TopBar>
      <main class="pagina">
        <p class="legenda">{t.cacaEstrelas.legenda}</p>
        <ol class="blocos">
          {BLOCOS.map((b) => (
            <li key={b.id} class="bloco">
              <span class="bloco-icone" aria-hidden="true">
                <IconeBloco id={b.id} />
              </span>
              <span class="sr">{b.titulo}</span>
              <ol class="fases">
                {b.fases.map((n) => {
                  const feita = concluida('caca-estrelas', n)
                  return (
                    <li key={n}>
                      <a
                        class={`fase ${feita ? 'feita' : n === proxima ? 'proxima' : ''}`}
                        href={`/caca-estrelas/${n}`}
                        aria-label={feita ? t.cacaEstrelas.faseFeita(n) : t.cacaEstrelas.fase(n)}
                      >
                        {n}
                        {feita && <Estrela classe="estrela" />}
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
        <TopBar voltar="/caca-estrelas" />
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
        <TopBar voltar="/caca-estrelas" />
        {def.modo === 'imediato' ? <FaseImediata key={n} n={n} mapa={def.mapa} /> : <FasePrograma key={n} n={n} def={def} />}
      </>
    )
  }
  // Fases ainda não construídas.
  return (
    <>
      <TopBar voltar="/caca-estrelas" />
      <main class="pagina">
        <h1 class="titulo-fase">{t.cacaEstrelas.fase(n)}</h1>
        <div class="tabuleiro-vazio" aria-hidden="true">
          {Array.from({ length: 25 }, (_, i) => (
            <div key={i} class="casa">
              {i === 20 && <Robot robo={robo.value} />}
              {i === 4 && <Estrela classe="alvo" />}
            </div>
          ))}
        </div>
        <p class="legenda">{t.cacaEstrelas.emConstrucao}</p>
      </main>
    </>
  )
}
