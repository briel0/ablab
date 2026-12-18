import type { ComponentChildren, ComponentType } from 'preact'

// Cenários em SVG atrás do robô (Q50, Q54): fases 1, 4 e 7. A fase 10 usa a ilustração do GPT.
// As fases 2, 3, 5 e 6 ficaram aqui do começo e hoje não aparecem: viraram figuras que funcionam.
// Temas escolhidos do brainstorm GPT × Gemini (17/12/2026), do mais conhecido ao mais festivo.
//
// Coordenadas da figura: 2×2 = 200×200, 2×3 = 200×300. O robô ocupa o miolo, então cada enfeite
// mora numa faixa livre (topo, laterais, cantos do chão) e cada peça ganha algo que só ela tem.
// Estilo: flat, contorno TINTA, paleta do robô (Q39), nada de gradiente nem textura.

const TINTA = '#2b2d42'
const tr = { stroke: TINTA, 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' } as const

function Cena({ ceu, chao, chaoY, W, H, children }: { ceu: string; chao: string; chaoY: number; W: number; H: number; children: ComponentChildren }) {
  return (
    <g>
      <rect width={W} height={H} fill={ceu} />
      <rect y={chaoY} width={W} height={H - chaoY} fill={chao} />
      <path d={`M0 ${chaoY} H${W}`} stroke={TINTA} stroke-width="3" opacity="0.25" />
      <g {...tr}>{children}</g>
    </g>
  )
}

// ---------- Peças de cenário reaproveitadas ----------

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

const Passaro = ({ x, y }: { x: number; y: number }) => (
  <path d={`M${x} ${y} q6 -7 12 0 q6 -7 12 0`} fill="none" />
)

const Balao = ({ x, y, cor, ate }: { x: number; y: number; cor: string; ate: [number, number] }) => (
  <g>
    <path d={`M${x} ${y + 12} Q${(x + ate[0]) / 2 + 4} ${(y + ate[1]) / 2} ${ate[0]} ${ate[1]}`} fill="none" stroke-width="2" />
    <ellipse cx={x} cy={y} rx="9" ry="11" fill={cor} />
  </g>
)

export function estrela(cx: number, cy: number, R: number, r: number): string {
  const p: string[] = []
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2
    const raio = i % 2 === 0 ? R : r
    p.push(`${(cx + raio * Math.cos(a)).toFixed(1)} ${(cy + raio * Math.sin(a)).toFixed(1)}`)
  }
  return `M${p.join(' L')} Z`
}

// ---------- 2×2 (200×200): robô de x 35 a 165, y 34 a 190 ----------

/** Fase 1: jardim de casa. Sol, nuvem com passarinho, flor, cerca. */
const Jardim = () => (
  <Cena ceu="#cdeaff" chao="#8fd19e" chaoY={150} W={200} H={200}>
    <Sol x={24} y={24} r={12} />
    <Nuvem x={172} y={26} />
    <Passaro x={120} y={18} />
    <path d="M18 186 V136" stroke="#30a46c" stroke-width="4" />
    <path d="M18 160 q-10 -2 -12 -10 q9 0 12 8" fill="#30a46c" />
    {[0, 72, 144, 216, 288].map((a) => (
      <circle key={a} cx={18 + 8 * Math.cos((a * Math.PI) / 180)} cy={128 + 8 * Math.sin((a * Math.PI) / 180)} r="6" fill="#e5484d" />
    ))}
    <circle cx="18" cy="128" r="5" fill="#ffc53d" />
    {[170, 182, 194].map((x) => (
      <path key={x} d={`M${x - 4} 188 V148 l4 -6 l4 6 V188 Z`} fill="#f2dfbf" />
    ))}
    <path d="M166 158 H200 M166 176 H200" stroke-width="4" />
  </Cena>
)

/** Fase 2: praia. Guarda-sol, gaivota, castelo de areia, estrela-do-mar. */
const Praia = () => (
  <Cena ceu="#cdeaff" chao="#f5dc9b" chaoY={150} W={200} H={200}>
    <rect x="-4" y="118" width="208" height="32" fill="#7fd3e6" stroke="none" />
    <path d="M0 122 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#fff" />
    <path d="M24 66 V150" stroke-width="4" />
    <path d="M2 70 A22 18 0 0 1 46 70 Z" fill="#e5484d" />
    <path d="M17 54 Q20 62 18 70 M31 54 Q28 62 30 70" fill="none" stroke="#fff" stroke-width="5" />
    <path d="M160 26 q6 -8 12 0 q6 -8 12 0" fill="none" />
    <path d="M6 190 V168 h6 v-6 h6 v6 h6 v-6 h6 v28 Z" fill="#f2c36b" />
    <path d="M18 156 V146 l8 3 l-8 3" fill="#3da5ff" stroke-width="2" />
    <path d={estrela(182, 176, 13, 6)} fill="#8e4ec6" />
  </Cena>
)

