import { Component, type ComponentChildren } from 'preact'
import { lazy, Suspense } from 'preact/compat'
import { Adult } from './pages/Adult'
import { Home } from './pages/Home'
import { rota } from './router'
import { t } from './strings'
import { TopBar } from './ui/TopBar'

// Cada tela pesada carrega sob demanda (Q7).
//
// Depois de um deploy, uma página aberta da versão anterior pede arquivos que já não existem: o service
// worker novo assume na hora e apaga o cache antigo. Então, se uma tela não carregar, a página recarrega
// uma vez para pegar a versão nova. A marca no sessionStorage evita recarregar em laço (sem internet e
// sem cache, por exemplo); nesse caso aparece a tela de "não deu para abrir", nunca uma tela em branco.
const MARCA_RECARGA = 'ablab:recarregou'

function sobDemanda<T>(importar: () => Promise<T>): () => Promise<T> {
  return () =>
    importar().then(
      (modulo) => {
        try {
          sessionStorage.removeItem(MARCA_RECARGA)
        } catch {
          // sem sessionStorage: segue
        }
        return modulo
      },
      (erro: unknown) => {
        let jaTentou = true
        try {
          jaTentou = sessionStorage.getItem(MARCA_RECARGA) !== null
          if (!jaTentou) sessionStorage.setItem(MARCA_RECARGA, '1')
        } catch {
          // sem sessionStorage não dá para saber se já tentou: não arrisca um laço
        }
        if (jaTentou) throw erro
        location.reload()
        return new Promise<T>(() => {}) // a página vai recarregar; até lá, continua "carregando"
      },
    )
}

const Montar = lazy(sobDemanda(() => import('./robot/Montar').then((m) => ({ default: m.Montar }))))
const AtividadeCacaEstrelas = lazy(sobDemanda(() => import('./activities/caca-estrelas')))
const AtividadeRoboEmbaralhado = lazy(sobDemanda(() => import('./activities/robo-embaralhado')))

export function App() {
  // A chave recomeça a proteção a cada rota: depois de um erro, voltar ao início funciona de novo.
  return (
    <Protecao key={rotaAtual()}>
      <Telas />
    </Protecao>
  )
}

const rotaAtual = () => JSON.stringify(rota.value)

function Telas() {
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
    case 'caca-estrelas':
      return (
        <Suspense fallback={<Carregando />}>
          <AtividadeCacaEstrelas fase={r.fase} />
        </Suspense>
      )
    case 'robo-embaralhado':
      return (
        <Suspense fallback={<Carregando />}>
          <AtividadeRoboEmbaralhado fase={r.fase} />
        </Suspense>
      )
    default:
      return <NaoEncontrada />
  }
}

function Carregando() {
  return <div class="carregando" aria-label="Carregando" />
}

/** Qualquer erro numa tela vira um aviso com o botão de casa, em vez de deixar a página em branco. */
class Protecao extends Component<{ children: ComponentChildren }, { erro: boolean }> {
  state = { erro: false }
  componentDidCatch(erro: unknown) {
    console.error(erro)
    this.setState({ erro: true })
  }
  render() {
    if (!this.state.erro) return this.props.children
    return (
      <>
        <TopBar voltar="/" />
        <main class="pagina">
          <p class="legenda">{t.naoAbriu}</p>
          <button type="button" class="botao" onClick={() => location.reload()}>
            {t.tentarDeNovo}
          </button>
        </main>
      </>
    )
  }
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
