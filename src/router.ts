import { signal } from '@preact/signals'

// Roteador mínimo. Cada fase tem endereço próprio para o link no chat do Zoom (ex.: /robo/4).
export type Rota =
  | { nome: 'inicio' }
  | { nome: 'adulto' }
  | { nome: 'robo' }
  | { nome: 'robo-montar' }
  | { nome: 'robo-fase'; fase: number }
  | { nome: 'nao-encontrada' }

export function lerRota(caminho: string): Rota {
  const partes = caminho.split('/').filter(Boolean).map((p) => p.toLowerCase())
  if (partes.length === 0) return { nome: 'inicio' }
  const [a, b, ...resto] = partes
  if (resto.length > 0) return { nome: 'nao-encontrada' }
  if (a === 'adulto' && b === undefined) return { nome: 'adulto' }
  if (a === 'robo') {
    if (b === undefined) return { nome: 'robo' }
    if (b === 'montar') return { nome: 'robo-montar' }
    if (/^[1-9]\d?$/.test(b)) return { nome: 'robo-fase', fase: Number(b) }
  }
  return { nome: 'nao-encontrada' }
}

const temJanela = typeof window !== 'undefined'

export const rota = signal<Rota>(temJanela ? lerRota(location.pathname) : { nome: 'inicio' })

export function ir(caminho: string, substituir = false): void {
  if (substituir) history.replaceState(null, '', caminho)
  else history.pushState(null, '', caminho)
  rota.value = lerRota(location.pathname)
  window.scrollTo(0, 0)
}

/** Links normais (<a href="/robo">) viram navegação interna, sem recarregar. */
export function instalarRoteador(): void {
  window.addEventListener('popstate', () => {
    rota.value = lerRota(location.pathname)
  })
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const a = (e.target as Element | null)?.closest?.('a')
    if (!a || a.target || a.hasAttribute('download')) return
    const url = new URL(a.href, location.href)
    if (url.origin !== location.origin || url.pathname.startsWith('/editor')) return
    e.preventDefault()
    ir(url.pathname + url.search)
  })
}
