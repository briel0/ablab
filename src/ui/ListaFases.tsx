import { Estrela, IconeAtividade, IconeBloco } from '../art/icones'
import { concluida } from '../progress'
import { t } from '../strings'
import { TopBar } from './TopBar'

// Tela de escolha de fases de uma atividade (Q42): cabeçalho próprio com o mesmo ícone do card
// que a criança tocou no início e quantas estrelas ela já pegou. Só a quantidade: "4/15" é fração
// e mostra o que falta. Sem o robô, que cortava ao rolar e empurrava as fases.

interface Props {
  /** Id no catálogo; também é a rota (/id) e a chave do progresso. */
  atividade: string
  titulo: string
  legenda: string
  blocos: { id: string; titulo: string; fases: number[] }[]
}

export function ListaFases({ atividade, titulo, legenda, blocos }: Props) {
  const fases = blocos.flatMap((b) => b.fases)
  const estrelas = fases.filter((n) => concluida(atividade, n)).length
  // Sugestão para quem não lê: a primeira fase sem estrela pulsa. As outras continuam abertas (Q5).
  const proxima = fases.find((n) => !concluida(atividade, n))
  return (
    <>
      <TopBar voltar="/">
        <div class="cabecalho-atividade">
          <h1>
            <span class="cabecalho-icone" aria-hidden="true">
              <IconeAtividade id={atividade} />
            </span>
            {titulo}
          </h1>
          {estrelas > 0 && (
            <p class="contador">
              <Estrela />
              <span aria-hidden="true">{estrelas}</span>
              <span class="sr">{t.estrelas(estrelas)}</span>
            </p>
          )}
        </div>
      </TopBar>
      <main class="pagina">
        <p class="legenda">{legenda}</p>
        <ol class="blocos">
          {blocos.map((b) => (
            <li key={b.id} class="bloco">
              <span class="bloco-icone" aria-hidden="true">
                <IconeBloco id={b.id} />
              </span>
              <span class="sr">{b.titulo}</span>
              <ol class="fases">
                {b.fases.map((n) => {
                  const feita = concluida(atividade, n)
                  return (
                    <li key={n}>
                      <a
                        class={`fase ${feita ? 'feita' : n === proxima ? 'proxima' : ''}`}
                        href={`/${atividade}/${n}`}
                        aria-label={feita ? t.faseFeita(n) : t.fase(n)}
                      >
                        {n}
                        {feita && <Estrela classe="estrela" />}
                      </a>
                    </li>
                  )
                })}
              </ol>
            </li>
          ))}
        </ol>
      </main>
    </>
  )
}
