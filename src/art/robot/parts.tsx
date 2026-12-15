import type { ComponentType } from 'preact'
import type { Categoria } from '../../robot/model'

// Peças do robô no estilo "meio a meio" (Q39), redesenhadas a partir das folhas do GPT em arte/3-pecas/.
// Todos os direitos reservados: ver LICENSE.
//
// FORMATO DE PEÇA (o contrato que garante o encaixe de todas as combinações):
// - Área do robô: viewBox 0 0 200 240, centro em x = 100.
// - cabeca:    entre y 2 e 100, largura até x 42–158 (orelhas incluídas). Toda cabeça traz o
//              pescoço (y 92–106) e uma TELA de rosto que cobre pelo menos x 64–136, y 38–86.
// - olhos:     o rosto inteiro (olhos + boca), dentro de x 66–134 e y 40–84; cabe em qualquer tela.
// - corpo:     entre y 98 e 186, largura até x 46–154; ombros em (150, 118).
// - bracos:    desenha só o braço DIREITO a partir do ombro (150, 118), até x 192;
//              o esquerdo é o espelho automático em torno de x = 100.
// - locomocao: entre y 178 e 238.
// - acessorio: o índice 0 é "nenhum". Cada acessório é desenhado em duas camadas, pedidas pela
//   prop `camada`: 'atras' (antes de tudo) e 'frente' (por último, ex.: chapéu).
//   Na frente, só por cima da cabeça (y < 40); tem que servir em qualquer cabeça.
// - Cor da peça = prop `cor` (preenchimento principal). Contorno sempre TINTA, 5 px, cantos redondos.
// - Peças temáticas lembram ESTILOS e gêneros (blocos, monstrinho, espaço, dinossauro),
//   nunca personagens ou símbolos de marcas (Creeper, Pokébola, Pikachu...).

export interface PecaProps {
  cor: string
  camada?: 'atras' | 'frente'
}

export const TINTA = '#2b2d42'
const METAL = '#c9ccd6'
const TELA = '#fffaf0'
const ORELHA = '#3da5ff'
const LINGUA = '#f38ba0'
const BRILHO = { fill: '#fff', stroke: 'none', 'fill-opacity': 0.7 } as const
const traco = { stroke: TINTA, 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' } as const
const quadrado = { ...traco, 'stroke-linejoin': 'miter', 'stroke-linecap': 'square' } as const

/** Cano contornado (braços, molas): o contorno é um traço mais grosso por baixo. */
function Tubo({ d, cor, w = 9 }: { d: string; cor: string; w?: number }) {
  return (
    <>
      <path d={d} fill="none" stroke={TINTA} stroke-width={w + 10} stroke-linecap="round" stroke-linejoin="round" />
      <path d={d} fill="none" stroke={cor} stroke-width={w} stroke-linecap="round" stroke-linejoin="round" />
    </>
  )
}

function estrela(cx: number, cy: number, R: number, r: number): string {
  const p: string[] = []
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2
    const raio = i % 2 === 0 ? R : r
    p.push(`${(cx + raio * Math.cos(a)).toFixed(1)} ${(cy + raio * Math.sin(a)).toFixed(1)}`)
  }
  return `M${p.join(' L')} Z`
}

const Pescoco = () => <rect x="86" y="90" width="28" height="16" rx="5" fill={METAL} {...traco} />
const Orelhas = ({ y = 50 }: { y?: number }) => (
  <g {...traco}>
    <rect x="40" y={y} width="20" height="30" rx="10" fill={ORELHA} />
    <rect x="140" y={y} width="20" height="30" rx="10" fill={ORELHA} />
  </g>
)
const Tela = ({ x = 62, y = 36, w = 76, h = 52, rx = 16 }) => (
  <rect x={x} y={y} width={w} height={h} rx={rx} fill={TELA} {...traco} />
)

