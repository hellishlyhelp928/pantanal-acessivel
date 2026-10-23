# Arquitetura

## Aplicação e navegação

A aplicação é estática: `index.html` carrega `src/main.js` como módulo ES e Vite atende o desenvolvimento e gera os arquivos distribuíveis. `src/router.js` implementa roteamento SPA mínimo por hash (`#/inicio`, `#/explorar`, `#/sobre`, `#/infantil-i`, `#/infantil-ii`, `#/jornada`, `#/educadores`, `#/fauna`, `#/fauna/:id`, `#/jogos/pares` e `#/jogos/observacao`). A query `origem=infantil-i|infantil-ii` preserva o caminho de retorno no catálogo, ficha, jogo e jornada. Links hash nativos mantêm histórico e compartilhamento sem servidor de rotas ou regra de rewrite na Vercel. `/` e rotas hash desconhecidas abrem a Home; fragmentos HTML como `#conteudo` continuam sob comportamento nativo do navegador.

O roteador atualiza página, título e descrição, restaura foco no título em mudanças de página e rola para a seção quando a rota representa um destino dentro da Home. As rotas Infantil I e II montam e desmontam seus eventos junto com a troca de página; Educadores permanece placeholder. O cabeçalho compartilhado recebe o destino ativo; o skip link permanece disponível em todas as páginas.

## Páginas e módulos

- `src/pages/home/home.js`: Home pública com proposta, experiências, conteúdo editorial breve, filosofia de aprendizagem e chamada à área docente.
- `src/pages/infantil-i/infantil-i-page.js`: experiência visual inicial de Infantil I, com escolhas de exploração, paisagem abstrata e selos locais resumidos.
- `src/pages/infantil-ii/infantil-ii-page.js`: página de jornada exploratória para Infantil II, com perguntas de observação curtas.
- `src/pages/placeholders.js`: página mínima para Educadores.
- `src/pages/fauna/fauna-pages.js`: catálogo de registros de animais, fichas contextuais e navegação de retorno às experiências.
- `src/pages/games/game-pages.js`: composição e renderização das telas dos minigames, com ciclo de montagem/desmontagem dos eventos.
- `src/games/visual-pairs.js` e `src/games/observation-challenge.js`: regras puras de estado dos jogos, separadas da apresentação; cada jogo informa sua conclusão ao serviço de progresso.
- `src/services/progress/progress-service.js`: valida e persiste IDs locais de temas e jogos através de `src/services/storage/`; mantém a sessão utilizável se o storage não estiver disponível, deriva conquistas e publica atualizações síncronas a subscribers.
- `src/data/achievements.js` e `src/components/common/journey-progress.js`: catálogo de seis selos e composição visual reutilizada nas experiências e na página `#/jornada`.
- `src/components/common/achievement-celebration.js`: toast acessível e dispensável para novos selos; sua subscription e temporizador são limpos em cada troca de rota.
- `src/data/animals.js` e `src/data/pantanal-topics.js`: conteúdo separado da apresentação, com IDs de fonte e campos sem suporte explicitamente `TBD`.
- `src/data/content-sources.js` e `docs/CONTENT_SOURCES.md`: proveniência e limitações editoriais; o documento registra também direitos de assets.
- `src/components/content/`: componentes de ilustração SVG própria provisória, card de observação, tópico e nota de fontes.
- `src/components/common/discovery-trail.js`: lista ordenada de temas com seleção, marcação persistida e limpeza de eventos no unmount; a parada Fauna revela um link para os registros.
- `src/router.js`: resolução de hashes, metadados e ciclo de renderização das páginas.
- `src/components/`: componentes reutilizáveis de layout, navegação e interface; a Home os compõe sem exibir demonstrações técnicas.
- `src/styles/tokens.css`: valores semânticos e escalas de tema; os demais arquivos apresentam layout, tipografia, movimento e acessibilidade.
- `src/styles/infantil-two.css`: composição responsiva e ilustração vetorial conceitual da jornada Infantil II.
- `src/data/`: conteúdo local aprovado, separado da apresentação.
- `src/services/storage/`: única camada de acesso ao armazenamento local.
- `src/services/audio/`: controle central de reprodução, volume, mute, interrupção e preferência local. Não há mídia nesta etapa e a Home não aciona reprodução.
- `src/games/`: regras pequenas e reutilizáveis dos minigames; cada estado é temporário na sessão da página e desaparece ao sair ou reiniciar.
- `src/utils/`: área reservada a funcionalidades justificadas.

