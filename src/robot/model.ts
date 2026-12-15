import { indice } from '../storage'

// O robô-avatar (Q4, Q15): 5 categorias de peça, 4 opções cada, 1 cor por peça de uma paleta fixa,
// e um "jeito" de comemorar. Só índices: o desenho de cada peça mora em src/art/robot.

export const CATEGORIAS = ['cabeca', 'olhos', 'corpo', 'bracos', 'locomocao'] as const
export type Categoria = (typeof CATEGORIAS)[number]

export const OPCOES_POR_PECA = 4
export const JEITOS = 4

/** Paleta fixa: vivas, legíveis no fundo claro. A cor nunca é a única pista (Q17). */
export const PALETA = [
  { nome: 'vermelho', hex: '#e5484d' },
  { nome: 'laranja', hex: '#f76b15' },
  { nome: 'amarelo', hex: '#ffc53d' },
  { nome: 'verde', hex: '#30a46c' },
  { nome: 'azul-claro', hex: '#12a5c9' },
  { nome: 'azul', hex: '#3d63dd' },
  { nome: 'roxo', hex: '#8e4ec6' },
  { nome: 'rosa', hex: '#d6409f' },
] as const

export interface Robo {
  pecas: Record<Categoria, number>
  cores: Record<Categoria, number>
  jeito: number
}

export const ROBO_PADRAO: Robo = {
  pecas: { cabeca: 0, olhos: 0, corpo: 0, bracos: 0, locomocao: 0 },
  cores: { cabeca: 4, olhos: 2, corpo: 1, bracos: 3, locomocao: 6 },
  jeito: 0,
}

export function parseRobo(v: unknown): Robo | null {
  if (typeof v !== 'object' || v === null) return null
  const { pecas, cores, jeito } = v as Partial<Robo>
  if (typeof pecas !== 'object' || pecas === null || typeof cores !== 'object' || cores === null) return null
  for (const c of CATEGORIAS) {
    if (!indice(pecas[c], OPCOES_POR_PECA) || !indice(cores[c], PALETA.length)) return null
  }
  if (!indice(jeito, JEITOS)) return null
  const robo: Robo = { pecas: { ...ROBO_PADRAO.pecas }, cores: { ...ROBO_PADRAO.cores }, jeito }
  for (const c of CATEGORIAS) {
    robo.pecas[c] = pecas[c]
    robo.cores[c] = cores[c]
  }
  return robo
}

export function corDe(robo: Robo, c: Categoria): string {
  return PALETA[robo.cores[c]].hex
}
