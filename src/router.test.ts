import { describe, expect, it } from 'vitest'
import { lerRota } from './router'

describe('lerRota', () => {
  it('reconhece as rotas do site', () => {
    expect(lerRota('/')).toEqual({ nome: 'inicio' })
    expect(lerRota('/adulto')).toEqual({ nome: 'adulto' })
    expect(lerRota('/robo')).toEqual({ nome: 'robo' })
    expect(lerRota('/robo/')).toEqual({ nome: 'robo' })
    expect(lerRota('/setas')).toEqual({ nome: 'setas', fase: null })
    expect(lerRota('/setas/4')).toEqual({ nome: 'setas', fase: 4 })
    expect(lerRota('/Setas/15')).toEqual({ nome: 'setas', fase: 15 })
  })

  it('recusa o que não existe', () => {
    expect(lerRota('/setas/0')).toEqual({ nome: 'nao-encontrada' })
    expect(lerRota('/setas/04')).toEqual({ nome: 'nao-encontrada' })
    expect(lerRota('/setas/abc')).toEqual({ nome: 'nao-encontrada' })
    expect(lerRota('/setas/4/x')).toEqual({ nome: 'nao-encontrada' })
    expect(lerRota('/robo/4')).toEqual({ nome: 'nao-encontrada' })
    expect(lerRota('/xyz')).toEqual({ nome: 'nao-encontrada' })
  })
})
