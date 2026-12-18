# Prompts de arte (Q18–19)

O Gabriel roda no GPT (ou outro gerador); o Claude escreve os prompts e redesenha o resultado em SVG.
O GPT entrega **imagem (PNG)**, não vetor: ela serve de **referência de estilo**. Os ícones e as peças
do robô que vão para o site são redesenhados em SVG, no formato de `src/art/robot/parts.tsx`,
para recolorir, animar e pesar pouco.

## Como usar

1. Cole a **base de estilo** no início de toda conversa nova com o GPT.
2. Rode as rodadas **em ordem**: a rodada 1 define o estilo e as outras seguem o escolhido.
3. Gere 2 ou 3 variações de cada pedido e guarde as melhores em `arte/` (pasta ignorada pelo git):
   `arte/1-estilo/`, `arte/2-icones/`, `arte/3-pecas/`.
4. Me avise qual variação você escolheu e eu redesenho em SVG.

## Base de estilo (colar sempre primeiro)

```
Você vai me ajudar a criar a identidade visual do AbLab, um site de atividades de tecnologia para
crianças de 6 a 8 anos, usado no celular. Regras para TODAS as imagens desta conversa:

- Ilustração vetorial plana (flat), formas simples e arredondadas, contorno grosso e uniforme na cor
  #2b2d42, sem gradiente, sem textura, sem sombra realista. No máximo um brilho branco simples.
- Paleta fixa: vermelho #e5484d, laranja #f76b15, amarelo #ffc53d, verde #30a46c, azul-claro #12a5c9,
  azul #3d63dd, roxo #8e4ec6, rosa #d6409f, mais o azul da marca #3da5ff. Fundo creme #fff8ee
  liso ou branco liso.
- Tem que ser legível bem pequeno (48 px numa tela de celular): poucos detalhes, silhueta clara.
- Alegre e amigável, nunca assustador. Visual próprio: nada que lembre personagem, símbolo ou item
  de marca existente (Minecraft, Roblox, Pokémon, Disney etc.).
- Sem texto, letras ou números dentro da imagem, a não ser que eu peça.
- Vista de frente, centralizado, com margem em volta.
```

## Rodada 1: estilo do robô mascote

O robô é o personagem do site inteiro. Hoje ele tem cabeça quadrada amarela com antena, olhos redondos, corpo laranja de caixa com botões,
braços verdes de garra e rodas roxas.

```
Desenhe 3 versões diferentes do mascote do AbLab, um robozinho, lado a lado na mesma imagem, para eu
escolher um estilo:
1. Geométrico: cabeça quadrada, corpo retangular, rodas. Parecido com um brinquedo de montar.
2. Fofo: cabeça grande e redonda, corpo pequeno, proporções de filhote.
3. Meio a meio: cabeça quadrada com cantos bem arredondados, olhos grandes e expressivos.
Os 3 com cabeça amarela, corpo laranja, braços verdes e locomoção roxa, de frente, em pé, sorrindo.
O robô precisa parecer montado de peças separadas (cabeça, olhos, corpo, braços, locomoção),
porque a criança troca cada peça.
```

Depois de escolher, peça um ajuste fino na mesma conversa, por exemplo:

```
Gostei da versão 3. Faça a mesma em 4 poses: parado, acenando, pulando de alegria, e um pouco triste
(depois de bater numa parede). Mesmo traço, mesmas cores.
```

## Rodada 2: ícones

Hoje os ícones são emoji, que mudam de aparelho para aparelho. Cada pedido abaixo gera uma folha
de ícones no estilo escolhido.

### Cards do catálogo (tela inicial)

```
No mesmo estilo do robô escolhido, desenhe uma folha com 6 ícones quadrados, em grade 3×2, cada um
dentro de um quadrado de cantos arredondados com fundo branco e margem igual:
1. Caça-Estrelas: uma estrela amarela gorda e sorridente com um rastro de pegadas de seta (↑→).
2. Pixel art: uma paleta de pintor com quadradinhos coloridos de pixel.
3. Mensagem secreta: um envelope com um cadeado e um ponto de interrogação discreto.
4. Complete o padrão: uma fileira de formas coloridas (círculo, quadrado, círculo, quadrado) com a
   última faltando, marcada por um contorno tracejado.
5. Acenda a lâmpada: uma lâmpada amarela acesa ligada a um fio e um interruptor.
6. Ensine o robô: a cabeça do robô com um balãozinho de pensamento cheio de pontinhos.
Os 6 precisam ser reconhecíveis a 48 px e ter o mesmo peso visual.
```

### Blocos do Caça-Estrelas e jeitos de comemorar

