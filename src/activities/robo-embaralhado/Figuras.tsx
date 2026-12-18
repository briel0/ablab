import type { ComponentChildren, ComponentType } from 'preact'
import type { Robo } from '../../robot/model'
import { Robot } from '../../robot/Robot'
import { sfx } from '../../sound'
import { estrela } from './Cenarios'

// As figuras que funcionam ao toque (Q53, Q55, Q56), todas em SVG para poderem se mexer.
// Cada uma tem um elemento `fx-alvo`, que pulsa antes do primeiro toque, e partes `fx-*` que o CSS
// anima quando a raiz ganha a classe `ativa` (style.css, "Figuras que funcionam").
// A raiz troca de chave a cada toque, então a animação recomeça do zero.
//
// Coordenadas como nos cenários: 2×2 = 200×200, 2×3 = 200×300, 3×3 = 300×300, 4×4 = 400×400.
// Estilo dos cenários e do robô (Q39): flat, contorno TINTA, paleta fixa, sem gradiente.
// Nos tabuleiros grandes, cada peça da borda tem algo com forma e cor próprias.

export interface PropsDesenho {
  vez: number
  pulsar: boolean
  robo: Robo
}

export interface DefFigura {
  Desenho: ComponentType<PropsDesenho>
  som: () => void
}

const TINTA = '#2b2d42'
const tr = { stroke: TINTA, 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' } as const

function Raiz({ nome, vez, pulsar, children }: { nome: string; vez: number; pulsar: boolean; children: ComponentChildren }) {
  return (
    <g key={vez} class={`fig fig-${nome} ${vez > 0 ? 'ativa' : ''} ${pulsar ? 'pulsando' : ''}`}>
      {children}
    </g>
  )
}

function Fundo({ W, H, ceu, chao, chaoY }: { W: number; H: number; ceu: string; chao: string; chaoY: number }) {
  return (
    <>
      <rect width={W} height={H} fill={ceu} />
      <rect y={chaoY} width={W} height={H - chaoY} fill={chao} />
      <path d={`M0 ${chaoY} H${W}`} stroke={TINTA} stroke-width="3" opacity="0.25" />
    </>
  )
}

const Sol = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
      const c = Math.cos((a * Math.PI) / 180)
      const s = Math.sin((a * Math.PI) / 180)
      return <path key={a} d={`M${x + c * (r + 4)} ${y + s * (r + 4)} L${x + c * (r + 10)} ${y + s * (r + 10)}`} stroke="#f76b15" />
    })}
    <circle cx={x} cy={y} r={r} fill="#ffc53d" />
  </g>
)

const Nuvem = ({ x, y }: { x: number; y: number }) => (
  <path d={`M${x - 18} ${y + 6} a9 9 0 0 1 6 -15 a12 12 0 0 1 22 -2 a9 9 0 0 1 8 17 Z`} fill="#fff" />
)

// ---------- Fase 2 (2×2): foguete. O botão do painel faz a contagem e o foguete decola. ----------

const Foguete = ({ vez, pulsar }: PropsDesenho) => (
  <Raiz nome="foguete" vez={vez} pulsar={pulsar}>
    <Fundo W={200} H={200} ceu="#cdeaff" chao="#9aa0b5" chaoY={172} />
    <g {...tr}>
      <Sol x={26} y={26} r={12} />
      <Nuvem x={176} y={34} />
      {/* torre de lançamento */}
      <rect x="20" y="58" width="18" height="114" fill="#e5484d" />
      <path d="M20 80 L38 96 M38 80 L20 96 M20 112 L38 128 M38 112 L20 128 M20 144 L38 160 M38 144 L20 160" fill="none" stroke-width="2.5" />
      <path d="M38 100 H74" stroke-width="5" />
      {/* fumaça (aparece na decolagem) */}
      {[
        [62, 168, 12],
        [138, 168, 12],
        [48, 176, 9],
        [152, 176, 9],
      ].map(([x, y, r]) => (
        <circle key={x} class="fx-fumaca" cx={x} cy={y} r={r} fill="#fff" />
      ))}
      <g class="fx-foguete">
        <path class="fx-chama" d="M86 160 Q100 206 114 160 Z" fill="#ffc53d" />
        <path d="M75 122 L56 152 V164 L75 152 Z M125 122 L144 152 V164 L125 152 Z" fill="#e5484d" />
        <path d="M86 150 h28 l4 12 h-36 Z" fill="#6b6e85" />
        <path d="M75 152 V70 Q75 42 100 26 Q125 42 125 70 V152 Z" fill="#fff" />
        <path d="M80 56 Q86 38 100 28 Q114 38 120 56 Z" fill="#e5484d" />
        <circle cx="100" cy="86" r="13" fill="#3da5ff" />
        <path d="M94 80 a7 7 0 0 1 8 -3" fill="none" stroke="#fff" />
        <path d="M75 124 H125" fill="none" />
      </g>
      <rect x="56" y="162" width="88" height="10" fill="#6b6e85" />
      {/* painel de controle */}
      <rect x="150" y="118" width="44" height="54" rx="6" fill="#3d63dd" />
      {[160, 172, 184].map((x, i) => (
        <circle key={x} class={`fx-luz fx-luz-${i}`} cx={x} cy="130" r="4" fill="#fff" stroke-width="2" />
      ))}
      <circle class="fx-alvo fx-botao" cx="172" cy="154" r="11" fill="#e5484d" />
    </g>
  </Raiz>
)

