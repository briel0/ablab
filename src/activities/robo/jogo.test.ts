import { describe, expect, it } from 'vitest'
import { executar, MAX_VEZES, mover, PASSO, proximoPasso, type Direcao, type Mapa, type Passo } from './jogo'
import { FASES } from './mapas'
import { TOTAL_FASES } from './fases'

const mapa: Mapa = { tamanho: 3, inicio: { x: 0, y: 0 }, alvo: { x: 2, y: 0 }, paredes: [{ x: 1, y: 0 }] }
const p = (dir: Direcao, vezes = 1): Passo => ({ dir, vezes })
const DIRS = Object.keys(PASSO) as Direcao[]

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

describe('executar', () => {
  it('chega na estrela', () => {
    const r = executar(mapa, [p('baixo'), p('direita', 2), p('cima')])
    expect(r.resultado).toBe('chegou')
    expect(r.quadros.map((q) => q.passo)).toEqual([0, 1, 1, 2])
  })
  it('para no primeiro choque', () => {
    const r = executar(mapa, [p('direita'), p('baixo')])
    expect(r.resultado).toBe('bateu')
    expect(r.quadros).toEqual([{ pos: { x: 0, y: 0 }, passo: 0, bateu: true }])
  })
  it('termina fora da estrela', () => {
    expect(executar(mapa, [p('baixo')]).resultado).toBe('parou')
    expect(executar(mapa, []).resultado).toBe('parou')
  })
  it('vence assim que toca a estrela, mesmo com passos sobrando', () => {
    const r = executar(mapa, [p('baixo'), p('direita', 2), p('cima'), p('esquerda')])
    expect(r.resultado).toBe('chegou')
    expect(r.quadros).toHaveLength(4)
  })
})

// Procura um programa de até `limite` passos (com repetição até MAX_VEZES) que chegue na estrela.
function temSolucao(m: Mapa, limite: number, comRepeticao: boolean): boolean {
  const opcoes: Passo[] = DIRS.flatMap((dir) => (comRepeticao ? [1, 2, 3, 4, 5].map((v) => p(dir, v)) : [p(dir)]))
  const busca = (prog: Passo[]): boolean => {
    const r = executar(m, prog)
    if (r.resultado === 'chegou') return true
    if (r.resultado === 'bateu' || prog.length >= limite) return false
    return opcoes.some((o) => busca([...prog, o]))
  }
  return busca([])
}

describe('fases', () => {
  it('as 15 fases existem', () => {
    for (let n = 1; n <= TOTAL_FASES; n++) expect(FASES[n], `fase ${n}`).toBeDefined()
  })

  it('cada fase tem solução dentro das regras do seu modo', () => {
    for (const [n, f] of Object.entries(FASES)) {
      const def = f!
      const nome = `fase ${n}`
      if (def.modo === 'imediato') {
        expect(proximoPasso(def.mapa, def.mapa.inicio), nome).not.toBeNull()
      } else if (def.modo === 'programa') {
        expect(proximoPasso(def.mapa, def.mapa.inicio), nome).not.toBeNull()
        expect(temSolucao(def.mapa, def.limite!, false), nome).toBe(true)
      } else if (def.modo === 'repetir') {
        expect(temSolucao(def.mapa, def.limite!, true), nome).toBe(true)
        // e não dá para resolver sem o ×: o limite obriga a repetição
        expect(temSolucao(def.mapa, def.limite!, false), nome).toBe(false)
      } else {
        // consertar: o programa dado falha, e trocar UMA seta resolve
        const prog = def.programa!
        expect(executar(def.mapa, prog).resultado, nome).not.toBe('chegou')
        const consertos = prog.flatMap((_, i) =>
          DIRS.filter((d) => d !== prog[i].dir).map((d) => prog.map((q, j) => (j === i ? { ...q, dir: d } : q))),
        )
        expect(consertos.some((c) => executar(def.mapa, c).resultado === 'chegou'), nome).toBe(true)
      }
    }
  })

  it('repetições cabem no limite do ×', () => {
    expect(MAX_VEZES).toBe(5)
  })
})
