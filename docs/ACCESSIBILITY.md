# Acessibilidade

O projeto propõe leitores de tela, alto contraste e padrões nativos como parte da expansão da plataforma. A tarefa da Fase 1 também requer acessibilidade desde a fundação. O nível de conformidade e a extensão de recursos futuros ainda precisam ser definidos.

- **Infantil I:** a experiência inicial oferece três botões de exploração com ícones grandes, alvos de toque ampliados, nomes acessíveis, estados `aria-pressed` e feedback numa região `aria-live`. A cena decorativa é escondida da árvore acessível porque não transmite instrução exclusiva; os rótulos e a resposta textual apresentam o significado. A seleção funciona com teclado por ser composta de botões nativos. A experiência não depende de áudio e não toca automaticamente; sons e narração aguardam mídia aprovada e alternativas textuais.
- **Infantil II e docentes:** oferecer conteúdo semântico, instruções e controles operáveis por teclado; usar elementos HTML nativos e ARIA somente quando necessário.

Na trilha Infantil II, os quatro temas são uma lista ordenada com botões nativos. Cada botão mostra `aria-pressed`; temas já escolhidos também recebem o rótulo textual “Visto”, sem depender de cor. A pergunta atual é anunciada em região `aria-live`, e o estado da sessão é anunciado em texto. A linha sinuosa é decorativa e escondida da árvore acessível; a lista expressa a mesma ordem semanticamente. O foco visível, os alvos de toque grandes, zoom e reduced motion usam os estilos compartilhados. O estado é mantido em memória durante a rota e não representa avanço de nível.

- **Semântica e leitores de tela:** usar landmarks, títulos em ordem e links/botões nativos; adicionar ARIA apenas quando HTML não expressar o comportamento.
- **Teclado e foco:** todas as ações devem funcionar por teclado; `:focus-visible` fornece indicador claro e o link “Pular para o conteúdo” permite ignorar a navegação.
- **Touch:** dimensionar alvos interativos para uso infantil em telas variadas; a base usa altura mínima de 44 CSS px na navegação.
- **Contraste:** a fonte pede alto contraste. Verificar texto, controles, foco, estados e ilustrações contra critérios aplicáveis quando a identidade visual for definida.
- **Áudio:** a proposta cita sons de animais ao acionar botões e uma ideia de áudio-guia ao entrar na área Infantil I. Esses materiais ainda não estão disponíveis/aprovados, portanto a página atual não oferece som e não inicia reprodução. O serviço central mantém volume, mute e interrupção para integração futura. Autoplay audível não será adotado.
- **Legendas e transcrições:** narração e áudio informativo devem ter alternativa textual adequada ao conteúdo e ao público, a definir junto com os materiais.
- **Movimento:** respeitar `prefers-reduced-motion`; evitar movimento essencial para entender ou concluir uma tarefa.
- **Responsividade:** manter conteúdo e operação utilizáveis com ampliação, orientação e larguras variadas.

Na página Infantil I, os controles têm altura mínima de 7,5rem no mobile e ícones de 3,75rem ou maiores; o layout empilha a cena e as escolhas abaixo do breakpoint mobile. O estado não é comunicado apenas por cor: a escolha também altera forma/posição, borda e estado acessível. Testes automatizados cobrem nomes, anúncio e seleção; avaliação com crianças e leitores de tela continua necessária.

O catálogo e as fichas usam títulos e landmarks, breadcrumbs nomeados, listas semânticas e links nativos para abrir animais e retornar à experiência de origem. Cada ilustração SVG informativa tem alternativa textual que informa seu caráter abstrato e provisório; ícones de tópicos são decorativos e ocultos da árvore acessível. A ficha expõe a limitação da fonte em texto e numa nota expansível, sem depender apenas de cor ou de uma imagem. As páginas preservam skip link, foco visível, alvos confortáveis, zoom e estilos compartilhados de movimento reduzido. Não há áudio nem autoplay. A cobertura automatizada verifica os dados mínimos, a estrutura e as rotas; revisão com leitores de tela e público infantil permanece pendente.

Os valores de cor desta fundação são provisórios. A validação com usuários e tecnologias assistivas será necessária quando as áreas de produto forem implementadas.
