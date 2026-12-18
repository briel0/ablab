import { describe, expect, it } from 'vitest'
import { lerRota } from './router'

describe('lerRota', () => {
  it('reconhece as rotas do site', () => {
    expect(lerRota('/')).toEqual({ nome: 'inicio' })
    expect(lerRota('/adulto')).toEqual({ nome: 'adulto' })
    expect(lerRota('/robo')).toEqual({ nome: 'robo' })
    expect(lerRota('/robo/')).toEqual({ nome: 'robo' })
    expect(lerRota('/caca-estrelas')).toEqual({ nome: 'caca-estrelas', fase: null })
    expect(lerRota('/caca-estrelas/4')).toEqual({ nome: 'caca-estrelas', fase: 4 })
    expect(lerRota('/Caca-Estrelas/15')).toEqual({ nome: 'caca-estrelas', fase: 15 })
    expect(lerRota('/robo-embaralhado')).toEqual({ nome: 'robo-embaralhado', fase: null })
    expect(lerRota('/robo-embaralhado/12')).toEqual({ nome: 'robo-embaralhado', fase: 12 })
  })

  it('recusa o que não existe', () => {
    expect(lerRota('/caca-estrelas/0')).toEqual({ nome: 'nao-encontrada' })
    expect(lerRota('/caca-estrelas/04')).toEqual({ nome: 'nao-encontrada' })
    expect(lerRota('/caca-estrelas/abc')).toEqual({ nome: 'nao-encontrada' })
    expect(lerRota('/caca-estrelas/4/x')).toEqual({ nome: 'nao-encontrada' })
    expect(lerRota('/robo/4')).toEqual({ nome: 'nao-encontrada' })
    expect(lerRota('/robo-embaralhado/0')).toEqual({ nome: 'nao-encontrada' })
    expect(lerRota('/robo-embaralhado/x')).toEqual({ nome: 'nao-encontrada' })
    expect(lerRota('/xyz')).toEqual({ nome: 'nao-encontrada' })
  })
})
