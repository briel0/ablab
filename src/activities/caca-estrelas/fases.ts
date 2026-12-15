// Progressão das setas (Q16): 5 blocos de conceito, 3 fases cada, todas abertas.
// Ordem baseada no Code.org Course A (sequência → depuração → repetição).
// O bloco "Toque e ande" é uma hipótese nossa (rampa para os de 6 anos), a observar em aula.

export interface Bloco {
  id: string
  icone: string
  titulo: string
  /** Para a área de adultos. */
  conceito: string
  fases: number[]
}

export const BLOCOS: Bloco[] = [
  { id: 'tocar', icone: '👆', titulo: 'Toque e ande', conceito: 'O que cada seta faz (cada toque move na hora)', fases: [1, 2, 3] },
  { id: 'planejar', icone: '▶️', titulo: 'Planeje e aperte play', conceito: 'Sequência: montar o programa inteiro antes de executar', fases: [4, 5, 6] },
  { id: 'desviar', icone: '🧱', titulo: 'Desvie das paredes', conceito: 'Planejar rotas com obstáculos e curvas', fases: [7, 8, 9] },
  { id: 'consertar', icone: '🔧', titulo: 'Conserte o programa', conceito: 'Depuração: achar e trocar o passo errado', fases: [10, 11, 12] },
  { id: 'repetir', icone: '🔁', titulo: 'Repita!', conceito: 'Repetição: um bloco "×3" no lugar de três setas iguais', fases: [13, 14, 15] },
]

export const TOTAL_FASES = BLOCOS.reduce((n, b) => n + b.fases.length, 0)
