# Pantanal Acessível

Plataforma educativa infantil para aproximar crianças do Pantanal por observação, exploração e brincadeira. Infantil I oferece escolhas visuais e um jogo de pares; Infantil II tem trilha com páginas de campo por tema e um desafio de observação. Uma jornada local reúne visitas, jogos e seis selos, sem conta ou dados pessoais. O catálogo de fauna apresenta dois registros contextualizados por fontes locais, não fichas biológicas revisadas. A área docente orienta o uso das experiências, oferece sugestões de mediação e um roteiro imprimível; planos de aula completos, PDFs e alinhamento curricular ainda dependem de curadoria.

## Tecnologias e requisitos

- HTML5, CSS3 e JavaScript moderno com ES Modules
- Node.js 20 ou superior e npm
- Vite, ESLint, Prettier, Vitest e Playwright
- Supabase Auth/PostgreSQL para a fundação de perfis docentes

O frontend continua em JavaScript vanilla + Vite. A conexão de um projeto Supabase e a aplicação da migration docente são necessárias para autenticação real; siga [SUPABASE_SETUP](docs/SUPABASE_SETUP.md).

## Começar

```sh
npm ci
npm run dev
```

## Qualidade

```sh
npm run lint
npm test
npm run build
npm run preview
npm run format
npm run format:write
```

`npm run format` verifica a formatação sem alterar arquivos; `npm run format:write` aplica correções. `docs/original/` é excluída da formatação para preservar as fontes.

## Estrutura

- `src/main.js` e `src/router.js`: entrada e navegação SPA por hash
- `src/pages/`, `src/components/` e `src/games/`: Home, Infantil I e II, minigames, catálogo/fichas contextuais de fauna, Educadores, acessibilidade e componentes reutilizáveis
- `src/styles/`: reset, tokens, tipografia, componentes, movimento e acessibilidade
- `src/services/`: storage local, progresso reativo, áudio e Auth docente
- `supabase/migrations/`: schema mínimo e RLS para perfil docente
- `src/data/`: registros de fauna e tópicos com IDs de fonte; informação sem respaldo é omitida da interface
- `tests/unit/` e `tests/e2e/`: testes de serviço/componente/rota e fluxos de navegador
- `docs/`: visão, requisitos, arquitetura e decisões pendentes

`docs/CONTENT_SOURCES.md` registra a proveniência do conteúdo e o estado dos direitos dos assets. `docs/original/` contém as fontes fornecidas e deve permanecer somente leitura.

O site oferece navegação uniforme entre Home, experiências, Jornada, Fauna, Jogos, Educadores, Sobre e Acessibilidade. Rotas hash desconhecidas exibem uma página de erro. Preferências de contraste, escala de texto e movimento reduzido são locais. Fraunces e Work Sans são empacotadas localmente. A imagem de compartilhamento reutiliza a ilustração da Home; não há fotografia externa licenciada nesta versão.

O progresso usa a chave local `pantanal-acessivel.progress.v2` e guarda somente IDs de temas e jogos concluídos. Conquistas são calculadas a partir dessas atividades e não são persistidas em separado; visitar um tema também representa a descoberta nessa versão, evitando dados duplicados. Na primeira leitura, atividades reconhecidas da chave anterior `pantanal-acessivel.progress.v1` são migradas e a chave legada só é removida após gravação bem-sucedida. Não são armazenados nomes, idades, escolas, contas ou identificadores pessoais. O progresso não é sincronizado entre dispositivos; se o armazenamento local estiver indisponível, funciona somente durante a sessão atual.

Alunos não precisam de conta e seguem direto para Infantil I/II. Somente docentes usam Supabase Auth por e-mail/senha. `#/educadores` permanece público; nenhuma rota atual exige login. O perfil docente contém apenas nome de exibição e timestamps, protegido por RLS própria. O progresso infantil não sai do dispositivo. Para conectar Supabase, configure `.env.local` com `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`, aplique a migration e adicione as mesmas variáveis no Vercel. Nunca use `service_role` no frontend.

Para executar os fluxos de navegador E2E com Chromium: `npm run test:e2e`. O padrão do ambiente usa `/usr/bin/chromium`; ajuste `PANTANAL_CHROMIUM_EXECUTABLE` quando o executável estiver em outro caminho.

Consulte [PROJECT](docs/PROJECT.md), [REQUIREMENTS](docs/REQUIREMENTS.md), [ARCHITECTURE](docs/ARCHITECTURE.md), [DESIGN](docs/DESIGN.md), [ACCESSIBILITY](docs/ACCESSIBILITY.md), [DATABASE](docs/DATABASE.md) e [ROADMAP](docs/ROADMAP.md). As transcrições e o manifesto das fontes do projeto estão em `docs/original/`; trate esses arquivos como somente leitura.

O redesign da Fase 9.5 usa composição editorial, paleta de margem/água/argila e ilustrações existentes, preservando os serviços e jogos. Fotografia real ainda depende de aquisição com licença verificável; os enquadramentos e requisitos estão em `src/assets/photography/README.md`.

Atualização de mídia: quatro fotografias verificadas agora estão em `src/assets/photography/`, com créditos no rodapé e registro de licenças no README dessa pasta. O guia de criação de símbolos para Gemini está em `docs/GEMINI_SYMBOL_BRIEF.md`. Os jogos e a persistência conservam as mesmas regras.
