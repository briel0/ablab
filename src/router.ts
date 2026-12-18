import { signal } from '@preact/signals'
import { procurarVersaoNova, temVersaoNova } from './atualizacao'

// Roteador mínimo. Cada fase tem endereço próprio para o link no chat do Zoom (ex.: /caca-estrelas/4, /robo-embaralhado/7).
export type Rota =
  | { nome: 'inicio' }
  | { nome: 'adulto' }
  | { nome: 'robo' } // edição do robô-avatar
  | { nome: 'caca-estrelas'; fase: number | null }
  | { nome: 'robo-embaralhado'; fase: number | null }
  | { nome: 'nao-encontrada' }

export function lerRota(caminho: string): Rota {
  const partes = caminho.split('/').filter(Boolean).map((p) => p.toLowerCase())
  if (partes.length === 0) return { nome: 'inicio' }
  const [a, b, ...resto] = partes
  if (resto.length > 0) return { nome: 'nao-encontrada' }
  if (a === 'adulto' && b === undefined) return { nome: 'adulto' }
  if (a === 'robo' && b === undefined) return { nome: 'robo' }
  if (a === 'caca-estrelas' || a === 'robo-embaralhado') {
    if (b === undefined) return { nome: a, fase: null }
    if (/^[1-9]\d?$/.test(b)) return { nome: a, fase: Number(b) }
  }
  return { nome: 'nao-encontrada' }
}

const temJanela = typeof window !== 'undefined'

export const rota = signal<Rota>(temJanela ? lerRota(location.pathname) : { nome: 'inicio' })

export function ir(caminho: string, substituir = false): void {
  // Com versão nova esperando, a troca de tela carrega a página de verdade (Q67).
  if (temVersaoNova()) {
    if (substituir) location.replace(caminho)
    else location.assign(caminho)
    return
  }
  procurarVersaoNova()
  if (substituir) history.replaceState(null, '', caminho)
  else history.pushState(null, '', caminho)
  rota.value = lerRota(location.pathname)
  window.scrollTo(0, 0)
}

/** Links normais (<a href="/caca-estrelas">) viram navegação interna, sem recarregar. */
export function instalarRoteador(): void {
  window.addEventListener('popstate', () => {
    if (temVersaoNova()) return location.reload()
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
