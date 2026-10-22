# Requisitos

As fontes do projeto incluem propostas acadêmicas preliminares. Esta página separa o que a tarefa da Fase 1 exige do que aparece como intenção de produto; as intenções não significam que o escopo ou comportamento esteja pronto para implementação.

## Requisitos da fundação técnica (Fase 1)

- **FR-001:** apresentar uma Home temporária que identifique Pantanal Acessível e o estado de construção.
- **FR-002:** oferecer navegação básica por links para seções disponíveis na página.
- **FR-003:** fornecer uma API central de armazenamento JSON local com leitura, gravação e remoção seguras.
- **FR-004:** fornecer a base de um serviço central de áudio que trate falhas de reprodução e não inicie áudio audível automaticamente.
- **FR-005:** permitir ao serviço central de áudio controlar volume, mute, interrupção e persistir as preferências localmente.

## Não funcionais da fundação

- **NFR-001:** executar em navegadores modernos por meio de Vite, HTML, CSS e JavaScript ES Modules.
- **NFR-002:** adaptar o layout a celulares, tablets, Chromebooks/notebooks e desktops.
- **NFR-003:** dar suporte a teclado, foco visível, semântica HTML, contraste, leitores de tela e movimento reduzido.
- **NFR-004:** manter código e ferramentas simples para fins de aprendizagem.

## Intenções de produto presentes nas fontes

Os itens abaixo descrevem a proposta documentada. Exigem detalhamento antes de se tornarem critérios de aceite de funcionalidades:

- **Públicos:** Infantil I para crianças não alfabetizadas de 2 a 5 anos; Infantil II para crianças alfabetizadas de 6 a 10 anos; professores e pedagogos como público de apoio.
- **Infantil I:** comunicação visual e auditiva, imagens para navegação sem depender de texto, sons de animais acionados por interação e cores equilibradas.
- **Infantil II:** quizzes, quebra-cabeças, dinâmicas lúdicas, quadrinhos/tirinhas com mascotes pantaneiros e mecanismos de engajamento como pontuações, conquistas e medalhas.
- **Docentes e comunidade escolar:** materiais de apoio e apresentação institucional/divulgação do projeto.
- **Conteúdo citado:** animais e mascotes, sons, perguntas e respostas, artes de jogos, cartilhas e planos de aula.

## Ideias, não decisões de implementação

O documento inclui uma ideia de som-guia ao entrar na área de crianças não alfabetizadas e uma dinâmica inspirada em Roblox. Não define comportamento, conteúdo ou tecnologia para essas ideias. Reprodução audível automática não será adotada sem decisão explícita e controles acessíveis. Figma e Canva são citados no material acadêmico para design/prototipagem, mas não são dependências desta aplicação.

## Contexto acadêmico, não requisito do produto

As anotações e atividades sobre a PPI e a palestra de carreira documentam o contexto escolar em que a proposta surgiu, sem definir funcionalidades. O relatório de Geografia sobre Poconé e a Transpantaneira registra observações acadêmicas sobre sazonalidade das águas, paisagem, fauna/flora, economia local, cultura e impactos socioambientais. Esses registros podem orientar pesquisa, mas não substituem fontes de validação para conteúdo educativo publicado.

## Decisões ainda pendentes (TBD)

- Objetivos pedagógicos específicos, sequenciamento de conteúdo, fontes editoriais e critérios de sucesso.
- Mapa final de páginas, fluxos de navegação e diferenças detalhadas entre Infantil I e Infantil II.
- Mascotes, espécies a apresentar, arquivos de áudio, narração, direitos/licenças de mídia e comportamento do áudio.
- Mecânicas dos jogos, pontuação, ranking, conquistas e se/como contas de alunos serão usadas.
- Escopo, fluxo e permissões da área docente; a proposta menciona cadastro opcional para liberar materiais, sem detalhar autenticação.
- Estratégia de divulgação, análise de acesso e eventual coleta de dados, especialmente para crianças.
- Identidade visual final, padrões de acessibilidade a adotar e requisitos de acessibilidade universal.
- Backend, sincronização, banco de produção, retenção e proteção dos dados.

Catálogo completo, jogos, gamificação, login, backend, banco de produção e as áreas completas de alunos e professores permanecem fora da Fase 1.