// ---------- Fase 3 (2×2): semente. O regador molha e a semente vira flor. ----------

const Semente = ({ vez, pulsar }: PropsDesenho) => (
  <Raiz nome="semente" vez={vez} pulsar={pulsar}>
    <Fundo W={200} H={200} ceu="#cdeaff" chao="#8fd19e" chaoY={160} />
    <g {...tr}>
      <Sol x={26} y={26} r={12} />
      {/* joaninha e pazinha */}
      <path d="M14 184 a10 9 0 0 1 20 0 Z" fill="#e5484d" />
      <path d="M24 175 V184" stroke-width="2" />
      <circle cx="19" cy="180" r="1.8" fill={TINTA} stroke="none" />
      <circle cx="29" cy="180" r="1.8" fill={TINTA} stroke="none" />
      <path d="M178 186 V150" stroke="#a0673b" stroke-width="4" />
      <path d="M170 150 h16 l-2 -14 h-12 Z" fill="#9aa0b5" />
      {/* gotas (caem do regador) */}
      {[0, 1, 2].map((i) => (
        <path key={i} class={`fx-gota fx-gota-${i}`} d={`M${104 + i * 6} 66 q-3 5 0 7 q3 -2 0 -7 Z`} fill="#3da5ff" stroke-width="1.5" />
      ))}
      {/* a planta que nasce */}
      <g class="fx-planta">
        <path d="M100 134 V72" stroke="#30a46c" stroke-width="5" />
        <path d="M100 112 q-20 -4 -24 -18 q18 0 24 14 Z M100 98 q20 -4 24 -18 q-18 0 -24 14 Z" fill="#30a46c" />
      </g>
      <g class="fx-flor">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <circle key={a} cx={100 + 11 * Math.cos((a * Math.PI) / 180)} cy={64 + 11 * Math.sin((a * Math.PI) / 180)} r="8" fill="#d6409f" />
        ))}
        <circle cx="100" cy="64" r="7" fill="#ffc53d" />
      </g>
      {/* vaso */}
      <path d="M74 142 h52 l-6 40 h-40 Z" fill="#f76b15" />
      <rect x="68" y="132" width="64" height="12" rx="3" fill="#f76b15" />
      <ellipse cx="100" cy="132" rx="28" ry="4" fill="#8a5a3b" stroke-width="2" />
      <ellipse class="fx-semente" cx="100" cy="130" rx="5" ry="3.5" fill="#a0673b" stroke-width="2" />
      {/* regador */}
      <g class="fx-alvo fx-regador">
        <path d="M140 54 L118 40 L114 45 L136 64 Z" fill="#3da5ff" />
        <rect x="136" y="50" width="40" height="34" rx="6" fill="#3da5ff" />
        <path d="M144 50 Q156 30 168 50" fill="none" stroke-width="4" />
      </g>
    </g>
  </Raiz>
)

// ---------- Fase 5 (2×3): torradeira por dentro. A alavanca desce, esquenta e a torrada pula. ----------