```
Mesmo estilo, folha com 9 ícones pequenos em grade 3×3, fundo branco liso:
1. Um botão azul com uma seta branca e risquinhos de toque em cima; sem mão nem dedo (toque e ande)
2. Um botão verde de "play" (planeje e aperte play)
3. Um pedaço de muro de tijolos (desvie das paredes)
4. Uma chave inglesa consertando uma seta torta (conserte o programa)
5. Uma seta circular com "×3" (repita) — aqui pode ter o texto "×3"
6. O robô pulando como um canguru
7. O robô girando (com linhas de movimento circulares)
8. O robô com notas musicais em volta
9. O robô decolando como foguete
```

## Rodada 3: peças do robô

Esta é a folha que eu uso de referência para redesenhar as peças em SVG. Cada categoria tem 6 opções
(4 básicas + 2 temáticas). Peça uma categoria por vez:

```
No mesmo estilo do robô escolhido, desenhe uma folha de peças de robô, 6 opções de CABEÇA lado a
lado, todas do mesmo tamanho, alinhadas pela base (onde encaixa o pescoço), de frente, sem olhos
(os olhos são outra peça), em cinza claro neutro #dddddd com contorno #2b2d42, para eu poder
recolorir depois:
1. quadrada com antena  2. redonda com duas antenas  3. TV com orelhas de parafuso
4. cúpula com luz no topo
5. tema blocos/pixel: um cubo feito de quadradinhos
6. tema espaço: capacete de astronauta com visor
```

Troque o trecho em maiúsculas e a lista para as outras categorias:

| Categoria | As 6 opções (as 2 últimas são temáticas) |
|---|---|
| OLHOS | dois olhos redondos; visor; um olho grande; olhos de LED quadrados; tema pixel (olhos de quadradinhos); tema monstrinho (olhões brilhantes) |
| CORPO | caixa com botões; barril; ombros largos com um raio no peito; bojudo com coração; tema blocos (corpo de bloco pixelado); tema espaço (mochila a jato) |
| BRAÇOS (só o direito; o esquerdo é espelhado) | reto com garra; de mola; curto com mão de bola; acenando para cima; tema dinossauro (bracinho com garras); tema espaço (braço-foguete) |
| LOCOMOÇÃO | duas rodas; esteira; pernas; monociclo; tema blocos (pés de bloco); tema espaço (foguete) |
| ENFEITES | chifre de unicórnio; espada de pixel em tons de cinza e marrom (nada de azul-ciano); chapéu de explorador; rabinho em forma de raio; boné de lado com headset |

Para os enfeites, peça fundo transparente na descrição ("isolado, sem fundo") e diga em que lugar
do robô cada um encaixa (cabeça, costas, lado).

## Rodada 4: cenários do Robô Embaralhado (Q50)

As fases 1 a 6 têm cenário em SVG, desenhado no código (`src/activities/robo-embaralhado/Cenarios.tsx`).
As fases **7 a 12** recebem ilustração do GPT, que aqui **vai para o site** (não é só referência):
é o fundo da fase, e o robô da criança é desenhado em SVG por cima, no centro.

**A imagem não pode destoar do site.** Por isso:

1. Cole a **base de estilo** no início da conversa.
2. **Anexe `arte/4-cenarios/referencia-estilo.png`**: são os 6 cenários em SVG com o robô. A imagem
   gerada tem que parecer da mesma família.
3. Gere uma fase por vez e compare com a referência antes de seguir. Se vier com gradiente, textura,
   sombra, brilho ou traço fino, peça de novo apontando o problema.

Exporte em **WebP**, salve em `public/robo-embaralhado/fase-N.webp` e me avise que eu ligo a imagem
na fase (lista `IMAGENS` em `src/activities/robo-embaralhado/fases.ts`).

Os temas saíram do brainstorm no GPT e no Gemini (17/12/2026). Reservas: vila de gelo, fazenda,
ilha do tesouro, castelo nas nuvens.

| Fase | Tabuleiro | Tema | Tamanho |
|---|---|---|---|
| 7 | 3×3 | Cidade de blocos | 900×900 |
| 8 | 3×3 | Fundo do mar | 900×900 |
| 9 | 3×3 | Vale dos dinossauros | 900×900 |
| 10 | 4×4 | Fábrica de robôs | 1000×1000 |
| 11 | 4×4 | Reino dos doces | 1000×1000 |
| 12 | 4×4 | Estação espacial e planetas | 1000×1000 |

### Onde o robô fica

O robô cobre um retângulo no centro: de 17% a 83% da largura e de 17% a 95% da altura. O que for
desenhado ali fica escondido. Os elementos vão na **faixa de cima** (os 17% do topo, na largura
toda) e nas **duas faixas laterais**, do topo até o chão. Nas fases 3×3, cada peça da borda (8)
precisa de um elemento próprio; nas 4×4, cada peça da borda (12).

