# Arquitetura

## Aplicação e navegação

A aplicação é estática: `index.html` carrega `src/main.js` como módulo ES e Vite atende o desenvolvimento e gera os arquivos distribuíveis. `src/router.js` implementa roteamento SPA mínimo por hash (`#/inicio`, `#/explorar`, `#/sobre`, `#/infantil-i`, `#/infantil-ii`, `#/educadores`, `#/fauna` e `#/fauna/:id`). A query `origem=infantil-i|infantil-ii` preserva o caminho de retorno no catálogo e na ficha. Links hash nativos mantêm histórico e compartilhamento sem servidor de rotas ou regra de rewrite na Vercel. `/` e rotas hash desconhecidas abrem a Home; fragmentos HTML como `#conteudo` continuam sob comportamento nativo do navegador.

O roteador atualiza página, título e descrição, restaura foco no título em mudanças de página e rola para a seção quando a rota representa um destino dentro da Home. As rotas Infantil I e II montam e desmontam seus eventos junto com a troca de página; Educadores permanece placeholder. O cabeçalho compartilhado recebe o destino ativo; o skip link permanece disponível em todas as páginas.

## Páginas e módulos

- `src/pages/home/home.js`: Home pública com proposta, experiências, conteúdo editorial breve, filosofia de aprendizagem e chamada à área docente.
- `src/pages/infantil-i/infantil-i-page.js`: experiência visual inicial de Infantil I, com escolhas de exploração transitórias e paisagem abstrata.
- `src/pages/infantil-ii/infantil-ii-page.js`: página de jornada exploratória para Infantil II, com perguntas de observação curtas.
- `src/pages/placeholders.js`: página mínima para Educadores.
- `src/pages/fauna/fauna-pages.js`: catálogo de registros de animais, fichas contextuais e navegação de retorno às experiências.
- `src/data/animals.js` e `src/data/pantanal-topics.js`: conteúdo separado da apresentação, com IDs de fonte e campos sem suporte explicitamente `TBD`.
- `src/data/content-sources.js` e `docs/CONTENT_SOURCES.md`: proveniência e limitações editoriais; o documento registra também direitos de assets.
- `src/components/content/`: componentes de ilustração SVG própria provisória, card de observação, tópico e nota de fontes.
- `src/components/common/discovery-trail.js`: lista ordenada de temas com seleção, estado visitado da sessão e limpeza de eventos no unmount; a parada Fauna revela um link para os registros.
- `src/router.js`: resolução de hashes, metadados e ciclo de renderização das páginas.
- `src/components/`: componentes reutilizáveis de layout, navegação e interface; a Home os compõe sem exibir demonstrações técnicas.
- `src/styles/tokens.css`: valores semânticos e escalas de tema; os demais arquivos apresentam layout, tipografia, movimento e acessibilidade.
- `src/styles/infantil-two.css`: composição responsiva e ilustração vetorial conceitual da jornada Infantil II.
- `src/data/`: conteúdo local aprovado, separado da apresentação.
- `src/services/storage/`: única camada de acesso ao armazenamento local.
- `src/services/audio/`: controle central de reprodução, volume, mute, interrupção e preferência local. Não há mídia nesta etapa e a Home não aciona reprodução.
- `src/games/` e `src/utils/`: áreas reservadas a funcionalidades justificadas.

## Conteúdo e limites

O catálogo inicial contém dois registros observacionais citados num relatório de visita escolar: jacaré e pato selvagem. Não os apresenta como espécies identificadas nem como conteúdo biológico revisado. Os atributos científicos sem fonte permanecem `TBD`; água, vegetação, fauna e preservação são tópicos editoriais ligados às fontes locais. A proveniência está em `docs/CONTENT_SOURCES.md` e IDs são mantidos nos dados. As ilustrações são SVGs abstratos escritos no projeto e provisórios; imagens originais com direitos não confirmados não são carregadas. Infantil I mantém uma escolha visual simples e só revela o atalho Animais após a seleção. Infantil II liga a parada Fauna ao catálogo; a navegação passa a ficha e retorna à experiência de origem. Nenhum progresso de conteúdo é salvo.

Infantil I oferece três escolhas visuais (água, plantas e animais); a seleção e a revelação do link vivem apenas na página e não são progresso persistido. A cena infantil é CSS abstrato. Infantil II oferece quatro temas como trilha conceitual, não geográfica. Cada escolha revela uma pergunta e marca parada vista num `Set` em memória até sair da rota; não se salva em `localStorage`. Não há mascote, imagem final, áudio ou narração aprovados. A área docente completa continua para fase posterior.

Não há backend, autenticação, banco de produção ou sincronização remota. `localStorage` é encapsulado para que a persistência local possa ser substituída mais tarde.

## Ferramentas e validação

Node.js/npm, Vite, ESLint, Prettier e Vitest. Comandos: `npm run dev`, `npm run lint`, `npm test`, `npm run build`, `npm run preview` e `npm run format -- --check`.
