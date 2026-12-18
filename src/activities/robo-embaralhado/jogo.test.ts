import { describe, expect, it } from 'vitest'
import { CENARIOS } from './Cenarios'
import { BLOCOS, fase, TOTAL_FASES } from './fases'
import { FIGURAS } from './Figuras'
import { distancia, embaralhar, estaMontado, montado, mover, podeMover, posBuraco, type Estado, type Tamanho } from './jogo'

/** Ilustrações que existem em public/ (o Vite lista os arquivos sem precisar do fs do Node). */
const ARQUIVOS = Object.keys(import.meta.glob('/public/robo-embaralhado/*.webp'))

/** Gerador pseudoaleatório com semente, para os testes serem repetíveis. */
function semente(s: number): () => number {
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 2 ** 32
  }
}

/** Distâncias de todos os estados alcançáveis, por busca em largura a partir do montado. */
function bfs(t: Tamanho): Map<string, number> {
  const inicio = montado(t)
  const dist = new Map([[inicio.join(','), 0]])
  const fila: Estado[] = [inicio]
  for (let i = 0; i < fila.length; i++) {
    const e = fila[i]
    const d = dist.get(e.join(','))!
    for (let pos = 0; pos < e.length; pos++) {
      const prox = mover(t, e, pos)
      if (prox && !dist.has(prox.join(','))) {
        dist.set(prox.join(','), d + 1)
        fila.push(prox)
      }
    }
  }
  return dist
}

describe('movimento', () => {
  const t = { colunas: 3, linhas: 3 }

  it('começa montado, com o buraco no canto inferior direito', () => {
    const e = montado(t)
    expect(estaMontado(e)).toBe(true)
    expect(posBuraco(e)).toBe(8)
  })

  it('só anda a peça vizinha do buraco', () => {
    const e = montado(t)
    expect(podeMover(t, e, 5)).toBe(true)
    expect(podeMover(t, e, 7)).toBe(true)
    expect(podeMover(t, e, 4)).toBe(false)
    expect(podeMover(t, e, 6)).toBe(false)
    expect(mover(t, e, 0)).toBeNull()
  })

  it('não atravessa a borda entre linhas', () => {
    // buraco na posição 3 (começo da 2ª linha): a posição 2 (fim da 1ª) não é vizinha
    const e = [0, 1, 2, 8, 3, 4, 5, 6, 7]
    expect(podeMover(t, e, 2)).toBe(false)
    expect(podeMover(t, e, 4)).toBe(true)
  })

  it('desliza a peça para o buraco e volta', () => {
    const e = montado(t)
    const um = mover(t, e, 7)!
    expect(posBuraco(um)).toBe(7)
    expect(um[8]).toBe(7)
    expect(estaMontado(um)).toBe(false)
    expect(estaMontado(mover(t, um, 8)!)).toBe(true)
  })
})

describe('distancia', () => {
  it.each([
    [2, 2],
    [2, 3],
  ])('bate com a busca em largura em todos os estados do %i×%i', (colunas, linhas) => {
    const t = { colunas, linhas }
    for (const [chave, d] of bfs(t)) {
      expect(distancia(t, chave.split(',').map(Number))).toBe(d)
    }
  })

  it('bate com a busca em largura no 3×3 até 14 movimentos', () => {
    const t = { colunas: 3, linhas: 3 }
    let conferidos = 0
    for (const [chave, d] of bfs(t)) {
      if (d > 14 || conferidos++ % 7 !== 0) continue
      expect(distancia(t, chave.split(',').map(Number))).toBe(d)
    }
  })
})

describe('fases', () => {
  it('tem 12 fases em sequência, em 4 tamanhos', () => {
    expect(TOTAL_FASES).toBe(12)
    expect(BLOCOS.flatMap((b) => b.fases)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])
    for (const b of BLOCOS) expect(b.distancias).toHaveLength(b.fases.length)
    expect(fase(0)).toBeNull()
    expect(fase(13)).toBeNull()
    expect(fase(5)).toMatchObject({ colunas: 2, linhas: 3, distancia: 5 })
  })

  it('toda fase tem figura: o robô só nas fases 1, 4, 7 e 10, e as outras desenhadas (Q54, Q55)', () => {
    for (let n = 1; n <= TOTAL_FASES; n++) {
      const def = fase(n)!
      if ([1, 4, 7, 10].includes(n)) {
        expect(def.figura, `fase ${n}`).toBe('robo')
        if (def.imagem) expect(ARQUIVOS, `fase ${n}`).toContain(`/public${def.imagem}`)
        else expect(CENARIOS[n], `fase ${n}`).toBeDefined()
      } else {
        expect(FIGURAS[def.figura], `fase ${n}`).toBeDefined()
      }
    }
  })

  it('o embaralhador sempre acerta a distância de cada fase', () => {
    const aleatorio = semente(42)
    for (let n = 1; n <= TOTAL_FASES; n++) {
      const def = fase(n)!
      const vistos = new Set<string>()
      for (let i = 0; i < 25; i++) {
        const e = embaralhar(def, def.distancia, aleatorio)
        expect(e).toHaveLength(def.colunas * def.linhas)
        expect(distancia(def, e)).toBe(def.distancia)
        vistos.add(e.join(','))
      }
      // Sorteado de verdade (Q49): nos tamanhos maiores, quase nunca repete.
      if (def.distancia >= 5) expect(vistos.size).toBeGreaterThan(5)
    }
  })
})
