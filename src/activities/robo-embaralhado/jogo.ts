// Lógica pura do quebra-cabeça deslizante (Q43–49). Sem Preact: testável no Node.
//
// Estado: estado[posição] = peça que está ali. As peças vão de 0 a n-2, e a peça n-1 é o buraco.
// Montado quando estado[i] === i para toda posição (o buraco fica no canto inferior direito, Q51).

export interface Tamanho {
  colunas: number
  linhas: number
}

export type Estado = readonly number[]

export function montado(t: Tamanho): Estado {
  return Array.from({ length: t.colunas * t.linhas }, (_, i) => i)
}

export function estaMontado(e: Estado): boolean {
  return e.every((p, i) => p === i)
}

export function posBuraco(e: Estado): number {
  return e.indexOf(e.length - 1)
}

/** Posições ao lado (cima, baixo, esquerda, direita) de uma posição. */
export function vizinhas(t: Tamanho, pos: number): number[] {
  const c = pos % t.colunas
  const l = Math.floor(pos / t.colunas)
  const v: number[] = []
  if (l > 0) v.push(pos - t.colunas)
  if (l < t.linhas - 1) v.push(pos + t.colunas)
  if (c > 0) v.push(pos - 1)
  if (c < t.colunas - 1) v.push(pos + 1)
  return v
}

/** Q46: só anda a peça vizinha do buraco. */
export function podeMover(t: Tamanho, e: Estado, pos: number): boolean {
  return vizinhas(t, posBuraco(e)).includes(pos)
}

/** Desliza a peça da posição `pos` para o buraco. Devolve null se ela não pode andar. */
export function mover(t: Tamanho, e: Estado, pos: number): Estado | null {
  const b = posBuraco(e)
  if (!vizinhas(t, b).includes(pos)) return null
  const novo = [...e]
  novo[b] = e[pos]
  novo[pos] = e.length - 1
  return novo
}

function manhattan(t: Tamanho, peca: number, pos: number): number {
  return (
    Math.abs((peca % t.colunas) - (pos % t.colunas)) +
    Math.abs(Math.floor(peca / t.colunas) - Math.floor(pos / t.colunas))
  )
}

/**
 * Menor número de movimentos até montar (IDA* com distância de Manhattan).
 * Exato, e rápido nas distâncias do jogo (até 15 no 4×4). Só aceita estados alcançáveis
 * a partir do montado, que são os únicos que o embaralhador produz.
 */
export function distancia(t: Tamanho, e: Estado): number {
  const s = [...e]
  const n = s.length
  let buraco = posBuraco(s)
  let h = 0
  for (let i = 0; i < n; i++) if (s[i] !== n - 1) h += manhattan(t, s[i], i)
  if (h === 0) return 0

  const vizinhasDe = Array.from({ length: n }, (_, i) => vizinhas(t, i))
  let achou = -1

  // Devolve o menor f que passou do limite (para o próximo limite) ou -1 quando acha.
  const busca = (g: number, limite: number, anterior: number): number => {
    const f = g + h
    if (f > limite) return f
    if (h === 0) {
      achou = g
      return -1
    }
    let menor = Infinity
    for (const pos of vizinhasDe[buraco]) {
      if (pos === anterior) continue
      const peca = s[pos]
      const delta = manhattan(t, peca, buraco) - manhattan(t, peca, pos)
      const b = buraco
      s[b] = peca
      s[pos] = n - 1
      buraco = pos
      h += delta
      const r = busca(g + 1, limite, b)
      h -= delta
      buraco = b
      s[pos] = peca
      s[b] = n - 1
      if (r === -1) return -1
      if (r < menor) menor = r
    }
    return menor
  }

  let limite = h
  for (;;) {
    const r = busca(0, limite, -1)
    if (r === -1) return achou
    if (r === Infinity) throw new Error('estado impossível de montar')
    limite = r
  }
}

/**
 * Q49: sorteia um embaralhamento que fica a exatamente `alvo` movimentos de montar.
 * Parte do montado e a cada passo escolhe, ao acaso, um movimento que afasta da solução.
 * Como cada movimento muda a distância em exatamente 1 (a paridade do buraco garante),
 * depois de `alvo` passos a distância é `alvo`. Se cair num beco (nenhum vizinho mais longe),
 * recomeça.
 */
