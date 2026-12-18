import { afterEach, describe, expect, it, vi } from 'vitest'
import { juntarProgresso } from './progress'

describe('juntarProgresso', () => {
  it('une as fases das duas pontas, sem repetir e em ordem', () => {
    expect(juntarProgresso({ a: [1, 3] }, { a: [2, 3], b: [5] })).toEqual({ a: [1, 2, 3], b: [5] })
  })
})

describe('várias abas (links de fase colados no chat do Zoom)', () => {
  // Um localStorage em memória, compartilhado pelas "abas"; cada aba é uma cópia nova do módulo.
  const dados = new Map<string, string>()
  const armazenamento = {
    getItem: (k: string) => dados.get(k) ?? null,
    setItem: (k: string, v: string) => void dados.set(k, v),
    removeItem: (k: string) => void dados.delete(k),
  }
  const abrirAba = async () => {
    vi.resetModules()
    return import('./progress')
  }

  afterEach(() => {
    vi.unstubAllGlobals()
    dados.clear()
  })

  it('a fase concluída numa aba não some quando a outra conclui outra fase', async () => {
    vi.stubGlobal('localStorage', armazenamento)
    const abaA = await abrirAba()
    const abaB = await abrirAba() // as duas abriram antes de qualquer fase concluída
    abaA.concluir('caca-estrelas', 1)
    abaB.concluir('caca-estrelas', 2)
    const terceira = await abrirAba()
    expect(terceira.progresso.value).toEqual({ 'caca-estrelas': [1, 2] })
  })
})
