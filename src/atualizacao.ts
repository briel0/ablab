// Versão nova depois de um deploy (Q67). O service worker novo assume assim que é baixado, mas a página
// aberta continua no código antigo. Aqui a gente procura a versão nova e avisa o roteador, que recarrega
// na próxima troca de tela: nunca no meio de uma fase.

const INTERVALO_MS = 5 * 60 * 1000

let pendente = false
let registro: ServiceWorkerRegistration | undefined

export const temVersaoNova = () => pendente

export function procurarVersaoNova(): void {
  // sem internet o update() falha; a próxima tentativa resolve
  registro?.update().catch(() => {})
}

export function vigiarAtualizacao(): void {
  if (!('serviceWorker' in navigator)) return
  const sw = navigator.serviceWorker

  // Na primeira visita o service worker também "assume" a página, mas ela já está na versão certa.
  let controlada = sw.controller !== null
  sw.addEventListener('controllerchange', () => {
    if (controlada) pendente = true
    controlada = true
  })

  // O registro é feito pelo registerSW.js que o vite-plugin-pwa injeta; em dev não há, e isto não resolve.
  void sw.ready.then((r) => {
    registro = r
    setInterval(procurarVersaoNova, INTERVALO_MS)
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') procurarVersaoNova()
    })
  })
}
