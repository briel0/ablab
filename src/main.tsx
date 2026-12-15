import '@fontsource/fredoka/latin-500.css'
import '@fontsource/fredoka/latin-700.css'
import './style.css'
import { render } from 'preact'
import { App } from './App'
import { instalarRoteador } from './router'

instalarRoteador()
render(<App />, document.getElementById('app')!)