## Conteúdo e limites

O catálogo inicial contém dois registros observacionais citados num relatório de visita escolar: jacaré e pato selvagem. Não os apresenta como espécies identificadas nem como conteúdo biológico revisado. Os atributos científicos sem fonte permanecem `TBD`; água, vegetação, fauna e preservação são tópicos editoriais ligados às fontes locais. A proveniência está em `docs/CONTENT_SOURCES.md` e IDs são mantidos nos dados. As ilustrações são SVGs abstratos escritos no projeto e provisórios; imagens originais com direitos não confirmados não são carregadas. Infantil I mantém escolhas visuais simples e só revela o atalho Animais após a seleção.

Infantil II liga a parada Fauna ao catálogo; a navegação passa a ficha e retorna à experiência de origem. Infantil I oferece três escolhas visuais (água, plantas e animais); Infantil II oferece quatro temas como trilha conceitual, não geográfica. Visitar os temas e concluir cada minigame atualiza subscribers e grava somente os IDs de atividades. A chave `pantanal-acessivel.progress.v2` guarda `version`, `visitedTopics` e `completedGames`. Não se guarda uma coleção separada de `discoveries`: nesta versão, visitar um tema é a própria descoberta; descobertas futuras de animais, histórias ou conteúdo especial só devem ser adicionadas se houver atividade distinta. Conquistas são derivadas em runtime, nunca persistidas como fonte de verdade. A chave legada `pantanal-acessivel.progress.v1` é migrada preservando temas e jogos reconhecidos; ela só é removida depois de uma gravação v2 bem-sucedida. Se a gravação falhar, a chave antiga permanece para nova tentativa. Não há nome, idade, e-mail, escola, perfil ou outro dado pessoal nesse registro. Não há XP, ranking ou níveis. A tela `#/jornada` e painéis nas duas experiências apresentam o mesmo estado reativo. Não há mascote, imagem final, áudio ou narração aprovados. A área docente completa continua para fase posterior.

Os minigames da Fase 7 são acessados pelas experiências, mas possuem rotas próprias para preservar histórico, compartilhamento e retorno. Infantil I combina seis cartas com os símbolos SVG já usados para água, vegetação e fauna, sem depender de texto para a tarefa. Infantil II associa cada nota resumida de `pantanalTopics` ao tema correspondente; as alternativas são os outros temas verdadeiros, e não afirmações falsas sobre o bioma. Os dados têm `sourceIds` e reutilizam a proveniência de Fase 6. Os estados (cartas abertas/pares e desafio atual/resposta) vivem apenas na memória dos módulos montados, sem armazenamento local, pontuação global, cronômetro, níveis ou perfil. Os handlers delegados são removidos no unmount.

Não há backend, autenticação, banco de produção ou sincronização remota. `localStorage` é encapsulado para que a persistência local possa ser substituída mais tarde. Se storage estiver bloqueado ou indisponível, o progresso funciona somente na memória da sessão e não será restaurado depois. Cada painel e o toast assinam o serviço no mount e cancelam sua subscription no unmount.

## Ferramentas e validação

Node.js/npm, Vite, ESLint, Prettier, Vitest e Playwright. `npm test` cobre unidade; `npm run test:e2e` executa fluxos no Chromium instalado no ambiente (configurável por `PANTANAL_CHROMIUM_EXECUTABLE`). Comandos: `npm run dev`, `npm run lint`, `npm test`, `npm run test:e2e`, `npm run build`, `npm run preview` e `npm run format -- --check`.
