import { lazy, Suspense } from 'preact/compat'
import { Adult } from './pages/Adult'
import { Home } from './pages/Home'
import { rota } from './router'
import { TopBar } from './ui/TopBar'

const AtividadeRobo = lazy(() => import('./activities/robo'))

export function App() {
  const r = rota.value
  switch (r.nome) {
    case 'inicio':
      return <Home />
    case 'adulto':
      return <Adult />
    case 'robo':
    case 'robo-montar':
    case 'robo-fase':
      return (
        <Suspense fallback={<Carregando />}>
          <AtividadeRobo
            tela={
              r.nome === 'robo' ? { tela: 'inicio' } : r.nome === 'robo-montar' ? { tela: 'montar' } : { tela: 'fase', fase: r.fase }
            }
          />
        </Suspense>
      )
    default:
      return <NaoEncontrada />
  }
}

function Carregando() {
  return <div class="carregando" aria-label="Carregando" />
}

function NaoEncontrada() {
  return (
    <>
      <TopBar voltar="/" />
      <main class="pagina">
        <p class="legenda">Essa página não existe.</p>
      </main>
    </>
  )
}
