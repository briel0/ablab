import type { ComponentChildren, ComponentType } from 'preact'
import type { Robo } from '../../robot/model'
import { sfx } from '../../sound'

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

// ---------- Fase 6 (2×3): fundo do mar. A concha abre e os bichos saem das tocas. ----------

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
      {/* pedra da esquerda com a toca do polvo (o polvo vem depois, para sair na frente) */}
      <path d="M0 128 Q30 116 52 140 Q60 176 46 206 Q24 216 0 210 Z" fill="#9aa0b5" />
      <ellipse class="fx-toca" cx="24" cy="170" rx="12" ry="15" fill={TINTA} />
      <g class="fx-polvo">
        <circle cx="26" cy="166" r="13" fill="#d6409f" />
        <circle cx="21" cy="164" r="3" fill="#fff" stroke-width="2" />
        <circle cx="31" cy="164" r="3" fill="#fff" stroke-width="2" />
        <path d="M16 176 q-4 8 2 12 M26 179 v10 M36 176 q4 8 -2 12" fill="none" stroke="#d6409f" stroke-width="4" />
      </g>
      {/* alga da direita */}
      <path d="M182 244 q-12 -20 0 -40 q12 -20 0 -40 q-12 -20 0 -40" fill="none" stroke="#30a46c" stroke-width="7" />
      {/* pedra da direita com a toca do caranguejo */}
      <path d="M142 244 Q144 204 176 198 Q200 200 200 210 V244 Z" fill="#9aa0b5" />
      <ellipse cx="172" cy="232" rx="11" ry="9" fill={TINTA} />
      <g class="fx-caranguejo">
        <ellipse cx="164" cy="230" rx="14" ry="9" fill="#e5484d" />
        <path d="M152 224 l-8 -8 M176 224 l8 -8" fill="none" stroke="#e5484d" stroke-width="4" />
        <circle cx="159" cy="221" r="2.5" fill={TINTA} stroke="none" />
        <circle cx="169" cy="221" r="2.5" fill={TINTA} stroke="none" />
      </g>
      {/* coral */}
      <path d="M20 290 V262 M20 272 l-10 -10 M20 266 l10 -12 M10 262 v-8 M30 254 v-6" fill="none" stroke="#8e4ec6" stroke-width="6" />
      {/* concha */}
      <path d="M74 270 Q100 296 126 270 Z" fill="#f38ba0" />
      <circle class="fx-perola" cx="100" cy="268" r="6" fill="#fff" />
      <g class="fx-alvo fx-tampa">
        <path d="M74 270 Q100 234 126 270 Z" fill="#f38ba0" />
        <path d="M100 270 V246 M88 270 L84 254 M112 270 L116 254" fill="none" stroke-width="2" />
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

export const FIGURAS: Record<string, DefFigura> = {
  foguete: { Desenho: Foguete, som: sfx.decolar },
  semente: { Desenho: Semente, som: sfx.brotar },
  torradeira: { Desenho: Torradeira, som: sfx.torrar },
  'fundo-do-mar': { Desenho: FundoDoMar, som: sfx.bolhas },
  ninho: { Desenho: Ninho, som: sfx.chocar },
}
