import { Estrela } from '../../art/icones'
import { robo } from '../../robot/avatar'
import { Robot } from '../../robot/Robot'
import { t } from '../../strings'
import { ListaFases } from '../../ui/ListaFases'
import { TopBar } from '../../ui/TopBar'
import { BLOCOS, TOTAL_FASES } from './fases'
import { FaseImediata } from './FaseImediata'
import { FasePrever } from './FasePrever'
import { FasePrograma } from './FasePrograma'
import { FASES } from './mapas'

// Atividade "Caça-Estrelas" (Q34, Q35): levar o robô da criança até a estrela com setas.
// Carregada sob demanda (Q7): nada disto entra no pacote da tela inicial.

export default function AtividadeCacaEstrelas({ fase }: { fase: number | null }) {
  return fase === null ? <Inicio /> : <Fase n={fase} />
}

function Inicio() {
  return <ListaFases atividade="caca-estrelas" titulo={t.cacaEstrelas.titulo} legenda={t.cacaEstrelas.legenda} blocos={BLOCOS} />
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
      // Q58: no celular a fase cabe inteira na tela e não rola; o tabuleiro fica com o espaço que sobrar.
      <div class="tela-cheia">
        <TopBar voltar="/caca-estrelas">
          <span class="fase-numero">{t.fase(n)}</span>
        </TopBar>
        {def.modo === 'imediato' ? (
          <FaseImediata key={n} n={n} mapa={def.mapa} />
        ) : def.modo === 'prever' ? (
          <FasePrever key={n} n={n} def={def} />
        ) : (
          <FasePrograma key={n} n={n} def={def} />
        )}
      </div>
    )
  }
  // Fases ainda não construídas.
  return (
    <>
      <TopBar voltar="/caca-estrelas" />
      <main class="pagina">
        <h1 class="titulo-fase">{t.fase(n)}</h1>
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
