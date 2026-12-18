import type { Tamanho } from './jogo'

// Progressão do Robô Embaralhado (Q44, Q48): 4 tamanhos × 3 fases. A cada tamanho novo a distância
// volta um pouco para trás, para a criança se acostumar com o tabuleiro maior.
// As distâncias são exatas (o embaralhador confere) e são hipótese a calibrar em aula.

export interface Bloco extends Tamanho {
  id: string
  titulo: string
  /** Para a área de adultos. */
  conceito: string
  fases: number[]
  /** Distância até a solução de cada fase do bloco, na mesma ordem de `fases`. */
  distancias: number[]
}

export const BLOCOS: Bloco[] = [
  {
    id: 'grade-2x2',
    titulo: 'Quatro pedaços',
    conceito: 'A regra do jogo: só anda a peça que está ao lado do buraco',
    colunas: 2,
    linhas: 2,
    fases: [1, 2, 3],
    distancias: [1, 2, 3],
  },
  {
    id: 'grade-2x3',
    titulo: 'Seis pedaços',
    conceito: 'Planejar alguns passos: às vezes é preciso tirar uma peça do lugar para arrumar outra',
    colunas: 2,
    linhas: 3,
    fases: [4, 5, 6],
    distancias: [3, 5, 8],
  },
  {
    id: 'grade-3x3',
    titulo: 'Nove pedaços',
    conceito: 'O clássico 8-puzzle: dividir o problema e arrumar uma parte de cada vez',
    colunas: 3,
    linhas: 3,
    fases: [7, 8, 9],
    distancias: [4, 8, 12],
  },
  {
    id: 'grade-4x4',
    titulo: 'Dezesseis pedaços',
    conceito: 'O 15-puzzle, como desafio: persistência e estratégia com muitas peças',
    colunas: 4,
    linhas: 4,
    fases: [10, 11, 12],
    distancias: [6, 10, 15],
  },
]

export const TOTAL_FASES = BLOCOS.reduce((n, b) => n + b.fases.length, 0)

export interface DefFase extends Tamanho {
  n: number
  bloco: Bloco
  distancia: number
  /** Cenário gerado no GPT para as fases 7 a 12 (Q50), em public/. Sem ele, entra o cenário provisório. */
  imagem?: string
}

/** Ilustrações das fases 7 a 12, geradas no GPT (17/12/2026) e convertidas para WebP. */
const IMAGENS: Record<number, string> = Object.fromEntries(
  [7, 8, 9, 10, 11, 12].map((n) => [n, `/robo-embaralhado/fase-${n}.webp`]),
)

export function fase(n: number): DefFase | null {
  for (const bloco of BLOCOS) {
    const i = bloco.fases.indexOf(n)
    if (i >= 0) {
      return { n, bloco, colunas: bloco.colunas, linhas: bloco.linhas, distancia: bloco.distancias[i], imagem: IMAGENS[n] }
    }
  }
  return null
}
