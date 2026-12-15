import { effect, signal } from '@preact/signals'
import { carregar, salvar } from './storage'

/** Som ligado por padrão; a escolha fica salva no aparelho. */
export const somLigado = signal<boolean>(carregar('som', (v) => (typeof v === 'boolean' ? v : null)) ?? true)

effect(() => salvar('som', somLigado.value))
