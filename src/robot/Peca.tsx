import { PECAS } from '../art/robot/parts'
import type { Categoria } from './model'

// A peça sozinha, para os botões de escolha da montagem (Q40): o robô inteiro só aparece no palco.
// Cada quadro é um viewBox quadrado em volta da peça, nas coordenadas do robô. Dentro de uma
// categoria o tamanho do quadro é o mesmo, para as opções ficarem na mesma escala; os enfeites
// são tão diferentes entre si que cada um tem o seu.

type Quadro = [x: number, y: number, lado: number]

const QUADROS: Record<Categoria, Quadro | Quadro[]> = {
  cabeca: [34, -13, 132],
  olhos: [60, 23, 80],
  corpo: [32, 74, 136],
  bracos: [
    [121, 97, 98],
    [121, 75, 98],
    [116, 85, 98],
    [121, 38, 98],
    [116, 82, 98],
    [117, 76, 98],
  ],
  locomocao: [38, 146, 124],
  acessorio: [
    [0, 0, 100],
    [72, -8, 56],
    [60, 0, 220],
    [32, -48, 136],
    [116, 84, 92],
    [30, -20, 152],
  ],
}

export function Peca({ categoria, n, cor }: { categoria: Categoria; n: number; cor: string }) {
  const Desenho = PECAS[categoria][n]
  const q = QUADROS[categoria]
  const [x, y, lado] = Array.isArray(q[0]) ? (q as Quadro[])[n] : (q as Quadro)
  return (
    <svg viewBox={`${x} ${y} ${lado} ${lado}`} class="peca-opcao" aria-hidden="true">
      {/* Só o acessório olha a camada; as outras peças desenham tudo de uma vez. */}
      {categoria === 'acessorio' && <Desenho cor={cor} camada="atras" />}
      <Desenho cor={cor} camada="frente" />
    </svg>
  )
}
