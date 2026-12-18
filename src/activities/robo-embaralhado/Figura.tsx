import type { Robo } from '../../robot/model'
import { Robot } from '../../robot/Robot'
import { CENARIOS } from './Cenarios'
import type { DefFase } from './fases'

// A figura que a criança remonta (Q45, Q50): o robô dela sobre um cenário
// (SVG nas fases 1 a 6, ilustração do GPT nas fases 7 a 12).
// Coordenadas: cada peça do tabuleiro mede 100×100, então a figura mede (colunas·100)×(linhas·100).
// O tabuleiro desenha a figura inteira em cada peça e mostra só a janela daquela peça.

export function Figura({ def, robo, danca = null }: { def: DefFase; robo: Robo; danca?: number | null }) {
  const W = def.colunas * 100
  const H = def.linhas * 100
  // Robô em pé (5:6), centralizado, com os pés perto do chão. No 2×3 (em pé) a largura limita,
  // e sobra uma faixa nas laterais para o cenário. Nas ilustrações (fases 7 a 12) os enfeites
  // ficam mais perto do miolo, então o robô encolhe um pouco para não encostar neles.
  const altura = Math.min(H * (def.imagem ? 0.7 : 0.78), W * 0.7 * 1.2)
  const Cenario = CENARIOS[def.n]
  const largura = altura / 1.2
  return (
    <g>
      {def.imagem ? (
        <image href={def.imagem} width={W} height={H} preserveAspectRatio="xMidYMid slice" />
      ) : (
        Cenario && <Cenario />
      )}
      <Robot
        robo={robo}
        danca={danca}
        rotulo=""
        caixa={{ x: (W - largura) / 2, y: H - altura - H * 0.05, largura, altura }}
      />
    </g>
  )
}
