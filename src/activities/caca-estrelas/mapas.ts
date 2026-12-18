import { simular, type Direcao, type Mapa, type Passo, type Pos } from './jogo'

// As 18 fases do Caça-Estrelas (Q16, Q60). Tabuleiro 5×5, (0,0) no canto de cima à esquerda.
//
// Modos:
// - imediato  (bloco 1): cada toque numa seta move na hora.
// - programa  (blocos 2 e 3): as setas entram numa fila; ▶ roda tudo.
// - consertar (bloco 4): a fila já vem pronta com UM passo errado; toca no passo e troca a seta.
// - repetir   (bloco 5): poucos espaços na fila; tocar num passo muda o "×2, ×3..." dele.
// - prever    (bloco 6): o programa vem pronto; a criança toca na casa onde acha que o robô vai parar e aperta ▶.

export type Modo = 'imediato' | 'programa' | 'consertar' | 'repetir' | 'prever'

export interface DefFase {
  modo: Modo
  mapa: Mapa
  /** Quantos passos cabem na fila (programa e repetir). */
  limite?: number
  /** Programa inicial: com um erro (consertar) ou o que a criança tem que prever (prever). */
  programa?: Passo[]
}

const p = (dir: Direcao, vezes = 1): Passo => ({ dir, vezes })
const parede = (...xy: [number, number][]) => xy.map(([x, y]) => ({ x, y }))
const LIMITE_PROGRAMA = 10

/** Prever: a resposta (o alvo) sai da própria simulação, para nunca ficar fora de sincronia com o programa. */
function prever(inicio: Pos, paredes: Pos[], programa: Passo[]): DefFase {
  const mapa: Mapa = { tamanho: 5, inicio, alvo: inicio, paredes }
  return { modo: 'prever', programa, mapa: { ...mapa, alvo: simular(mapa, programa).fim } }
}

export const FASES: Partial<Record<number, DefFase>> = {
  // Bloco 1: toque imediato, sem paredes; o caminho cresce e passa a pedir duas direções.
  1: { modo: 'imediato', mapa: { tamanho: 5, inicio: { x: 1, y: 2 }, alvo: { x: 3, y: 2 }, paredes: [] } },
  2: { modo: 'imediato', mapa: { tamanho: 5, inicio: { x: 2, y: 4 }, alvo: { x: 2, y: 0 }, paredes: [] } },
  3: { modo: 'imediato', mapa: { tamanho: 5, inicio: { x: 0, y: 4 }, alvo: { x: 4, y: 1 }, paredes: [] } },

  // Bloco 2: planejar antes de rodar. Mesmos tipos de caminho do bloco 1, para o salto ser só o "planejar".
  4: { modo: 'programa', limite: LIMITE_PROGRAMA, mapa: { tamanho: 5, inicio: { x: 0, y: 2 }, alvo: { x: 3, y: 2 }, paredes: [] } },
  5: { modo: 'programa', limite: LIMITE_PROGRAMA, mapa: { tamanho: 5, inicio: { x: 1, y: 4 }, alvo: { x: 1, y: 1 }, paredes: [] } },
  6: { modo: 'programa', limite: LIMITE_PROGRAMA, mapa: { tamanho: 5, inicio: { x: 0, y: 4 }, alvo: { x: 3, y: 2 }, paredes: [] } },

  // Bloco 3: paredes no meio do caminho.
  7: {
    modo: 'programa',
    limite: LIMITE_PROGRAMA,
    mapa: { tamanho: 5, inicio: { x: 0, y: 2 }, alvo: { x: 4, y: 2 }, paredes: parede([2, 2], [2, 3]) },
  },
  8: {
    modo: 'programa',
    limite: LIMITE_PROGRAMA,
    mapa: { tamanho: 5, inicio: { x: 0, y: 4 }, alvo: { x: 2, y: 0 }, paredes: parede([1, 1], [1, 2], [1, 3], [3, 0], [3, 1]) },
  },
  9: {
    modo: 'programa',
    limite: LIMITE_PROGRAMA,
    mapa: { tamanho: 5, inicio: { x: 0, y: 4 }, alvo: { x: 4, y: 4 }, paredes: parede([1, 4], [1, 3], [3, 4], [3, 3], [2, 1]) },
  },

  // Bloco 4: conserte o programa (um passo errado).
  10: {
    modo: 'consertar',
    mapa: { tamanho: 5, inicio: { x: 0, y: 2 }, alvo: { x: 3, y: 2 }, paredes: [] },
    programa: [p('direita'), p('cima'), p('direita')],
  },
  11: {
    modo: 'consertar',
    mapa: { tamanho: 5, inicio: { x: 1, y: 4 }, alvo: { x: 3, y: 1 }, paredes: [] },
    programa: [p('cima'), p('cima'), p('cima'), p('direita'), p('esquerda')],
  },
  12: {
    modo: 'consertar',
    mapa: { tamanho: 5, inicio: { x: 0, y: 2 }, alvo: { x: 4, y: 2 }, paredes: parede([2, 2], [2, 3]) },
    programa: [p('cima'), p('direita'), p('direita'), p('baixo'), p('direita'), p('baixo')],
  },

  // Bloco 5: repetição. Poucos espaços na fila obrigam a usar o ×.
  13: { modo: 'repetir', limite: 1, mapa: { tamanho: 5, inicio: { x: 0, y: 2 }, alvo: { x: 4, y: 2 }, paredes: [] } },
  14: { modo: 'repetir', limite: 2, mapa: { tamanho: 5, inicio: { x: 0, y: 4 }, alvo: { x: 3, y: 1 }, paredes: [] } },
  15: {
    modo: 'repetir',
    limite: 3,
    mapa: { tamanho: 5, inicio: { x: 0, y: 4 }, alvo: { x: 4, y: 0 }, paredes: parede([0, 1], [1, 1], [2, 1], [3, 1], [4, 3]) },
  },

  // Bloco 6: prever onde o robô vai parar (Q61). Programas fixos, para a turma discutir junto (Q63).
  // 16: setas simples · 17: com × (contar casas) · 18: com × e uma parede que interrompe o programa
  // (quem só soma as setas responde o canto de cima; o robô bate e para no meio).
  16: prever({ x: 0, y: 4 }, [], [p('cima'), p('direita'), p('direita'), p('cima')]),
  17: prever({ x: 0, y: 4 }, [], [p('direita', 2), p('cima', 3), p('direita', 2)]),
  18: prever({ x: 0, y: 4 }, parede([3, 2]), [p('cima', 2), p('direita', 4), p('cima', 2)]),
}
