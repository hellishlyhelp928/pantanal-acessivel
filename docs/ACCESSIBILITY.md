# Acessibilidade

A acessibilidade orienta a base desde o início. Validar com usuários e tecnologias assistivas será necessário conforme as telas forem criadas.

- **Semântica e leitores de tela:** usar landmarks, títulos em ordem e links/botões nativos; adicionar ARIA apenas quando HTML não expressar o comportamento.
- **Teclado e foco:** todas as ações devem funcionar por teclado; `:focus-visible` fornece indicador claro e o link “Pular para o conteúdo” permite ignorar a navegação.
- **Touch:** alvos interativos devem ter pelo menos 44 CSS px sempre que viável.
- **Contraste:** verificar texto, controles, foco e estados contra critérios WCAG aplicáveis quando a paleta final for definida.
- **Áudio:** nunca iniciar áudio audível automaticamente; oferecer controles de volume, mute e interrupção quando houver mídia.
- **Legendas e transcrições:** áudio narrado ou informativo deve ter alternativa textual sincronizada ou transcrição, conforme o formato final.
- **Movimento:** respeitar `prefers-reduced-motion`; evitar movimento essencial para entender ou concluir uma tarefa.
- **Responsividade:** manter conteúdo e operação utilizáveis com ampliação, orientação e larguras variadas.

Os valores de cor desta fundação são provisórios e exigem verificação de contraste antes de uma interface de produção.
