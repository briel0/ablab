import type { ComponentChildren, ComponentType } from 'preact'

// Ícones do site no estilo do robô (Q39), redesenhados a partir de arte/2-icones/.
// Trocam os emoji, que mudavam de aparelho para aparelho. Todos os direitos reservados: ver LICENSE.
// Formato: viewBox 0 0 100 100, contorno TINTA de 5 px, cantos redondos, legível a 40 px.

const TINTA = '#2b2d42'
const traco = { stroke: TINTA, 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' } as const

function estrela(cx: number, cy: number, R: number, r: number): string {
  const p: string[] = []
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2
    const raio = i % 2 === 0 ? R : r
    p.push(`${(cx + raio * Math.cos(a)).toFixed(1)} ${(cy + raio * Math.sin(a)).toFixed(1)}`)
  }
  return `M${p.join(' L')} Z`
}

function Icone({ children, classe = '' }: { children: ComponentChildren; classe?: string }) {
  return (
    <svg class={`icone ${classe}`} viewBox="0 0 100 100" aria-hidden="true">
      <g {...traco}>{children}</g>
    </svg>
  )
}

/** A estrela do Caça-Estrelas: o alvo no tabuleiro e a marca de fase concluída são o mesmo desenho. */
export const Estrela = ({ classe = '' }: { classe?: string }) => (
  <Icone classe={classe}>
    <path d="M50 6 L62 36 L94 38 L69 58 L78 90 L50 72 L22 90 L31 58 L6 38 L38 36 Z" fill="#ffc53d" />
  </Icone>
)

// ---------- Cards do catálogo ----------

const CacaEstrelas = () => (
  <Icone>
    <path d="M84 10 v10 M79 15 h10 M14 22 v8 M10 26 h8" fill="none" stroke="#f76b15" stroke-width="4" />
    <path d={estrela(50, 55, 44, 22)} fill="#ffc53d" />
    <path d="M38 54 q4 -6 8 0 M54 54 q4 -6 8 0" fill="none" stroke-width="4.5" />
    <path d="M43 63 Q50 71 57 63 Z" fill="#f38ba0" stroke-width="4" />
  </Icone>
)

const PixelArt = () => (
  <Icone>
    <path d="M50 10 C80 10 94 28 92 50 C90 66 78 66 72 62 C64 58 58 66 62 76 C66 88 56 92 46 90 C22 86 8 70 8 50 C8 26 26 10 50 10 Z" fill="#f2dfbf" />
    <g stroke-width="3.5">
      <rect x="24" y="26" width="14" height="14" rx="2" fill="#e5484d" />
      <rect x="44" y="20" width="14" height="14" rx="2" fill="#ffc53d" />
      <rect x="64" y="26" width="14" height="14" rx="2" fill="#30a46c" />
      <rect x="18" y="48" width="14" height="14" rx="2" fill="#3d63dd" />
      <rect x="38" y="44" width="14" height="14" rx="2" fill="#8e4ec6" />
      <rect x="30" y="68" width="14" height="14" rx="2" fill="#d6409f" />
    </g>
  </Icone>
)

const MensagemSecreta = () => (
  <Icone>
    <rect x="8" y="22" width="84" height="58" rx="10" fill="#3da5ff" />
    <path d="M10 26 L50 56 L90 26" fill="none" />
    <path d="M38 52 V44 a12 12 0 0 1 24 0 V52" fill="none" stroke="#8e4ec6" stroke-width="13" />
    <path d="M38 52 V44 a12 12 0 0 1 24 0 V52" fill="none" stroke-width="5" />
    <rect x="30" y="50" width="40" height="34" rx="8" fill="#ffc53d" />
    <path d="M50 62 v10" stroke-width="6" />
  </Icone>
)

const CompleteOPadrao = () => (
  <Icone>
    <circle cx="28" cy="28" r="17" fill="#e5484d" />
    <rect x="56" y="11" width="34" height="34" rx="6" fill="#ffc53d" />
    <circle cx="28" cy="72" r="17" fill="#30a46c" />
    <rect x="56" y="55" width="34" height="34" rx="6" fill="#fff" stroke-dasharray="7 7" />
    <path d="M67 66 q6 -6 12 0 q0 6 -6 8 v3" fill="none" stroke-width="4.5" />
    <circle cx="73" cy="84" r="0.5" stroke-width="5" />
  </Icone>
)

