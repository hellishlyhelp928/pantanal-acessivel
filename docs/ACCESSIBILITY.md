# Acessibilidade

O projeto propõe leitores de tela, alto contraste e padrões nativos como parte da expansão da plataforma. A tarefa da Fase 1 também requer acessibilidade desde a fundação. O nível de conformidade e a extensão de recursos futuros ainda precisam ser definidos.

- **Infantil I:** a proposta pede navegação por imagens sem depender de texto, mas isso não elimina alternativas textuais e nomes acessíveis para tecnologias assistivas. Elementos gráficos e controles devem ter nomes compreensíveis.
- **Infantil II e docentes:** oferecer conteúdo semântico, instruções e controles operáveis por teclado; usar elementos HTML nativos e ARIA somente quando necessário.

- **Semântica e leitores de tela:** usar landmarks, títulos em ordem e links/botões nativos; adicionar ARIA apenas quando HTML não expressar o comportamento.
- **Teclado e foco:** todas as ações devem funcionar por teclado; `:focus-visible` fornece indicador claro e o link “Pular para o conteúdo” permite ignorar a navegação.
- **Touch:** dimensionar alvos interativos para uso infantil em telas variadas; a base usa altura mínima de 44 CSS px na navegação.
- **Contraste:** a fonte pede alto contraste. Verificar texto, controles, foco, estados e ilustrações contra critérios aplicáveis quando a identidade visual for definida.
- **Áudio:** a proposta cita sons de animais ao acionar botões e uma ideia de áudio-guia ao entrar na área Infantil I. O áudio-guia é uma ideia não detalhada; a Fase 1 não usa autoplay audível. Disponibilizar controle de volume, mute e interrupção quando houver mídia.
- **Legendas e transcrições:** narração e áudio informativo devem ter alternativa textual adequada ao conteúdo e ao público, a definir junto com os materiais.
- **Movimento:** respeitar `prefers-reduced-motion`; evitar movimento essencial para entender ou concluir uma tarefa.
- **Responsividade:** manter conteúdo e operação utilizáveis com ampliação, orientação e larguras variadas.

Os valores de cor desta fundação são provisórios. A validação com usuários e tecnologias assistivas será necessária quando as áreas de produto forem implementadas.
