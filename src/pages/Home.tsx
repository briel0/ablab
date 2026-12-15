import { IconeAtividade } from '../art/icones'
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
        {/* Q38: o robô gruda abaixo da barra do topo e fica sempre inteiro enquanto os cards rolam. */}
        <div class="mascote-area">
          <div class="mascote-caixa">
            <button type="button" class="mascote" onClick={comemorar} aria-label="Fazer o robô comemorar">
              <Robot robo={robo.value} danca={danca} class={danca === null ? 'flutua' : ''} rotulo="Seu robô" />
            </button>
            <a class="editar-robo" href="/robo" aria-label={t.editarRobo}>
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <path d="M18 82 L24 60 L66 18 L82 34 L40 76 Z" fill="#ffc53d" stroke="#2b2d42" stroke-width="6" stroke-linejoin="round" />
                <path d="M58 26 L74 42" stroke="#2b2d42" stroke-width="6" />
                <path d="M18 82 L24 60 L40 76 Z" fill="#f7d9b5" stroke="#2b2d42" stroke-width="6" stroke-linejoin="round" />
                <path d="M18 82 L21 71 L29 79 Z" fill="#2b2d42" />
              </svg>
            </a>
          </div>
        </div>
        <ul class="catalogo">
          {ATIVIDADES.map((a) => (
            <li key={a.id}>
              {a.ativa ? (
                <a class="card" href={`/${a.id}`} style={{ '--cor': a.cor }}>
                  <span class="card-icone" aria-hidden="true">
                    <IconeAtividade id={a.id} />
                  </span>
                  <span class="card-titulo">{a.titulo}</span>
                </a>
              ) : (
                <div class="card em-breve" style={{ '--cor': a.cor }} aria-disabled="true">
                  <span class="card-icone" aria-hidden="true">
                    <IconeAtividade id={a.id} />
                  </span>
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