const Torradeira = ({ vez, pulsar }: PropsDesenho) => (
  <Raiz nome="torradeira" vez={vez} pulsar={pulsar}>
    <Fundo W={200} H={300} ceu="#fde7c8" chao="#e8b98a" chaoY={246} />
    <g {...tr}>
      {/* relógio e prateleira com xícaras */}
      <circle cx="36" cy="40" r="20" fill="#fff" />
      <path d="M36 40 V28 M36 40 L45 45" fill="none" />
      <path d="M128 72 H196" stroke-width="4" />
      <path d="M138 52 h16 v14 q0 6 -8 6 q-8 0 -8 -6 Z" fill="#30a46c" />
      <path d="M168 52 h16 v14 q0 6 -8 6 q-8 0 -8 -6 Z" fill="#d6409f" />
      {/* tomada e fio */}
      <rect x="6" y="196" width="20" height="26" rx="4" fill="#fff" />
      <circle cx="13" cy="206" r="2" fill={TINTA} stroke="none" />
      <circle cx="19" cy="206" r="2" fill={TINTA} stroke="none" />
      <path d="M16 214 Q18 240 42 232" fill="none" stroke-width="3" />
      {/* prato com manteiga */}
      <ellipse cx="174" cy="262" rx="22" ry="7" fill="#fff" />
      <rect x="164" y="250" width="18" height="10" rx="2" fill="#ffc53d" stroke-width="2" />
      {/* pães (descem, torram e pulam) */}
      <g class="fx-pao">
        <rect class="fx-tosta" x="62" y="96" width="32" height="86" rx="12" fill="#f2c36b" />
        <rect class="fx-tosta" x="106" y="96" width="32" height="86" rx="12" fill="#f2c36b" />
      </g>
      {/* torradeira em corte: a frente é uma janela para dentro */}
      <path d="M40 140 Q40 120 60 120 H140 Q160 120 160 140 V236 H40 Z" fill="#3da5ff" />
      <rect x="52" y="134" width="96" height="92" rx="10" fill="#4a4d66" />
      <rect x="62" y="120" width="32" height="6" fill={TINTA} stroke="none" />
      <rect x="106" y="120" width="32" height="6" fill={TINTA} stroke="none" />
      {/* o que se vê pela janela: as resistências e o pão lá dentro */}
      <rect class="fx-tosta" x="66" y="138" width="24" height="84" rx="6" fill="#f2c36b" stroke-width="2" />
      <rect class="fx-tosta" x="110" y="138" width="24" height="84" rx="6" fill="#f2c36b" stroke-width="2" />
      {[58, 100, 142].map((x) => (
        <path key={x} class="fx-resistencia" d={`M${x} 142 l-4 8 l8 8 l-8 8 l8 8 l-8 8 l8 8 l-8 8 l8 8 l-4 6`} fill="none" stroke="#c9ccd6" stroke-width="3" />
      ))}
      <rect x="46" y="236" width="18" height="10" rx="3" fill="#6b6e85" />
      <rect x="136" y="236" width="18" height="10" rx="3" fill="#6b6e85" />
      {/* alavanca */}
      <rect x="164" y="146" width="8" height="64" rx="4" fill="#6b6e85" />
      <rect class="fx-alvo fx-alavanca" x="160" y="140" width="26" height="14" rx="5" fill="#e5484d" />
    </g>
  </Raiz>
)

// ---------- Fase 6 (2×3): fundo do mar. O baú abre e os bichos saem das tocas. ----------

