import { EstrelasTontas, PECAS, RostoTonto } from '../art/robot/parts'
import { corDe, type Robo } from './model'

interface Props {
  robo: Robo
  /** Dança de comemoração (0–3) enquanto estiver definida. */
  danca?: number | null
  class?: string
  rotulo?: string
  /** Logo depois de bater numa parede: rosto tonto e estrelinhas. */
  tonto?: boolean
}

/** Desenha o robô compondo as peças. Ordem de pintura: acessório (atrás), pernas/rodas, braços,
 *  corpo, cabeça, olhos, acessório (frente). */
export function Robot({ robo, danca = null, class: classe = '', rotulo = 'Robô', tonto = false }: Props) {
  const Loco = PECAS.locomocao[robo.pecas.locomocao]
  const Braco = PECAS.bracos[robo.pecas.bracos]
  const Corpo = PECAS.corpo[robo.pecas.corpo]
  const Cabeca = PECAS.cabeca[robo.pecas.cabeca]
  const Olhos = PECAS.olhos[robo.pecas.olhos]
  const Acessorio = PECAS.acessorio[robo.pecas.acessorio]
  const corAcessorio = corDe(robo, 'acessorio')
  return (
    <svg
      viewBox="0 0 200 240"
      role="img"
      aria-label={rotulo}
      class={`robo ${danca !== null ? `danca-${danca}` : ''} ${classe}`}
    >
      <g class="robo-corpo">
        <Acessorio cor={corAcessorio} camada="atras" />
        <Loco cor={corDe(robo, 'locomocao')} />
        <g transform="translate(200 0) scale(-1 1)">
          <Braco cor={corDe(robo, 'bracos')} />
        </g>
        <Braco cor={corDe(robo, 'bracos')} />
        <Corpo cor={corDe(robo, 'corpo')} />
        <Cabeca cor={corDe(robo, 'cabeca')} />
        {tonto ? <RostoTonto /> : <Olhos cor={corDe(robo, 'olhos')} />}
        <Acessorio cor={corAcessorio} camada="frente" />
        {tonto && <EstrelasTontas />}
      </g>
    </svg>
  )
}
