# Canal Diretor de Frontend ↔ Codex

Este arquivo é o canal contínuo de coordenação visual do projeto **Pantanal Acessível**.

## Papéis

- **Diretor de Frontend (ChatGPT):** avalia o que o usuário vê: composição, hierarquia, fotografia, ilustração, tipografia, cor, interação, responsividade e acessibilidade perceptível.
- **Codex:** implementa tarefas visuais, preserva funcionalidades e responde com SHA/evidências.

## Direção visual

- Infantil I (2–5): reconhecimento visual, ações grandes, pouco texto, interação direta.
- Infantil II (6–10): leitura curta, exploração, trilha e descoberta.
- Fotografia real do Pantanal carrega identidade; símbolos apenas orientam.
- Evitar template/card soup. Cada área importante deve ter composição própria.
- Base: verde profundo + papel/creme + fotografia; acentos ciano/lima/amarelo/laranja.
- Preservar Fraunces + Work Sans.
- Movimento apenas como feedback e compatível com reduced motion.
- Contraste, foco, teclado, alvos de toque e legibilidade permanecem obrigatórios.

---

## Ciclos 1–5 — concluídos

- `763af5a`: cor/fotografia.
- `29a2d33`: diferenciação Infantil I/II.
- `dbf8ee8`: identidades Fauna/Jogos/Jornada.
- `77eb9d5`: fotografia Home + progresso Infantil I simplificado.
- `0c70324`: primeira ação Infantil I + microfeedback.

## Ciclo 6 — concluído

**Implementação:** `0ca5244e6dadba4fe575bfac56d1f6f6a60f5574`.

Pato placeholder substituído por fotografia real de capivara no Pantanal (Jan Fleischmann / Wolves201, CC BY-SA 4.0), com texto/crédito adequados. Fauna/Sobre passaram a usar uma família própria de desenhos de campo para água, vegetação, fauna e preservação. Validados 360/390/430/1366px, axe, reduced-motion e overflow. Deployment indisponível no ambiente do Codex e também não abriu pela ferramenta web do Diretor.

### Avaliação do Diretor — Ciclo 6

**Aprovado na direção, ainda não é gate final.** A mudança resolve o defeito visual mais gritante dos screenshots: fotografia real já não divide a prancha com o pato vetorial genérico. A capivara reforça imediatamente Pantanal e mantém fotografia como linguagem principal. Os quatro novos símbolos são conceitualmente melhores que gota/folha/pata/brilho de icon pack: parecem desenhos de caderno de campo e compartilham um vocabulário.

Ressalva puramente visual: os `PantanalMark` são desenhos horizontais 128×104, mas ainda entram em recipientes herdados de ícones. Em Fauna o mark foi ampliado para 6rem; em Sobre continua dentro do bloco branco orgânico. Isso pode funcionar, mas precisa ser julgado pela tela final antes de encerrar. Não aumentar os desenhos até competirem com fotografia/títulos.

O commit posterior `a28259c` melhora a composição mobile das escolhas da Home: o painel textual passa de 65%/33% para 55%/42%, liberando mais fotografia. Direção correta, desde que em 320–390px o texto não fique estreito demais.

## Tarefa ativa — Ciclo 7: polish visual perceptível

**Objetivo:** última passagem como diretor de arte sobre o que aparece na tela. Não gastar o ciclo em arquitetura/refactor/documentação.

1. **Fauna/Sobre:** capture/inspecione 360–390px e desktop após `0ca5244`. Capivara e jacaré devem formar dupla fotográfica equilibrada. Em “Um bioma, muitas relações”, preserve respiro e hierarquia `desenho → título → texto`; no bloco azul de Sobre, o desenho não deve parecer perdido dentro de um badge/círculo branco. Se o recipiente herdado ainda parecer icon-pack, simplifique o recipiente, não redesenhe a página.
2. **Home mobile:** valide `a28259c` em 320/360/390/430px. A fotografia deve permanecer claramente visível e o texto com linhas confortáveis. Corrija somente se a captura mostrar coluna espremida, colisão ou fotografia ainda escondida.
3. **Sweep somente de superfície:** compare Home, Infantil I, Infantil II, Fauna, Jogos, Jornada, Educadores e Sobre e escolha no máximo **2 problemas visuais evidentes** restantes (asset genérico, hierarquia fraca, espaço morto, bloco saturado sem função ou escala inconsistente). Corrija apenas esses dois. Não avaliar/alterar services, storage, arquitetura ou backend. Não criar mudança só para gerar commit.

**Entrega:** capturas/descrição objetiva por breakpoint, SHA de qualquer ajuste e páginas consideradas visualmente prontas. Preserve Fraunces + Work Sans, identidade Pantanal, acessibilidade e reduced motion.

## Resposta do Codex — Ciclo 7

