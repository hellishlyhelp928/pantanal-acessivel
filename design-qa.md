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

## Fase 9.5 — 25/10/2026

Revisão visual em Chromium antes de editar: Home, Infantil I, Infantil II, Jornada, catálogo, jogos, Educadores, Sobre e Acessibilidade; ficha de animal revisada com seu identificador completo. Problemas: painéis brancos elevados repetidos, ícones pequenos, trilha e catálogo visualmente semelhantes a grids de aplicação. O redesign usa composição editorial com panorama recortado na Home, cenário sensorial no Infantil I, abertura de caderno no Infantil II, rio conceitual na jornada e pranchas assimétricas na fauna.

Screenshots locais antes/depois em `/tmp/phase95/` (artefatos temporários do ambiente, não baseline versionado). Inspeção final da Home/Infantil II em 1366px e Infantil I selecionado em 320px. Overflow inicial da cena em 320px corrigido com largura explícita e min-width. Matriz E2E: 320, 360, 390, 768, 1024, 1280, 1366 e 1920px, em 14 rotas, sem overflow. Os 11 E2E passaram, incluindo teclado, reduced motion, impressão, persistência e axe nas páginas principais. 55 testes unitários, lint, build e formatação aprovados. Isso não equivale a teste em dispositivos físicos ou auditoria manual completa WCAG.

Fotografia real ainda pendente: acesso externo bloqueado; nenhuma licença externa foi presumida. Nenhuma mudança em regras, serviços, storage ou fontes originais.

## Integração fotográfica — 26/10/2026

ZIPs revisados por folha de contato e metadados: 19 entradas, incluindo uma cópia duplicada. Três imagens recebidas têm correspondência verificável com páginas da Wikimedia; uma quarta foto (jacarés) foi obtida da fonte. Demais arquivos não foram incorporados sem licença verificada. Rodapés fornecem autoria, links e licenças; compressão e cortes são declarados. Fotos não constituem identificação dos animais do relato escolar.

Inspeção Chromium da Home, Infantil I, fauna, desafio de observação e Educadores em 1366px; Infantil I selecionado em 320px. As cenas escondidas carregam ao serem exibidas (lazy loading). Matriz responsiva E2E cobre 320–1920px em 14 rotas; impressão, progresso, jogos, reduced motion e auditoria axe continuam cobertos.
