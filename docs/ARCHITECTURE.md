# Arquitetura

## Fundação da Fase 1

Aplicação estática de página única: `index.html` carrega `src/main.js` como módulo ES. Vite atende o desenvolvimento e produz arquivos estáticos para distribuição. A Home mínima é renderizada pela entrada; estilos ficam em folhas CSS separadas.

## Limites de módulo

- `src/pages/`: telas independentes quando seus fluxos forem definidos.
- `src/components/`: elementos compartilhados de layout, navegação e interface.
- `src/data/`: conteúdo local aprovado, fora da apresentação.
- `src/services/storage/`: única camada de acesso ao armazenamento local.
- `src/services/audio/`: controle central de reprodução e preferências futuras.
- `src/games/`, `src/utils/`, `src/styles/`: áreas reservadas para funcionalidades justificadas.

As pastas de páginas e componentes serão criadas junto com funcionalidades reais, evitando diretórios vazios e abstrações antecipadas.

## Ferramentas e validação

Node.js/npm, Vite, ESLint, Prettier e Vitest. Comandos: `npm run dev`, `npm run lint`, `npm test`, `npm run build` e `npm run preview`.

## Fora do escopo

Não há backend, autenticação, banco de produção, framework de interface ou sincronização remota nesta fase. A persistência de `localStorage` fica isolada para facilitar substituição futura.