const FundoDoMar = ({ vez, pulsar }: PropsDesenho) => (
  <Raiz nome="mar" vez={vez} pulsar={pulsar}>
    <Fundo W={200} H={300} ceu="#8fd8ee" chao="#f5dc9b" chaoY={244} />
    <g {...tr}>
      <path d="M8 0 H28 L64 90 H44 Z M40 0 H52 L80 70 H68 Z" fill="#fff" opacity="0.4" stroke="none" />
      {[
        [170, 30, 7],
        [182, 52, 5],
        [166, 66, 4],
      ].map(([x, y, r]) => (
        <circle key={y} cx={x} cy={y} r={r} fill="#fff" stroke-width="2" />
      ))}
      {/* peixe: sai de trás da pedra e atravessa */}
      <g class="fx-peixe">
        <path d="M30 104 q16 -14 32 0 q-16 14 -32 0 Z" fill="#ffc53d" />
        <path d="M30 104 l-10 -8 v16 Z" fill="#ffc53d" />
        <circle cx="52" cy="102" r="2" fill={TINTA} stroke="none" />
      </g>
      {/* rochedo da esquerda, de pedras irregulares, com a toca do polvo em arco (o polvo vem
          depois, para sair na frente). A base some num montinho de areia. */}
      <path d="M-4 252 V170 Q0 150 18 152 Q30 138 46 148 Q62 152 62 174 Q74 186 70 210 Q76 230 72 252 Z" fill="#9aa0b5" />
      <path d="M8 168 Q16 158 28 160" fill="none" stroke="#fff" stroke-width="3" opacity="0.6" />
      <path d="M44 162 Q52 164 54 172" fill="none" stroke="#fff" stroke-width="3" opacity="0.6" />
      <path d="M12 248 V228 Q12 210 30 210 Q48 210 48 228 V248 Z" fill="#4a4d66" />
      <g class="fx-polvo">
        <circle cx="30" cy="224" r="11" fill="#d6409f" />
        <circle cx="25" cy="222" r="3" fill="#fff" stroke-width="2" />
        <circle cx="35" cy="222" r="3" fill="#fff" stroke-width="2" />
        <path d="M21 233 q-4 7 2 10 M30 236 v8 M39 233 q4 7 -2 10" fill="none" stroke="#d6409f" stroke-width="4" />
      </g>
      <path d="M58 252 Q56 230 74 228 Q92 230 92 252 Z" fill="#b4b9c9" />
      {/* alga da direita */}
      <path d="M182 244 q-12 -20 0 -40 q12 -20 0 -40 q-12 -20 0 -40" fill="none" stroke="#30a46c" stroke-width="7" />
      {/* pedra da direita, com a toca do caranguejo */}
      <path d="M140 252 Q138 214 164 204 Q186 196 204 204 V252 Z" fill="#9aa0b5" />
      <path d="M152 218 Q164 208 180 208" fill="none" stroke="#fff" stroke-width="3" opacity="0.6" />
      <path d="M156 248 V236 Q156 224 170 224 Q184 224 184 236 V248 Z" fill="#4a4d66" />
      <g class="fx-caranguejo">
        <ellipse cx="170" cy="240" rx="13" ry="8" fill="#e5484d" />
        <path d="M159 234 l-8 -8 M181 234 l8 -8" fill="none" stroke="#e5484d" stroke-width="4" />
        <circle cx="165" cy="232" r="2.5" fill={TINTA} stroke="none" />
        <circle cx="175" cy="232" r="2.5" fill={TINTA} stroke="none" />
      </g>
      {/* montinhos de areia na base das pedras: elas ficam apoiadas, não coladas no chão */}
      <path d="M-4 256 V246 Q20 240 46 245 Q72 240 98 247 V256 Z" fill="#f5dc9b" stroke="none" />
      <path d="M-4 246 Q20 240 46 245 Q72 240 98 247" fill="none" stroke-width="3" opacity="0.35" />
      <path d="M134 256 V247 Q160 241 184 245 Q196 243 204 245 V256 Z" fill="#f5dc9b" stroke="none" />
      <path d="M134 247 Q160 241 184 245 Q196 243 204 245" fill="none" stroke-width="3" opacity="0.35" />
      {/* coral */}
      <path d="M20 290 V262 M20 272 l-10 -10 M20 266 l10 -12 M10 262 v-8 M30 254 v-6" fill="none" stroke="#8e4ec6" stroke-width="6" />
      {/* baú do tesouro: a tampa abre para trás, a pérola brilha e sobem bolhas */}
      <g class="fx-tampa-aberta">
        <path d="M78 258 V226 Q78 218 86 218 H114 Q122 218 122 226 V258 Z" fill="#6b3f22" />
        <path d="M84 258 V228 Q84 224 88 224 H112 Q116 224 116 228 V258" fill="none" stroke="#ffc53d" stroke-width="3" />
      </g>
      <path class="fx-raios" d="M100 250 L84 222 M100 250 L100 214 M100 250 L116 222 M100 250 L70 236 M100 250 L130 236" fill="none" stroke="#ffe58a" stroke-width="5" />
      {[0, 1, 2].map((i) => (
        <circle key={i} class={`fx-bolha fx-bolha-${i}`} cx={92 + i * 8} cy="250" r={4 - i * 0.8} fill="#fff" stroke-width="2" />
      ))}
      <circle cx="88" cy="258" r="6" fill="#ffc53d" stroke-width="2" />
      <circle cx="112" cy="258" r="6" fill="#ffc53d" stroke-width="2" />
      <circle class="fx-perola" cx="100" cy="254" r="7" fill="#fff" stroke-width="2.5" />
      <rect x="76" y="258" width="48" height="26" rx="3" fill="#a0673b" />
      <path d="M86 258 V284 M114 258 V284" stroke="#ffc53d" stroke-width="5" />
      <path d="M76 258 V284 H124 V258" fill="none" />
      <g class="fx-alvo fx-tampa">
        <path d="M76 260 V248 Q76 236 100 236 Q124 236 124 248 V260 Z" fill="#c98a3b" />
        <path d="M86 239 V260 M114 239 V260" stroke="#ffc53d" stroke-width="5" />
        <path d="M76 260 V248 Q76 236 100 236 Q124 236 124 248 V260 Z" fill="none" />
        <rect x="94" y="252" width="12" height="13" rx="2" fill="#ffc53d" />
      </g>
    </g>
  </Raiz>
)

// ---------- Fase 9 (3×3): ninho de dinossauro. O ovo balança, racha e nasce um filhote. ----------

