import { IconeAtividade } from '../art/icones'
import { ATIVIDADES } from '../activities/registry'
import { BLOCOS as BLOCOS_CACA } from '../activities/caca-estrelas/fases'
import { BLOCOS as BLOCOS_EMBARALHADO } from '../activities/robo-embaralhado/fases'
import { TopBar } from '../ui/TopBar'

// Área para pais e professores (Q24, Q36). Sem porta de entrada: só tem texto.
// Se um dia ganhar link externo, compra ou configuração, volta a ter uma porta para adultos.

export function Adult() {
  return (
    <>
      <TopBar voltar="/" />
      <main class="pagina texto">
        <Conteudo />
      </main>
    </>
  )
}

const BLOCOS_POR_ATIVIDADE: Record<string, { id: string; titulo: string; conceito: string; fases: number[] }[]> = {
  'caca-estrelas': BLOCOS_CACA,
  'robo-embaralhado': BLOCOS_EMBARALHADO,
}

function Conteudo() {
  return (
    <article>
      <h1>Para pais e professores</h1>
      <p>
        O <strong>AbLab</strong> reúne atividades de tecnologia para crianças de 6 a 8 anos. Cada atividade se explica
        com imagens e animações, sem depender de leitura, e tem fases que ficam mais difíceis. Todas as fases ficam
        abertas: a criança (ou o professor) pode ir direto para qualquer uma.
      </p>

      <p>
        Cada criança pode montar o próprio robô no lápis ✏️ ao lado dele, na tela inicial. Ele vira o personagem de
        todas as atividades.
      </p>

      <h2>Privacidade</h2>
      <p>
        Não há conta, cadastro nem anúncios. O robô montado e as fases concluídas ficam guardados{' '}
        <strong>só neste aparelho</strong>, no navegador. Para melhorar as atividades, o site pode registrar números
        anônimos, como "a fase 7 foi concluída em 3 tentativas", sem nada que identifique a criança ou o aparelho. As visitas
        são contadas pelo Vercel Web Analytics, sem cookies: página aberta, país e tipo de aparelho e navegador.
      </p>

      <h2>Para não perder o robô e as estrelas</h2>
      <p>
        No iPhone e no iPad, o Safari pode apagar o que um site guardou se ele ficar alguns dias sem ser aberto. Para
        evitar, <strong>instale o AbLab na tela de início</strong>: no Safari, toque em Compartilhar e depois em
        "Adicionar à Tela de Início". Instalado, ele também abre sem internet. No Android, o Chrome oferece "Instalar
        app" no menu.
      </p>

      <h2>O que cada atividade trabalha</h2>
      {ATIVIDADES.map((a) => (
        <section key={a.id}>
          <h3>
            <span class="icone-titulo" aria-hidden="true">
              <IconeAtividade id={a.id} />
            </span>{}
            {a.titulo}
            {!a.ativa && ' (em breve)'}
          </h3>
          <p>{a.objetivo}</p>
          {BLOCOS_POR_ATIVIDADE[a.id] && (
            <ul>
              {BLOCOS_POR_ATIVIDADE[a.id].map((b) => (
                <li key={b.id}>
                  <strong>
                    Fases {b.fases[0]}–{b.fases[b.fases.length - 1]}
                  </strong>{' '}
                  ({b.titulo}): {b.conceito}.
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </article>
  )
}
