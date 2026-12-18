import { inject } from '@vercel/analytics'
import '@fontsource/fredoka/latin-500.css'
import '@fontsource/fredoka/latin-700.css'
import './style.css'
import { render } from 'preact'
import { App } from './App'
import { instalarRoteador } from './router'

// Vercel Web Analytics (Q21): visitas por página, sem cookies. Também conta as trocas de rota.
inject({ mode: import.meta.env.DEV ? 'development' : 'production' })
instalarRoteador()
render(<App />, document.getElementById('app')!)
