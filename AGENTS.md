# ablab

Site de atividades de tecnologia para crianças de **6 a 8 anos**, raiz da marca AbLab. Usado nas aulas online do Gabriel (Zoom) e sozinho em casa.
O editor 3D (9 a 12 anos) é outro app, em `../ablab-editor`, e vai morar em `/editor` neste mesmo domínio.
Vite + Preact + TypeScript (SPA, PWA offline), hospedado na Vercel (projeto `ablabkids`, plano Hobby).

## Comandos

```
npm run dev      # servidor de desenvolvimento
npm test         # Vitest: rotas, validação do robô e do progresso
npm run build    # tsc + testes + build de produção com service worker (a Vercel roda este: teste quebrado não vai para o ar)
npm run icons    # regera os PNGs do PWA a partir de public/icon.svg
```

## Layout

```
src/router.ts               rotas (/, /adulto, /robo = editar robô, /caca-estrelas, /caca-estrelas/:fase) e links internos
src/storage.ts              localStorage com prefixo ablab:v1:, nunca quebra
src/settings.ts, sound.ts   som ligado/desligado e efeitos sintetizados (Web Audio)
src/progress.ts             fases concluídas (só marca, nada trava)
src/atualizacao.ts          versão nova depois de um deploy: procura e aplica na troca de tela (Q67)
src/analytics.ts            eventos anônimos (provedor a decidir; hoje só console em dev). Visitas: Vercel Web Analytics, em main.tsx
src/strings.ts              TODOS os textos (pt-BR)
src/robot/                  modelo do robô, avatar salvo, componente <Robot>, Montar (edição, em /robo)
src/art/robot/parts.tsx     desenho das peças + o FORMATO DE PEÇA (contrato de encaixe)
src/activities/registry.ts  catálogo (ativas e "em breve") + objetivos para adultos
src/activities/caca-estrelas/ atividade Caça-Estrelas, carregada sob demanda: FaseImediata (bloco 1),
                            FasePrograma (blocos 2–5), FasePrever (bloco 6), Tabuleiro, Setas, jogo.ts (lógica pura),
                            mapas.ts (as 18 fases)
src/activities/robo-embaralhado/ atividade Robô Embaralhado (quebra-cabeça deslizante), sob demanda: jogo.ts
                            (movimento, distância exata por IDA*, embaralhador), fases.ts (as 12 fases), Figura, Figuras (as 8
                            que funcionam ao toque), Cenarios, Fase
src/ui/                     barra do topo, lista de fases e botões de vitória, compartilhados entre atividades
src/pages/                  início e área para adultos
```

## Decisões (grill de 15/12/2026)

Ao implementar algo que dependa de uma decisão, relembre qual foi a escolha. Se outra parecer melhor, proponha antes.