const cabecas: ComponentType<PecaProps>[] = [
  // 0: quadrada de cantos redondos, antena de bolinha e orelhas (o robô do estilo escolhido)
  ({ cor }) => (
    <g {...traco}>
      <Pescoco />
      <Orelhas />
      <path d="M100 24 V14" fill="none" />
      <rect x="90" y="20" width="20" height="8" rx="4" fill={ORELHA} />
      <circle cx="100" cy="11" r="8" fill="#f76b15" />
      <circle cx="97" cy="8" r="2.5" {...BRILHO} />
      <rect x="50" y="26" width="100" height="70" rx="24" fill={cor} />
      <Tela />
    </g>
  ),
  // 1: redonda com duas antenas
  ({ cor }) => (
    <g {...traco}>
      <Pescoco />
      <path d="M78 30 L64 12 M122 30 L136 12" fill="none" />
      <circle cx="63" cy="11" r="7" fill="#ffc53d" />
      <circle cx="137" cy="11" r="7" fill="#ffc53d" />
      <ellipse cx="100" cy="62" rx="54" ry="42" fill={cor} />
      <Tela x={64} y={38} w={72} h={48} rx={22} />
    </g>
  ),
  // 2: TV com orelhas de parafuso e anteninha em V
  ({ cor }) => (
    <g {...traco}>
      <Pescoco />
      <path d="M100 24 L82 6 M100 24 L118 6" fill="none" />
      <circle cx="45" cy="62" r="9" fill={METAL} />
      <circle cx="155" cy="62" r="9" fill={METAL} />
      <path d="M41 58 l8 8 M151 58 l8 8" fill="none" stroke-width="3" />
      <rect x="50" y="24" width="100" height="74" rx="14" fill={cor} />
      <Tela x={60} y={34} w={70} h={52} rx={12} />
      <circle cx="140" cy="48" r="4" fill={TINTA} stroke="none" />
      <circle cx="140" cy="62" r="4" fill={TINTA} stroke="none" />
    </g>
  ),
  // 3: cúpula com luz no topo
  ({ cor }) => (
    <g {...traco}>
      <Pescoco />
      <path d="M86 6 l-6 -4 M114 6 l6 -4" fill="none" stroke-width="4" />
      <path d="M90 22 V14 a10 10 0 0 1 20 0 V22 Z" fill="#e5484d" />
      <Orelhas y={52} />
      <path d="M52 92 V68 A48 46 0 0 1 148 68 V92 Z" fill={cor} />
      <rect x="46" y="86" width="108" height="14" rx="7" fill={cor} />
      <Tela x={64} y={40} w={72} h={44} rx={18} />
    </g>
  ),
  // 4 (tema blocos): cabeça cúbica pixelada
  ({ cor }) => (
    <g {...quadrado}>
      <Pescoco />
      <rect x="86" y="10" width="28" height="14" fill={cor} />
      <path d="M62 24 H138 V34 H148 V88 H138 V98 H62 V88 H52 V34 H62 Z" fill={cor} />
      <g stroke="none" fill={TINTA} fill-opacity="0.15">
        <rect x="64" y="26" width="12" height="8" />
        <rect x="126" y="26" width="12" height="8" />
        <rect x="54" y="74" width="8" height="12" />
        <rect x="138" y="44" width="8" height="12" />
      </g>
      <rect x="64" y="38" width="72" height="48" fill={TELA} />
    </g>
  ),
  // 5 (tema espaço): capacete de astronauta com visor
  ({ cor }) => (
    <g {...traco}>
      <Pescoco />
      <circle cx="46" cy="60" r="9" fill={METAL} />
      <circle cx="154" cy="60" r="9" fill={METAL} />
      <circle cx="100" cy="56" r="50" fill={cor} />
      <rect x="60" y="30" width="80" height="58" rx="26" fill="#e3f4ff" />
      <path d="M72 46 Q76 36 88 34" fill="none" stroke="#fff" stroke-width="6" />
      <rect x="64" y="90" width="72" height="14" rx="7" fill={cor} />
      <circle cx="88" cy="97" r="2.5" fill={TINTA} stroke="none" />
      <circle cx="100" cy="97" r="2.5" fill={TINTA} stroke="none" />
      <circle cx="112" cy="97" r="2.5" fill={TINTA} stroke="none" />
    </g>
  ),
]

/** Boca sorridente comum a quase todos os rostos. */
const Boca = ({ y = 72 }: { y?: number }) => (
  <path d={`M90 ${y} Q100 ${y + 12} 110 ${y} Z`} fill={LINGUA} {...traco} stroke-width="4" />
)

