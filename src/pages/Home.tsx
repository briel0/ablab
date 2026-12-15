import { useEffect, useState } from 'preact/hooks'
import { ATIVIDADES } from '../activities/registry'
import { robo } from '../robot/avatar'
import { Robot } from '../robot/Robot'
import { sfx } from '../sound'
import { t } from '../strings'
import { TopBar } from '../ui/TopBar'

export function Home() {
  // Tocar no robô faz ele comemorar do jeito escolhido na montagem.
  const [danca, setDanca] = useState<number | null>(null)
  useEffect(() => {
    if (danca === null) return
    const id = setTimeout(() => setDanca(null), 1200)
    return () => clearTimeout(id)
  }, [danca])
  const comemorar = () => {
    if (danca !== null) return
    sfx.jeito(robo.value.jeito)
    setDanca(robo.value.jeito)
  }

  return (
    <>
      <TopBar />
      <main class="pagina">
        <button type="button" class="mascote" onClick={comemorar} aria-label="Fazer o robô comemorar">
          <Robot robo={robo.value} danca={danca} class={danca === null ? 'flutua' : ''} rotulo="Seu robô" />
        </button>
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
