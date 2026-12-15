import { describe, expect, it } from 'vitest'
import { CATEGORIAS, OPCOES, parseRobo, ROBO_PADRAO, SEM_ACESSORIO } from './model'
import { PECAS } from '../art/robot/parts'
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
    expect(parseRobo({ ...ROBO_PADRAO, pecas: { ...ROBO_PADRAO.pecas, cabeca: 6 } })).toBeNull()
    expect(parseRobo({ ...ROBO_PADRAO, cores: { ...ROBO_PADRAO.cores, olhos: 1.5 } })).toBeNull()
    const { olhos: _, ...semOlhos } = ROBO_PADRAO.pecas
    expect(parseRobo({ ...ROBO_PADRAO, pecas: semOlhos })).toBeNull()
  })
})

describe('compatibilidade', () => {
  it('robô salvo antes do acessório existir continua valendo, sem acessório', () => {
    const { acessorio: _p, ...pecas } = ROBO_PADRAO.pecas
    const { acessorio: _c, ...cores } = ROBO_PADRAO.cores
    const antigo = { pecas: { ...pecas, cabeca: 2 }, cores, jeito: 1 }
    const r = parseRobo(antigo)
    expect(r?.pecas.acessorio).toBe(SEM_ACESSORIO)
    expect(r?.pecas.cabeca).toBe(2)
  })
})

describe('arte', () => {
  it('cada categoria tem exatamente o número de desenhos declarado', () => {
    for (const c of CATEGORIAS) expect(PECAS[c].length, c).toBe(OPCOES[c])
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
