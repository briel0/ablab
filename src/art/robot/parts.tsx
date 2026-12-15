import type { ComponentType } from 'preact'
import type { Categoria } from '../../robot/model'

// ARTE PROVISÓRIA (geométrica). Será redesenhada a partir da arte conceitual (Q19).
// Todos os direitos reservados: ver LICENSE.
//
// FORMATO DE PEÇA (o contrato que garante o encaixe de todas as combinações):
// - Área do robô: viewBox 0 0 200 240, centro em x = 100.
// - cabeca:    entre y 8 e 100 (pescoço encosta no corpo em y = 100), largura até x 50–150.
// - olhos:     centrados em (100, 62), dentro de x 66–134 e y 42–82, cabem em qualquer cabeça.
// - corpo:     entre y 98 e 186, largura até x 46–154; ombros em (150, 118).
// - bracos:    desenha só o braço DIREITO a partir do ombro (148, 118), até x 190;
//              o esquerdo é o espelho automático em torno de x = 100.
// - locomocao: entre y 180 e 238.
// - Cor da peça = prop `cor` (preenchimento principal). Contorno sempre TINTA, 4 px.

export interface PecaProps {
  cor: string
}

export const TINTA = '#2b2d42'
const PNEU = '#3a3d50'
const traco = { stroke: TINTA, 'stroke-width': 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' } as const

const cabecas: ComponentType<PecaProps>[] = [
  // 0: quadrada com antena
  ({ cor }) => (
    <g {...traco}>
      <line x1="100" y1="28" x2="100" y2="12" />
      <circle cx="100" cy="10" r="6" fill="#ffc53d" />
      <rect x="54" y="28" width="92" height="72" rx="16" fill={cor} />
      <path d="M86 90 h28" fill="none" />
    </g>
  ),
  // 1: redonda com duas antenas
  ({ cor }) => (
    <g {...traco}>
      <path d="M74 34 L62 14 M126 34 L138 14" fill="none" />
      <circle cx="62" cy="13" r="5" fill="#fff" />
      <circle cx="138" cy="13" r="5" fill="#fff" />
      <ellipse cx="100" cy="62" rx="50" ry="40" fill={cor} />
    </g>
  ),
  // 2: TV com orelhas de parafuso
  ({ cor }) => (
    <g {...traco}>
      <rect x="42" y="50" width="12" height="24" rx="4" fill="#c9ccd6" />
      <rect x="146" y="50" width="12" height="24" rx="4" fill="#c9ccd6" />
      <path d="M62 26 H138 L148 100 H52 Z" fill={cor} />
      <path d="M84 92 h32" fill="none" />
    </g>
  ),
  // 3: cúpula com luz
  ({ cor }) => (
    <g {...traco}>
      <rect x="92" y="8" width="16" height="14" rx="5" fill="#e5484d" />
      <path d="M52 100 V70 A48 48 0 0 1 148 70 V100 Z" fill={cor} />
      <path d="M86 92 q14 6 28 0" fill="none" />
    </g>
  ),
]

const olhos: ComponentType<PecaProps>[] = [
  // 0: dois olhos redondos
  ({ cor }) => (
    <g {...traco}>
      <circle cx="80" cy="62" r="13" fill="#fff" />
      <circle cx="120" cy="62" r="13" fill="#fff" />
      <circle cx="80" cy="62" r="6" fill={cor} stroke="none" />
      <circle cx="120" cy="62" r="6" fill={cor} stroke="none" />
      <circle cx="82" cy="60" r="2.5" fill={TINTA} stroke="none" />
      <circle cx="122" cy="60" r="2.5" fill={TINTA} stroke="none" />
    </g>
  ),
  // 1: visor
  ({ cor }) => (
    <g {...traco}>
      <rect x="67" y="50" width="66" height="24" rx="12" fill={cor} />
      <path d="M78 57 h14" stroke="#fff" stroke-width="5" />
    </g>
  ),
  // 2: um olho grande
  ({ cor }) => (
    <g {...traco}>
      <circle cx="100" cy="62" r="19" fill="#fff" />
      <circle cx="100" cy="62" r="10" fill={cor} />
      <circle cx="100" cy="62" r="4" fill={TINTA} stroke="none" />
      <circle cx="105" cy="56" r="3" fill="#fff" stroke="none" />
    </g>
  ),
  // 3: olhos de LED quadrados
  ({ cor }) => (
    <g {...traco}>
      <rect x="68" y="52" width="22" height="20" rx="4" fill={cor} />
      <rect x="110" y="52" width="22" height="20" rx="4" fill={cor} />
      <path d="M73 57 h6 M115 57 h6" stroke="#fff" stroke-width="3" />
    </g>
  ),
]

const corpos: ComponentType<PecaProps>[] = [
  // 0: caixa com botões
  ({ cor }) => (
    <g {...traco}>
      <rect x="52" y="98" width="96" height="86" rx="14" fill={cor} />
      <circle cx="82" cy="130" r="7" fill="#ffc53d" />
      <circle cx="100" cy="130" r="7" fill="#e5484d" />
      <circle cx="118" cy="130" r="7" fill="#30a46c" />
      <rect x="74" y="150" width="52" height="16" rx="6" fill="#fff" />
    </g>
  ),
  // 1: barril
  ({ cor }) => (
    <g {...traco}>
      <rect x="56" y="98" width="88" height="86" rx="40" fill={cor} />
      <path d="M58 126 H142 M58 156 H142" fill="none" />
    </g>
  ),
  // 2: ombros largos com raio
  ({ cor }) => (
    <g {...traco}>
      <path d="M46 100 H154 L140 184 H60 Z" fill={cor} />
      <path d="M104 116 L90 142 H104 L96 166 L116 134 H102 Z" fill="#ffc53d" />
    </g>
  ),
  // 3: bojudo com coração
  ({ cor }) => (
    <g {...traco}>
      <ellipse cx="100" cy="142" rx="52" ry="44" fill={cor} />
      <path d="M100 160 C78 146 82 126 94 128 C98 129 100 133 100 135 C100 133 102 129 106 128 C118 126 122 146 100 160 Z" fill="#e5484d" />
    </g>
  ),
]

const bracos: ComponentType<PecaProps>[] = [
  // 0: braço reto com garra
  ({ cor }) => (
    <g {...traco}>
      <rect x="140" y="110" width="36" height="14" rx="7" fill={cor} />
      <rect x="166" y="112" width="14" height="44" rx="7" fill={cor} />
      <path d="M164 156 l-6 14 M182 156 l6 14" fill="none" />
    </g>
  ),
  // 1: braço de mola
  ({ cor }) => (
    <g {...traco}>
      <path d="M146 120 l8 -8 l6 14 l6 -14 l6 14 l6 -14 l4 12" fill="none" />
      <circle cx="184" cy="130" r="10" fill={cor} />
    </g>
  ),
  // 2: braço curto com mão de bola
  ({ cor }) => (
    <g {...traco}>
      <path d="M146 120 L172 140" stroke-width="12" stroke={TINTA} />
      <path d="M146 120 L172 140" stroke-width="5" stroke={cor} />
      <circle cx="178" cy="146" r="12" fill={cor} />
    </g>
  ),
  // 3: braço acenando para cima
  ({ cor }) => (
    <g {...traco}>
      <rect x="142" y="110" width="30" height="14" rx="7" fill={cor} />
      <rect x="164" y="78" width="14" height="44" rx="7" fill={cor} />
      <circle cx="171" cy="72" r="10" fill="#fff" />
    </g>
  ),
]

const locomocoes: ComponentType<PecaProps>[] = [
  // 0: duas rodas
  ({ cor }) => (
    <g {...traco}>
      <rect x="64" y="182" width="72" height="12" rx="6" fill="#c9ccd6" />
      <circle cx="72" cy="212" r="22" fill={PNEU} />
      <circle cx="128" cy="212" r="22" fill={PNEU} />
      <circle cx="72" cy="212" r="9" fill={cor} />
      <circle cx="128" cy="212" r="9" fill={cor} />
    </g>
  ),
  // 1: esteira
  ({ cor }) => (
    <g {...traco}>
      <rect x="48" y="188" width="104" height="44" rx="22" fill={PNEU} />
      <circle cx="72" cy="210" r="11" fill={cor} />
      <circle cx="100" cy="210" r="11" fill={cor} />
      <circle cx="128" cy="210" r="11" fill={cor} />
    </g>
  ),
  // 2: pernas
  ({ cor }) => (
    <g {...traco}>
      <rect x="70" y="180" width="18" height="40" rx="6" fill="#c9ccd6" />
      <rect x="112" y="180" width="18" height="40" rx="6" fill="#c9ccd6" />
      <rect x="58" y="216" width="38" height="18" rx="8" fill={cor} />
      <rect x="104" y="216" width="38" height="18" rx="8" fill={cor} />
    </g>
  ),
  // 3: monociclo
  ({ cor }) => (
    <g {...traco}>
      <path d="M100 182 V206 M86 186 H114" fill="none" stroke-width="8" />
      <circle cx="100" cy="212" r="25" fill={PNEU} />
      <circle cx="100" cy="212" r="11" fill={cor} />
    </g>
  ),
]

export const PECAS: Record<Categoria, ComponentType<PecaProps>[]> = {
  cabeca: cabecas,
  olhos,
  corpo: corpos,
  bracos,
  locomocao: locomocoes,
}
