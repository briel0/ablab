// Lógica pura do tabuleiro (sem tela): fácil de testar.

export interface Pos {
  x: number
  y: number
}

export type Direcao = 'cima' | 'baixo' | 'esquerda' | 'direita'

/** Setas absolutas (Q14): ↑ é sempre "para cima na tela". */
export const PASSO: Record<Direcao, Pos> = {
  cima: { x: 0, y: -1 },
  baixo: { x: 0, y: 1 },
  esquerda: { x: -1, y: 0 },
  direita: { x: 1, y: 0 },
}

export interface Mapa {
  tamanho: number
  inicio: Pos
  alvo: Pos
  paredes: Pos[]
}

export const igual = (a: Pos, b: Pos) => a.x === b.x && a.y === b.y

export function livre(mapa: Mapa, p: Pos): boolean {
  const dentro = p.x >= 0 && p.y >= 0 && p.x < mapa.tamanho && p.y < mapa.tamanho
  return dentro && !mapa.paredes.some((w) => igual(w, p))
}

/** Tenta andar uma casa. Se bater na borda ou numa parede, fica onde está. */
export function mover(mapa: Mapa, de: Pos, dir: Direcao): { pos: Pos; bateu: boolean } {
  const d = PASSO[dir]
  const para = { x: de.x + d.x, y: de.y + d.y }
  return livre(mapa, para) ? { pos: para, bateu: false } : { pos: de, bateu: true }
}

/** Primeiro passo do caminho mais curto até o alvo (para a dica animada). Null se não houver caminho. */
export function proximoPasso(mapa: Mapa, de: Pos): Direcao | null {
  if (igual(de, mapa.alvo)) return null
  const chave = (p: Pos) => `${p.x},${p.y}`
  const visto = new Set([chave(de)])
  const fila: { pos: Pos; primeiro: Direcao }[] = []
  for (const dir of Object.keys(PASSO) as Direcao[]) {
    const { pos, bateu } = mover(mapa, de, dir)
    if (bateu) continue
    if (igual(pos, mapa.alvo)) return dir
    visto.add(chave(pos))
    fila.push({ pos, primeiro: dir })
  }
  while (fila.length) {
    const { pos, primeiro } = fila.shift()!
    for (const dir of Object.keys(PASSO) as Direcao[]) {
      const r = mover(mapa, pos, dir)
      if (r.bateu || visto.has(chave(r.pos))) continue
      if (igual(r.pos, mapa.alvo)) return primeiro
      visto.add(chave(r.pos))
      fila.push({ pos: r.pos, primeiro })
    }
  }
  return null
}
