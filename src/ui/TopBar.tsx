import type { ComponentChildren } from 'preact'
import { Casa, Som, Voltar } from '../art/icones'
import { somLigado } from '../settings'
import { sfx } from '../sound'
import { t } from '../strings'

interface Props {
  /** Para onde o botão de voltar leva. Sem valor, não há botão (tela inicial). */
  voltar?: string
  /** Barra mais baixa, para telas que precisam de espaço (montagem do robô). */
  compacto?: boolean
  /** Conteúdo entre os dois botões (ex.: as etapas da montagem). */
  children?: ComponentChildren
}

export function TopBar({ voltar, compacto, children }: Props) {
  const alternarSom = () => {
    somLigado.value = !somLigado.value
    sfx.toque()
  }
  return (
    <header class={`topo ${compacto ? 'compacto' : ''}`}>
      {voltar ? (
        <a class="botao-redondo" href={voltar} aria-label={voltar === '/' ? t.inicio : t.voltar}>
          {voltar === '/' ? <Casa /> : <Voltar />}
        </a>
      ) : (
        <span class="marca">{t.marca}</span>
      )}
      {children}
      <button
        type="button"
        class={`botao-redondo ${somLigado.value ? '' : 'mudo'}`}
        aria-label={somLigado.value ? t.somDesligar : t.somLigar}
        aria-pressed={!somLigado.value}
        onClick={alternarSom}
      >
        <Som ligado={somLigado.value} />
      </button>
    </header>
  )
}
