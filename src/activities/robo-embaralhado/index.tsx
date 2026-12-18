import { t } from '../../strings'
import { ListaFases } from '../../ui/ListaFases'
import { TopBar } from '../../ui/TopBar'
import { Fase } from './Fase'
import { BLOCOS, fase } from './fases'

// Atividade "Robô Embaralhado" (Q43): o quebra-cabeça deslizante com a figura do robô da criança.
// Carregada sob demanda (Q7): nada disto entra no pacote da tela inicial.

export default function AtividadeRoboEmbaralhado({ fase: n }: { fase: number | null }) {
  if (n === null) {
    return <ListaFases atividade="robo-embaralhado" titulo={t.roboEmbaralhado.titulo} legenda={t.roboEmbaralhado.legenda} blocos={BLOCOS} />
  }
  const def = fase(n)
  return (
    <>
      <TopBar voltar="/robo-embaralhado" />
      {def ? (
        <Fase key={n} def={def} />
      ) : (
        <main class="pagina">
          <p class="legenda">Essa fase não existe.</p>
        </main>
      )}
    </>
  )
}