const olhos: ComponentType<PecaProps>[] = [
  // 0: dois olhos redondos
  ({ cor }) => (
    <g {...traco} stroke-width="4">
      <circle cx="82" cy="56" r="11" fill={cor} />
      <circle cx="118" cy="56" r="11" fill={cor} />
      <circle cx="82" cy="57" r="6" fill={TINTA} stroke="none" />
      <circle cx="118" cy="57" r="6" fill={TINTA} stroke="none" />
      <circle cx="85" cy="52" r="3.5" fill="#fff" stroke="none" />
      <circle cx="121" cy="52" r="3.5" fill="#fff" stroke="none" />
      <Boca />
    </g>
  ),
  // 1: visor
  ({ cor }) => (
    <g {...traco} stroke-width="4">
      <rect x="68" y="46" width="64" height="20" rx="10" fill={TINTA} />
      <rect x="82" y="50" width="7" height="12" rx="3.5" fill={cor} stroke="none" />
      <rect x="111" y="50" width="7" height="12" rx="3.5" fill={cor} stroke="none" />
      <Boca y={73} />
    </g>
  ),
  // 2: um olho grande
  ({ cor }) => (
    <g {...traco} stroke-width="4">
      <circle cx="100" cy="56" r="17" fill="#fff" />
      <circle cx="100" cy="57" r="10" fill={cor} />
      <circle cx="100" cy="57" r="5" fill={TINTA} stroke="none" />
      <circle cx="105" cy="51" r="3.5" fill="#fff" stroke="none" />
      <path d="M92 79 Q100 85 108 79" fill="none" />
    </g>
  ),
  // 3: olhos de LED quadrados
  ({ cor }) => (
    <g {...traco} stroke-width="4">
      <rect x="70" y="46" width="22" height="20" rx="5" fill={cor} />
      <rect x="108" y="46" width="22" height="20" rx="5" fill={cor} />
      <rect x="75" y="51" width="7" height="6" rx="2" fill="#fff" stroke="none" />
      <rect x="113" y="51" width="7" height="6" rx="2" fill="#fff" stroke="none" />
      <Boca y={73} />
    </g>
  ),
  // 4 (tema blocos): olhos e boca de pixel
  ({ cor }) => (
    <g {...quadrado} stroke-width="4">
      <rect x="72" y="46" width="18" height="18" fill="#fff" />
      <rect x="110" y="46" width="18" height="18" fill="#fff" />
      <rect x="81" y="51" width="9" height="9" fill={cor} stroke="none" />
      <rect x="119" y="51" width="9" height="9" fill={cor} stroke="none" />
      <path d="M88 72 H94 V78 H106 V72 H112" fill="none" />
    </g>
  ),
  // 5 (tema monstrinho): três olhões brilhantes e um dentinho
  ({ cor }) => (
    <g {...traco} stroke-width="4">
      <circle cx="76" cy="58" r="10" fill="#fff" />
      <circle cx="124" cy="58" r="10" fill="#fff" />
      <circle cx="100" cy="51" r="12" fill="#fff" />
      <circle cx="77" cy="59" r="6" fill={cor} />
      <circle cx="125" cy="59" r="6" fill={cor} />
      <circle cx="100" cy="52" r="7" fill={cor} />
      <circle cx="79" cy="56" r="2.5" fill="#fff" stroke="none" />
      <circle cx="127" cy="56" r="2.5" fill="#fff" stroke="none" />
      <circle cx="103" cy="49" r="3" fill="#fff" stroke="none" />
      <Boca y={72} />
      <path d="M95 73 l3 5 l3 -5" fill="#fff" stroke-width="2.5" />
    </g>
  ),
]

