import { lazy, Suspense } from 'preact/compat'
import { Adult } from './pages/Adult'
import { Home } from './pages/Home'
import { rota } from './router'
import { TopBar } from './ui/TopBar'

// Cada tela pesada carrega sob demanda (Q7).
const Montar = lazy(() => import('./robot/Montar').then((m) => ({ default: m.Montar })))
const AtividadeSetas = lazy(() => import('./activities/setas'))

export function App() {
  const r = rota.value
  switch (r.nome) {
    case 'inicio':
      return <Home />
    case 'adulto':
      return <Adult />
    case 'robo':
      return (
        <Suspense fallback={<Carregando />}>
          <Montar />
        </Suspense>
      )
    case 'setas':
      return (
        <Suspense fallback={<Carregando />}>
          <AtividadeSetas fase={r.fase} />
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
