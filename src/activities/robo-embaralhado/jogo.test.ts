import { describe, expect, it } from 'vitest'
import { CENARIOS } from './Cenarios'
import { BLOCOS, fase, TOTAL_FASES } from './fases'
import { FIGURAS } from './Figuras'
import { andarRobo, distancia, embaralhar, estaMontado, executarRobo, melhorSeta, montado, mover, podeMover, posBuraco, type Estado, type Tamanho } from './jogo'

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

describe('robô no buraco (bloco 5)', () => {
  const t2 = { colunas: 2, linhas: 2 }
  // 0 1      o buraco (3) começa no canto de baixo à direita
  // 2 3
  it('anda na direção da seta e a peça vai para o lado contrário', () => {
    expect(andarRobo(t2, montado(t2), 'esquerda')).toEqual([0, 1, 3, 2])
    expect(andarRobo(t2, montado(t2), 'cima')).toEqual([0, 3, 2, 1])
  })
  it('não sai do tabuleiro', () => {
    expect(andarRobo(t2, montado(t2), 'direita')).toBeNull()
    expect(andarRobo(t2, montado(t2), 'baixo')).toBeNull()
    // no 3×3, andar para a direita na ponta de uma linha não pula para a linha de baixo
    const t3 = { colunas: 3, linhas: 3 }
    const e = [0, 1, 2, 3, 4, 8, 6, 7, 5]
    expect(andarRobo(t3, e, 'direita')).toBeNull()
  })
  it('executar: monta, bate ou para', () => {
    const e = [0, 1, 3, 2] // o robô andou para a esquerda; para montar, volta para a direita
    expect(executarRobo(t2, e, ['direita']).resultado).toBe('montou')
    expect(executarRobo(t2, e, ['baixo', 'direita']).resultado).toBe('bateu')
    expect(executarRobo(t2, e, ['cima']).resultado).toBe('parou')
    // montar no meio já vale, mesmo com passos sobrando
    const r = executarRobo(t2, e, ['direita', 'cima'])
    expect(r.resultado).toBe('montou')
    expect(r.quadros).toHaveLength(1)
  })
  it('a dica sempre aproxima da figura montada', () => {
    const aleatorio = semente(7)
    for (const n of [13, 14, 15]) {
      const def = fase(n)!
      let e = embaralhar(def, def.distancia, aleatorio)
      const programa = []
      for (let d = def.distancia; d > 0; d--) {
        const s = melhorSeta(def, e)!
        programa.push(s)
        e = andarRobo(def, e, s)!
        expect(distancia(def, e)).toBe(d - 1)
      }
      expect(melhorSeta(def, e)).toBeNull()
    }
  })
})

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

  it('bloco 5: tabuleiros pequenos e poucos movimentos (Q66)', () => {
    expect(fase(13)).toMatchObject({ colunas: 2, linhas: 2, distancia: 2, modo: 'programa' })
    expect(fase(14)).toMatchObject({ colunas: 2, linhas: 3, distancia: 3, modo: 'programa' })
    expect(fase(15)).toMatchObject({ colunas: 3, linhas: 3, distancia: 4, modo: 'programa' })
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