export function embaralhar(t: Tamanho, alvo: number, aleatorio: () => number = Math.random): Estado {
  for (let tentativa = 0; tentativa < 100; tentativa++) {
    let e = montado(t)
    let d = 0
    while (d < alvo) {
      const opcoes = vizinhas(t, posBuraco(e))
        .map((pos) => mover(t, e, pos) as Estado)
        .filter((prox) => distancia(t, prox) === d + 1)
      if (opcoes.length === 0) break
      e = opcoes[Math.floor(aleatorio() * opcoes.length)]
      d++
    }
    if (d === alvo) return e
  }
  throw new Error(`não deu para embaralhar a ${alvo} movimentos`)
}

// ---------- Bloco 5, "o truque do robô" (Q64–68) ----------
// O ★ é uma função pronta: o robô do buraco dá a volta ↑ ← ↓ → num quadradinho 2×2, e as 3 peças dele
// giram uma casa. Com o buraco no canto de baixo à direita (onde fica na figura montada), o robô volta
// ao lugar; três voltas devolvem tudo como estava.

export type Direcao = 'cima' | 'baixo' | 'esquerda' | 'direita'

export const TRUQUE: readonly Direcao[] = ['cima', 'esquerda', 'baixo', 'direita']

/** Anda o robô (o buraco) uma casa, trocando de lugar com a peça. Null se a seta sai do tabuleiro. */
export function andarRobo(t: Tamanho, e: Estado, dir: Direcao): Estado | null {
  const b = posBuraco(e)
  const c = b % t.colunas
  const l = Math.floor(b / t.colunas)
  const nc = c + (dir === 'direita' ? 1 : dir === 'esquerda' ? -1 : 0)
  const nl = l + (dir === 'baixo' ? 1 : dir === 'cima' ? -1 : 0)
  if (nc < 0 || nl < 0 || nc >= t.colunas || nl >= t.linhas) return null
  return mover(t, e, nl * t.colunas + nc)
}

/**
 * Q68: o ★ roda sempre, a partir de onde o robô estiver. `passos` são os estados depois de cada seta
 * que deu para andar. Se uma seta sai do tabuleiro, `bateu` é a posição dela na volta, e o resultado
 * é o estado do começo (o robô volta desfazendo o que andou).
 */
export function truque(t: Tamanho, e: Estado): { passos: Estado[]; bateu: number | null; fim: Estado } {
  const passos: Estado[] = []
  let atual = e
  for (let i = 0; i < TRUQUE.length; i++) {
    const prox = andarRobo(t, atual, TRUQUE[i])
    if (!prox) return { passos, bateu: i, fim: e }
    passos.push(prox)
    atual = prox
  }
  return { passos, bateu: null, fim: atual }
}

const OPOSTA: Record<Direcao, Direcao> = { cima: 'baixo', baixo: 'cima', esquerda: 'direita', direita: 'esquerda' }

/**
 * Q66: embaralhamento das fases do truque. Gira o canto de baixo à direita uma ou duas vezes (então
 * resolve com 2 ou 1 ★) e, se `foraDoCanto` > 0, tira o buraco do canto por 1 até `foraDoCanto`
 * movimentos, sem voltar pelo mesmo caminho, para a criança ter que trazê-lo de volta antes do ★.
 */
export function embaralharTruque(t: Tamanho, foraDoCanto: number, aleatorio: () => number = Math.random): Estado {
  let e = montado(t)
  const voltas = 1 + Math.floor(aleatorio() * 2)
  for (let v = 0; v < voltas; v++) e = truque(t, e).fim
  const movimentos = foraDoCanto > 0 ? 1 + Math.floor(aleatorio() * foraDoCanto) : 0
  let anterior: Direcao | null = null
  for (let m = 0; m < movimentos; m++) {
    const dirs = (['cima', 'baixo', 'esquerda', 'direita'] as Direcao[]).filter(
      (d) => d !== (anterior && OPOSTA[anterior]) && andarRobo(t, e, d) !== null,
    )
    const d: Direcao = dirs[Math.floor(aleatorio() * dirs.length)]
    e = andarRobo(t, e, d)!
    anterior = d
  }
  return e
}