/** Fase 3: quarto de brinquedos. Janela, estante, bola, blocos. */
const Quarto = () => (
  <Cena ceu="#fde7c8" chao="#e8b98a" chaoY={150} W={200} H={200}>
    <path d="M0 166 H200 M0 184 H200" stroke-width="2" opacity="0.3" />
    <rect x="4" y="8" width="28" height="34" rx="3" fill="#cdeaff" />
    <path d="M18 8 V42 M4 25 H32" fill="none" stroke-width="2.5" />
    <path d="M4 8 q8 10 2 34 M32 8 q-8 10 -2 34" fill="#ffc53d" stroke-width="2.5" />
    <path d="M166 38 H198" stroke-width="4" />
    <rect x="168" y="16" width="7" height="22" fill="#3d63dd" stroke-width="2.5" />
    <rect x="176" y="20" width="7" height="18" fill="#30a46c" stroke-width="2.5" />
    <rect x="184" y="14" width="8" height="24" fill="#e5484d" stroke-width="2.5" />
    <circle cx="18" cy="178" r="13" fill="#e5484d" />
    <path d="M6 174 Q18 182 30 174" fill="none" stroke="#fff" stroke-width="4" />
    <rect x="168" y="172" width="16" height="16" rx="2" fill="#3da5ff" />
    <rect x="184" y="172" width="14" height="16" rx="2" fill="#ffc53d" />
    <rect x="174" y="156" width="16" height="16" rx="2" fill="#d6409f" />
  </Cena>
)

// ---------- 2×3 (200×300): robô de x 30 a 170, y 117 a 285 ----------

/** Fase 4: parque de diversões. Roda-gigante, balões, poste, tenda listrada, pipoca, algodão-doce. */
const Parque = () => (
  <Cena ceu="#cdeaff" chao="#bfe3a8" chaoY={234} W={200} H={300}>
    <path d="M38 112 L58 64 L78 112" fill="none" stroke-width="4" />
    <circle cx="58" cy="64" r="36" fill="none" stroke-width="4" />
    {[0, 60, 120, 180, 240, 300].map((a, i) => {
      const x = 58 + 36 * Math.cos((a * Math.PI) / 180)
      const y = 64 + 36 * Math.sin((a * Math.PI) / 180)
      return (
        <g key={a}>
          <path d={`M58 64 L${x} ${y}`} stroke-width="2" />
          <circle cx={x} cy={y} r="7" fill={['#e5484d', '#ffc53d', '#30a46c', '#3d63dd', '#d6409f', '#f76b15'][i]} />
        </g>
      )
    })}
    <circle cx="58" cy="64" r="5" fill="#fff" />
    <Balao x={150} y={34} cor="#8e4ec6" ate={[162, 96]} />
    <Balao x={172} y={46} cor="#e5484d" ate={[162, 96]} />
    <Balao x={140} y={60} cor="#ffc53d" ate={[162, 96]} />
    <path d="M14 234 V132" stroke-width="4" />
    <circle cx="14" cy="126" r="8" fill="#ffc53d" />
    <path d="M178 152 L200 140 V234 H178 Z" fill="#fff" />
    <path d="M185 148 V234 M193 144 V234" stroke="#e5484d" stroke-width="5" />
    <path d="M4 266 L8 292 H24 L28 266 Z" fill="#e5484d" />
    <path d="M8 266 q4 -8 8 -2 q4 -8 8 0 q4 -6 4 2" fill="#fff" stroke-width="2.5" />
    <path d="M187 296 V262" stroke-width="2.5" />
    <path d="M178 258 a8 8 0 0 1 9 -12 a8 8 0 0 1 10 8 a7 7 0 0 1 -9 10 a7 7 0 0 1 -10 -6 Z" fill="#f38ba0" />
  </Cena>
)

