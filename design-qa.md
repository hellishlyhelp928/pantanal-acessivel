# Revisão visual da Home

Alvo comparado: imagem enviada, em 960 × 1280 px. Implementação: captura da Home no mesmo viewport, Chromium local. A versão de 390 × 844 px foi inspecionada visualmente; em 320 × 800 px foram verificados screenshot, dimensionamento e ausência de overflow.

## Resultado

final result: passed

## Verificações

- A Home reproduz a composição do mockup: navegação sobre a paisagem, hero à esquerda, CTA terracota, faixa “Escolha sua aventura”, duas entradas ilustradas e seção creme “Como aprendemos”.
- As mensagens aparecem como HTML acessível; as ilustrações geradas não contêm texto e são decorativas para leitores de tela.
- As entradas “Pequenos Curiosos” e “Exploradores do Pantanal” navegam às rotas existentes de Infantil I e Infantil II.
- O layout foi inspecionado em 960 px, 390 px e 320 px. Os testes de navegador também verificam 360 px, 768 px, 1024 px e 1280 px; não houve overflow horizontal.
- Sem erros de JavaScript no carregamento da Home.

## Ajustes feitos após comparação

- O título principal foi reduzido para duas linhas no viewport de referência.
- As molduras das duas ilustrações foram separadas da paisagem e tiveram o fundo externo removido para evitar painéis retangulares de imagem.
- Uma paisagem vertical independente é selecionada em mobile.

## Notas de iteração

- A tipografia usa fontes locais de sistema; pode variar um pouco entre plataformas.
- Os ícones da seção educativa seguem o conjunto leve já existente no projeto, portanto não reproduzem literalmente os desenhos de binóculos e lupa do mockup.
- Aves e animais nas ilustrações são elementos artísticos gerados, não conteúdo educativo ou identificação de espécie.