const corpos: ComponentType<PecaProps>[] = [
  // 0: caixa com estrela no peito (o robô do estilo escolhido)
  ({ cor }) => (
    <g {...traco}>
      <rect x="54" y="100" width="92" height="84" rx="18" fill={cor} />
      <path d={estrela(100, 142, 22, 10)} fill="#ffc53d" />
    </g>
  ),
  // 1: barril
  ({ cor }) => (
    <g {...traco}>
      <rect x="54" y="100" width="92" height="84" rx="38" fill={cor} />
      <path d="M58 126 H142 M58 158 H142" fill="none" />
      <path d="M84 104 Q78 142 84 180 M116 104 Q122 142 116 180" fill="none" stroke-width="3.5" />
    </g>
  ),
  // 2: ombros largos com raio no peito
  ({ cor }) => (
    <g {...traco}>
      <path d="M48 108 Q46 100 56 100 H144 Q154 100 152 108 L140 178 Q139 184 132 184 H68 Q61 184 60 178 Z" fill={cor} />
      <path d="M106 112 L88 144 H102 L94 170 L118 134 H104 L112 112 Z" fill="#ffc53d" />
    </g>
  ),
  // 3: bojudo com coração
  ({ cor }) => (
    <g {...traco}>
      <ellipse cx="100" cy="142" rx="52" ry="44" fill={cor} />
      <path d="M100 162 C76 148 80 124 94 126 C98 127 100 131 100 134 C100 131 102 127 106 126 C120 124 124 148 100 162 Z" fill="#e5484d" />
      <path d="M70 120 Q76 110 88 106" fill="none" stroke="#fff" stroke-width="5" stroke-opacity="0.6" />
    </g>
  ),
  // 4 (tema blocos): corpo de bloco
  ({ cor }) => (
    <g {...quadrado}>
      <path d="M64 100 H136 V110 H146 V174 H136 V184 H64 V174 H54 V110 H64 Z" fill={cor} />
      <g fill="#fff">
        <rect x="82" y="124" width="14" height="14" />
        <rect x="104" y="124" width="14" height="14" />
        <rect x="82" y="146" width="14" height="14" />
        <rect x="104" y="146" width="14" height="14" />
      </g>
      <g stroke="none" fill={TINTA} fill-opacity="0.15">
        <rect x="56" y="112" width="8" height="12" />
        <rect x="136" y="160" width="8" height="12" />
      </g>
    </g>
  ),
  // 5 (tema espaço): mochila a jato
  ({ cor }) => (
    <g {...traco}>
      <path d="M44 166 l6 16 l6 -16 Z M144 166 l6 16 l6 -16 Z" fill="#ffc53d" />
      <rect x="36" y="110" width="28" height="58" rx="10" fill={METAL} />
      <rect x="136" y="110" width="28" height="58" rx="10" fill={METAL} />
      <rect x="54" y="100" width="92" height="84" rx="20" fill={cor} />
      <rect x="80" y="122" width="9" height="34" rx="4.5" fill="#fff" />
      <rect x="96" y="122" width="9" height="34" rx="4.5" fill="#fff" />
      <rect x="112" y="122" width="9" height="34" rx="4.5" fill="#fff" />
    </g>
  ),
]

const Ombro = ({ cor }: { cor: string }) => <circle cx="150" cy="118" r="10" fill={cor} {...traco} />

const bracos: ComponentType<PecaProps>[] = [
  // 0: braço com garra em C (o robô do estilo escolhido)
  ({ cor }) => (
    <g {...traco}>
      <Tubo d="M150 118 L172 150" cor={cor} />
      <Ombro cor={cor} />
      <path d="M170 172 A13 13 0 1 1 186 168" fill="none" stroke={TINTA} stroke-width="19" />
      <path d="M170 172 A13 13 0 1 1 186 168" fill="none" stroke={cor} stroke-width="9" />
    </g>
  ),
  // 1: braço de mola
  ({ cor }) => (
    <g {...traco}>
      <path d="M152 120 l6 -10 l6 18 l6 -18 l6 18 l6 -12" fill="none" stroke-width="5" />
      <Ombro cor={cor} />
      <circle cx="184" cy="130" r="11" fill={cor} />
      <circle cx="180" cy="126" r="3" {...BRILHO} />
    </g>
  ),
  // 2: braço curto com mão de bola
  ({ cor }) => (
    <g {...traco}>
      <Tubo d="M150 118 L170 140" cor={cor} />
      <Ombro cor={cor} />
      <circle cx="177" cy="148" r="13" fill={cor} />
      <circle cx="172" cy="143" r="3.5" {...BRILHO} />
    </g>
  ),
  // 3: braço acenando para cima
  ({ cor }) => (
    <g {...traco}>
      <Tubo d="M150 118 L170 112 L174 86" cor={cor} />
      <Ombro cor={cor} />
      <path d="M166 80 A12 12 0 1 1 182 80" fill="none" stroke={TINTA} stroke-width="18" />
      <path d="M166 80 A12 12 0 1 1 182 80" fill="none" stroke={cor} stroke-width="8" />
      <path d="M186 52 l5 -6 M192 62 l7 -2" fill="none" stroke-width="3.5" />
    </g>
  ),
  // 4 (tema dinossauro): bracinho com garras
  ({ cor }) => (
    <g {...traco}>
      <Tubo d="M150 118 L164 132" cor={cor} w={12} />
      <Ombro cor={cor} />
      <ellipse cx="172" cy="138" rx="12" ry="10" fill={cor} />
      <path d="M170 146 l-2 10 l6 -7 M178 145 l2 10 l3 -9 M183 139 l8 6 l-3 -8" fill="#fff" stroke-width="3" />
    </g>
  ),
  // 5 (tema espaço): braço-foguete
  ({ cor }) => (
    <g {...traco}>
      <Tubo d="M150 118 L160 128" cor={METAL} w={8} />
      <path d="M156 124 l-6 10 l12 -4 Z" fill="#ffc53d" stroke-width="3.5" />
      <path d="M158 116 L172 112 Q188 112 192 126 Q186 138 172 140 L158 136 Z" fill={cor} />
      <circle cx="176" cy="126" r="5" fill={TELA} stroke-width="3.5" />
      <Ombro cor={METAL} />
    </g>
  ),
]

