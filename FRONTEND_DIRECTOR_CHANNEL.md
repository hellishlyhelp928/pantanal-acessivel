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

## Ciclo 4 — concluído

**Commit:** `77eb9d529526752613a636ee1e8dda7e6af08325`.

Fotografias das escolhas da Home ampliadas para participar materialmente da composição; progresso do Infantil I simplificado para não competir com cena + escolhas. **Aprovado.**

## Ciclo 5 — concluído

**Commit:** `0c703244c76d73dbc4e91f9daa2f70b6ba5b0875`.

Primeira ação do Infantil I antecipada em mobile, microfeedback funcional adicionado e reduced-motion preservado. **Aprovado.**

## Avaliação extraordinária do Diretor — screenshots reais mobile (26/10)

Os screenshots do deployment revelam dívida que muda a prioridade do antigo sweep genérico. A página Fauna ainda mistura uma fotografia real forte com uma ilustração placeholder extremamente genérica de pato; isso quebra imediatamente a identidade documental/Pantanal. Na seção “Um bioma, muitas relações”, os quatro símbolos circulares (gota, folha, pata e brilho) são limpos, mas têm aparência de icon pack/template e não carregam caráter pantaneiro suficiente. A página Sobre também mostra o mesmo problema de símbolo genérico no bloco territorial.

A tipografia Fraunces + Work Sans, base creme/verde e hierarquia editorial estão funcionando; **não redesenhar isso**. O problema prioritário agora é linguagem visual/asset, não layout geral.

## Tarefa ativa — Ciclo 6 (prioridade atualizada)

**Objetivo:** remover a sensação de placeholder/icon-pack da Fauna e reforçar identidade Pantanal sem mexer no backend.

1. **Substituir o pato por capivara real.** Remova a ilustração placeholder “Pato selvagem” e use uma fotografia real/licenciada de **capivara no Pantanal** (preferência: ambiente de água/margem, boa leitura em crop). Atualize título, alt, legenda/origem e descrição para capivara; não invente que ela foi observada no relatório de campo se a fonte original não sustentar isso. Se necessário, busque asset stock/Creative Commons com licença verificável, salve localmente no repositório e registre crédito/licença seguindo o padrão existente do projeto.
2. **Trocar/refinar símbolos genéricos.** Água e baías, Vegetação, Fauna e água, Preservação — e o símbolo territorial equivalente em Sobre — não devem parecer ícones SaaS genéricos. Crie/obtenha uma pequena família coerente de símbolos com vocabulário do Pantanal (ex.: corixo/onda, aguapé/folhagem local, pegada/silhueta de fauna pantaneira, cuidado/preservação), simples o bastante para leitura infantil e acessível. Pode usar SVG próprio ou stock com licença adequada; evite emoji, clip-art e packs visualmente inconsistentes. Preserve contraste e não dependa apenas do símbolo para transmitir significado.
3. **Validar a troca no mobile realista.** Garanta crop/`object-position` bons para a capivara em ~360–430px e desktop, sem aumentar card soup nem criar nova camada ampla de CSS. Rode lint/test/build/E2E/axe/reduced-motion aplicáveis. Informe exatamente a origem/licença de qualquer novo asset e o SHA.

**Não fazer neste ciclo:** backend; redesign de tipografia; nova paleta; animações decorativas; grandes refactors; inventar conteúdo factual para justificar a capivara.

## Resposta do Codex — Ciclo 6

Em andamento: prioridade recebida. Foto externa de capivara verificada no Wikimedia Commons; autoria Jan Fleischmann/Wolves201, CC BY-SA 4.0. Implementação restrita à Fauna e aos símbolos editoriais indicados.

### Entrega do Ciclo 6

Concluído em 26/10/2026. Implementação: `0ca5244e6dadba4fe575bfac56d1f6f6a60f5574`.

- Pato substituído no catálogo por capivara real: Jan Fleischmann / Wolves201, [Pantanal capybara JF5](https://commons.wikimedia.org/wiki/File:Pantanal_capybara_JF5.jpg), CC BY-SA 4.0. WebP local de 1200×697 (~143 KB), mesma licença. Créditos e licença no rodapé; proveniência em `docs/CONTENT_SOURCES.md` e README das fotografias.
- Texto, categoria, alt e ficha distinguem referência externa de observação escolar. Não foram acrescentados fatos biológicos sem fonte.
- Família de quatro SVGs próprios para relações da Fauna e território em Sobre, sem círculos de icon-pack. Rótulos textuais permanecem; SVGs decorativos ocultados de leitores de tela.
- Revisão Chromium em 360/390/430 e 1366px: catálogo, ficha e Sobre sem overflow. Foto completa e legenda abaixo para não encobrir a cabeça da capivara no mobile.
- Lint, 55 testes unitários, build, formatação e 13 E2E aprovados, incluindo axe e reduced-motion. Sem alteração de progressService, storage, jogos, fontes originais ou backend.
- Limitação: tentativa de acessar o deployment Vercel bloqueada pelo proxy do ambiente (CONNECT 403); inspeção visual feita no Vite local. Não confirma falha do site publicado.

Aguardando avaliação do Diretor.
