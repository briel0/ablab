import { describe, expect, it } from 'vitest'
import { parseRobo, ROBO_PADRAO } from './model'
import { parseProgresso } from '../progress'

describe('parseRobo', () => {
  it('aceita um robô válido e devolve uma cópia', () => {
    const r = parseRobo(JSON.parse(JSON.stringify(ROBO_PADRAO)))
    expect(r).toEqual(ROBO_PADRAO)
    expect(r).not.toBe(ROBO_PADRAO)
  })

  it('descarta campos extras', () => {
    const bruto = { ...ROBO_PADRAO, nome: 'x', pecas: { ...ROBO_PADRAO.pecas, chapeu: 2 } }
    expect(parseRobo(bruto)).toEqual(ROBO_PADRAO)
  })

  it('recusa dado inválido em vez de quebrar', () => {
    expect(parseRobo(null)).toBeNull()
    expect(parseRobo('robo')).toBeNull()
    expect(parseRobo({ ...ROBO_PADRAO, jeito: 9 })).toBeNull()
    expect(parseRobo({ ...ROBO_PADRAO, pecas: { ...ROBO_PADRAO.pecas, cabeca: 4 } })).toBeNull()
    expect(parseRobo({ ...ROBO_PADRAO, cores: { ...ROBO_PADRAO.cores, olhos: 1.5 } })).toBeNull()
    const { olhos: _, ...semOlhos } = ROBO_PADRAO.pecas
    expect(parseRobo({ ...ROBO_PADRAO, pecas: semOlhos })).toBeNull()
  })
})

describe('parseProgresso', () => {
  it('limpa, ordena e remove repetidos', () => {
    expect(parseProgresso({ robo: [3, 1, 3, 0, 'a', 2.5, 2] })).toEqual({ robo: [1, 2, 3] })
  })
  it('recusa formato errado', () => {
    expect(parseProgresso([1, 2])).toBeNull()
    expect(parseProgresso(null)).toBeNull()
  })
})