const locomocoes: ComponentType<PecaProps>[] = [
  // 0: duas rodas
  ({ cor }) => (
    <g {...traco}>
      <rect x="64" y="180" width="72" height="14" rx="7" fill={METAL} />
      <circle cx="70" cy="214" r="22" fill={cor} />
      <circle cx="130" cy="214" r="22" fill={cor} />
      <circle cx="70" cy="214" r="9" fill={TELA} />
      <circle cx="130" cy="214" r="9" fill={TELA} />
    </g>
  ),
  // 1: esteira (o robô do estilo escolhido)
  ({ cor }) => (
    <g {...traco}>
      <rect x="84" y="178" width="32" height="14" rx="5" fill={METAL} />
      <rect x="44" y="188" width="112" height="46" rx="23" fill={cor} />
      <circle cx="72" cy="211" r="11" fill="#fff" fill-opacity="0.55" />
      <circle cx="100" cy="211" r="11" fill="#fff" fill-opacity="0.55" />
      <circle cx="128" cy="211" r="11" fill="#fff" fill-opacity="0.55" />
    </g>
  ),
  // 2: pernas com botas
  ({ cor }) => (
    <g {...traco}>
      <rect x="70" y="178" width="18" height="38" rx="6" fill={METAL} />
      <rect x="112" y="178" width="18" height="38" rx="6" fill={METAL} />
      <path d="M58 234 V222 Q58 208 79 208 Q100 208 100 222 V234 Z" fill={cor} />
      <path d="M100 234 V222 Q100 208 121 208 Q142 208 142 222 V234 Z" fill={cor} />
      <path d="M60 226 H98 M102 226 H140" fill="none" stroke-width="3.5" />
    </g>
  ),
  // 3: monociclo
  ({ cor }) => (
    <g {...traco}>
      <rect x="82" y="178" width="36" height="12" rx="6" fill={METAL} />
      <rect x="94" y="186" width="12" height="22" rx="4" fill={METAL} />
      <circle cx="100" cy="212" r="25" fill={cor} />
      <circle cx="100" cy="212" r="10" fill={TELA} />
    </g>
  ),
  // 4 (tema blocos): pés de bloco
  ({ cor }) => (
    <g {...quadrado}>
      <rect x="70" y="180" width="20" height="30" fill={METAL} />
      <rect x="110" y="180" width="20" height="30" fill={METAL} />
      <rect x="56" y="206" width="42" height="28" fill={cor} />
      <rect x="102" y="206" width="42" height="28" fill={cor} />
      <g stroke="none" fill={TINTA} fill-opacity="0.15">
        <rect x="58" y="224" width="10" height="8" />
        <rect x="132" y="208" width="10" height="8" />
      </g>
    </g>
  ),
  // 5 (tema espaço): propulsor de foguete
  ({ cor }) => (
    <g {...traco}>
      <path d="M84 212 Q100 246 116 212 Z" fill="#ffc53d" />
      <path d="M92 214 Q100 232 108 214 Z" fill="#f76b15" stroke="none" />
      <path d="M68 180 H132 L120 214 H80 Z" fill={cor} />
      <rect x="62" y="178" width="76" height="12" rx="6" fill={METAL} />
    </g>
  ),
]