/** Fase 5: floresta. Copa com tronco, sol, cachoeira, cogumelo, moita com frutinhas. */
const Floresta = () => (
  <Cena ceu="#d9f0c9" chao="#6cc57c" chaoY={234} W={200} H={300}>
    <rect x="6" y="40" width="18" height="194" fill="#a0673b" />
    <circle cx="16" cy="30" r="22" fill="#30a46c" />
    <circle cx="48" cy="18" r="20" fill="#30a46c" />
    <circle cx="70" cy="40" r="16" fill="#3fbf7f" />
    <Sol x={176} y={26} r={14} />
    <Passaro x={130} y={58} />
    <path d="M176 92 H200 V234 H176 Z" fill="#7fd3e6" />
    <path d="M182 110 v20 M192 140 v24 M184 176 v22 M194 204 v18" fill="none" stroke="#fff" />
    <path d="M170 92 h34" stroke-width="5" />
    <rect x="11" y="268" width="10" height="20" rx="3" fill="#fff" />
    <path d="M2 270 A14 14 0 0 1 30 270 Z" fill="#e5484d" />
    <circle cx="10" cy="262" r="2.5" fill="#fff" stroke="none" />
    <circle cx="20" cy="264" r="2" fill="#fff" stroke="none" />
    <path d="M172 290 a10 10 0 0 1 6 -18 a10 10 0 0 1 18 -2 a9 9 0 0 1 6 20 Z" fill="#30a46c" />
    <circle cx="182" cy="280" r="3" fill="#8e4ec6" stroke-width="2" />
    <circle cx="192" cy="276" r="3" fill="#8e4ec6" stroke-width="2" />
  </Cena>
)

/** Fase 6: festa de aniversário. Bandeirinhas, piñata de estrela, balões, serpentina, presentes, bolo. */
const Festa = () => (
  <Cena ceu="#ffe3ef" chao="#f9d48b" chaoY={234} W={200} H={300}>
    <path d="M0 14 Q100 34 200 14" fill="none" stroke-width="2.5" />
    {[14, 42, 70, 98, 126, 154, 182].map((x, i) => {
      const y = 14 + 20 * (1 - ((x - 100) / 100) ** 2) * 0.5 + 2
      return <path key={x} d={`M${x - 8} ${y} L${x + 8} ${y} L${x} ${y + 14} Z`} fill={['#e5484d', '#ffc53d', '#3da5ff', '#30a46c'][i % 4]} stroke-width="2.5" />
    })}
    <path d="M50 36 V54" stroke-width="2" />
    <path d={estrela(50, 74, 22, 10)} fill="#3d63dd" />
    <Balao x={150} y={60} cor="#30a46c" ate={[160, 112]} />
    <Balao x={172} y={70} cor="#ffc53d" ate={[160, 112]} />
    <path d="M10 110 q8 12 0 24 q-8 12 0 24 q8 12 0 24 q-8 12 0 24" fill="none" stroke="#d6409f" stroke-width="5" />
    <path d="M22 120 q-6 12 0 24 q6 12 0 24 q-6 12 0 24" fill="none" stroke="#12a5c9" stroke-width="5" />
    <path d="M182 140 v-16 l12 -4 v18" fill="none" />
    <circle cx="178" cy="142" r="5" fill={TINTA} stroke="none" />
    <circle cx="190" cy="140" r="5" fill={TINTA} stroke="none" />
    <path d="M186 186 v-14 l8 -3" fill="none" />
    <circle cx="182" cy="188" r="5" fill="#d6409f" stroke="none" />
    <rect x="2" y="270" width="26" height="22" rx="2" fill="#e5484d" />
    <path d="M15 270 V292" stroke="#ffc53d" stroke-width="4" />
    <rect x="6" y="252" width="18" height="18" rx="2" fill="#3da5ff" />
    <path d="M15 252 V270" stroke="#fff" stroke-width="3" />
    <rect x="172" y="272" width="26" height="18" rx="3" fill="#f38ba0" />
    <rect x="176" y="258" width="18" height="14" rx="3" fill="#fff" />
    <path d="M185 258 V248" stroke-width="2.5" />
    <path d="M185 248 q-3 -4 0 -8 q3 4 0 8" fill="#f76b15" stroke-width="2" />
  </Cena>
)


// ---------- 3×3 (300×300): robô de x 52 a 248, y 51 a 285 ----------

/** Fase 7: cidade de blocos. Redesenhada em SVG porque, na ilustração do GPT, o prédio do canto
 *  flutuava sem base e os enfeites encostavam na borda. Tudo fica a pelo menos 10 da borda. */