| # | Tema | Escolha |
|---|---|---|
| 1 | Uso | Pensado para a aula **online**, mas toda atividade funciona sozinha em casa |
| 2 | Conteúdo | O mais amplo possível: pensamento computacional e "como as coisas funcionam" |
| 3 | Estrutura | Catálogo de atividades independentes, cada uma com fases internas que ficam mais difíceis |
| 4 | Avatar | Robô padrão; montar o seu é uma atividade; o robô montado aparece no site inteiro |
| 5 | Dados | Tudo no localStorage, sem conta. Todas as fases sempre abertas, concluídas ganham marca |
| 6 | Texto | Instrução visual/animada; legenda curta opcional; sem voz na v1. A criança nunca depende de ler |
| 7 | Stack | Vite + Preact + TS, SPA, atividade carregada sob demanda, PWA offline |
| 8 | Interação | Varia por atividade e escala com a dificuldade; as primeiras fases são sempre fáceis no motor |
| 9 | Aula | Link direto por fase (`/caca-estrelas/4`) colado no chat do Zoom; QR como alternativa |
| 10–11 | Marca | AbLab é a marca guarda-chuva; editor 3D é app separado em `/editor` (mesmo domínio) |
| 12 | Domínio | Subdomínio grátis da Vercel (`ablabkids.vercel.app`) por enquanto |
| 13 | v1 | Só a atividade Caça-Estrelas + montagem do robô + estrutura; as outras como "em breve" |
| 14 | Visual do robô | 2D vetorial (SVG), tabuleiro visto de cima, setas absolutas |
| 15 | Montagem | Etapas por peça, paleta fixa de 8 cores, 1 cor por peça, "jeito" (som + dança); editar qualquer etapa depois |
| 28 | Peças temáticas | 6 etapas (cabeça, olhos, corpo, braços, locomoção, **acessório**) com até **6 opções** em grade 3×2 (4 básicas + 2 temáticas; acessório = "nenhum" + 5). Temas lembram **estilos e gêneros** (blocos/pixel, monstrinho, espaço, dinossauro), **nunca** personagens ou símbolos de marcas (Minecraft, Roblox, Pokémon...). O limite de 6 é hipótese a observar em aula; robôs salvos antes do acessório continuam válidos |
| 29 | Enfeites | Nenhum, chifre de unicórnio, **espada de pixel**, chapéu de explorador, **rabinho de raio**, **boné com headset**. Os 3 em negrito evocam o mundo de Minecraft, Pokémon e Roblox/streamers sem reproduzir item icônico (nada de espada de diamante ciano, Pokébola, rosto padrão). Os outros 2 são temas atemporais |
| 30 | Estrutura das aulas | **Sem receita fixa** por atividade (fases + criar + desplugado + roteiro foi recusado). Cada atividade se resolve do jeito que fizer sentido |
| 31 | Mais setas | Cada nova mecânica de setas (labirinto, chave e porta, gelo, portais, botão e ponte, caixas, guarda, dois robôs, pintar) vira um **card próprio** no catálogo, com o mesmo tabuleiro e o robô da criança. O tabuleiro precisa ser genérico (paredes, itens, portas, gelo...) |
| 32 | Próximas atividades | O Gabriel gostou de **Mensagem secreta** e **Complete o padrão** (fora das setas). Outras ideias em aberto: Máquina Maluca (continhas), sequência musical, fila de robôs (ordenação), lâmpadas que contam (binário) |
| 34 | Robô × Setas | O jogo das setas é um **card próprio** no início, não fica "dentro" do robô. A edição do robô-avatar sai do catálogo e vira um **lápis ✏️ ao lado do robô** na tela inicial (rota `/robo`) |
| 35 | Nome | O jogo das setas se chama **Caça-Estrelas** (`/caca-estrelas`). Alternativas descartadas: Setas, Vai Robô!, Passo a Passo, Rumo à Estrela, Trilha do Robô |
| 36 | Pais e professores | O link se chama **"Para pais e professores"** e a área **não tem porta** (a continha saiu): só tem texto. **Regra:** se ganhar link externo, compra ou configuração que estrague algo, volta a ter porta para adultos |
| 37 | Montagem no celular | As etapas viram uma **barrinha de segmentos dentro da barra do topo** (compacta), e o **robô fica grudado logo abaixo** dela: sempre inteiro na tela; nas telas pequenas só as opções e as cores rolam |
| 38 | Robô na tela inicial | O robô (com o lápis) fica num **cartão azul-claro** que gruda no alto, com o som no canto; fica sempre inteiro enquanto os cards rolam por baixo; o tamanho acompanha a altura da tela. Espaços em múltiplos de 8 (cartão de 18/12/2026) |
| 39 | Estilo do robô | **Meio a meio** (rodada 1 do GPT): cabeça quadrada de cantos bem arredondados com rosto de tela, olhos grandes e boca, antena de bolinha, orelhas laterais, corpo com estrela no peito, braços de garra, esteira. Contorno grosso `#2b2d42`, flat. Referência em `arte/1-estilo/` (fora do git) |
| 40 | Opções na montagem | Cada opção mostra **só a peça** (na cor escolhida), não o robô inteiro com ela; o resultado aparece no robô do palco. Veio do retorno de amigos (17/12/2026) |
| 41 | Início da edição | Editar o robô começa **sempre pela cabeça**, mesmo para quem já tem robô salvo (antes caía na última etapa). O robô é **salvo a cada toque**, então dá para sair no meio sem perder nada |
| 42 | Seleção de fases | **Cabeçalho próprio** (ícone do card + nome + estrelas já pegas), **sem o robô**: ele cortava ao rolar e empurrava as fases. O contador mostra só a quantidade (⭐ 4), nunca "4/15", e some com zero. A primeira fase sem estrela **pulsa** como sugestão; todas continuam abertas |
| 43 | Robô Embaralhado | Quebra-cabeça deslizante (8-puzzle / 15-puzzle) como **card próprio**, `/robo-embaralhado` (`/robo-embaralhado/7` por fase). Nome escolhido por dizer o que a criança vê; não confundir com `/robo` (edição) |
| 44 | Tamanhos | 2×2 → 2×3 (2 colunas × 3 linhas, em pé) → 3×3 → **4×4** como desafio final. Nada trava: quem não fizer o 4×4 só não ganha a estrela |
| 45 | Peças | **Figura com número pequeno no canto**. A figura é o **robô da criança** sobre um cenário; o número ajuda nos tamanhos grandes, onde pedaços de cenário se parecem |
| 46 | Gesto | **Tocar na peça vizinha do buraco**, que desliza. Peça que não pode andar treme com um som curto, sem contar erro. Nada de empurrar fileira nem arrastar |
| 47 | Ajuda | Só a **miniatura da figura montada**, fixa ao lado do tabuleiro. Sem dica, sem recomeçar, sem desfazer (desfazer é tocar de novo na peça que andou) |
| 48 | Fases | 4 blocos × 3 = **12 fases**. Distância exata até a solução: 2×2 = 1, 2, 3 · 2×3 = 3, 5, 8 · 3×3 = 4, 8, 12 · 4×4 = 6, 10, 15. Hipótese a calibrar em aula |
| 49 | Embaralhamento | **Sorteado a cada vez**, sempre na distância exata da fase (o solucionador confere). No Zoom cada criança tem um tabuleiro diferente: o professor ensina a regra e a estratégia, não a sequência. Os testes validam o gerador |
| 50 | Cenários | **Fases 1–6 em SVG** no código (jardim, praia, quarto de brinquedos, parque de diversões, floresta, festa). **Fases 7–12 com ilustração do GPT** (cidade de blocos, fundo do mar, dinossauros, fábrica de robôs, doces, estação espacial), temas do brainstorm GPT × Gemini. As ilustrações **não podem destoar** do estilo atual: base de estilo + `arte/4-cenarios/referencia-estilo.png` anexada; prompts em `docs/arte-prompts.md` |
| 51 | Vitória | A peça que falta (canto inferior direito) entra, as linhas somem, o robô faz o **jeito** dele, a fase ganha estrela e aparece o botão da próxima |
| 52 | Contador | **Nada na tela.** Movimentos feitos e mínimo possível vão só para os eventos anônimos, para calibrar a tabela da Q48 |
| 53 | Depois de montar | **Tocar para ativar**: um elemento da figura montada pulsa e o toque da criança faz ela funcionar (o foguete decola, a semente brota...). Som só no toque, respeitando o mudo. Ideia do brainstorm GPT × Gemini (17/12/2026) |
| 54 | Robô no Robô Embaralhado | Só nas fases **1, 4, 7 e 10** (a primeira de cada tamanho), com os cenários atuais; o toque faz ele dançar |
| 55 | Figuras que funcionam | 2 foguete · 3 semente que vira flor · 5 torradeira por dentro · 6 fundo do mar com tocas · 8 máquina de reação em cadeia · 9 ninho de dinossauro · 11 casa por dentro · 12 raio-X do robô da criança. Sem circuito com lâmpada: é o card futuro "Acenda a lâmpada" |
| 56 | Arte das figuras | **Tudo em SVG no código**, para animar. O GPT só dá referência das complexas (máquina, casa, raio-X). Ilustrações GPT ficam só de fundo do robô nas fases 7 e 10; as das fases 8, 9, 11 e 12 saíram para `arte/` |
| 57 | Ordem | A **estrela vem ao montar**; os botões ↺ ▶ aparecem **depois do primeiro toque**, que pode se repetir quantas vezes a criança quiser |
| 58 | Tela cheia nas setas | As fases do Caça-Estrelas **cabem inteiras na tela e não rolam nem arrastam**. O número da fase vai para a barra do topo; o tabuleiro fica com o espaço que sobrar; em tela baixa a legenda some e setas e fila encolhem (18/12/2026) |
| 59 | Nome na tela inicial | O **AbLab sai do topo** da tela inicial e vai para o **rodapé**, ao lado de "Para pais e professores" (fica também como título invisível, para leitor de tela). A criança não lê o nome, e o vão entre ele e o som desequilibrava o topo (18/12/2026) |
| 60 | Final do Caça-Estrelas | Cada jogo ganha uma **etapa final de "consumação"**, mais perto de matemática e lógica de programação. No Caça-Estrelas é o **bloco 6, "prever"** (fases 16–18): o programa vem pronto e a criança diz onde o robô vai parar. Repetir um grupo (`repetir 3× [→ ↑]`) e o visual de blocos de encaixe ficam para depois (18/12/2026) |
| 61 | Progressão do prever | 16 = setas simples · 17 = com ×N · 18 = ×N + parede em que o robô bate no meio (precisa simular passo a passo, não só somar setas) |
| 62 | Palpite | Tocar na casa só marca; **▶** roda, com o passo da fila acendendo enquanto o robô anda. Errou: a casa errada fica **riscada** no palpite seguinte. O tabuleiro começa sem estrela; ela aparece onde o robô para quando o palpite está certo |
| 63 | Programas do prever | **Fixos** em `mapas.ts`, para a turma discutir o mesmo tabuleiro no Zoom |
| 64 | Final do Robô Embaralhado | **Sem final de programação**: o jogo termina no 4×4 (Q44), com 12 fases. Foram construídos e removidos (18/12/2026) "programe o robô" (fila de setas no buraco: só repetia a sequência do Caça-Estrelas) e "o truque ★" (função pronta: opcional, e com o toque direto sempre mais fácil a criança nunca usaria). Descartados no papel: desfazer (a criança contorna montando direto) e ordenar só com números (seco, resolve um caso só). **Regra:** mecânica de programação só entra num jogo se a criança **precisar** dela e se ela nascer do próprio jogo. O pensamento computacional do Robô Embaralhado é planejar e decompor |
| 65 | Ideia em aberto | **Criar o desafio**: a criança embaralha a figura montada e passa para um colega ou o professor resolver no Zoom (sugestão do ChatGPT e do Gemini). Observar em aula antes de construir. "Ensine o robô" (regra condicional que resolve vários casos) e ordenação ficam para o card **Fila de robôs** |
| 66 | Legenda e pistas | **Revisa a Q58:** a legenda **não some** em tela baixa, vira uma linha só de 16 px (os adultos que testaram não entendiam sem ela). No consertar, duas pistas visuais: seta tocada antes do passo faz os passos pulsarem; passo escolhido faz as 4 setas pulsarem. Nenhuma aponta o passo errado. Também: `touch-action: manipulation` em todo botão (toque duplo dava zoom no iPhone) e `color-scheme: only light` (Samsung Internet escurecia o site) (18/12/2026) |
| 67 | Atualização após deploy | Quem está com o site aberto passa para a versão nova **na próxima troca de tela**, nunca no meio de uma fase. Procura versão nova a cada 5 min, ao voltar para a aba e a cada troca de tela. Recarregar na hora e botão "atualizar" foram descartados (18/12/2026) |
| 16 | Setas | 5 blocos × 3 fases: toque imediato (hipótese nossa), planejar + ▶, obstáculos, conserte o programa, repetição. Ordem do Code.org Course A |
| 17 | Tema | Claro e colorido; editor continua escuro; compartilham logo, `#3da5ff` e o robô. A cor nunca é a única pista |
| 18–19 | Arte | GPT/outros geradores (o Gabriel roda, Claude escreve os prompts) fazem ilustrações e arte conceitual; as peças do robô são redesenhadas em SVG no formato de `parts.tsx` |
| 20 | Som | Ligado por padrão, botão 🔇 grande sempre visível, escolha salva |
| 21 | Medição | Observação em aula + eventos anônimos (concluída/abandonada, tentativas), sem id |
| 22 | Kiddle | Projeto pessoal; a Kiddle não aparece no site |
| 23 | Licença | Código MIT; nome, logo, robô e arte com todos os direitos reservados. Sem anúncios |
| 24 | Adultos | Área mínima (sobre, privacidade, objetivos) |
| 25 | Nomes | Este repo é `briel0/ablab`; o editor virou `briel0/ablab-editor` |