const Ninho = ({ vez, pulsar }: PropsDesenho) => (
  <Raiz nome="ninho" vez={vez} pulsar={pulsar}>
    <Fundo W={300} H={300} ceu="#fde2c4" chao="#d49a62" chaoY={232} />
    <g {...tr}>
      {/* vulcão, sol e pterossauro */}
      <path d="M8 96 L38 40 H62 L92 96 Z" fill="#a0673b" />
      <path d="M38 40 H62 L56 54 L50 46 L44 54 Z" fill="#e5484d" />
      <path d="M44 32 a8 8 0 0 1 6 -14 a9 9 0 0 1 14 4 a7 7 0 0 1 -2 12 Z" fill="#fff" />
      <Sol x={150} y={40} r={16} />
      <path d="M230 52 L252 40 L268 50 L290 36 L280 58 L262 60 L248 68 Z" fill="#8e4ec6" />
      <circle cx="257" cy="50" r="2" fill={TINTA} stroke="none" />
      {/* palmeira */}
      <path d="M40 230 Q34 180 44 130" fill="none" stroke="#a0673b" stroke-width="10" />
      <path d="M44 130 q-26 -8 -40 8 q22 -14 40 -8 q-8 -24 -30 -26 q24 6 30 26 q12 -22 36 -20 q-26 4 -36 20 q26 -2 36 18 q-20 -14 -36 -18 Z" fill="#30a46c" />
      {/* mamãe dinossauro */}
      <path d="M290 232 V200 Q290 176 262 176 H244 Q236 176 236 160 V112 Q236 98 222 98 H212 Q200 98 200 110 Q200 120 212 120 H218 V176 Q218 196 236 206 V232 Z" fill="#30a46c" />
      <circle cx="210" cy="108" r="2.5" fill={TINTA} stroke="none" />
      <path d="M254 232 V214 M278 232 V214" stroke-width="3" />
      {/* samambaia e pedras */}
      <path d="M20 270 Q30 246 52 240 M30 258 l-10 -6 M38 250 l-6 -10 M46 244 l0 -10" fill="none" stroke="#30a46c" stroke-width="5" />
      <path d="M232 280 Q240 256 264 258 Q290 260 290 282 Z" fill="#9aa0b5" />
      <path d="M262 290 Q266 276 280 278 Q292 280 292 292 Z" fill="#c9ccd6" />
      {/* ninho e ovo */}
      <path d="M104 222 Q150 270 196 222 Q190 252 150 256 Q110 252 104 222 Z" fill="#a0673b" />
      <g class="fx-filhote">
        <path d="M136 230 V196 Q136 176 154 176 Q172 176 172 194 Q172 204 162 204 H156 V230 Z" fill="#7fd36b" />
        <circle cx="160" cy="188" r="3" fill={TINTA} stroke="none" />
        <path d="M164 197 q4 2 7 0" fill="none" stroke-width="2" />
      </g>
      <g class="fx-alvo fx-ovo">
        <g class="fx-ovo-baixo">
          <path d="M124 206 Q124 240 150 240 Q176 240 176 206 L166 198 L158 208 L150 196 L142 208 L134 198 Z" fill="#fff8e0" />
          <circle cx="158" cy="224" r="5" fill="#ffc53d" stroke="none" />
        </g>
        <g class="fx-casca">
          <path d="M124 206 Q124 160 150 160 Q176 160 176 206 L166 198 L158 208 L150 196 L142 208 L134 198 Z" fill="#fff8e0" />
          <circle cx="140" cy="184" r="5" fill="#ffc53d" stroke="none" />
          <circle cx="160" cy="176" r="4" fill="#ffc53d" stroke="none" />
        </g>
      </g>
    </g>
  </Raiz>
)

// ---------- Fase 8 (3×3): máquina de reação em cadeia. A bolinha rola, derruba os dominós, a
// gangorra joga o peso no sino e sai confete. Cada etapa fica numa peça da borda. ----------

const CONFETE: [number, number, string][] = [
  [40, -50, '#e5484d'],
  [70, -20, '#ffc53d'],
  [60, 30, '#30a46c'],
  [20, -70, '#3da5ff'],
  [90, -45, '#d6409f'],
  [-10, -60, '#8e4ec6'],
  [100, 10, '#f76b15'],
  [30, 50, '#3da5ff'],
]

const Maquina = ({ vez, pulsar }: PropsDesenho) => (
  <Raiz nome="maquina" vez={vez} pulsar={pulsar}>
    <Fundo W={300} H={300} ceu="#fde7c8" chao="#c9a27a" chaoY={262} />
    <g {...tr}>
      {/* janela e quadro na parede */}
      <rect x="112" y="12" width="56" height="40" rx="4" fill="#cdeaff" />
      <path d="M140 12 V52 M112 32 H168" fill="none" stroke-width="2.5" />
      <path d="M232 16 h50 v38 h-50 Z" fill="#fff" />
      <path d="M238 48 l14 -18 l10 12 l8 -8 l10 14 Z" fill="#30a46c" stroke-width="2" />
      {/* prateleira da bolinha (canto superior esquerdo) */}
      <path d="M8 70 H62" stroke="#a0673b" stroke-width="7" />
      <path d="M16 72 V86 M54 72 V86" stroke-width="3" />
      {/* rampas em zigue-zague */}
      <path d="M62 70 L200 100" stroke="#a0673b" stroke-width="7" />
      <path d="M196 116 L284 138" stroke="#3d63dd" stroke-width="7" />
      <path d="M288 162 L150 200" stroke="#30a46c" stroke-width="7" />
      <path d="M200 100 V112 M284 138 V176 M150 200 V214" stroke-width="3" />
      {/* engrenagem (canto inferior direito) */}
      <g class="fx-engrenagem">
        <circle cx="258" cy="232" r="20" fill="#ffc53d" stroke-dasharray="8 5" stroke-width="7" />
        <circle cx="258" cy="232" r="15" fill="#ffc53d" />
        <circle cx="258" cy="232" r="5" fill="#fff" />
      </g>
      {/* dominós */}
      {[130, 114, 98, 82].map((x, i) => (
        <rect key={x} class={`fx-domino fx-domino-${i}`} x={x} y="226" width="9" height="36" rx="2" fill={['#e5484d', '#ffc53d', '#3da5ff', '#d6409f'][i]} />
      ))}
      {/* sino pendurado (lateral esquerda) */}
      <path d="M8 112 H50 M30 112 V120" fill="none" stroke-width="4" />
      <g class="fx-sino">
        <path d="M14 152 Q14 122 30 120 Q46 122 46 152 Z" fill="#ffc53d" />
        <circle cx="30" cy="156" r="4" fill="#f76b15" />
      </g>
      {CONFETE.map(([dx, dy, cor], i) => (
        <rect key={i} class="fx-confete" x="27" y="137" width="7" height="7" fill={cor} stroke="none" style={{ '--dx': `${dx}px`, '--dy': `${dy}px` }} />
      ))}
      {/* gangorra (canto inferior esquerdo) com o peso */}
      <path d="M30 262 L42 246 L54 262 Z" fill="#9aa0b5" />
      <path class="fx-gangorra" d="M8 256 L76 240" stroke="#a0673b" stroke-width="7" />
      <circle class="fx-peso" cx="16" cy="244" r="8" fill="#6b6e85" />
      {/* a bolinha: tocar nela começa tudo */}
      <circle class="fx-alvo fx-bola" cx="34" cy="55" r="11" fill="#e5484d" />
    </g>
  </Raiz>
)