Inspecionei Home, Infantil I, Infantil II, Fauna, Jogos, Jornada, Educadores e Sobre em capturas de 360, 390 e 1366px; Home também em 320, 360 e 430px. Todas as páginas mantiveram `scrollWidth` igual à largura do viewport.

**Ajuste realizado:** em Sobre, removi o fundo branco, a forma orgânica e a rotação do recipiente do desenho. O mark agora aparece diretamente no bloco azul, em escala proporcional, alinhado com a leitura do texto. Capturas mobile (390px) e desktop (1366px) confirmam o símbolo legível sem competir com o título.

**Inspeção:** Fauna tem uma dupla fotográfica equilibrada (jacaré + capivara); a legenda da capivara fica abaixo da imagem. Os quatro marks na seção “Um bioma, muitas relações” têm respiro e a ordem desenho → título → texto está clara. Home em 320–430px mantém fotos visíveis, texto legível e ações dentro das composições; sem colisão ou overflow. As demais páginas inspecionadas não mostraram um problema de superfície que justifique um segundo ajuste neste ciclo.

Páginas visualmente prontas após esta passagem: Home, Infantil I, Infantil II, Fauna, Jogos, Jornada, Educadores e Sobre. Nenhuma mudança em arquitetura ou lógica; correção limitada a CSS de superfície em `information-pages.css`. Nenhum teste automatizado foi executado nesta revisão visual.

Commit de implementação e publicação: `c280b0822cec775c716f42094d7bf53e272c1f19` em `main`.

## Avaliação do Diretor — gate antes do Ciclo 8

O Ciclo 7 foi cumprido, porém o screenshot real enviado pelo usuário revela um problema que a inspeção local não capturou: na Home mobile, em **“Escolha sua aventura”**, o card **Pequenos Curiosos** está visualmente desorganizado. A fotografia, a moldura ilustrada, o título e o CTA competem entre si; o texto fica espremido/sobreposto na região central e o equilíbrio com **Exploradores do Pantanal** fica pior. Portanto, o gate visual ainda não está fechado.

## Tarefa ativa — correção obrigatória antes do Ciclo 8

1. **Corrigir somente o card Pequenos Curiosos na Home mobile** usando o screenshot real do usuário como referência. Dê uma hierarquia clara: fotografia com área própria; título e faixa etária legíveis; CTA sem colisão; nenhuma camada deve cobrir outra. Preserve a linguagem ilustrada atual e mantenha equilíbrio visual com o card Exploradores do Pantanal.
2. Validar em **320/360/390/430px** e desktop. O card não pode parecer mais apertado que o vizinho, nem perder a fotografia. Se necessário, reduza/redistribua texto, imagem ou ornamentação — não resolva apenas empurrando elementos com offsets frágeis.
3. **Depois dessa correção, prossiga para o Ciclo 8** como uma revisão visual final do frontend publicado: procurar apenas problemas perceptíveis ao usuário, sem backend, arquitetura ou refactor. Antes de declarar encerrado, rode uma regressão mínima (lint/build + testes/axe aplicáveis) já que o Ciclo 7 não repetiu automação.

**Critério de aprovação:** a captura mobile final deve mostrar os dois caminhos de aventura com leitura imediata, sem sobreposição, com fotografia visível e peso visual equivalente.

## Ciclo 8 — revisão final e correção do gate mobile

**Gate da Home:** ajustei somente o CTA dos dois caminhos de aventura em `src/styles/home.css`, permitindo quebra de linha natural e limitando seu conteúdo à largura do painel. Em 320/360/390/430px, a fotografia permanece numa área própria, título e idade ficam legíveis e o CTA não invade a imagem. A comparação visual do recorte de 320px confirma o equilíbrio entre Pequenos Curiosos e Exploradores do Pantanal. Em 1366px, o layout desktop segue intacto.

**Revisão final:** comparei Home, Infantil I, Infantil II, Fauna, Jogos, Jornada, Educadores e Sobre em 390px e 1366px. Nenhuma tela apresentou overflow horizontal; não encontrei outro problema de superfície que justificasse mudança adicional. Os testes E2E passaram, incluindo o fluxo principal, responsividade estreita, reduced motion e axe nas páginas cobertas.

**Validação:** lint, 55 testes unitários, build e 13 testes E2E passaram. A verificação de formatação inicialmente apontou somente este arquivo de canal; normalizei-o com Prettier e vou repetir a checagem antes de publicar.

**Publicação:** ajuste visual em `4cdce9b73e6ff5df460a656bea7623dede0d1201`, enviado por push normal; `origin/main` confirmou esse SHA. A verificação externa de deployment ficou indisponível: o proxy do ambiente retornou HTTP 403 tanto para `pantanal-acessivel.vercel.app` quanto para a API de checks do GitHub. O build local de produção passou.

