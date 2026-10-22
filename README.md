# Pantanal Acessível

Fundação técnica inicial de uma plataforma digital educativa proposta para conscientizar crianças sobre a preservação do Pantanal e aproximar a sala de aula do universo infantil. O projeto está em construção; a proposta completa para Infantil I, Infantil II e docentes está registrada em `docs/PROJECT.md`, com decisões ainda abertas separadas em `docs/REQUIREMENTS.md`.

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

- `src/main.js`: entrada da aplicação e Home showcase temporária
- `src/pages/` e `src/components/`: composição e componentes reutilizáveis do design system
- `src/styles/`: reset, tokens, tipografia, componentes, movimento e acessibilidade
- `src/services/`: limites para storage local e áudio
- `src/data/`: ponto de entrada futuro para dados aprovados
- `tests/unit/`: testes unitários dos serviços e componentes base
- `docs/`: visão, requisitos, arquitetura e decisões pendentes

Consulte [PROJECT](docs/PROJECT.md), [REQUIREMENTS](docs/REQUIREMENTS.md), [ARCHITECTURE](docs/ARCHITECTURE.md), [DESIGN](docs/DESIGN.md), [ACCESSIBILITY](docs/ACCESSIBILITY.md), [DATABASE](docs/DATABASE.md) e [ROADMAP](docs/ROADMAP.md). As transcrições e o manifesto das fontes do projeto estão em `docs/original/`; trate esses arquivos como somente leitura.
