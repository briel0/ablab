// Todos os textos da interface ficam aqui (pt-BR na v1; centralizado para traduzir depois).
// Regra (Q6): texto é só legenda. Nenhuma atividade pode depender de a criança ler.

export const t = {
  marca: 'AbLab',
  inicio: 'Início',
  voltar: 'Voltar',
  somLigar: 'Ligar o som',
  somDesligar: 'Desligar o som',
  emBreve: 'Em breve',
  adultos: 'Para adultos',

  editarRobo: 'Editar meu robô',

  cacaEstrelas: {
    titulo: 'Caça-Estrelas',
    legenda: 'Ensine seu robô a chegar na estrela!',
    fase: (n: number) => `Fase ${n}`,
    emConstrucao: 'Esta fase ainda está sendo construída.',
    objetivo: 'Leve o robô até a estrela!',
    objetivoPrograma: 'Monte o caminho e aperte ▶',
    objetivoConsertar: 'Uma seta está errada. Toque nela e troque!',
    objetivoRepetir: 'Toque numa seta da fila para repetir',
    rodar: 'Rodar o programa',
    apagar: 'Apagar a última seta',
    passo: (n: number, nome: string, vezes: number) => `Passo ${n}: ${nome}${vezes > 1 ? `, ${vezes} vezes` : ''}`,
    vazio: 'Espaço vazio',
    deNovo: 'Jogar de novo',
    proxima: 'Próxima fase',
  },

  montar: {
    passos: {
      cabeca: 'Escolha a cabeça',
      olhos: 'Escolha os olhos',
      corpo: 'Escolha o corpo',
      bracos: 'Escolha os braços',
      locomocao: 'Rodas, esteira ou pernas?',
      acessorio: 'Quer um enfeite?',
      jeito: 'Como ele comemora?',
      pronto: 'Seu robô está pronto!',
    },
    anterior: 'Passo anterior',
    proximo: 'Próximo passo',
    opcao: (n: number) => `Opção ${n}`,
    semEnfeite: 'Sem enfeite',
    cor: (nome: string) => `Cor ${nome}`,
    jeito: (n: number) => `Comemoração ${n}`,
    brincar: 'Vamos brincar!',
    irPasso: (n: number) => `Ir para o passo ${n}`,
  },

  porta: {
    titulo: 'Área para adultos',
    pergunta: (a: string, b: string) => `Quanto é ${a} mais ${b}?`,
    resposta: 'Resposta',
    entrar: 'Entrar',
    errado: 'Não foi dessa vez. Tente esta:',
  },
}

export const NUMEROS_POR_EXTENSO = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove']
