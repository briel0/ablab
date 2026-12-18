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

/** Um passo do programa: uma seta, repetida `vezes` (bloco 5 usa vezes > 1). */
export interface Passo {
  dir: Direcao
  vezes: number
}

export const MAX_VEZES = 5

/** Um quadro da execução: onde o robô está e qual passo do programa está rodando. */
export interface Quadro {
  pos: Pos
  passo: number
  bateu: boolean
}

export type Resultado = 'chegou' | 'bateu' | 'parou'

/**
 * Roda o programa e devolve cada movimento (para animar) e como terminou.
 * Chegar na estrela no meio do programa já vale ("chegou"): para 6–8 anos, alcançar o alvo é a vitória.
 */
export function executar(mapa: Mapa, programa: Passo[]): { quadros: Quadro[]; resultado: Resultado } {
  const quadros: Quadro[] = []
  let pos = mapa.inicio
  for (let i = 0; i < programa.length; i++) {
    for (let k = 0; k < programa[i].vezes; k++) {
      const r = mover(mapa, pos, programa[i].dir)
      quadros.push({ pos: r.pos, passo: i, bateu: r.bateu })
      if (r.bateu) return { quadros, resultado: 'bateu' }
      pos = r.pos
      if (igual(pos, mapa.alvo)) return { quadros, resultado: 'chegou' }
    }
  }
  return { quadros, resultado: 'parou' }
}

/**
 * Bloco 6, "prever" (Q60–62): roda o programa inteiro sem olhar para a estrela e diz onde o robô para.
 * Se bater, para ali mesmo e o resto do programa não roda (a pegadinha da fase 18).
 */
export function simular(mapa: Mapa, programa: Passo[]): { quadros: Quadro[]; fim: Pos; bateu: boolean } {
  const quadros: Quadro[] = []
  let pos = mapa.inicio
  for (let i = 0; i < programa.length; i++) {
    for (let k = 0; k < programa[i].vezes; k++) {
      const r = mover(mapa, pos, programa[i].dir)
      quadros.push({ pos: r.pos, passo: i, bateu: r.bateu })
      if (r.bateu) return { quadros, fim: pos, bateu: true }
      pos = r.pos
    }
  }
  return { quadros, fim: pos, bateu: false }
}

/** Onde o robô termina se o programa rodar sem bater (para a dica). Null se bater. */
export function fimDoPrograma(mapa: Mapa, programa: Passo[]): Pos | null {
  const { quadros, resultado } = executar(mapa, programa)
  if (resultado === 'bateu') return null
  return quadros.length ? quadros[quadros.length - 1].pos : mapa.inicio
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
