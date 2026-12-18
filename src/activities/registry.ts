// Catálogo de atividades (Q3): independentes entre si, cada uma com fases internas.
// v1 (Q13): só o Caça-Estrelas estava ativo; o Robô Embaralhado (Q43) veio depois; as outras aparecem como "em breve".

export interface Atividade {
  id: string
  titulo: string
  /** Ícone provisório até a arte dos cards (Q19). */
  cor: string
  ativa: boolean
  /** Objetivo pedagógico, mostrado só na área para adultos (Q24). */
  objetivo: string
}

export const ATIVIDADES: Atividade[] = [
  {
    id: 'caca-estrelas',
    titulo: 'Caça-Estrelas',
    cor: '#3da5ff',
    ativa: true,
    objetivo:
      'Programar o próprio robô com setas para chegar à estrela: o que cada comando faz, sequência (planejar antes de executar), rotas com obstáculos, depuração (achar o erro), repetição e, no fim, ler um programa pronto e prever onde o robô vai parar.',
  },
  {
    id: 'robo-embaralhado',
    titulo: 'Robô Embaralhado',
    cor: '#12a5c9',
    ativa: true,
    objetivo:
      'Remontar uma figura deslizando as peças para o espaço vazio (o quebra-cabeça deslizante, como o 8-puzzle e o 15-puzzle): seguir uma regra, planejar alguns passos à frente e aceitar desarrumar uma parte para arrumar outra. Montada, a figura funciona com um toque: o foguete decola, a torradeira esquenta por dentro, a máquina faz uma reação em cadeia, a casa acende cômodo a cômodo, e o raio-X mostra como o próprio robô liga. Bom gancho para conversar sobre como as coisas funcionam. No fim, o buraco vira o robô da criança, programado com as setas do Caça-Estrelas: planejar a sequência inteira antes de ver o resultado.',
  },
  {
    id: 'pixels',
    titulo: 'Pixel art',
    cor: '#d6409f',
    ativa: false,
    objetivo: 'Perceber que uma imagem na tela é feita de quadradinhos coloridos seguindo um código.',
  },
  {
    id: 'segredo',
    titulo: 'Mensagem secreta',
    cor: '#8e4ec6',
    ativa: false,
    objetivo: 'Trocar símbolos por letras para esconder e revelar mensagens: uma introdução à criptografia.',
  },
  {
    id: 'padrao',
    titulo: 'Complete o padrão',
    cor: '#f76b15',
    ativa: false,
    objetivo: 'Reconhecer e continuar padrões de cores, formas e sons: a base para perceber repetições (laços) em programas.',
  },
  {
    id: 'lampada',
    titulo: 'Acenda a lâmpada',
    cor: '#ffc53d',
    ativa: false,
    objetivo: 'Fechar um circuito com pilha, fios e lâmpada: a energia precisa de um caminho completo.',
  },
  {
    id: 'ensinar',
    titulo: 'Ensine o robô',
    cor: '#30a46c',
    ativa: false,
    objetivo: 'Separar exemplos em grupos e ver o robô aprender (e errar) com eles: a ideia por trás da IA.',
  },
]
