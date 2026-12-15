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
// - acessorio: o índice 0 é "nenhum". Cada acessório é desenhado em duas camadas, pedidas pela
//   prop `camada`: 'atras' (antes de tudo, ex.: espinhos, orelhas) e 'frente' (por último, ex.: chapéu).
//   Na frente, só por cima da cabeça (y < 48) ou da testa; tem que servir em qualquer cabeça.
// - Cor da peça = prop `cor` (preenchimento principal). Contorno sempre TINTA, 4 px.
// - Peças temáticas lembram ESTILOS e gêneros (blocos, monstrinho, espaço, dinossauro),
//   nunca personagens ou símbolos de marcas (Creeper, Pokébola, Pikachu...).

export interface PecaProps {
  cor: string
  camada?: 'atras' | 'frente'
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
  // 4 (tema blocos): cabeça cúbica pixelada
  ({ cor }) => (
    <g {...traco}>
      <rect x="54" y="22" width="92" height="78" rx="3" fill={cor} />
      <g stroke="none" fill={TINTA} fill-opacity="0.14">
        <rect x="56" y="24" width="16" height="16" />
        <rect x="104" y="24" width="16" height="16" />
        <rect x="128" y="40" width="16" height="16" />
        <rect x="56" y="80" width="16" height="18" />
        <rect x="112" y="80" width="16" height="18" />
      </g>
      <rect x="54" y="22" width="92" height="78" rx="3" fill="none" />
      <path d="M88 90 h24" fill="none" />
    </g>
  ),
  // 5 (tema espaço): capacete de astronauta
  ({ cor }) => (
    <g {...traco}>
      <rect x="62" y="84" width="76" height="18" rx="8" fill={cor} />
      <circle cx="100" cy="58" r="44" fill="#dff3ff" />
      <path d="M72 38 a36 36 0 0 1 22 -14" fill="none" stroke="#fff" stroke-width="7" />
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
  // 4 (tema blocos): olhos de pixel
  ({ cor }) => (
    <g {...traco} stroke-linejoin="miter">
      <rect x="70" y="52" width="20" height="20" fill="#fff" />
      <rect x="110" y="52" width="20" height="20" fill="#fff" />
      <rect x="80" y="58" width="10" height="10" fill={cor} stroke="none" />
      <rect x="120" y="58" width="10" height="10" fill={cor} stroke="none" />
    </g>
  ),
  // 5 (tema monstrinho): olhões brilhantes
  ({ cor }) => (
    <g {...traco}>
      <ellipse cx="80" cy="62" rx="15" ry="17" fill="#fff" />
      <ellipse cx="120" cy="62" rx="15" ry="17" fill="#fff" />
      <circle cx="81" cy="64" r="10" fill={cor} />
      <circle cx="121" cy="64" r="10" fill={cor} />
      <circle cx="85" cy="59" r="4" fill="#fff" stroke="none" />
      <circle cx="125" cy="59" r="4" fill="#fff" stroke="none" />
      <circle cx="78" cy="68" r="2" fill="#fff" stroke="none" />
      <circle cx="118" cy="68" r="2" fill="#fff" stroke="none" />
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
  // 4 (tema blocos): corpo de bloco
  ({ cor }) => (
    <g {...traco}>
      <rect x="54" y="98" width="92" height="86" rx="3" fill={cor} />
      <g stroke="none" fill={TINTA} fill-opacity="0.14">
        <rect x="56" y="100" width="18" height="18" />
        <rect x="92" y="118" width="18" height="18" />
        <rect x="126" y="100" width="18" height="18" />
        <rect x="74" y="154" width="18" height="18" />
        <rect x="126" y="148" width="18" height="18" />
      </g>
      <rect x="54" y="98" width="92" height="86" rx="3" fill="none" />
    </g>
  ),
  // 5 (tema espaço): mochila a jato
  ({ cor }) => (
    <g {...traco}>
      <rect x="38" y="106" width="20" height="58" rx="8" fill="#c9ccd6" />
      <rect x="142" y="106" width="20" height="58" rx="8" fill="#c9ccd6" />
      <path d="M42 166 l6 14 l6 -14 M146 166 l6 14 l6 -14" fill="#ffc53d" />
      <rect x="52" y="98" width="96" height="86" rx="20" fill={cor} />
      <circle cx="100" cy="138" r="16" fill="#dff3ff" />
      <circle cx="100" cy="138" r="6" fill="#3da5ff" stroke="none" />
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
  // 4 (tema dinossauro): bracinho com garras
  ({ cor }) => (
    <g {...traco}>
      <rect x="140" y="112" width="30" height="16" rx="8" fill={cor} />
      <path d="M168 114 l14 -4 M170 120 l16 0 M168 126 l14 4" fill="none" stroke-width="5" />
    </g>
  ),
  // 5 (tema espaço): braço-foguete
  ({ cor }) => (
    <g {...traco}>
      <rect x="140" y="112" width="22" height="12" rx="6" fill="#c9ccd6" />
      <path d="M160 108 H180 L192 118 L180 128 H160 Z" fill={cor} />
      <path d="M160 112 l-8 6 l8 6" fill="#ffc53d" />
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
  // 4 (tema blocos): pés de bloco
  ({ cor }) => (
    <g {...traco} stroke-linejoin="miter">
      <rect x="68" y="182" width="24" height="34" fill="#c9ccd6" />
      <rect x="108" y="182" width="24" height="34" fill="#c9ccd6" />
      <rect x="62" y="214" width="34" height="20" fill={cor} />
      <rect x="104" y="214" width="34" height="20" fill={cor} />
    </g>
  ),
  // 5 (tema espaço): foguete
  ({ cor }) => (
    <g {...traco}>
      <path d="M86 210 Q100 240 114 210 Z" fill="#ffc53d" />
      <path d="M94 212 Q100 228 106 212 Z" fill="#f76b15" stroke="none" />
      <path d="M70 182 H130 L118 212 H82 Z" fill={cor} />
    </g>
  ),
]

// Acessórios (Q29): 0 = nenhum. Cada um decide o que desenha em cada camada.
// Os evocativos lembram o MUNDO de um jogo sem reproduzir um item icônico dele:
// espada de pixel em qualquer cor (não a de diamante ciano), rabinho em zigue-zague
// (não o do Pikachu, sem base marrom), boné com headset (nada de logo ou rosto padrão).
const acessorios: ComponentType<PecaProps>[] = [
  // 0: nenhum
  () => null,
  // 1 (fantasia): chifre de unicórnio na testa
  ({ cor, camada }) =>
    camada !== 'frente' ? null : (
      <g {...traco}>
        <path d="M90 36 L100 0 L110 36 Z" fill={cor} />
        <path d="M93 26 L106 22 M95 16 L104 13" fill="none" stroke-width="3" />
      </g>
    ),
  // 2 (lembra jogos de blocos): espada de pixel ao lado do corpo, atrás do braço direito
  ({ cor, camada }) =>
    camada !== 'atras' ? null : (
      <g {...traco} stroke-linejoin="miter" transform="translate(74 -8) rotate(14 100 120)">
        <rect x="93" y="24" width="14" height="136" fill={cor} />
        <rect x="96" y="12" width="8" height="12" fill={cor} />
        <rect x="97" y="28" width="4" height="126" fill="#fff" fill-opacity="0.45" stroke="none" />
        <rect x="78" y="160" width="44" height="10" fill="#6b6e85" />
        <rect x="94" y="170" width="12" height="28" fill="#8a5a3b" />
        <rect x="91" y="198" width="18" height="10" fill="#6b6e85" />
      </g>
    ),
  // 3 (aventura): chapéu de explorador
  ({ cor, camada }) =>
    camada !== 'frente' ? null : (
      <g {...traco}>
        <ellipse cx="100" cy="30" rx="60" ry="10" fill={cor} />
        <path d="M70 30 Q72 2 100 2 Q128 2 130 30 Z" fill={cor} />
        <path d="M71 22 Q100 28 129 22" fill="none" stroke-width="6" />
      </g>
    ),
  // 4 (lembra monstrinhos de bolso): rabinho de raio saindo de trás do corpo
  ({ cor, camada }) =>
    camada !== 'atras' ? null : (
      <g {...traco}>
        <path d="M134 168 L166 156 L156 140 L184 126 L174 110 L198 92 L168 102 L176 118 L148 130 L156 146 L130 154 Z" fill={cor} />
      </g>
    ),
  // 5 (lembra avatar de jogo / streamer): boné de lado com headset e microfone
  ({ cor, camada }) =>
    camada !== 'frente' ? null : (
      <g {...traco}>
        <path d="M50 64 Q50 14 100 14 Q150 14 150 64" fill="none" stroke-width="10" stroke={TINTA} />
        <path d="M68 32 Q70 6 100 6 Q130 6 132 32 Z" fill={cor} />
        <path d="M122 30 Q150 22 172 30 Q150 38 122 34 Z" fill={cor} />
        <rect x="40" y="48" width="18" height="30" rx="7" fill="#6b6e85" />
        <rect x="142" y="48" width="18" height="30" rx="7" fill="#6b6e85" />
        <path d="M50 78 Q54 96 74 94" fill="none" stroke-width="4" />
        <circle cx="78" cy="94" r="5" fill={TINTA} />
      </g>
    ),
]

export const PECAS: Record<Categoria, ComponentType<PecaProps>[]> = {
  cabeca: cabecas,
  olhos,
  corpo: corpos,
  bracos,
  locomocao: locomocoes,
  acessorio: acessorios,
}
