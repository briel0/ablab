import { computed, signal } from '@preact/signals'
import { apagar, carregar, salvar } from '../storage'
import { parseRobo, ROBO_PADRAO, type Robo } from './model'

// Robô-avatar opcional (Q4): sem robô salvo, aparece o padrão em todo o site.
const salvo = signal<Robo | null>(carregar('robo', parseRobo))

export const robo = computed<Robo>(() => salvo.value ?? ROBO_PADRAO)
export const temRoboProprio = computed(() => salvo.value !== null)

export function guardarRobo(r: Robo): void {
  salvo.value = r
  salvar('robo', r)
}

export function voltarAoPadrao(): void {
  salvo.value = null
  apagar('robo')
}