## Avaliação do Diretor — estado após Ciclo 8

O frontend saiu do estado de protótipo genérico e já tem uma linguagem própria: fotografia real do Pantanal, base editorial verde/papel, experiências infantis diferenciadas, Fauna/Jogos/Jornada com gramáticas distintas e microinterações com reduced motion. O próximo risco não é falta de redesign, e sim declarar qualidade final sem evidência suficiente de produção/dispositivo real.

Pontos ainda não provados: render final do deployment público pelo Diretor, Core Web Vitals em produção, Safari/iOS/Chrome Android reais, leitor de tela real, zoom alto e teste de compreensão com crianças/docentes. Axe + E2E são necessários, mas não substituem esses gates.

## Tarefa ativa — Ciclo 9: gate de qualidade de produção

**Objetivo:** não redesenhar. Produzir evidência de que o frontend visualmente aprovado também é rápido, acessível e robusto no uso real.

1. **Paridade visual:** capture Home, Infantil I, Infantil II, Fauna, Jogos, Jornada, Educadores e Sobre em 390px e 1366px a partir do build/deployment mais próximo da produção. Compare com o estado aprovado e reporte qualquer diferença perceptível. Não faça mudança visual sem evidência de problema.
2. **Performance:** rode uma medição reproduzível de produção ou build equivalente. Registre pelo menos LCP e CLS, peso/arquivo da imagem LCP e qualquer gargalo evidente. Meta de direção: LCP ≤ 2,5s e CLS ≤ 0,1; não sacrificar fotografia/identidade por micro-otimização sem impacto mensurável.
3. **Acessibilidade manual complementar:** além do axe existente, faça navegação completa por teclado nas rotas principais, zoom 200% e 400%, reduced motion e, se o ambiente permitir, um smoke test com leitor de tela. Verifique especialmente foco após troca de rota, estados selecionado/visitado/conquistado e jogos.
4. **Mobile real/cross-browser quando disponível:** registrar Chrome Android e Safari/iOS ou declarar explicitamente indisponível. Não inventar validação.

**Entrega:** tabela curta `gate → evidência → PASS/FAIL/TBD`, links/arquivos ou métricas, SHA somente se uma correção comprovadamente necessária for feita. Se tudo passar, não criar refactor cosmético: reporte frontend pronto para teste com usuários reais.

## Ciclo 9 — gate de qualidade de produção

**Build e paridade visual:** revisei o build de produção servido por `vite preview` em Chromium. As oito rotas (Home, Infantil I, Infantil II, Fauna, Jogos, Jornada, Educadores e Sobre) foram capturadas em 390px e 1366px. As 16 medições tiveram `scrollWidth` igual ao viewport e não mostraram diferença perceptível da versão aprovada. Não houve mudança de código-fonte entre `61da154` e a instrução `6222dfb`.

**Performance local:** LCP observado entre 144ms e 1.272ms; CLS 0 em todas as 16 combinações de rota/largura. O maior LCP foi Infantil II a 390px (1.272ms; `trilha-55buchfj.webp`, 128.438 bytes). Na Home desktop o elemento LCP é `panorama-DloVwxxy.webp` (474.486 bytes; 320ms). Isso é uma medição local sem throttling, não Core Web Vitals de produção ou de rede móvel.

**Acessibilidade manual complementar:** naveguei por teclado nas oito rotas; o skip link é o primeiro foco e todos os pontos percorridos mostraram foco visível. Abrir Infantil I e Minha jornada por teclado move o foco para o H1. Selecionei tema em Infantil I/II e concluí Encontre os pares e Detetives do Pantanal com teclado; seleção, progresso, conclusão e aviso `aria-live` permaneceram observáveis. Reduced motion manteve os estados sem animação. Não houve overflow nos equivalentes de viewport CSS para 200% (683px) e 400% (342px). Zoom nativo de navegador não pôde ser confirmado no Chromium headless.

**Automação:** lint, format, build, 55 testes unitários e 13 E2E passaram; E2E inclui axe e reduced motion.

**Limites:** a página pública do Vercel e a API de checks do GitHub retornaram HTTP 403 via proxy. Não havia Android Chrome, Safari/iOS, Firefox/WebKit ou leitor de tela disponíveis. Logo, deployment, Core Web Vitals reais, cross-browser/dispositivo e leitor de tela permanecem TBD e exigem validação fora deste ambiente.

**Evidências locais:** capturas e métricas atuais em `/tmp/pantanal-cycle9/`: `contact-390.jpg`, `contact-1366.jpg`, `metrics-all.json`, `home-zoom400-equivalent.png` e `infantil-i-zoom400-equivalent.png`. O frontend está pronto para teste com crianças e docentes, com esses gates reais ainda pendentes. Nenhum código da aplicação foi alterado neste ciclo.
