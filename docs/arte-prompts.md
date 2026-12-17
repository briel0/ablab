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

## Depois (quando o estilo estiver fechado)

- Logo AbLab: o nome escrito em letra arredondada com o robô; o GPT ainda erra letras, então use só
  como referência e eu monto o logo em SVG com a fonte Fredoka do site.
- Ilustração de vitória (robô com a estrela) e de "fase concluída".
