import { indice } from '../storage'

// O robô-avatar (Q4, Q15, Q28): 6 categorias de peça, até 6 opções cada (4 básicas + 2 temáticas,
// inspiradas em estilos e gêneros, nunca em personagens de marcas), 1 cor por peça de uma paleta fixa,
// e um "jeito" de comemorar. Só índices: o desenho de cada peça mora em src/art/robot.

export const CATEGORIAS = ['cabeca', 'olhos', 'corpo', 'bracos', 'locomocao', 'acessorio'] as const
export type Categoria = (typeof CATEGORIAS)[number]

/** Limite de 6 por etapa (grade 3×2, sem rolar) é hipótese a observar em aula (Q28). */
export const OPCOES: Record<Categoria, number> = {
  cabeca: 6,
  olhos: 6,
  corpo: 6,
  bracos: 6,
  locomocao: 6,
  acessorio: 6,
}
/** Acessório 0 = nenhum. */
export const SEM_ACESSORIO = 0

/** Categorias criadas depois do lançamento: robô salvo sem elas ganha o valor padrão. */
const CATEGORIAS_NOVAS: readonly Categoria[] = ['acessorio']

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
  pecas: { cabeca: 0, olhos: 0, corpo: 0, bracos: 0, locomocao: 0, acessorio: SEM_ACESSORIO },
  cores: { cabeca: 4, olhos: 2, corpo: 1, bracos: 3, locomocao: 6, acessorio: 7 },
  jeito: 0,
}

export function parseRobo(v: unknown): Robo | null {
  if (typeof v !== 'object' || v === null) return null
  const { pecas, cores, jeito } = v as Partial<Robo>
  if (typeof pecas !== 'object' || pecas === null || typeof cores !== 'object' || cores === null) return null
  if (!indice(jeito, JEITOS)) return null
  const robo: Robo = { pecas: { ...ROBO_PADRAO.pecas }, cores: { ...ROBO_PADRAO.cores }, jeito }
  for (const c of CATEGORIAS) {
    const ausente = pecas[c] === undefined && cores[c] === undefined
    if (ausente && CATEGORIAS_NOVAS.includes(c)) continue
    if (!indice(pecas[c], OPCOES[c]) || !indice(cores[c], PALETA.length)) return null
    robo.pecas[c] = pecas[c]
    robo.cores[c] = cores[c]
  }
  return robo
}

export function corDe(robo: Robo, c: Categoria): string {
  return PALETA[robo.cores[c]].hex
}