const AcendaALampada = () => (
  <Icone>
    <path d="M14 22 l-7 -5 M50 6 v-2 M86 22 l7 -5 M10 50 h-6 M90 50 h6" fill="none" stroke-width="4" />
    <path d="M50 12 C30 12 20 28 22 42 C24 54 34 58 36 68 H64 C66 58 76 54 78 42 C80 28 70 12 50 12 Z" fill="#ffc53d" />
    <path d="M42 50 q4 -8 8 0 q4 8 8 0 M44 68 V56 M56 68 V56" fill="none" stroke-width="3.5" />
    <rect x="35" y="68" width="30" height="10" rx="4" fill="#8e4ec6" />
    <rect x="38" y="78" width="24" height="10" rx="4" fill="#8e4ec6" />
    <path d="M30 40 Q30 26 42 22" fill="none" stroke="#fff" stroke-width="5" stroke-opacity="0.7" />
  </Icone>
)

const EnsineORobo = () => (
  <Icone>
    <circle cx="80" cy="16" r="13" fill="#fff" />
    <circle cx="66" cy="34" r="5" fill="#fff" stroke-width="4" />
    <circle cx="74" cy="16" r="1" stroke-width="5" />
    <circle cx="86" cy="16" r="1" stroke-width="5" />
    <rect x="8" y="48" width="12" height="20" rx="6" fill="#3da5ff" />
    <rect x="64" y="48" width="12" height="20" rx="6" fill="#3da5ff" />
    <path d="M42 36 V28" fill="none" />
    <circle cx="42" cy="24" r="6" fill="#f76b15" />
    <rect x="14" y="36" width="56" height="50" rx="16" fill="#ffc53d" />
    <rect x="22" y="44" width="40" height="32" rx="10" fill="#fffaf0" />
    <circle cx="34" cy="58" r="4.5" fill={TINTA} stroke="none" />
    <circle cx="50" cy="58" r="4.5" fill={TINTA} stroke="none" />
    <path d="M37 66 Q42 72 47 66 Z" fill="#f38ba0" stroke-width="3.5" />
  </Icone>
)

// Rosto do robô cortado em 4, com uma peça faltando e a seta de quem vai deslizar para o buraco.
const RoboEmbaralhado = () => (
  <Icone>
    <rect x="8" y="8" width="40" height="40" rx="6" fill="#ffc53d" />
    <rect x="52" y="8" width="40" height="40" rx="6" fill="#ffc53d" />
    <rect x="8" y="52" width="40" height="40" rx="6" fill="#ffc53d" />
    <rect x="52" y="52" width="40" height="40" rx="6" fill="none" stroke="#6b6e85" stroke-width="3.5" stroke-dasharray="6 6" />
    <circle cx="34" cy="34" r="8" fill={TINTA} stroke="none" />
    <circle cx="66" cy="34" r="8" fill={TINTA} stroke="none" />
    <circle cx="31" cy="31" r="2.5" fill="#fff" stroke="none" />
    <circle cx="63" cy="31" r="2.5" fill="#fff" stroke="none" />
    <path d="M22 64 Q32 76 44 66" fill="none" stroke-width="5" />
    <path d="M72 60 V82 M64 74 L72 83 L80 74" fill="none" stroke="#3da5ff" stroke-width="6" />
  </Icone>
)

export const ICONE_ATIVIDADE: Record<string, ComponentType> = {
  'caca-estrelas': CacaEstrelas,
  'robo-embaralhado': RoboEmbaralhado,
  pixels: PixelArt,
  segredo: MensagemSecreta,
  padrao: CompleteOPadrao,
  lampada: AcendaALampada,
  ensinar: EnsineORobo,
}

// ---------- Blocos do Caça-Estrelas ----------

// O botão de seta do jogo, com risquinhos de toque. Sem mão de propósito: neste tamanho,
// um punho com o dedo esticado parece gesto obsceno.
const Tocar = () => (
  <Icone>
    <path d="M50 4 V15 M22 9 L29 19 M78 9 L71 19" fill="none" stroke="#f76b15" stroke-width="6" />
    <rect x="14" y="36" width="72" height="60" rx="18" fill="#1f7fd6" />
    <rect x="14" y="28" width="72" height="58" rx="18" fill="#3da5ff" />
    <path d="M72 57 L52 39 V50 H29 V64 H52 V75 Z" fill="#fff" stroke="none" />
  </Icone>
)

const Planejar = () => (
  <Icone>
    <circle cx="50" cy="50" r="40" fill="#30a46c" />
    <path d="M40 30 L70 50 L40 70 Z" fill="#fff" />
    <path d="M26 34 Q30 24 40 20" fill="none" stroke="#fff" stroke-width="5" stroke-opacity="0.6" />
  </Icone>
)