// ---------- Fase 11 (4×4): casa por dentro, de noite. O interruptor acende cômodo a cômodo. ----------

const Comodo = ({ x, y, w, h, i }: { x: number; y: number; w: number; h: number; i: number }) => (
  <>
    <path class={`fx-cone fx-cone-${i}`} d={`M${x + w / 2 - 8} ${y + 22} L${x + w / 2 - 38} ${y + h} H${x + w / 2 + 38} L${x + w / 2 + 8} ${y + 22} Z`} fill="#ffe58a" stroke="none" />
    <rect class={`fx-escuro fx-escuro-${i}`} x={x} y={y} width={w} height={h} fill={TINTA} stroke="none" />
    <path d={`M${x + w / 2} ${y} V${y + 12}`} stroke-width="2.5" />
    <path class={`fx-lampada fx-lampada-${i}`} d={`M${x + w / 2 - 10} ${y + 24} a10 10 0 0 1 20 0 Z`} fill="#fff" />
  </>
)

const Casa = ({ vez, pulsar }: PropsDesenho) => (
  <Raiz nome="casa" vez={vez} pulsar={pulsar}>
    <Fundo W={400} H={400} ceu="#3d4a7a" chao="#30a46c" chaoY={370} />
    <g {...tr}>
      {/* lua e estrela (canto superior esquerdo), antena (canto superior direito) */}
      <path d="M48 22 a22 22 0 1 0 22 32 a18 18 0 1 1 -22 -32 Z" fill="#ffe58a" />
      <path d={estrela(90, 26, 7, 3)} fill="#fff" stroke-width="2" />
      <path d="M352 70 V20 M338 30 H366 M342 40 H362" fill="none" stroke="#c9ccd6" stroke-width="3" />
      <path d={estrela(312, 22, 6, 2.5)} fill="#fff" stroke-width="2" />
      {/* telhado com chaminé e janelinha redonda */}
      <rect x="112" y="28" width="26" height="42" fill="#a0673b" />
      <path d="M8 120 L200 18 L392 120 Z" fill="#e5484d" />
      <circle cx="250" cy="82" r="14" fill="#ffe58a" />
      <path d="M236 82 H264 M250 68 V96" fill="none" stroke-width="2.5" />
      {/* paredes de dentro */}
      <rect x="20" y="118" width="360" height="252" fill="#f5e6c8" />
      {/* quarto (em cima, à esquerda): cama e abajur */}
      <rect x="30" y="200" width="70" height="20" rx="4" fill="#3da5ff" />
      <rect x="30" y="186" width="18" height="18" rx="4" fill="#fff" />
      <path d="M30 220 V234 M100 220 V234" stroke-width="3" />
      <path d="M130 212 h16 v22 h-16 Z" fill="#a0673b" />
      <path d="M128 212 l6 -18 h8 l6 18 Z" fill="#ffc53d" />
      {/* banheiro (em cima, à direita): banheira e espelho */}
      <path d="M286 204 h84 v14 q0 16 -16 16 h-52 q-16 0 -16 -16 Z" fill="#fff" />
      <path d="M362 204 V172 h-12" fill="none" stroke-width="3" />
      <ellipse cx="236" cy="176" rx="16" ry="20" fill="#cdeaff" />
      {/* sala (embaixo, à esquerda): sofá e TV */}
      <rect x="30" y="310" width="70" height="26" rx="4" fill="#d6409f" />
      <rect x="26" y="322" width="10" height="32" rx="4" fill="#d6409f" />
      <rect x="94" y="322" width="10" height="32" rx="4" fill="#d6409f" />
      <rect x="34" y="334" width="62" height="18" fill="#d6409f" />
      <path d="M34 354 V368 M96 354 V368" stroke-width="3" />
      <rect x="134" y="346" width="54" height="22" fill="#a0673b" />
      <rect x="138" y="300" width="46" height="34" rx="4" fill={TINTA} />
      <rect class="fx-tv" x="143" y="305" width="36" height="24" rx="2" fill="#4a4d66" stroke="none" />
      <path d="M161 334 V346" stroke-width="3" />
      {/* cozinha (embaixo, à direita): pia com torneira e geladeira */}
      <rect x="214" y="320" width="70" height="48" fill="#fff" />
      <path d="M214 330 H284" fill="none" stroke-width="2.5" />
      <path d="M244 320 V302 h14 v8" fill="none" stroke="#9aa0b5" stroke-width="5" />
      <path class="fx-agua" d="M258 314 V322" stroke="#3da5ff" stroke-width="5" />
      <rect x="310" y="270" width="56" height="98" rx="6" fill="#cdeaff" />
      <path d="M310 304 H366 M318 284 V296 M318 314 V334" fill="none" stroke-width="3" />
      {/* a sombra da noite em cada cômodo, que some quando a luz acende */}
      <Comodo x={20} y={236} w={180} h={134} i={0} />
      <Comodo x={20} y={118} w={180} h={118} i={1} />
      <Comodo x={200} y={118} w={180} h={118} i={2} />
      <Comodo x={200} y={236} w={180} h={134} i={3} />
      {/* fio do interruptor até as lâmpadas */}
      <path class="fx-fio" d="M62 262 V246 H290 V260 M110 246 V260 M200 246 V128 H110 M200 128 H290" fill="none" stroke="#ffc53d" stroke-width="3" stroke-dasharray="6 5" />
      {/* contorno da casa e pisos */}
      <rect x="20" y="118" width="360" height="252" fill="none" stroke-width="5" />
      <path d="M20 236 H380 M200 118 V370" fill="none" stroke-width="5" />
      {/* interruptor */}
      <g class="fx-alvo fx-interruptor">
        <rect x="50" y="262" width="24" height="34" rx="5" fill="#fff" />
        <rect class="fx-tecla" x="56" y="268" width="12" height="11" rx="2" fill="#e5484d" />
      </g>
      {/* gato no gramado (canto inferior direito) e flores (canto inferior esquerdo) */}
      <path d="M368 398 q0 -14 10 -16 l2 -8 l4 6 l4 -6 l2 8 q8 4 4 16 Z" fill="#f76b15" stroke-width="2.5" />
      <circle cx="14" cy="384" r="5" fill="#ffc53d" stroke-width="2" />
      <circle cx="32" cy="390" r="5" fill="#d6409f" stroke-width="2" />
    </g>
  </Raiz>
)

