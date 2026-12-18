// Todos os textos da interface ficam aqui (pt-BR na v1; centralizado para traduzir depois).
// Regra (Q6): texto é só legenda. Nenhuma atividade pode depender de a criança ler.

export const t = {
  marca: 'AbLab',
  inicio: 'Início',
  voltar: 'Voltar',
  somLigar: 'Ligar o som',
  somDesligar: 'Desligar o som',
  emBreve: 'Em breve',
  adultos: 'Para pais e professores',

  editarRobo: 'Editar meu robô',
  naoAbriu: 'Não deu para abrir esta tela. Confira a internet.',
  tentarDeNovo: 'Tentar de novo',

  // Comuns às atividades com fases
  fase: (n: number) => `Fase ${n}`,
  faseFeita: (n: number) => `Fase ${n}, concluída`,
  estrelas: (n: number) => (n === 1 ? '1 estrela' : `${n} estrelas`),
  deNovo: 'Jogar de novo',
  proxima: 'Próxima fase',

  cacaEstrelas: {
    titulo: 'Caça-Estrelas',
    legenda: 'Ensine seu robô a chegar na estrela!',
    emConstrucao: 'Esta fase ainda está sendo construída.',
    objetivo: 'Leve o robô até a estrela!',
    objetivoPrograma: 'Monte o caminho e aperte ▶',
    objetivoConsertar: 'Uma seta está errada. Toque nela e troque!',
    objetivoRepetir: 'Toque numa seta da fila para repetir',
    objetivoPrever: 'Onde o robô vai parar? Toque na casa e aperte ▶',
    casa: (linha: number, coluna: number) => `Casa da linha ${linha}, coluna ${coluna}`,
    rodar: 'Rodar o programa',
    apagar: 'Apagar a última seta',
    passo: (n: number, nome: string, vezes: number) => `Passo ${n}: ${nome}${vezes > 1 ? `, ${vezes} vezes` : ''}`,
    vazio: 'Espaço vazio',
  },

  roboEmbaralhado: {
    titulo: 'Robô Embaralhado',
    legenda: 'Arrume as peças e veja a figura funcionar.',
    objetivo: 'Toque numa peça do lado do buraco',
    objetivoTruque: 'Toque nas peças ou use o truque ★',
    truque: 'Truque do robô: para cima, esquerda, para baixo, direita',
    robozinho: 'Seu robô, no lugar do buraco',
    legendaAtivar: 'Toque na figura!',
    ativar: 'Fazer a figura funcionar',
    modelo: 'Como o robô fica arrumado',
    peca: (n: number) => `Peça ${n}`,
    pecaNoLugar: (n: number) => `Peça ${n}, no lugar`,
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

}

