// Catálogo de atividades (Q3): independentes entre si, cada uma com fases internas.
// v1 (Q13): só o robô está ativo; as outras aparecem como "em breve".

export interface Atividade {
  id: string
  titulo: string
  /** Ícone provisório até a arte dos cards (Q19). */
  icone: string
  cor: string
  ativa: boolean
  /** Objetivo pedagógico, mostrado só na área para adultos (Q24). */
  objetivo: string
}

export const ATIVIDADES: Atividade[] = [
  {
    id: 'caca-estrelas',
    titulo: 'Caça-Estrelas',
    icone: '⭐',
    cor: '#3da5ff',
    ativa: true,
    objetivo:
      'Programar o próprio robô com setas para chegar à estrela: o que cada comando faz, sequência (planejar antes de executar), rotas com obstáculos, depuração (achar o erro) e repetição.',
  },
  {
    id: 'pixels',
    titulo: 'Pixel art',
    icone: '🎨',
    cor: '#d6409f',
    ativa: false,
    objetivo: 'Perceber que uma imagem na tela é feita de quadradinhos coloridos seguindo um código.',
  },
  {
    id: 'segredo',
    titulo: 'Mensagem secreta',
    icone: '🔐',
    cor: '#8e4ec6',
    ativa: false,
    objetivo: 'Trocar símbolos por letras para esconder e revelar mensagens: uma introdução à criptografia.',
  },
  {
    id: 'padrao',
    titulo: 'Complete o padrão',
    icone: '🧩',
    cor: '#f76b15',
    ativa: false,
    objetivo: 'Reconhecer e continuar padrões de cores, formas e sons: a base para perceber repetições (laços) em programas.',
  },
  {
    id: 'lampada',
    titulo: 'Acenda a lâmpada',
    icone: '💡',
    cor: '#ffc53d',
    ativa: false,
    objetivo: 'Fechar um circuito com pilha, fios e lâmpada: a energia precisa de um caminho completo.',
  },
  {
    id: 'ensinar',
    titulo: 'Ensine o robô',
    icone: '🧠',
    cor: '#30a46c',
    ativa: false,
    objetivo: 'Separar exemplos em grupos e ver o robô aprender (e errar) com eles: a ideia por trás da IA.',
  },
]
