import { describe, expect, it } from 'vitest'
import { CENARIOS } from './Cenarios'
import { BLOCOS, fase, TOTAL_FASES } from './fases'
import { FIGURAS } from './Figuras'
import { andarRobo, distancia, embaralhar, embaralharTruque, estaMontado, montado, mover, podeMover, posBuraco, truque, type Estado, type Tamanho } from './jogo'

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

describe('truque do robô (bloco 5)', () => {
  const t2 = { colunas: 2, linhas: 2 }
  const t3 = { colunas: 3, linhas: 3 }
  it('o robô anda trocando de lugar com a peça e não sai do tabuleiro', () => {
    expect(andarRobo(t2, montado(t2), 'esquerda')).toEqual([0, 1, 3, 2])
    expect(andarRobo(t2, montado(t2), 'direita')).toBeNull()
    // na ponta de uma linha, andar para a direita não pula para a linha de baixo
    expect(andarRobo(t3, [0, 1, 2, 3, 4, 8, 6, 7, 5], 'direita')).toBeNull()
  })
  it('a volta no canto gira as 3 peças e o robô volta ao lugar; três voltas devolvem tudo', () => {
    const uma = truque(t3, montado(t3))
    expect(uma.bateu).toBeNull()
    expect(uma.passos).toHaveLength(4)
    expect(posBuraco(uma.fim)).toBe(8)
    expect(uma.fim.slice(0, 4)).toEqual([0, 1, 2, 3]) // o resto do tabuleiro não mexe
    expect(uma.fim.filter((p, i) => p !== i)).toHaveLength(3)
    let e = montado(t3)
    for (let v = 0; v < 3; v++) e = truque(t3, e).fim
    expect(estaMontado(e)).toBe(true)
  })
  it('fora do canto roda do mesmo jeito; se a volta não cabe, bate e nada muda (Q68)', () => {
    // buraco no meio (posição 4): a volta cabe e gira o quadradinho de cima à esquerda
    const meio = [0, 1, 2, 3, 8, 5, 6, 7, 4]
    const r = truque(t3, meio)
    expect(r.bateu).toBeNull()
    expect(posBuraco(r.fim)).toBe(4)
    expect(r.fim.slice(5)).toEqual(meio.slice(5))
    // buraco na primeira linha: a primeira seta (↑) já sai do tabuleiro
    const topo = [0, 8, 2, 3, 4, 5, 6, 7, 1]
    expect(truque(t3, topo)).toEqual({ passos: [], bateu: 0, fim: topo })
    // buraco na coluna da esquerda: sobe e bate na segunda seta (←)
    const esquerda = [0, 1, 2, 3, 4, 5, 8, 7, 6]
    const b = truque(t3, esquerda)
    expect(b.bateu).toBe(1)
    expect(b.passos).toHaveLength(1)
    expect(b.fim).toEqual(esquerda)
  })
})

/** Quantos ★ seguidos (0, 1 ou 2) montam o tabuleiro, ou null se o ★ sozinho não monta. */
function estrelasQueMontam(t: Tamanho, e: Estado): number | null {
  for (let k = 0; k <= 2; k++) {
    if (estaMontado(e)) return k
    e = truque(t, e).fim
  }
  return estaMontado(e) ? 3 : null
}

describe('fases', () => {
  it('tem 15 fases em sequência: 4 tamanhos e o bloco de programar', () => {
    expect(TOTAL_FASES).toBe(15)
    expect(BLOCOS.flatMap((b) => b.fases)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])
    for (const b of BLOCOS) {
      expect(b.distancias).toHaveLength(b.fases.length)
      expect(b.tamanhos).toHaveLength(b.fases.length)
    }
    expect(fase(0)).toBeNull()
    expect(fase(16)).toBeNull()
    expect(fase(5)).toMatchObject({ colunas: 2, linhas: 3, distancia: 5, modo: 'tocar' })
  })

  it('bloco 5: o truque resolve como a Q66 pede', () => {
    expect(fase(13)).toMatchObject({ colunas: 2, linhas: 2, modo: 'truque' })
    expect(fase(14)).toMatchObject({ colunas: 3, linhas: 3, modo: 'truque' })
    expect(fase(15)).toMatchObject({ colunas: 3, linhas: 3, modo: 'truque' })
    const aleatorio = semente(3)
    for (let i = 0; i < 40; i++) {
      // 13 e 14: o robô já está no canto, e 1 ou 2 ★ montam
      for (const n of [13, 14]) {
        const def = fase(n)!
        const e = embaralharTruque(def, def.distancia, aleatorio)
        expect(posBuraco(e), `fase ${n}`).toBe(e.length - 1)
        expect([1, 2], `fase ${n}`).toContain(estrelasQueMontam(def, e))
      }
      // 15: o robô está fora do canto; levá-lo de volta pelo caminho mais curto e depois 1 ou 2 ★ monta
      const def = fase(15)!
      const e = embaralharTruque(def, def.distancia, aleatorio)
      expect(posBuraco(e)).not.toBe(8)
      expect(distancia(def, e)).toBeGreaterThan(0)
      expect(estrelasQueMontam(def, e)).toBeNull()
      const dirs = ['cima', 'baixo', 'esquerda', 'direita'] as const
      const caminhos = dirs.flatMap((a) => [[a], ...dirs.map((b) => [a, b])])
      const volta = caminhos.some((c) => {
        let x: Estado | null = e
        for (const d of c) x = x && andarRobo(def, x, d)
        return x !== null && posBuraco(x) === 8 && [1, 2].includes(estrelasQueMontam(def, x) ?? -1)
      })
      expect(volta).toBe(true)
    }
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
      if (def.modo !== 'tocar') continue // o truque tem embaralhador próprio (Q66)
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
