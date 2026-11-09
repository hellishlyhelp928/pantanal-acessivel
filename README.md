# Pantanal Acessível

Plataforma educativa infantil para aproximar crianças do Pantanal por observação, exploração e brincadeira. Infantil I oferece escolhas visuais e o jogo “Água que vai e vem”; Infantil II tem trilha com páginas de campo por tema e “Canoa na correnteza”. Não exige conta nem coleta dados pessoais das crianças. O catálogo de fauna apresenta dois registros contextualizados por fontes locais, não fichas biológicas revisadas. A área docente orienta o uso das experiências, oferece sugestões de mediação e um roteiro imprimível; planos de aula completos, PDFs e alinhamento curricular ainda dependem de curadoria.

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

O site oferece navegação entre Home, experiências, Fauna, Jogos, Educadores e Acessibilidade. As páginas Jornada e Sobre foram removidas; seus endereços antigos exibem a página de erro. Preferências de contraste, escala de texto e movimento reduzido são locais. Fraunces e Work Sans são empacotadas localmente. A Home usa fotografias e ilustrações já registradas em `src/assets/photography/README.md`; a imagem de compartilhamento reutiliza a ilustração da Home.

As experiências podem marcar temas visitados neste dispositivo para identificar itens já vistos. Não há mais uma página que reúna esses estados em uma jornada ou coleção de selos. Não são armazenados nomes, idades, escolas, contas ou identificadores pessoais; o progresso não é sincronizado entre dispositivos.

Alunos não precisam de conta e seguem direto para Infantil I/II. Somente docentes usam Supabase Auth por e-mail/senha. `#/educadores` permanece público; nenhuma rota atual exige login. O perfil docente contém apenas nome de exibição e timestamps, protegido por RLS própria. O progresso infantil não sai do dispositivo. Para conectar Supabase, configure `.env.local` com `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`, aplique a migration e adicione as mesmas variáveis no Vercel. Nunca use `service_role` no frontend.

Para executar os fluxos de navegador E2E com Chromium: `npm run test:e2e`. O padrão do ambiente usa `/usr/bin/chromium`; ajuste `PANTANAL_CHROMIUM_EXECUTABLE` quando o executável estiver em outro caminho.

Consulte [PROJECT](docs/PROJECT.md), [REQUIREMENTS](docs/REQUIREMENTS.md), [ARCHITECTURE](docs/ARCHITECTURE.md), [DESIGN](docs/DESIGN.md), [ACCESSIBILITY](docs/ACCESSIBILITY.md), [DATABASE](docs/DATABASE.md) e [ROADMAP](docs/ROADMAP.md). As transcrições e o manifesto das fontes do projeto estão em `docs/original/`; trate esses arquivos como somente leitura.

O refinamento de novembro de 2026 encurta a Home e a navegação, e substitui os dois minigames por experiências novas de cheia/vazante. As regras dos jogos estão em `src/games/water-cycle.js` e `src/games/river-current.js`; suas telas e controles ficam em `src/pages/games/game-pages.js`. As fontes de conteúdo e pesquisa estão em `docs/CONTENT_SOURCES.md`.