### Prompt (um por fase, depois da base de estilo e com a referência anexada)

```
Anexei uma imagem de referência: são cenários do meu jogo com o robozinho por cima. Desenhe um
CENÁRIO NOVO da mesma família visual: mesmo traço grosso #2b2d42, mesmas cores chapadas, mesma
simplicidade. O cenário não pode ter mais detalhe, textura ou sombra do que os da referência.
Sem nenhum personagem e sem robô: o robô será colocado depois, no centro.

Tema: [TEMA]
Elementos:
[LISTA]

- Imagem quadrada, cenário ocupando a imagem inteira, sem moldura e sem margem.
- Céu ou parede liso na parte de cima e chão liso ocupando o quinto de baixo, como na referência.
- O retângulo central (de 17% a 83% da largura e de 17% a 95% da altura) fica vazio: só o fundo
  liso, porque o robô cobre essa área.
- Sem texto, letras ou números.
```

**Fase 7: cidade de blocos** (3×3)
```
- canto superior esquerdo: sol quadrado amarelo
- topo, no meio: helicóptero amarelo de blocos
- canto superior direito: alto de um prédio vermelho com antena
- lateral esquerda, no meio: semáforo verde
- lateral direita, no meio: árvore em forma de cubo verde
- canto inferior esquerdo: carrinho azul de blocos
- canto inferior direito: hidrante vermelho
- chão cinza-claro de asfalto, liso
```

**Fase 8: fundo do mar** (3×3)
```
- canto superior esquerdo: raios de sol entrando pela superfície
- topo, no meio: cardume de peixinhos amarelos em arco
- canto superior direito: tartaruga verde nadando
- lateral esquerda, no meio: água-viva rosa
- lateral direita, no meio: âncora marrom com bolhas
- canto inferior esquerdo: coral roxo e um polvo azul
- canto inferior direito: baú de tesouro dourado
- fundo azul-médio liso, chão de areia bege
```

**Fase 9: vale dos dinossauros** (3×3)
```
- canto superior esquerdo: vulcão soltando uma nuvenzinha
- topo, no meio: sol laranja
- canto superior direito: pterossauro voando
- lateral esquerda, no meio: palmeira
- lateral direita, no meio: dinossauro pescoçudo amigável, verde
- canto inferior esquerdo: ovo rachado
- canto inferior direito: osso de fóssil na terra
- céu creme-alaranjado liso, chão de terra
```

**Fase 10: fábrica de robôs** (4×4)
```
- canto superior esquerdo: engrenagem grande amarela
- topo: tubos coloridos atravessando (vermelho, azul, verde), cada trecho de uma cor
- canto superior direito: braço mecânico laranja
- lateral esquerda, de cima para baixo: painel de botões, alavanca, lâmpada de aviso
- lateral direita, de cima para baixo: bateria verde, monitor com onda, caixa de parafusos
- canto inferior esquerdo: caixa de ferramentas vermelha
- canto inferior direito: pilha de peças (porca, mola, parafuso)
- parede azul-acinzentada lisa, chão cinza
```

**Fase 11: reino dos doces** (4×4)
```
- canto superior esquerdo: sol de pirulito em espiral
- topo: nuvens de algodão-doce rosa e azul, uma em cada trecho
- canto superior direito: bengala doce listrada
- lateral esquerda, de cima para baixo: árvore de sorvete, rosquinha, bombom
- lateral direita, de cima para baixo: cascata de chocolate, jujubas, biscoito
- canto inferior esquerdo: cupcake com cereja
- canto inferior direito: lago de gelatina roxa
- céu rosa-claro liso, chão de biscoito bege
```

**Fase 12: estação espacial e planetas** (4×4)
```
- canto superior esquerdo: planeta com anéis laranja
- topo: estrelas cadentes, uma em cada trecho, de cores diferentes
- canto superior direito: foguete vermelho
- lateral esquerda, de cima para baixo: satélite azul, cometa, lua crescente
- lateral direita, de cima para baixo: janela redonda mostrando a Terra, asteroide roxo, estrela grande
- canto inferior esquerdo: cratera com bandeirinha
- canto inferior direito: telescópio dourado
- espaço azul-escuro liso com pontinhos de estrela, chão metálico cinza da estação
```

## Depois (quando o estilo estiver fechado)

- Logo AbLab: o nome escrito em letra arredondada com o robô; o GPT ainda erra letras, então use só
  como referência e eu monto o logo em SVG com a fonte Fredoka do site.
- Ilustração de vitória (robô com a estrela) e de "fase concluída".