// ---------- Fase 12 (4×4): raio-X do robô da criança. A bateria carrega, a energia sobe pelos fios,
// as engrenagens giram e o robô liga, com as cores dele. ----------

// Uma ferramenta em cada peça da borda, em volta do robô.
const FERRAMENTAS: [number, number, string, string][] = [
  [50, 34, '#ffc53d', 'engrenagem'],
  [150, 30, '#e5484d', 'parafuso'],
  [250, 30, '#30a46c', 'mola'],
  [350, 34, '#d6409f', 'lupa'],
  [364, 150, '#f76b15', 'chave'],
  [364, 250, '#3da5ff', 'raio'],
  [350, 368, '#8e4ec6', 'chip'],
  [250, 372, '#ffc53d', 'porca'],
  [150, 372, '#30a46c', 'lampada'],
  [50, 368, '#e5484d', 'ima'],
  [36, 250, '#fff', 'regua'],
  [36, 150, '#3da5ff', 'compasso'],
]

function Ferramenta({ x, y, cor, tipo }: { x: number; y: number; cor: string; tipo: string }) {
  const d: Record<string, ComponentChildren> = {
    engrenagem: (
      <>
        <circle r="14" fill={cor} stroke-dasharray="6 4" stroke-width="6" />
        <circle r="10" fill={cor} />
        <circle r="4" fill="#1d3a6e" />
      </>
    ),
    parafuso: <path d="M-8 -14 h16 v6 h-5 v20 l-3 4 l-3 -4 v-20 h-5 Z" fill={cor} />,
    mola: <path d="M-10 -14 h20 l-20 7 l20 7 l-20 7 l20 7 h-20" fill="none" stroke={cor} stroke-width="4" />,
    lupa: (
      <>
        <path d="M6 6 L16 16" stroke={cor} stroke-width="6" />
        <circle cx="-2" cy="-2" r="11" fill="#cdeaff" />
      </>
    ),
    chave: <path d="M-14 14 L4 -4 a8 8 0 1 1 6 6 Z" fill={cor} />,
    raio: <path d="M4 -16 L-10 2 H0 L-4 16 L10 -2 H0 Z" fill={cor} />,
    chip: (
      <>
        <path d="M-6 -16 V-10 M6 -16 V-10 M-6 16 V10 M6 16 V10 M-16 -6 H-10 M-16 6 H-10 M16 -6 H10 M16 6 H10" stroke="#fff" stroke-width="3" />
        <rect x="-10" y="-10" width="20" height="20" rx="3" fill={cor} />
      </>
    ),
    porca: (
      <>
        <path d="M-14 0 L-7 -12 H7 L14 0 L7 12 H-7 Z" fill={cor} />
        <circle r="5" fill="#1d3a6e" />
      </>
    ),
    lampada: (
      <>
        <circle cy="-4" r="11" fill={cor} />
        <rect x="-6" y="6" width="12" height="9" fill="#c9ccd6" />
      </>
    ),
    ima: <path d="M-12 12 V-2 a12 12 0 0 1 24 0 V12 H5 V-2 a5 5 0 0 0 -10 0 V12 Z" fill={cor} />,
    regua: (
      <>
        <rect x="-7" y="-18" width="14" height="36" rx="2" fill={cor} />
        <path d="M-7 -10 h6 M-7 -2 h6 M-7 6 h6 M-7 14 h6" stroke="#1d3a6e" stroke-width="2" />
      </>
    ),
    compasso: <path d="M0 -16 L-10 16 M0 -16 L10 16 M-6 4 H6" fill="none" stroke={cor} stroke-width="4" />,
  }
  return <g transform={`translate(${x} ${y})`}>{d[tipo]}</g>
}

