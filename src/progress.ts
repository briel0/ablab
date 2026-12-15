import { signal } from '@preact/signals'
import { carregar, salvar } from './storage'

// Fases concluídas por atividade. Só marca; nada trava (decisão Q5).
type Progresso = Record<string, number[]>

export function parseProgresso(v: unknown): Progresso | null {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) return null
  const saida: Progresso = {}
  for (const [k, lista] of Object.entries(v)) {
    if (!Array.isArray(lista)) continue
    saida[k] = [...new Set(lista.filter((n): n is number => Number.isInteger(n) && n > 0))].sort((a, b) => a - b)
  }
  return saida
}

export const progresso = signal<Progresso>(carregar('progresso', parseProgresso) ?? {})

export function concluida(atividade: string, fase: number): boolean {
  return progresso.value[atividade]?.includes(fase) ?? false
}

export function concluir(atividade: string, fase: number): void {
  if (concluida(atividade, fase)) return
  const atual = progresso.value[atividade] ?? []
  progresso.value = { ...progresso.value, [atividade]: [...atual, fase].sort((a, b) => a - b) }
  salvar('progresso', progresso.value)
}
