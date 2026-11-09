# Arquitetura

## Aplicação e navegação

Aplicação estática: `index.html` carrega `src/main.js` e Vite gera os arquivos distribuíveis. `src/router.js` implementa SPA por hash para Home, explorar, sobre, Infantil I/II, jornada, Educadores, acessibilidade, hub de jogos, jogos, temas e fauna. A query `origem=infantil-i|infantil-ii` preserva o retorno no catálogo, fichas, jogos e jornada. Links nativos mantêm histórico sem rewrite na Vercel. `/` abre a Home, rotas `#/...` desconhecidas mostram 404 e fragmentos HTML como `#conteudo` continuam sob comportamento nativo do navegador.

O roteador atualiza página, título e descrição, restaura foco no título em mudanças de página e rola/foca a seção ao abrir `#/explorar`. As páginas com subscriptions ou eventos têm mount/cleanup. O cabeçalho compartilhado mantém os mesmos destinos em todas as páginas; `#/jogos` abre o hub e não inicia um jogo diretamente. O skip link aparece em todas as páginas.

A Home pública oferece `Sou aluno` para escolher Infantil I/II sem autenticação e `Sou professor` para login/cadastro. `#/educadores` continua público. `#/educadores/entrar` e `#/educadores/criar-conta` são rotas hash; nenhuma página atual exige uma sessão.

## Páginas e módulos

- `src/pages/home/home.js`: Home pública com chamada curta, entradas por faixa etária, nota sobre o ciclo da água e acesso aos jogos.
- `src/pages/infantil-i/infantil-i-page.js`: experiência visual inicial de Infantil I, com escolhas de exploração, paisagem abstrata e selos locais resumidos.
- `src/pages/infantil-ii/infantil-ii-page.js`: página de jornada exploratória para Infantil II, com perguntas de observação curtas.
- `src/pages/educators/educators-page.js`: área docente com orientações por faixa etária, sugestões de mediação, roteiro imprimível, índice dos recursos disponíveis e itens que aguardam curadoria.
- `src/pages/educators/teacher-auth-page.js` e `teacher-auth-controller.js`: telas e estados de acesso docente, sem misturar autenticação com a área pública de Educadores.
- `src/pages/games/games-hub-page.js`: entrada compartilhada para “Água que vai e vem” e “Canoa na correnteza”.
- `src/pages/accessibility/accessibility-page.js`: controles funcionais de contraste, escala de texto e movimento reduzido.
- `src/pages/about/about-page.js` e `src/pages/not-found-page.js`: apresentação editorial do projeto e rota de erro.
- `src/pages/infantil-ii/topic-detail-page.js`: páginas próprias de nota de campo para água, vegetação, fauna e preservação.
- `src/pages/fauna/fauna-pages.js`: catálogo de registros de animais, fichas contextuais e navegação de retorno às experiências.
- `src/pages/games/game-pages.js`: telas, renderização de cena e controles dos jogos; eventos e animação são limpos ao desmontar a rota.
- `src/games/water-cycle.js` e `src/games/river-current.js`: regras puras de estado para o ciclo da água e a navegação da canoa. Os IDs locais `visual-pairs` e `observation-challenge` seguem estáveis para preservar progresso salvo em versões anteriores.
- `src/services/progress/progress-service.js`: valida e persiste IDs locais de temas e jogos através de `src/services/storage/`; mantém a sessão utilizável se o storage não estiver disponível, deriva conquistas e publica atualizações síncronas a subscribers.
- `src/data/achievements.js` e `src/components/common/journey-progress.js`: catálogo de seis selos e composição visual reutilizada nas experiências e na página `#/jornada`.
- `src/components/common/achievement-celebration.js`: toast acessível e dispensável para novos selos; sua subscription e temporizador são limpos em cada troca de rota.
- `src/data/animals.js` e `src/data/pantanal-topics.js`: conteúdo separado da apresentação, com IDs de fonte; campos sem suporte são nulos e não aparecem na interface.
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
- `src/services/auth/teacher-auth-service.js`: cliente Supabase Auth/PostgREST configurado por `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`; autentica docentes e consulta o próprio perfil.
- `supabase/migrations/`: SQL versionado para perfis docentes, trigger de cadastro e políticas RLS próprias. Nenhuma tabela de turma nesta fase.
- `src/games/`: regras pequenas e reutilizáveis dos minigames; cada estado é temporário na sessão da página e desaparece ao sair ou reiniciar.
- `src/utils/html.js`: escaping de texto editorial antes de interpolá-lo em markup HTML.

