# Pantanal Acessível

Plataforma educativa infantil para aproximar a sala de aula do universo das crianças e convidá-las a descobrir e cuidar do Pantanal. A Home apresenta as experiências; Infantil I oferece escolhas visuais e um jogo de pares, enquanto Infantil II combina a trilha de descoberta com um desafio de observação. Uma jornada local reúne temas visitados, jogos concluídos e seis selos educativos, sem conta ou dados pessoais. O catálogo inicial de fauna apresenta registros documentados, com proveniência e limites explícitos; ainda não contém fichas biológicas revisadas. O espaço docente segue em preparação. A visão e as decisões pendentes estão em `docs/PROJECT.md` e `docs/REQUIREMENTS.md`.

## Tecnologias e requisitos

- HTML5, CSS3 e JavaScript moderno com ES Modules
- Node.js 20 ou superior e npm
- Vite, ESLint, Prettier e Vitest

Não há framework de interface, backend ou banco de produção nesta fase.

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
- `src/pages/`, `src/components/` e `src/games/`: Home, Infantil I e II, minigames, catálogo/fichas contextuais de fauna, Educadores em preparação e componentes reutilizáveis
- `src/styles/`: reset, tokens, tipografia, componentes, movimento e acessibilidade
- `src/services/`: limites para storage local, progresso reativo e áudio
- `src/data/`: registros de fauna e tópicos com IDs de fonte e campos não verificados marcados como `TBD`
- `tests/unit/` e `tests/e2e/`: testes de serviço/componente/rota e fluxos de navegador
- `docs/`: visão, requisitos, arquitetura e decisões pendentes

`docs/CONTENT_SOURCES.md` registra a proveniência do conteúdo e o estado dos direitos dos assets. `docs/original/` contém as fontes fornecidas e deve permanecer somente leitura.

O progresso usa a chave local `pantanal-acessivel.progress.v2` e guarda somente IDs de temas e jogos concluídos. Conquistas são calculadas a partir dessas atividades e não são persistidas em separado; visitar um tema também representa a descoberta nessa versão, evitando dados duplicados. Na primeira leitura, atividades reconhecidas da chave anterior `pantanal-acessivel.progress.v1` são migradas e a chave legada só é removida após gravação bem-sucedida. Não são armazenados nomes, idades, escolas, contas ou identificadores pessoais. O progresso não é sincronizado entre dispositivos; se o armazenamento local estiver indisponível, funciona somente durante a sessão atual.

Para executar os fluxos de navegador E2E com Chromium: `npm run test:e2e`. O padrão do ambiente usa `/usr/bin/chromium`; ajuste `PANTANAL_CHROMIUM_EXECUTABLE` quando o executável estiver em outro caminho.

Consulte [PROJECT](docs/PROJECT.md), [REQUIREMENTS](docs/REQUIREMENTS.md), [ARCHITECTURE](docs/ARCHITECTURE.md), [DESIGN](docs/DESIGN.md), [ACCESSIBILITY](docs/ACCESSIBILITY.md), [DATABASE](docs/DATABASE.md) e [ROADMAP](docs/ROADMAP.md). As transcrições e o manifesto das fontes do projeto estão em `docs/original/`; trate esses arquivos como somente leitura.