const RaioX = ({ vez, pulsar, robo }: PropsDesenho) => {
  // A mesma caixa do robô nos cenários: cabe entre as ferramentas da borda.
  const caixa = { x: 80, y: 58, largura: 240, altura: 288 }
  return (
    <Raiz nome="raiox" vez={vez} pulsar={pulsar}>
      <rect width="400" height="400" fill="#1d3a6e" />
      <path d={Array.from({ length: 9 }, (_, i) => `M${i * 50} 0 V400 M0 ${i * 50} H400`).join(' ')} stroke="#3d63dd" stroke-width="1.5" fill="none" />
      <circle class="fx-brilho" cx="200" cy="160" r="130" fill="#3da5ff" />
      <Robot robo={robo} class="fx-robo" rotulo="" caixa={caixa} />
      {/* o que tem dentro, nas coordenadas do robô (200×240): bateria na barriga, fios pelo pescoço
          até a tela do rosto, engrenagens no peito e na cabeça */}
      <svg class="fx-dentro" viewBox="0 0 200 240" x={caixa.x} y={caixa.y} width={caixa.largura} height={caixa.altura}>
        <g {...tr}>
          <path class="fx-fio" d="M100 132 V100 M100 100 Q76 96 80 64 M100 100 Q124 96 120 64" fill="none" stroke="#9aa0b5" stroke-width="4" stroke-dasharray="5 4" />
          <g class="fx-giro">
            <circle cx="70" cy="148" r="12" fill="#c9ccd6" stroke-dasharray="5 4" stroke-width="5" />
            <circle cx="70" cy="148" r="4" fill="#1d3a6e" />
          </g>
          <g class="fx-giro fx-giro-inverso">
            <circle cx="130" cy="140" r="9" fill="#c9ccd6" stroke-dasharray="4 3" stroke-width="5" />
            <circle cx="130" cy="140" r="3" fill="#1d3a6e" />
          </g>
          <g class="fx-giro">
            <circle cx="100" cy="46" r="8" fill="#c9ccd6" stroke-dasharray="4 3" stroke-width="4" />
          </g>
          <circle class="fx-olho" cx="80" cy="64" r="7" fill="#9aa0b5" />
          <circle class="fx-olho" cx="120" cy="64" r="7" fill="#9aa0b5" />
          <g class="fx-alvo fx-bateria">
            <rect x="94" y="128" width="12" height="6" fill="#c9ccd6" />
            <rect x="86" y="134" width="28" height="44" rx="4" fill="#fff" />
            <rect class="fx-carga" x="91" y="139" width="18" height="34" rx="2" fill="#30a46c" stroke="none" />
          </g>
        </g>
      </svg>
      <g {...tr} stroke="#fff">
        {FERRAMENTAS.map(([x, y, cor, tipo]) => (
          <Ferramenta key={tipo} x={x} y={y} cor={cor} tipo={tipo} />
        ))}
      </g>
    </Raiz>
  )
}

export const FIGURAS: Record<string, DefFigura> = {
  foguete: { Desenho: Foguete, som: sfx.decolar },
  semente: { Desenho: Semente, som: sfx.brotar },
  torradeira: { Desenho: Torradeira, som: sfx.torrar },
  'fundo-do-mar': { Desenho: FundoDoMar, som: sfx.bolhas },
  ninho: { Desenho: Ninho, som: sfx.chocar },
  maquina: { Desenho: Maquina, som: sfx.reacao },
  casa: { Desenho: Casa, som: sfx.luzes },
  'raio-x': { Desenho: RaioX, som: sfx.ligar },
}
