// Eventos anônimos de aprendizagem (decisão Q21): sem id de criança nem de aparelho,
// e nenhum evento liga a outro. O provedor ainda não foi escolhido (ver AGENTS.md, backlog);
// até lá, os eventos só aparecem no console em desenvolvimento.

export type Evento =
  | { tipo: 'fase_concluida'; atividade: string; fase: number; tentativas: number }
  | { tipo: 'fase_abandonada'; atividade: string; fase: number; tentativas: number }
  // Robô Embaralhado (Q52): movimentos feitos e o mínimo possível, para calibrar as distâncias.
  // No bloco 5 (Q68), movimentos = tamanho do programa que montou, e tentativas = quantas vezes apertou ▶.
  | { tipo: 'fase_concluida'; atividade: 'robo-embaralhado'; fase: number; movimentos: number; minimo: number; tentativas?: number }
  | { tipo: 'fase_abandonada'; atividade: 'robo-embaralhado'; fase: number; movimentos: number; minimo: number; tentativas?: number }
  | { tipo: 'robo_montado' }

export function registrar(evento: Evento): void {
  if (import.meta.env.DEV) console.info('[evento]', evento)
}
