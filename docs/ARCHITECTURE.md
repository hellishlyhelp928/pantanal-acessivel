# Arquitetura

## Fundação da Fase 1

Aplicação estática de página única: `index.html` carrega `src/main.js` como módulo ES. Vite atende o desenvolvimento e produz arquivos estáticos para distribuição. `src/pages/home/home.js` compõe a Home showcase temporária com componentes reutilizáveis em `src/components/`; ainda não há roteamento nem áreas infantis/docente implementadas. `src/styles/tokens.css` centraliza valores semânticos e de escala, enquanto `components.css` contém apresentação dos componentes.

## Áreas de produto planejadas

As propostas originais descrevem uma Home/apresentação, áreas Infantil I e Infantil II, e uma área de apoio ao docente. A estrutura poderá separar essas páginas conforme seus fluxos forem detalhados. A Home pública/institucional e a navegação das áreas de crianças aparecem como necessidades distintas na proposta, mas a relação entre elas ainda precisa ser especificada.

## Limites de módulo

- `src/pages/`: páginas e fluxos quando houver funcionalidade definida.
- `src/components/`: elementos compartilhados de layout, navegação e interface.
- `src/pages/home/`: composição da Home showcase, sem lógica de produto completa.
- `src/styles/`: reset, tokens, tipografia, componentes, movimento e acessibilidade.
- `src/data/`: conteúdo local aprovado, fora da apresentação.
- `src/services/storage/`: única camada de acesso ao armazenamento local.
- `src/services/audio/`: controle central de reprodução, volume, mute, interrupção e preferência local.
- `src/games/`, `src/utils/`, `src/styles/`: áreas reservadas para funcionalidades justificadas.

Não há dados de conteúdo fictícios para preencher essas áreas nem abstrações de navegação prematuras.

## Ferramentas e validação

Node.js/npm, Vite, ESLint, Prettier e Vitest. Comandos: `npm run dev`, `npm run lint`, `npm test`, `npm run build` e `npm run preview`.

## Fora do escopo

Não há backend, autenticação, banco de produção, framework de interface ou sincronização remota nesta fase. `localStorage` é encapsulado para que a persistência local possa ser substituída mais tarde.