const Cidade = () => (
  <Cena ceu="#cdeaff" chao="#c9ccd6" chaoY={240} W={300} H={300}>
    {/* prédios ao fundo, claros e sem contorno: aparecem entre os braços do robô */}
    <path d="M60 240 V170 H96 V196 H124 V150 H170 V184 H200 V160 H240 V240 Z" fill="#a9d4f5" stroke="none" />
    {/* sol quadrado (canto superior esquerdo) */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
      const c = Math.cos((a * Math.PI) / 180)
      const s = Math.sin((a * Math.PI) / 180)
      return <path key={a} d={`M${34 + c * 18} ${34 + s * 18} L${34 + c * 24} ${34 + s * 24}`} stroke="#f76b15" />
    })}
    <rect x="22" y="22" width="24" height="24" rx="4" fill="#ffc53d" />
    {/* helicóptero (topo, à esquerda da antena do robô) */}
    <g transform="translate(-44 -2)">
      <path d="M128 12 H172 M150 12 V20" fill="none" stroke-width="4" />
      <path d="M164 30 H190 M190 24 V36" fill="none" stroke-width="4" />
      <rect x="132" y="20" width="36" height="22" rx="9" fill="#ffc53d" />
      <rect x="137" y="24" width="13" height="10" rx="3" fill="#cdeaff" stroke-width="2" />
      <path d="M136 48 H166 M142 42 V48 M158 42 V48" fill="none" stroke-width="3" />
    </g>
    {/* prédio alto (lateral direita), do chão até o topo, com antena, toldo e porta */}
    <path d="M276 32 V14" stroke-width="3" />
    <circle cx="276" cy="12" r="4" fill="#ffc53d" />
    <rect x="254" y="40" width="36" height="200" fill="#e5484d" />
    <rect x="250" y="32" width="44" height="10" rx="2" fill="#f76b15" />
    {[58, 90, 122, 154].map((y) => (
      <g key={y}>
        <rect x="260" y={y} width="10" height="12" fill="#fff" stroke-width="2" />
        <rect x="274" y={y} width="10" height="12" fill="#fff" stroke-width="2" />
      </g>
    ))}
    <path d="M250 182 H294 L290 194 H254 Z" fill="#30a46c" />
    <rect x="263" y="208" width="18" height="32" fill="#3d63dd" />
    {/* semáforo (lateral esquerda) */}
    <path d="M30 240 V158" stroke-width="5" />
    <rect x="18" y="96" width="24" height="62" rx="5" fill="#4a4d66" />
    <circle cx="30" cy="109" r="6" fill="#e5484d" stroke-width="2" />
    <circle cx="30" cy="127" r="6" fill="#ffc53d" stroke-width="2" />
    <circle cx="30" cy="145" r="6" fill="#30a46c" stroke-width="2" />
    {/* rua: calçada clara e asfalto com faixa tracejada */}
    <rect x="-4" y="252" width="308" height="52" fill="#9aa0b5" stroke="none" />
    <path d="M0 252 H300" stroke-width="3" opacity="0.4" />
    <path d="M70 290 H96 M130 290 H156 M190 290 H216" stroke="#fff" stroke-width="5" />
    {/* carrinho (canto inferior esquerdo) */}
    <path d="M18 276 V262 Q18 256 24 256 H30 L36 246 H50 L56 256 H60 Q64 256 64 262 V276 Z" fill="#3da5ff" />
    <rect x="39" y="249" width="9" height="7" fill="#cdeaff" stroke-width="2" />
    <circle cx="30" cy="278" r="6" fill="#4a4d66" />
    <circle cx="54" cy="278" r="6" fill="#4a4d66" />
    {/* hidrante (canto inferior direito) */}
    <path d="M262 286 V264 Q262 254 272 254 Q282 254 282 264 V286 Z" fill="#e5484d" />
    <rect x="258" y="284" width="28" height="6" rx="2" fill="#e5484d" />
    <path d="M256 268 H288" stroke-width="5" />
    <circle cx="272" cy="252" r="3" fill="#e5484d" />
  </Cena>
)

export const CENARIOS: Record<number, ComponentType> = {
  1: Jardim,
  2: Praia,
  3: Quarto,
  4: Parque,
  5: Floresta,
  6: Festa,
  7: Cidade,
}