const Desviar = () => (
  <Icone>
    <g fill="#c8643b">
      <rect x="8" y="12" width="40" height="24" rx="4" />
      <rect x="52" y="12" width="40" height="24" rx="4" />
      <rect x="28" y="38" width="44" height="24" rx="4" />
      <rect x="4" y="38" width="20" height="24" rx="4" />
      <rect x="76" y="38" width="20" height="24" rx="4" />
      <rect x="8" y="64" width="40" height="24" rx="4" />
      <rect x="52" y="64" width="40" height="24" rx="4" />
    </g>
  </Icone>
)

const Consertar = () => (
  <Icone>
    <path d="M14 20 v12 M8 26 h12 M84 70 v10 M79 75 h10" fill="none" stroke="#ffc53d" stroke-width="4" />
    <g transform="rotate(45 50 50)">
      <rect x="41" y="36" width="18" height="60" rx="9" fill="#30a46c" />
      <path d="M42 5.7 V22 H58 V5.7 A20 20 0 1 1 42 5.7 Z" fill="#30a46c" />
    </g>
  </Icone>
)

const Repetir = () => (
  <Icone>
    <path d="M22 40 A30 30 0 0 1 71 29" fill="none" stroke-width="18" />
    <path d="M22 40 A30 30 0 0 1 71 29" fill="none" stroke="#3da5ff" stroke-width="8" />
    <path d="M81 39 L78 22 L64 36 Z" fill="#3da5ff" />
    <path d="M78 60 A30 30 0 0 1 29 71" fill="none" stroke-width="18" />
    <path d="M78 60 A30 30 0 0 1 29 71" fill="none" stroke="#d6409f" stroke-width="8" />
    <path d="M19 61 L22 78 L36 64 Z" fill="#d6409f" />
  </Icone>
)

// Prever (Q60): o alfinete de "é aqui", o palpite da criança no mapa.
const Prever = () => (
  <Icone>
    <path d="M50 92 C34 70 20 56 20 38 A30 30 0 0 1 80 38 C80 56 66 70 50 92 Z" fill="#e5484d" />
    <circle cx="50" cy="38" r="13" fill="#fff" />
    <circle cx="50" cy="38" r="5" fill="#ffc53d" stroke="none" />
  </Icone>
)

// ---------- Blocos do Robô Embaralhado: o tamanho da grade, com o buraco no canto ----------

function Grade({ colunas, linhas }: { colunas: number; linhas: number }) {
  const lado = 84 / Math.max(colunas, linhas)
  const x0 = 50 - (colunas * lado) / 2
  const y0 = 50 - (linhas * lado) / 2
  const cores = ['#3da5ff', '#ffc53d', '#30a46c', '#f76b15', '#d6409f', '#8e4ec6']
  return (
    <Icone>
      {Array.from({ length: colunas * linhas }, (_, i) => {
        const x = x0 + (i % colunas) * lado + 2
        const y = y0 + Math.floor(i / colunas) * lado + 2
        const ultimo = i === colunas * linhas - 1
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={lado - 4}
            height={lado - 4}
            rx={lado / 6}
            fill={ultimo ? 'none' : cores[i % cores.length]}
            stroke={ultimo ? '#6b6e85' : TINTA}
            stroke-width={colunas > 3 ? 3 : 4}
            stroke-dasharray={ultimo ? '4 4' : undefined}
          />
        )
      })}
    </Icone>
  )
}

/** Bloco 5 do Robô Embaralhado (Q65): no lugar do buraco, o ▶ de rodar o programa. */
const GradePrograma = () => (
  <Icone>
    <rect x="10" y="10" width="38" height="38" rx="7" fill="#3da5ff" stroke-width="4" />
    <rect x="52" y="10" width="38" height="38" rx="7" fill="#ffc53d" stroke-width="4" />
    <rect x="10" y="52" width="38" height="38" rx="7" fill="#30a46c" stroke-width="4" />
    <circle cx="71" cy="71" r="19" fill="#30a46c" stroke-width="4" />
    <path d="M65 61 L81 71 L65 81 Z" fill="#fff" stroke="none" />
  </Icone>
)

