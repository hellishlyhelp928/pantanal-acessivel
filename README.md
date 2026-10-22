# Pantanal Acessível

Plataforma educativa infantil para aproximar a sala de aula do universo das crianças e convidá-las a descobrir e cuidar do Pantanal. A Home apresenta as experiências; Infantil I oferece escolhas visuais simples e Infantil II uma trilha conceitual de descoberta. O espaço docente segue em preparação. A visão e as decisões pendentes estão em `docs/PROJECT.md` e `docs/REQUIREMENTS.md`.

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
- `src/pages/` e `src/components/`: Home, experiências iniciais Infantil I e II, Educadores em preparação e componentes reutilizáveis
- `src/styles/`: reset, tokens, tipografia, componentes, movimento e acessibilidade
- `src/services/`: limites para storage local e áudio
- `src/data/`: ponto de entrada futuro para dados aprovados
- `tests/unit/`: testes unitários dos serviços, componentes e rotas
- `docs/`: visão, requisitos, arquitetura e decisões pendentes

Consulte [PROJECT](docs/PROJECT.md), [REQUIREMENTS](docs/REQUIREMENTS.md), [ARCHITECTURE](docs/ARCHITECTURE.md), [DESIGN](docs/DESIGN.md), [ACCESSIBILITY](docs/ACCESSIBILITY.md), [DATABASE](docs/DATABASE.md) e [ROADMAP](docs/ROADMAP.md). As transcrições e o manifesto das fontes do projeto estão em `docs/original/`; trate esses arquivos como somente leitura.
