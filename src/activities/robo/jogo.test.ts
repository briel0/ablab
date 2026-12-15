import { describe, expect, it } from 'vitest'
import { mover, proximoPasso, type Mapa } from './jogo'
import { MAPAS } from './mapas'
import { TOTAL_FASES } from './fases'

const mapa: Mapa = { tamanho: 3, inicio: { x: 0, y: 0 }, alvo: { x: 2, y: 0 }, paredes: [{ x: 1, y: 0 }] }

describe('mover', () => {
  it('anda para uma casa livre', () => {
    expect(mover(mapa, { x: 0, y: 0 }, 'baixo')).toEqual({ pos: { x: 0, y: 1 }, bateu: false })
  })
  it('bate na borda e fica parado', () => {
    expect(mover(mapa, { x: 0, y: 0 }, 'cima')).toEqual({ pos: { x: 0, y: 0 }, bateu: true })
    expect(mover(mapa, { x: 0, y: 0 }, 'esquerda')).toEqual({ pos: { x: 0, y: 0 }, bateu: true })
  })
  it('bate na parede e fica parado', () => {
    expect(mover(mapa, { x: 0, y: 0 }, 'direita')).toEqual({ pos: { x: 0, y: 0 }, bateu: true })
  })
})

describe('proximoPasso', () => {
  it('contorna a parede pelo caminho mais curto', () => {
    expect(proximoPasso(mapa, { x: 0, y: 0 })).toBe('baixo')
    expect(proximoPasso(mapa, { x: 2, y: 1 })).toBe('cima')
  })
  it('não sugere nada quando já chegou', () => {
    expect(proximoPasso(mapa, { x: 2, y: 0 })).toBeNull()
  })
})

describe('mapas', () => {
  it('toda fase definida existe, começa e termina em casa livre e tem caminho', () => {
    for (const [n, m] of Object.entries(MAPAS)) {
      expect(Number(n)).toBeLessThanOrEqual(TOTAL_FASES)
      expect(proximoPasso(m!, m!.inicio), `fase ${n}`).not.toBeNull()
    }
  })
})