export const ICONE_BLOCO: Record<string, ComponentType> = {
  'grade-2x2': () => <Grade colunas={2} linhas={2} />,
  'grade-2x3': () => <Grade colunas={2} linhas={3} />,
  'grade-3x3': () => <Grade colunas={3} linhas={3} />,
  'grade-4x4': () => <Grade colunas={4} linhas={4} />,
  programar: GradePrograma,
  tocar: Tocar,
  planejar: Planejar,
  desviar: Desviar,
  consertar: Consertar,
  repetir: Repetir,
  prever: Prever,
}

// ---------- "Sem enfeite" ----------

export const Nenhum = () => (
  <Icone classe="icone-nenhum">
    <circle cx="50" cy="50" r="40" fill="#fff" />
    <path d="M34 34 L66 66 M66 34 L34 66" fill="none" stroke="#6b6e85" stroke-width="9" />
  </Icone>
)

// ---------- Marcas de movimento dos jeitos de comemorar ----------
// Desenhadas por cima do robô da própria criança (viewBox do robô: 0 0 200 240).

export function MarcasJeito({ n }: { n: number }) {
  return (
    <svg class="jeito-marcas" viewBox="0 0 200 240" aria-hidden="true">
      <g {...traco} fill="none">
        {n === 0 && (
          // pulo: arcos de canguru e risquinhos no chão
          <>
            <path d="M14 236 Q40 196 66 236 M134 236 Q160 196 186 236" stroke-dasharray="2 12" />
            <path d="M30 20 l10 12 M170 20 l-10 12 M100 4 v12" />
          </>
        )}
        {n === 1 && (
          // giro: duas órbitas em volta do corpo
          <>
            <path d="M14 120 Q14 96 100 94" />
            <path d="M186 150 Q186 174 100 176" />
            <path d="M90 86 l12 8 l-12 8 M110 168 l-12 8 l12 8" />
          </>
        )}
        {n === 2 && (
          // música: notas em volta
          <>
            <path d="M22 60 V30 l20 -6 V54" />
            <ellipse cx="16" cy="62" rx="8" ry="6" fill="#d6409f" />
            <ellipse cx="36" cy="56" rx="8" ry="6" fill="#d6409f" />
            <path d="M176 120 V92 l14 -4" />
            <ellipse cx="170" cy="122" rx="8" ry="6" fill="#3da5ff" />
          </>
        )}
        {n === 3 && (
          // foguete: chama e fumacinha embaixo
          <>
            <path d="M80 222 Q100 262 120 222 Z" fill="#ffc53d" />
            <path d="M90 224 Q100 246 110 224 Z" fill="#f76b15" stroke="none" />
            <path d="M40 236 a12 12 0 0 1 22 -6 a10 10 0 0 1 14 6 Z M124 236 a12 12 0 0 1 22 -6 a10 10 0 0 1 14 6 Z" fill="#fff" />
          </>
        )}
      </g>
    </svg>
  )
}

export function IconeAtividade({ id }: { id: string }) {
  const I = ICONE_ATIVIDADE[id]
  return I ? <I /> : null
}

export function IconeBloco({ id }: { id: string }) {
  const I = ICONE_BLOCO[id]
  return I ? <I /> : null
}

// ---------- Barra do topo ----------

export const Casa = () => (
  <Icone>
    <path d="M14 48 L50 16 L86 48" fill="none" stroke-width="16" />
    <path d="M14 48 L50 16 L86 48" fill="none" stroke="#e5484d" stroke-width="6" />
    <path d="M24 46 V84 Q24 88 28 88 H72 Q76 88 76 84 V46 L50 24 Z" fill="#ffc53d" />
    <path d="M42 88 V66 Q42 60 50 60 Q58 60 58 66 V88 Z" fill="#3da5ff" />
  </Icone>
)

export const Voltar = () => (
  <Icone>
    <path d="M80 50 H24 M46 26 L22 50 L46 74" fill="none" stroke-width="18" />
    <path d="M80 50 H24 M46 26 L22 50 L46 74" fill="none" stroke="#3da5ff" stroke-width="8" />
  </Icone>
)

export const Som = ({ ligado }: { ligado: boolean }) => (
  <Icone>
    <path d="M14 38 H30 L50 20 V80 L30 62 H14 Z" fill={ligado ? '#3da5ff' : '#c9ccd6'} />
    {ligado ? (
      <path d="M64 36 Q72 50 64 64 M76 26 Q90 50 76 74" fill="none" stroke-width="6" />
    ) : (
      <path d="M64 38 L86 62 M86 38 L64 62" fill="none" stroke="#e5484d" stroke-width="8" />
    )}
  </Icone>
)
