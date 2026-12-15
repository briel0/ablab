// Tudo o que o site guarda fica no localStorage do aparelho (decisão: nenhum dado sai daqui).
// Leitura e escrita nunca quebram o site: aba anônima, armazenamento cheio ou bloqueado viram "sem dado".

const PREFIX = 'ablab:v1:'

/** Lê e valida. `parse` devolve null quando o dado salvo não serve mais (versão antiga, corrompido). */
export function carregar<T>(chave: string, parse: (bruto: unknown) => T | null): T | null {
  try {
    const texto = globalThis.localStorage?.getItem(PREFIX + chave)
    if (texto == null) return null
    return parse(JSON.parse(texto))
  } catch {
    return null
  }
}

export function salvar(chave: string, valor: unknown): void {
  try {
    globalThis.localStorage?.setItem(PREFIX + chave, JSON.stringify(valor))
  } catch {
    // sem armazenamento: o site segue funcionando, só não lembra
  }
}

export function apagar(chave: string): void {
  try {
    globalThis.localStorage?.removeItem(PREFIX + chave)
  } catch {
    // idem
  }
}

/** Inteiro em [0, limite). Usado pelas validações. */
export function indice(v: unknown, limite: number): v is number {
  return Number.isInteger(v) && (v as number) >= 0 && (v as number) < limite
}
