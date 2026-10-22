# Instruções do projeto

- O Pantanal Acessível é uma aplicação web educativa em fundação técnica; consulte `docs/PROJECT.md`.
- Consulte `docs/original/` quando disponível e trate seus arquivos como fontes imutáveis.
- Stack: HTML5, CSS3, JavaScript ES Modules, Node.js e Vite. Não adicione frameworks nem dependências sem necessidade justificada.
- Mantenha módulos pequenos e arquitetura simples; separe páginas, dados, serviços, jogos, utilitários e estilos conforme surgirem requisitos confirmados.
- Sempre consultar `docs/PROJECT.md`, `docs/REQUIREMENTS.md` e `docs/ARCHITECTURE.md` antes de alterações arquiteturais significativas.
- Nunca modificar `docs/original/` sem autorização explícita.
- Não invente requisitos nem dados educativos: marque indefinições como TBD.
- Preserve HTML semântico, navegação por teclado, foco visível, contraste, alvos de toque e `prefers-reduced-motion`.
- Componentes acessam armazenamento somente por `src/services/storage/`; áudio passa por `src/services/audio/`.
- Prefira assets aprovados do projeto. Não crie arquivos de áudio ou imagens fictícios para preencher diretórios.
- Antes de adicionar dependências, verifique se a plataforma oferece uma solução nativa simples.
- Execute `npm run lint`, `npm test` e `npm run build` para validar mudanças de código.