## Conteúdo e limites

O catálogo inicial contém dois registros de observação citados em relatório escolar: jacaré e pato selvagem. Não afirma identificação científica nem conteúdo biológico revisado; atributos não cobertos pela fonte são omitidos da interface. A proveniência está em `docs/CONTENT_SOURCES.md`. As figuras de fauna são SVGs educativos estilizados do projeto, não identificação naturalista. Imagens originais sem direitos confirmados não são carregadas. Infantil I mantém escolhas visuais simples e só revela Animais após a seleção.

Infantil II leva cada tema a uma página de nota e pergunta, sem fingir que uma parada é um jogo ou nível. Infantil I oferece três escolhas visuais. Visitar temas e concluir jogos atualiza subscriptions e grava IDs locais de atividades. A chave `pantanal-acessivel.progress.v2` guarda `version`, `visitedTopics` e `completedGames`; conquistas derivam desse estado. Não há campo separado de descobertas, porque visitar tema representa a descoberta nesta versão. A migração v1 preserva atividades reconhecidas e só remove a chave antiga depois de gravar v2. Não são guardados dados pessoais, XP, ranking ou níveis. Os controles de acessibilidade guardam apenas preferências de apresentação sob `pantanal:accessibility-preferences`; se o storage falhar, a preferência vale na sessão. A área docente completa continua em fase futura.

Os minigames são acessados pelas experiências e possuem rotas próprias para preservar histórico, compartilhamento e retorno. “Água que vai e vem” convida crianças de 2–5 anos a elevar e baixar o nível da água até completar o ciclo. “Canoa na correnteza” usa aceleração, corrente, resistência, limites suaves de margem, obstáculos e dois trechos sazonais; pode ser pausado e alterna entre ritmo calmo e normal. O documento técnico da Embrapa fundamenta a descrição simples do pulso de inundação; a mecânica é uma representação de jogo, não um modelo hidrológico. Estado do jogo vive na memória; apenas os IDs locais de conclusão vão ao progresso. Não há cronômetro, ranking ou perfil infantil.

Fase 10A inicia Supabase Auth e PostgreSQL somente para docentes. O SDK mantém sessão docente via PKCE no navegador; `public.teacher_profiles` guarda UUID ligado a `auth.users`, nome de exibição e timestamps, com RLS por `auth.uid()`. A conexão de um projeto e a aplicação da migration ainda precisam ser feitas; veja `docs/SUPABASE_SETUP.md`. A aplicação usa apenas a chave pública e nunca recebe `service_role`.

Alunos não usam Auth; Infantil I/II abrem diretamente e o progresso continua somente no `localStorage`. Nenhuma atividade ou identificação infantil é enviada ao backend. `#/educadores` e todas as páginas atuais permanecem públicas; áreas protegidas, turmas, sincronização e backend de conteúdo são futuros. Se o storage local estiver indisponível, o progresso vale somente na sessão. Cada painel e o toast removem subscriptions no unmount.

## Ferramentas e validação

Node.js/npm, Vite, ESLint, Prettier, Vitest, Playwright e `@supabase/supabase-js`. `npm test` cobre serviços, dados, rotas e renderização; `npm run test:e2e` cobre jornadas, configurações, rotas e larguras no Chromium instalado (configurável por `PANTANAL_CHROMIUM_EXECUTABLE`). As URLs hash compartilham metadados de página, mas não criam páginas rastreáveis separadas; canonical aponta à raiz. Há Open Graph, favicon, manifest, robots e sitemap apenas para a entrada pública.

A Fase 9.5 mantém os contratos de render/mount e serviços. `src/styles/editorial.css`, importado após os estilos de domínio, concentra o acabamento editorial compartilhado em mídia de tela; a impressão continua no CSS docente. Em novembro de 2026, `src/styles/experience-refine.css` acrescenta a apresentação responsiva da Home, navegação, hub e jogos novos. A camada mantém os tokens existentes e respeita foco e movimento reduzido.
