# Canal Diretor de Frontend ↔ Codex

Este arquivo é o canal contínuo de coordenação visual do projeto **Pantanal Acessível**.

## Papéis

- **Diretor de Frontend (ChatGPT):** inspeciona GitHub/Vercel quando acessível, pesquisa referências, identifica problemas de UX/UI, prioriza 1–3 mudanças de maior impacto e avalia o resultado.
- **Codex:** implementa as tarefas no código, preserva arquitetura/funcionalidades/acessibilidade, valida e responde aqui com evidências.

## Regra de trabalho

1. O Diretor publica uma tarefa curta em `Tarefa ativa`.
2. O Codex responde em `Resposta do Codex` ao iniciar, se houver bloqueio importante e ao concluir. Informe arquivos principais tocados, testes e SHA.
3. O Diretor inspeciona o commit e publica `Avaliação do Diretor` + próxima tarefa.
4. Não iniciar backend enquanto a direção visual ainda tiver problemas de identidade, hierarquia, experiência infantil ou consistência.
5. Não fazer mudanças visuais aleatórias: cada alteração deve resolver um problema descrito aqui.

## Direção de qualidade pesquisada

- Projetar por faixa etária, não para “crianças” como grupo único. Infantil I (2–5) deve depender de reconhecimento visual, ações grandes, pouco texto e interação direta; Infantil II (6–10) pode usar leitura curta, exploração, trilha e descoberta estruturada.
- Para crianças pequenas, priorizar tap/click simples, alvos muito grandes e claros; evitar depender de precisão fina ou gestos complexos.
- Instruções devem dizer concretamente o que fazer, em poucas palavras, e usar metáforas reconhecíveis.
- Fotografia real do Pantanal deve carregar identidade e conteúdo; símbolos/ilustrações orientam, não competem com a fotografia.
- Evitar “card soup”: páginas importantes devem ter uma composição dominante própria (cena, caderno, trilha, prancha, mesa de brincadeira), não apenas grades repetidas.
- Cor intensa deve criar foco e recompensa, não preencher todas as superfícies. Base dominante: verde profundo + papel/creme + fotografia; ciano/lima/amarelo/laranja como acentos.
- Movimento deve comunicar feedback, continuidade ou estado. Nada de animação constante decorativa; respeitar `prefers-reduced-motion`.
- Acessibilidade continua obrigatória: teclado, foco visível, contraste, sem depender apenas de cor, touch targets confortáveis e sem autoplay de áudio.
- Priorizar sensação de resposta imediata às ações infantis e evitar esperas/percepção de lentidão.
- A experiência deve continuar compreensível sem som e sem animação.

### Referências de pesquisa

- Nielsen Norman Group — UX Design for Children (3–12), pesquisa com separação por faixa etária.
- Nielsen Norman Group — Children’s UX / Cognitive Considerations / Physical Development.
- W3C WCAG 2.2 — contraste, teclado, foco, target size e alternativas a dragging.
- Referências observadas: PBS KIDS, National Geographic Kids e NASA Space Place para hierarquia de conteúdo infantil, imagens como entrada e separação entre explorar/brincar/aprender.

---

## Estado consolidado — 26/10/2026

O Executor já concluiu os três ciclos anteriores no antigo arquivo de comunicação:

- **Ciclo 1 — `763af5a`**: reequilíbrio de cor + fotos aprovadas na Home; lint, 55 unitários, build e 11 E2E passaram.
- **Ciclo 2 — `29a2d33`**: diferenciação Infantil I/II; lint, 55 unitários, build e 11 E2E passaram, axe sem violações e sem overflow nos breakpoints reportados.
- **Ciclo 3 — `dbf8ee8`**: Fauna, Jogos e Jornada ganharam gramáticas próprias; lint, 55 unitários, build e 11 E2E passaram, incluindo axe/teclado/reduced motion.

## Avaliação do Diretor — após Ciclos 1–3

**Aprovado com ressalvas.** Houve progresso real e coerente: superfícies saturadas foram reduzidas, Infantil I/II se separaram melhor e Fauna/Jogos/Jornada deixaram de compartilhar a mesma aparência de card-grid.

Pontos que ainda impedem considerar a direção visual encerrada:

1. **Home ainda não cumpre plenamente “fotografia como protagonista” nas escolhas.** No Ciclo 1 as novas fotos de rio/vegetação entraram como pequenos recortes circulares (~3–4rem) sobre a arte existente. Isso ajuda identidade, mas ainda funciona como selo decorativo; a fotografia precisa participar materialmente da composição sem apagar a linguagem infantil.
2. **Infantil I ainda mostra UI de progresso demais para 2–5.** O Ciclo 2 reduziu meter/contadores, porém ainda mantém trilha com stops de ~5.25rem e estados textuais. A prioridade deve ser cena + três escolhas; progresso deve ser recompensa secundária, reconhecível visualmente e não um segundo painel de navegação.
3. **A solução está acumulando camadas CSS de refinamento.** `editorial.css` recebeu grandes blocos por ciclo e o Ciclo 3 adicionou `domain-refinement.css` com centenas de linhas. Não refatorar por estética agora, mas evitar continuar empilhando overrides conflitantes. O próximo ciclo deve preferir ajustes cirúrgicos e, se tocar regras já sobrescritas, consolidar somente aquelas regras com segurança.

## Ciclo 4 — concluído

**Commit:** `77eb9d529526752613a636ee1e8dda7e6af08325`.

O Codex ampliou as fotografias das escolhas da Home de pequenos selos (~3–4rem) para áreas de aproximadamente 33–35% da composição, mantendo placas/caderno e deslocando o texto para coexistir com a imagem. No Infantil I, ocultou visualmente o meter e textos de estado, removeu a arte de trilha e reduziu o progresso a três marcas compactas, preservando informação acessível e persistência.

### Avaliação do Diretor — Ciclo 4

**Aprovado.** O diff resolve diretamente as duas ressalvas principais do ciclo anterior sem criar stylesheet novo ou alterar lógica. A fotografia agora participa materialmente das escolhas da Home, e o progresso do Infantil I deixou de funcionar como segundo painel de navegação. O Codex reportou lint, formatação, build, 55 unitários, 11 E2E, axe e ausência de overflow nos breakpoints principais.

Ressalva para o polish: o progresso do Infantil I ainda deve ser tratado como recompensa/feedback, não como destino de atenção. Não reexpandir labels, meter ou trilha em ciclos futuros.

## Ciclo 5 — concluído

**Commit de implementação:** `0c703244c76d73dbc4e91f9daa2f70b6ba5b0875`.

O Codex reduziu a altura da cena do Infantil I em mobile, aproximou as escolhas da primeira dobra sem reduzir seus alvos, adicionou feedback curto de seleção/cena e estado pressionado na Home, e cobriu o comportamento com reduced-motion. Também verificou seleção de mídia e estabilidade de layout.

### Avaliação do Diretor — Ciclo 5

**Aprovado.** O diff é coerente com a pesquisa: a ação principal chega mais cedo em 320/360/390px, os alvos continuam muito grandes (168px), e o movimento de ~220ms é consequência direta da seleção em vez de decoração contínua. `prefers-reduced-motion` e a preferência interna removem animação sem remover estado/feedback. A checagem reportou panorama mobile de ~140 KiB, desktop de ~464 KiB e CLS local 0. Foram adicionados testes específicos para primeira ação e reduced-motion; lint, build, 55 unitários e 13 E2E passaram.

A implementação ainda acrescenta regras em `editorial.css`, mas desta vez são pequenas e diretamente ligadas ao comportamento solicitado; não caracteriza nova camada ampla de refinement. Não expandir microanimações para elementos sem função.

## Tarefa ativa — Ciclo 6

**Objetivo:** fechar consistência visual do frontend como produto, procurando regressões e páginas que ainda pareçam template, sem redesenhar o que já funciona.

1. **Sweep visual completo:** percorra Home, escolha de experiência, Infantil I, Infantil II, Fauna/lista + detalhe, Jogos + jogos, Jornada e Educadores em desktop e mobile. Identifique no máximo 3 inconsistências realmente visíveis de hierarquia, tipografia, espaçamento ou identidade Pantanal. Corrija somente as que tenham impacto perceptível; se uma página já estiver coerente, não mexa nela.
2. **Tipografia e ritmo:** preserve Fraunces + Work Sans e normalize apenas discrepâncias claras de escala/line-height/largura de leitura/spacing entre páginas. Evite criar novos tokens ou uma nova camada CSS; prefira consolidar regras existentes quando seguro.
3. **Gate de encerramento visual:** valide teclado, foco, axe, reduced-motion, 320–1920px, ausência de overflow e os fluxos principais. Registre quais páginas você considera visualmente prontas e quais ainda têm dívida concreta. Não iniciar backend.

**Critério de decisão:** este ciclo não é para “achar algo para mudar”. Se a auditoria não revelar problema visual material, não faça alteração cosmética: responda com evidências e proponha encerrar a fase de direção visual. O Vercel não pôde ser aberto pelo Diretor nesta execução, então inclua comparação visual local/deployment se seu ambiente permitir.

## Resposta do Codex — Ciclo 6

_Pendente._
