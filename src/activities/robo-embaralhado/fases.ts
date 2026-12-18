import type { Tamanho } from './jogo'

// Progressão do Robô Embaralhado (Q44, Q48): 4 tamanhos × 3 fases. A cada tamanho novo a distância
// volta um pouco para trás, para a criança se acostumar com o tabuleiro maior.
// Depois, o bloco 5 (Q64–66): o truque do robô, uma função pronta (★) que gira um canto.
// As distâncias são exatas (o embaralhador confere) e são hipótese a calibrar em aula.

/** tocar: só o toque na peça vizinha do buraco (Q46). truque: o toque e o botão ★ (Q65). */
export type Modo = 'tocar' | 'truque'

export interface Bloco {
  id: string
  titulo: string
  /** Para a área de adultos. */
  conceito: string
  modo: Modo
  fases: number[]
  /** Tamanho de cada fase do bloco, na mesma ordem de `fases`. */
  tamanhos: Tamanho[]
  /**
   * Na mesma ordem de `fases`. tocar: distância exata até a solução (Q48).
   * truque: até quantos movimentos o buraco sai do canto (Q66; 0 = fica no canto).
   */
  distancias: number[]
}

const tres = (colunas: number, linhas: number): Tamanho[] => Array.from({ length: 3 }, () => ({ colunas, linhas }))

export const BLOCOS: Bloco[] = [
  {
    id: 'grade-2x2',
    titulo: 'Quatro pedaços',
    conceito: 'A regra do jogo: só anda a peça que está ao lado do buraco. Figuras: o robô, um foguete que decola e uma semente que vira flor',
    modo: 'tocar',
    tamanhos: tres(2, 2),
    fases: [1, 2, 3],
    distancias: [1, 2, 3],
  },
  {
    id: 'grade-2x3',
    titulo: 'Seis pedaços',
    conceito: 'Planejar alguns passos: às vezes é preciso tirar uma peça do lugar para arrumar outra. Figuras: o robô, a torradeira por dentro e as tocas do fundo do mar',
    modo: 'tocar',
    tamanhos: tres(2, 3),
    fases: [4, 5, 6],
    distancias: [3, 5, 8],
  },
  {
    id: 'grade-3x3',
    titulo: 'Nove pedaços',
    conceito: 'O clássico 8-puzzle: dividir o problema e arrumar uma parte de cada vez. Figuras: o robô, uma máquina de reação em cadeia (causa e efeito) e um ovo de dinossauro',
    modo: 'tocar',
    tamanhos: tres(3, 3),
    fases: [7, 8, 9],
    distancias: [4, 8, 12],
  },
  {
    id: 'grade-4x4',
    titulo: 'Dezesseis pedaços',
    conceito: 'O 15-puzzle, como desafio: persistência e estratégia com muitas peças. Figuras: o robô, a casa por dentro (um interruptor, vários circuitos) e o raio-X do robô da criança',
    modo: 'tocar',
    tamanhos: tres(4, 4),
    fases: [10, 11, 12],
    distancias: [6, 10, 15],
  },
  {
    id: 'truque',
    titulo: 'O truque do robô',
    conceito:
      'Usar uma função pronta: o botão ★ guarda uma volta do robô (↑ ← ↓ →) que gira as 3 peças de um canto. Na última fase é preciso levar o robô ao canto antes de chamar o truque: a mesma função dá resultados diferentes dependendo de onde é usada',
    modo: 'truque',
    fases: [13, 14, 15],
    tamanhos: [
      { colunas: 2, linhas: 2 },
      { colunas: 3, linhas: 3 },
      { colunas: 3, linhas: 3 },
    ],
    distancias: [0, 0, 2],
  },
]

export const TOTAL_FASES = BLOCOS.reduce((n, b) => n + b.fases.length, 0)

export interface DefFase extends Tamanho {
  n: number
  bloco: Bloco
  modo: Modo
  distancia: number
  /** Q54, Q55: o que a criança remonta. 'robo' é o robô dela sobre o cenário da fase. */
  figura: string
  /** Fundo gerado no GPT para as fases do robô 7 e 10 (Q50, Q56), em public/. */
  imagem?: string
}

/**
 * Q55: as figuras que funcionam ao toque. As fases que não estão aqui são do robô (1, 4, 7, 10).
 * Q69: o bloco 5 reaproveita figuras sem o robô, para não confundir com o robozinho que anda.
 */
const FIGURAS: Record<number, string> = {
  2: 'foguete',
  3: 'semente',
  5: 'torradeira',
  6: 'fundo-do-mar',
  8: 'maquina',
  9: 'ninho',
  11: 'casa',
  12: 'raio-x',
  13: 'foguete',
  14: 'maquina',
  15: 'ninho',
}

/** Fundos do robô gerados no GPT (17/12/2026), em WebP. As outras ilustrações saíram para arte/ (Q56). */
const IMAGENS: Record<number, string> = Object.fromEntries([10].map((n) => [n, `/robo-embaralhado/fase-${n}.webp`]))

export function fase(n: number): DefFase | null {
  for (const bloco of BLOCOS) {
    const i = bloco.fases.indexOf(n)
    if (i >= 0) {
      const { colunas, linhas } = bloco.tamanhos[i]
      return { n, bloco, modo: bloco.modo, colunas, linhas, distancia: bloco.distancias[i], figura: FIGURAS[n] ?? 'robo', imagem: IMAGENS[n] }
    }
  }
  return null
}
