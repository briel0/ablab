import { describe, expect, it } from 'vitest'
import { lerRota } from './router'

describe('lerRota', () => {
  it('reconhece as rotas do site', () => {
    expect(lerRota('/')).toEqual({ nome: 'inicio' })
    expect(lerRota('/adulto')).toEqual({ nome: 'adulto' })
    expect(lerRota('/robo')).toEqual({ nome: 'robo' })
    expect(lerRota('/robo/')).toEqual({ nome: 'robo' })
    expect(lerRota('/robo/montar')).toEqual({ nome: 'robo-montar' })
    expect(lerRota('/robo/4')).toEqual({ nome: 'robo-fase', fase: 4 })
    expect(lerRota('/Robo/15')).toEqual({ nome: 'robo-fase', fase: 15 })
  })

  it('recusa o que não existe', () => {
    expect(lerRota('/robo/0')).toEqual({ nome: 'nao-encontrada' })
    expect(lerRota('/robo/04')).toEqual({ nome: 'nao-encontrada' })
    expect(lerRota('/robo/abc')).toEqual({ nome: 'nao-encontrada' })
    expect(lerRota('/robo/4/x')).toEqual({ nome: 'nao-encontrada' })
    expect(lerRota('/xyz')).toEqual({ nome: 'nao-encontrada' })
  })
})