// Acessórios (Q29): 0 = nenhum. Cada um decide o que desenha em cada camada.
// Os evocativos lembram o MUNDO de um jogo sem reproduzir um item icônico dele:
// espada de pixel com lâmina sempre cinza (a cor escolhida vai no cabo; nunca vira "espada de
// diamante" ciano), rabinho de raio (sem base marrom), boné com headset (nada de logo ou rosto).
const acessorios: ComponentType<PecaProps>[] = [
  // 0: nenhum
  () => null,
  // 1 (fantasia): chifre de unicórnio na testa
  ({ cor, camada }) =>
    camada !== 'frente' ? null : (
      <g {...traco}>
        <path d="M84 38 L100 -2 L116 38 Q100 44 84 38 Z" fill={cor} />
        <path d="M89 28 L111 20 M93 16 L106 11" fill="none" stroke-width="4" />
      </g>
    ),
  // 2 (lembra jogos de blocos): espada de pixel atrás do braço direito
  ({ cor, camada }) =>
    camada !== 'atras' ? null : (
      <g {...quadrado} transform="translate(74 -8) rotate(14 100 120)">
        <path d="M92 26 H96 V18 H104 V26 H108 V160 H92 Z" fill="#b9bdcb" />
        <rect x="97" y="30" width="4" height="124" fill="#fff" fill-opacity="0.6" stroke="none" />
        <rect x="76" y="160" width="48" height="12" fill={cor} />
        <rect x="93" y="172" width="14" height="26" fill="#8a5a3b" />
        <rect x="90" y="198" width="20" height="12" fill={cor} />
      </g>
    ),
  // 3 (aventura): chapéu de explorador
  ({ cor, camada }) =>
    camada !== 'frente' ? null : (
      <g {...traco}>
        <ellipse cx="100" cy="30" rx="64" ry="11" fill={cor} />
        <path d="M68 30 Q68 0 100 0 Q132 0 132 30 Z" fill={cor} />
        <path d="M69 20 Q100 27 131 20" fill="none" stroke-width="7" />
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
        <path d="M48 62 Q48 10 100 10 Q152 10 152 62" fill="none" stroke-width="10" />
        <path d="M66 30 Q68 2 100 2 Q132 2 134 30 Z" fill={cor} />
        <path d="M122 28 Q152 18 176 28 Q152 38 122 34 Z" fill={cor} />
        <rect x="36" y="46" width="22" height="34" rx="9" fill="#6b6e85" />
        <rect x="142" y="46" width="22" height="34" rx="9" fill="#6b6e85" />
        <path d="M48 80 Q52 98 72 96" fill="none" stroke-width="4" />
        <rect x="70" y="90" width="14" height="10" rx="5" fill={TINTA} />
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

/** Rosto tonto (Q39, pose 4): substitui os olhos por um instante depois de bater numa parede. */
export function RostoTonto() {
  return (
    <g {...traco} stroke-width="4" fill="none">
      <path d="M82 56 m-2 0 a2 2 0 1 1 4 0 a5 5 0 1 1 -9 -1 a8 8 0 1 1 15 2" />
      <path d="M118 56 m-2 0 a2 2 0 1 1 4 0 a5 5 0 1 1 -9 -1 a8 8 0 1 1 15 2" />
      <path d="M88 78 q4 -5 8 0 q4 5 8 0 q4 -5 8 0" />
    </g>
  )
}

/** Estrelinhas girando em volta da cabeça tonta. */
export function EstrelasTontas() {
  const e = (x: number, y: number) => (
    <path
      d={`M${x} ${y - 8} L${x + 2.5} ${y - 2.5} L${x + 8} ${y} L${x + 2.5} ${y + 2.5} L${x} ${y + 8} L${x - 2.5} ${y + 2.5} L${x - 8} ${y} L${x - 2.5} ${y - 2.5} Z`}
      fill="#ffc53d"
      {...traco}
      stroke-width="3"
    />
  )
  return (
    <g class="estrelas-tontas">
      <ellipse cx="100" cy="14" rx="46" ry="9" fill="none" stroke={TINTA} stroke-width="3" stroke-dasharray="4 8" />
      {e(56, 14)}
      {e(100, 4)}
      {e(144, 14)}
    </g>
  )
}