## Backlog

- [x] Bloco 1 (fases 1–3, toque imediato): tabuleiro, setas, dica pulsante, batida, vitória (15/12/2026)
- [x] Blocos 2–5 (fases 4–15): fila de programa com ▶ e ⌫, paredes, consertar (toca no passo e troca), repetir (toca no passo: ×1→×5) (15/12/2026)
- [ ] Tabuleiro genérico para os cards de setas (Q31): itens, chave e porta, gelo, portais...
- [x] Prompts de arte em `docs/arte-prompts.md` (15/12/2026)
- [x] Arte de referência gerada pelo Codex (estilo, poses, ícones, peças) em `arte/` (15/12/2026)
- [x] Peças do robô redesenhadas no estilo meio a meio (15/12/2026)
- [x] Ícones SVG (cards, blocos, jeitos, "nenhum") e robô tonto ao bater (15/12/2026)
- [ ] Provedor dos eventos anônimos: comparar custo (GoatCounter grátis é só não comercial; Vercel custom events no Hobby é limitado)
- [ ] `/editor`: rewrite deste projeto para o `ablab-editor`, com `base: '/editor/'` no Vite de lá e redirecionamento de `ablab-eight.vercel.app`
- [x] Robô Embaralhado (Q43–52): lógica, fases, tela e cenários provisórios (17/12/2026)
- [x] Robô Embaralhado: cenários em SVG das fases 1–6 e brainstorm de temas (17/12/2026)
- [x] Robô Embaralhado: ilustrações das fases 7–12, geradas no GPT (17/12/2026)
- [x] Robô Embaralhado (Q53–57): tocar para ativar, robô só em 1/4/7/10, 8 figuras em SVG, imagem da fase 10 regerada (17/12/2026)
- [x] Caça-Estrelas bloco 6, "prever" (Q60–63): fases 16–18, palpite com casa riscada (18/12/2026)
- [ ] Guia por fase na área de adultos, depois de observar as primeiras aulas
