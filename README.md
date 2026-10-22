# Pantanal Acessível

Fundação técnica inicial de uma aplicação educativa web sobre o Pantanal. O projeto está em construção; os documentos originais citados no prompt da Fase 1 ainda não estão presentes nesta checkout, então detalhes do produto permanecem TBD.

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
```

`npm run format` aplica a formatação; `npm run format:check` verifica sem alterar arquivos.

## Estrutura

- `src/main.js`: entrada da aplicação e Home temporária
- `src/styles/`: reset, tokens iniciais, estilos globais e acessibilidade
- `src/services/`: limites para storage local e áudio
- `src/data/`: ponto de entrada futuro para dados aprovados
- `tests/unit/`: testes unitários dos serviços
- `docs/`: visão, requisitos, arquitetura e decisões pendentes

Consulte [PROJECT](docs/PROJECT.md), [REQUIREMENTS](docs/REQUIREMENTS.md), [ARCHITECTURE](docs/ARCHITECTURE.md), [ACCESSIBILITY](docs/ACCESSIBILITY.md) e [ROADMAP](docs/ROADMAP.md). `docs/original/` não estava disponível nesta checkout.
