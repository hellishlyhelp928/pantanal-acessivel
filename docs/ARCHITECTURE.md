# Arquitetura

## Aplicação e navegação

A aplicação é estática: `index.html` carrega `src/main.js` como módulo ES e Vite atende o desenvolvimento e gera os arquivos distribuíveis. `src/router.js` implementa roteamento SPA mínimo por hash (`#/inicio`, `#/explorar`, `#/sobre`, `#/infantil-i`, `#/infantil-ii` e `#/educadores`). A navegação nativa por hash oferece histórico do navegador e links compartilháveis sem servidor de rotas ou regra de rewrite na Vercel. `/` e rotas hash desconhecidas abrem a Home; fragmentos HTML como `#conteudo` continuam sob comportamento nativo do navegador.

O roteador atualiza página, título e descrição, restaura foco no título em mudanças de página e rola para a seção quando a rota representa um destino dentro da Home. As páginas Infantil I, Infantil II e Educadores são placeholders sem fluxos ou conteúdo completo. O cabeçalho compartilhado recebe o destino ativo; o skip link permanece disponível em todas as páginas.

## Páginas e módulos

- `src/pages/home/home.js`: Home pública com proposta, experiências, conteúdo editorial breve, filosofia de aprendizagem e chamada à área docente.
- `src/pages/placeholders.js`: páginas mínimas para Infantil I, Infantil II e Educadores.
- `src/router.js`: resolução de hashes, metadados e ciclo de renderização das páginas.
- `src/components/`: componentes reutilizáveis de layout, navegação e interface; a Home os compõe sem exibir demonstrações técnicas.
- `src/styles/tokens.css`: valores semânticos e escalas de tema; os demais arquivos apresentam layout, tipografia, movimento e acessibilidade.
- `src/data/`: conteúdo local aprovado, separado da apresentação.
- `src/services/storage/`: única camada de acesso ao armazenamento local.
- `src/services/audio/`: controle central de reprodução, volume, mute, interrupção e preferência local. Não há mídia nesta etapa e a Home não aciona reprodução.
- `src/games/` e `src/utils/`: áreas reservadas a funcionalidades justificadas.

## Conteúdo e limites

As páginas usam apenas a proposta e os contextos documentados. O texto editorial não é enciclopédia nem substitui curadoria de fontes; mídias originais seguem sem direitos confirmados e não são carregadas. Não há mascote ou ilustração final. Infantil I, Infantil II e a área docente completas continuam para fases posteriores.

Não há backend, autenticação, banco de produção ou sincronização remota. `localStorage` é encapsulado para que a persistência local possa ser substituída mais tarde.

## Ferramentas e validação

Node.js/npm, Vite, ESLint, Prettier e Vitest. Comandos: `npm run dev`, `npm run lint`, `npm test`, `npm run build`, `npm run preview` e `npm run format -- --check`.
