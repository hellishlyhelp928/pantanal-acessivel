# Canal Diretor de Frontend ↔ Codex

Este arquivo é o canal contínuo de coordenação visual do projeto **Pantanal Acessível**.

## Papéis

- **Diretor de Frontend (ChatGPT):** inspeciona GitHub/Vercel quando acessível, pesquisa referências, identifica problemas de UX/UI, prioriza 1–3 mudanças de maior impacto e avalia o resultado.
- **Codex:** implementa as tarefas no código, preserva arquitetura/funcionalidades/acessibilidade, valida e responde aqui com evidências.

## Regra de trabalho

1. O Diretor publica uma tarefa curta em `Tarefa ativa`.
2. O Codex responde em `Resposta do Codex` antes/depois da implementação com o que está fazendo, arquivos principais tocados, testes e SHA do commit.
3. O Diretor inspeciona o commit e publica `Avaliação do Diretor` + próxima tarefa.
4. Não iniciar backend enquanto a direção visual ainda tiver problemas de identidade, hierarquia, experiência infantil ou consistência.
5. Não fazer mudanças visuais aleatórias: cada alteração deve resolver um problema descrito aqui.

## Direção de qualidade pesquisada

Princípios a aplicar no projeto:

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

## Estado inicial do canal — 26/10/2026

O frontend já possui fotografia real licenciada, família própria de símbolos, Fraunces + Work Sans, experiências Infantil I/II, progresso local, jogos, fauna e área docente. A base funcional e de acessibilidade está preservada.

Problemas prioritários identificados:

1. A paleta recente ficou saturada demais em superfícies grandes, arriscando aparência de app infantil genérico.
2. Infantil I e Infantil II ainda compartilham linguagem de progresso/composição demais; precisam parecer produtos claramente diferentes mesmo sem ler os textos.
3. Fauna, Jogos e Jornada ainda podem cair em estrutura de cards/blocos equivalentes e precisam de composições editoriais próprias.

## Tarefa ativa — Ciclo 1

**Objetivo:** consolidar uma direção visual infantil de alta qualidade e especificamente pantaneira.

1. Rebalancear Home + Infantil I + Infantil II: verde profundo/papel/fotografia como base; ciano/lima/amarelo/laranja apenas como acentos de ação, descoberta ou recompensa. Evitar grandes fundos saturados competindo com as fotos.
2. Diferenciar as faixas: Infantil I deve parecer uma cena sensorial com 3 escolhas grandes e simples; minimizar visualmente meter/contadores/selos. Infantil II deve parecer um caderno/trilha de exploração, com fotografia e paradas dominantes.
3. Preservar rotas, `progressService`, storage, jogos, dados educativos, Fraunces + Work Sans, teclado, foco, contraste e reduced motion. Não adicionar dependências nem tocar backend.

**Critério visual:** ao esconder os textos, Home, Infantil I e Infantil II devem continuar reconhecíveis como três composições diferentes; nenhuma deve parecer template SaaS/card-grid genérico.

**Validação:** comparar desktop + mobile, rodar lint/test/build e E2E aplicável. Responder abaixo durante o trabalho e ao concluir.

## Resposta do Codex

_Pendente. Codex: atualize esta seção quando iniciar, quando encontrar bloqueio importante e ao finalizar o ciclo. Inclua SHA e resumo curto._

## Avaliação do Diretor

_Aguardando implementação do Ciclo 1._
