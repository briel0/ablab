import type { Robo } from '../../robot/model'
import { Robot } from '../../robot/Robot'
import { sfx } from '../../sound'
import { CENARIOS } from './Cenarios'
import type { DefFase } from './fases'
import { FIGURAS } from './Figuras'

// A figura que a criança remonta (Q45, Q54, Q55).
// Coordenadas: cada peça do tabuleiro mede 100×100, então a figura mede (colunas·100)×(linhas·100).
// O tabuleiro desenha a figura inteira em cada peça e mostra só a janela daquela peça.
//
// `vez` conta os toques na figura montada (Q53): a cada um a animação recomeça. `pulsar` marca o
// elemento que convida ao toque, antes do primeiro.

interface Props {
  def: DefFase
  robo: Robo
  vez?: number
  pulsar?: boolean
}

export function Figura({ def, robo, vez = 0, pulsar = false }: Props) {
  const nova = FIGURAS[def.figura]
  if (nova) {
    const { Desenho } = nova
    return <Desenho vez={vez} pulsar={pulsar} robo={robo} />
  }
  return <RoboNoCenario def={def} robo={robo} vez={vez} pulsar={pulsar} />
}

/** O som do toque na figura montada: o da figura, ou o jeito do robô. */
export function somAtivar(def: DefFase, robo: Robo): void {
  const nova = FIGURAS[def.figura]
  if (nova) nova.som()
  else sfx.jeito(robo.jeito)
}

/** Fases 1, 4, 7 e 10 (Q54), e as figuras novas que ainda não ficaram prontas. */
function RoboNoCenario({ def, robo, vez, pulsar }: { def: DefFase; robo: Robo; vez: number; pulsar: boolean }) {
  const W = def.colunas * 100
  const H = def.linhas * 100
  // Robô em pé (5:6), centralizado, com os pés perto do chão. No 2×3 (em pé) a largura limita,
  // e sobra uma faixa nas laterais para o cenário. Nas ilustrações os enfeites ficam mais perto do
  // miolo, então o robô encolhe um pouco para não encostar neles.
  const altura = Math.min(H * (def.imagem ? 0.7 : 0.78), W * 0.7 * 1.2)
  const largura = altura / 1.2
  const Cenario = CENARIOS[def.n]
  return (
    <g>
      {def.imagem ? (
        <image href={def.imagem} width={W} height={H} preserveAspectRatio="xMidYMid slice" />
      ) : (
        Cenario && <Cenario />
      )}
      <Robot
        key={vez}
        robo={robo}
        danca={vez > 0 ? robo.jeito : null}
        class={pulsar ? 'pulsa' : ''}
        rotulo=""
        caixa={{ x: (W - largura) / 2, y: H - altura - H * 0.05, largura, altura }}
      />
    </g>
  )
}
