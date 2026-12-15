import type { Mapa } from './jogo'

// Mapas das fases. Tabuleiro 5×5, (0,0) no canto de cima à esquerda.
// Bloco 1 (toque imediato): sem paredes; o caminho vai ficando mais longo
// e passa a pedir duas direções. Paredes são assunto do bloco 3.

export const MAPAS: Partial<Record<number, Mapa>> = {
  // 1: duas casas para a direita
  1: { tamanho: 5, inicio: { x: 1, y: 2 }, alvo: { x: 3, y: 2 }, paredes: [] },
  // 2: subir até o topo
  2: { tamanho: 5, inicio: { x: 2, y: 4 }, alvo: { x: 2, y: 0 }, paredes: [] },
  // 3: andar e virar (direita + cima)
  3: { tamanho: 5, inicio: { x: 0, y: 4 }, alvo: { x: 4, y: 1 }, paredes: [] },
}
