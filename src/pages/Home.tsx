import { ATIVIDADES } from '../activities/registry'
import { robo } from '../robot/avatar'
import { Robot } from '../robot/Robot'
import { t } from '../strings'
import { TopBar } from '../ui/TopBar'

export function Home() {
  return (
    <>
      <TopBar />
      <main class="pagina">
        <div class="mascote">
          <Robot robo={robo.value} class="flutua" rotulo="Seu robô" />
        </div>
        <ul class="catalogo">
          {ATIVIDADES.map((a) => (
            <li key={a.id}>
              {a.ativa ? (
                <a class="card" href={`/${a.id}`} style={{ '--cor': a.cor }}>
                  <span class="card-icone" aria-hidden="true">{a.icone}</span>
                  <span class="card-titulo">{a.titulo}</span>
                </a>
              ) : (
                <div class="card em-breve" style={{ '--cor': a.cor }} aria-disabled="true">
                  <span class="card-icone" aria-hidden="true">{a.icone}</span>
                  <span class="card-titulo">{a.titulo}</span>
                  <span class="selo">{t.emBreve}</span>
                </div>
              )}
            </li>
          ))}
        </ul>
        <footer class="rodape">
          <a href="/adulto">{t.adultos}</a>
        </footer>
      </main>
    </>
  )
}
