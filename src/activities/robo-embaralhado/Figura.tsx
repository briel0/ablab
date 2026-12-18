import type { Robo } from '../../robot/model'
import { Robot } from '../../robot/Robot'
import { CENARIOS } from './Cenarios'
import { BLOCOS, type DefFase } from './fases'

// A figura que a criança remonta (Q45, Q50): o robô dela sobre um cenário.
// Coordenadas: cada peça do tabuleiro mede 100×100, então a figura mede (colunas·100)×(linhas·100).
// O tabuleiro desenha a figura inteira em cada peça e mostra só a janela daquela peça.

const TINTA = '#2b2d42'

export function Figura({ def, robo, danca = null }: { def: DefFase; robo: Robo; danca?: number | null }) {
  const W = def.colunas * 100
  const H = def.linhas * 100
  // Robô em pé (5:6), centralizado, com os pés perto do chão. No 2×3 (em pé) a largura limita,
  // e sobra uma faixa nas laterais para o cenário.
  const altura = Math.min(H * 0.78, W * 0.7 * 1.2)
  const Cenario = CENARIOS[def.n]
  const largura = altura / 1.2
  return (
    <g>
      {def.imagem ? (
        <image href={def.imagem} width={W} height={H} preserveAspectRatio="xMidYMid slice" />
      ) : Cenario ? (
        <Cenario />
      ) : (
        <CenarioProvisorio def={def} />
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

// ---------- Cenário provisório das fases 7 a 12, até chegarem as ilustrações (Q50) ----------
// Um tema por tamanho, e um enfeite em cada peça, para nenhuma peça ser só fundo liso.

const TEMAS = [
  { ceu: '#cdeaff', chao: '#8fd19e', enfeite: 'nuvem' },
  { ceu: '#e9f7dc', chao: '#6cc57c', enfeite: 'flor' },
  { ceu: '#3d3f6b', chao: '#5b5e96', enfeite: 'estrela' },
  { ceu: '#1f2033', chao: '#3a3d5c', enfeite: 'planeta' },
] as const

const CORES = ['#e5484d', '#f76b15', '#ffc53d', '#30a46c', '#12a5c9', '#3d63dd', '#8e4ec6', '#d6409f']

function CenarioProvisorio({ def }: { def: DefFase }) {
  const tema = TEMAS[Math.max(0, BLOCOS.indexOf(def.bloco))]
  const W = def.colunas * 100
  const H = def.linhas * 100
  const chaoY = H - Math.min(70, H * 0.22)
  const enfeites = []
  for (let l = 0; l < def.linhas; l++) {
    for (let c = 0; c < def.colunas; c++) {
      const i = l * def.colunas + c
      // Posição dentro da peça que varia de peça para peça, sempre longe das bordas.
      const x = c * 100 + 25 + ((i * 37) % 50)
      const y = l * 100 + 25 + ((i * 53) % 45)
      enfeites.push(<Enfeite key={i} tipo={tema.enfeite} x={x} y={y} cor={CORES[(i * 3 + def.n) % CORES.length]} />)
    }
  }
  return (
    <g>
      <rect width={W} height={H} fill={tema.ceu} />
      <rect y={chaoY} width={W} height={H - chaoY} fill={tema.chao} />
      {enfeites}
    </g>
  )
}

function Enfeite({ tipo, x, y, cor }: { tipo: string; x: number; y: number; cor: string }) {
  const traco = { stroke: TINTA, 'stroke-width': 3, 'stroke-linejoin': 'round' } as const
  switch (tipo) {
    case 'nuvem':
      return (
        <path
          d={`M${x - 18} ${y + 6} a9 9 0 0 1 6 -15 a12 12 0 0 1 22 -2 a9 9 0 0 1 8 17 Z`}
          fill="#fff"
          {...traco}
        />
      )
    case 'flor':
      return (
        <g {...traco}>
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={x + 9 * Math.cos((a * Math.PI) / 180)} cy={y + 9 * Math.sin((a * Math.PI) / 180)} r="6" fill={cor} />
          ))}
          <circle cx={x} cy={y} r="5" fill="#ffc53d" />
        </g>
      )
    case 'estrela':
      return <path d={estrela(x, y, 11, 5)} fill="#ffc53d" {...traco} />
    default:
      return (
        <g {...traco}>
          <circle cx={x} cy={y} r="11" fill={cor} />
          <ellipse cx={x} cy={y} rx="19" ry="5" fill="none" />
        </g>
      )
  }
}

function estrela(cx: number, cy: number, R: number, r: number): string {
  const p: string[] = []
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2
    const raio = i % 2 === 0 ? R : r
    p.push(`${(cx + raio * Math.cos(a)).toFixed(1)} ${(cy + raio * Math.sin(a)).toFixed(1)}`)
  }
  return `M${p.join(' L')} Z`
}
