import { signal } from '@preact/signals'
import { aoMudarEmOutraAba, carregar, salvar } from './storage'

// Fases concluídas por atividade. Só marca; nada trava (decisão Q5).
// Várias abas abertas são o caso comum na aula: cada link de fase colado no chat do Zoom (Q9) abre uma.
// Por isso nada aqui regrava o progresso só com o que a aba tem na memória: sempre junta com o que já
// está salvo. Como nenhuma tela apaga fases, juntar (união) nunca ressuscita o que alguém tirou.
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

/** União de dois progressos: uma fase concluída em qualquer um continua concluída. */
export function juntarProgresso(a: Progresso, b: Progresso): Progresso {
  const saida: Progresso = { ...a }
  for (const [k, fases] of Object.entries(b)) {
    saida[k] = [...new Set([...(saida[k] ?? []), ...fases])].sort((x, y) => x - y)
  }
  return saida
}

const lerSalvo = () => carregar('progresso', parseProgresso) ?? {}

export const progresso = signal<Progresso>(lerSalvo())

// Outra aba concluiu uma fase: esta aba passa a mostrar a estrela também.
aoMudarEmOutraAba('progresso', () => {
  progresso.value = juntarProgresso(progresso.value, lerSalvo())
})

export function concluida(atividade: string, fase: number): boolean {
  return progresso.value[atividade]?.includes(fase) ?? false
}

export function concluir(atividade: string, fase: number): void {
  // Relê o salvo antes de gravar: outra aba pode ter concluído fases depois que esta abriu.
  progresso.value = juntarProgresso(juntarProgresso(progresso.value, lerSalvo()), { [atividade]: [fase] })
  salvar('progresso', progresso.value)
}
