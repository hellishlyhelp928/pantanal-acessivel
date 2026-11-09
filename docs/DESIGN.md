# Sistema de design

## Direção e princípios

A primeira direção visual combina vegetação, água e terra do Pantanal com uma interface calorosa de exploração. O tom é educativo, divertido e acolhedor, com áreas de cor generosas, ilustração orgânica e controles fáceis de reconhecer. A proposta da fonte original pede comunicação visual direta e fontes grandes; as referências fotográficas documentadas são contexto, não ativos aprovados. Não há personagem oficial, nome ou lore definidos. A Home usa uma paisagem ilustrada com tuiuiú e, no livro de campo, um pequeno desenho de onça criado para o projeto; essa figura não é mascote oficial.

Este sistema é uma base visual aprovada na Fase 2, ainda sujeita a avaliação com crianças, docentes e responsáveis. A Home agora apresenta o produto e oferece entradas às experiências. Infantil I (2–5 anos) tem um caminho visual com escolhas simples, sem pressupor leitura; Infantil II (6–10 anos) apresenta uma trilha de exploração com perguntas curtas e maior autonomia. Uma futura área docente deve ser funcional e informativa, mantendo a paleta e a linguagem de formas.

## Paleta provisória

Os valores vivem centralizados em `src/styles/tokens.css`. Cores semânticas devem ser usadas nos componentes; as escalas de paleta servem para superfícies e ilustração.

| Token semântico                                        | Uso                                 | Direção                            |
| ------------------------------------------------------ | ----------------------------------- | ---------------------------------- |
| `--color-primary`                                      | ação principal, links destacados    | verde de vegetação                 |
| `--color-secondary`                                    | ação e navegação complementar       | azul de água                       |
| `--color-accent`                                       | realces e pequenos detalhes         | amarelo solar                      |
| `--color-background`                                   | fundo geral                         | creme claro                        |
| `--color-surface`                                      | cartões e painéis                   | branco                             |
| `--color-text`, `--color-text-muted`                   | texto principal e secundário        | verde profundo e verde acinzentado |
| `--color-success`, `--color-warning`, `--color-danger` | estados com texto/ícone além da cor | verde, ocre e terracota escuros    |

Escalas `--palette-*` representam brejo, água, argila, sol, folha, creme e branco. Pares de texto e superfície foram escolhidos para contraste legível; validar novamente qualquer nova combinação. A paleta e a identidade final ainda precisam de aprovação humana.

## Tipografia

Fraunces Variable é usada nos títulos editoriais e Work Sans Variable no corpo e controles; ambas são empacotadas localmente via Fontsource, sem chamada a Google Fonts no runtime. `--font-size-*`, `--font-family-*`, `--font-weight-*` e `--line-height-*` definem escala fluida e hierarquia. O corpo começa confortável para leitura, títulos têm limites responsivos e linhas de texto não ficam excessivamente largas. A combinação é uma decisão visual em avaliação, não uma identidade final aprovada por pesquisa com crianças.

## Tokens e layout

- Espaçamento: escala `--space-*` em passos regulares, com respiro generoso entre grupos.
- Raios: `--radius-*` de controles e cartões arredondados a painéis mais orgânicos.
- Sombras: `--shadow-*` discretas para separar níveis, sem elevar cada elemento.
- Movimento: `--duration-*` e `--ease-*` curtos; movimento decorativo é reduzido ou removido com `prefers-reduced-motion`.
- Toque: `--touch-target-min` define o mínimo confortável para ações principais.
- Larguras: `--container-*` limita linhas em telas largas e mantém margem nas estreitas.
- Breakpoints: estilos fluem por padrão e ajustam navegação, ilustração e colunas em larguras pequenas, tablet e desktop.

Os tokens devem ser a única fonte de valores de tema. Não introduzir cores hexadecimais ad hoc nos estilos de componentes.

## Componentes disponíveis

Em `src/components/`:

- `Button` e `IconButton`: ações com variantes e ícone SVG compartilhado.
- `Card`, `Section` e `Container`: superfícies e composição de conteúdo.
- `Header` e `Navigation`: cabeçalho responsivo e navegação inicial.
- `AudioControl`: controle de preferência conectado ao serviço de áudio, sem simular áudio inexistente.
- `Badge` e `ProgressIndicator`: rótulos e progresso explicitamente demonstrativo.
- `Dialog`: base semântica nativa de diálogo.
- `SkipLink`: salto para conteúdo principal.
- `ExperiencePanel`: apresentação visual dos dois públicos infantis e espaço não definitivo para mascotes.
- `WetlandIllustration`: paisagem SVG abstrata provisória usada na Home.
- `Icon`: conjunto SVG inline único; adicionar ícones mantendo o mesmo traço e sem emoji como ícone de interface.

A página `src/pages/home/home.js` combina esses elementos numa Home de produto: hero de apresentação, entradas de Infantil I e II, seção editorial sobre o Pantanal, proposta de aprendizagem e chamada ao espaço docente. Os painéis de experiência são links grandes e compostos visualmente, e não instâncias idênticas de um catálogo. A Home não implementa catálogo, jogos ou atividades completas. O showcase técnico da Fase 2 foi removido da página pública; os componentes continuam disponíveis para as próximas etapas.

### Infantil I — primeira interação visual

A página usa uma composição de baixa densidade textual: um convite curto, uma cena abstrata provisória e três botões grandes de exploração (água, plantas e animais), com ícones SVG do conjunto comum. Ao selecionar uma opção, a cena muda e uma frase curta aparece na região de estado. Os rótulos acessíveis identificam as escolhas sem exigir leitura. Temas descobertos recebem um sinal de confirmação também descrito no rótulo e aparecem como símbolos preenchidos na coleção visual. Não há ilustrações de espécies, personagem oficial, áudio ou conteúdo animal novo; adicionar mídia depende de curadoria e direitos aprovados.

No mobile, a cena ocupa primeiro a largura disponível e os três alvos permanecem lado a lado com ícones grandes; em telas estreitas, o texto dos rótulos pode quebrar sem reduzir os alvos. Em telas maiores, a cena e as escolhas ficam lado a lado. Foco visível, estados `aria-pressed`, feedback tátil/visual e `prefers-reduced-motion` seguem os padrões globais.

### Infantil II — trilha de descoberta

Infantil II tem composição própria: um hero ilustrado, seguido de uma trilha conceitual de quatro paradas — Água, Vegetação, Fauna e Preservação — em uma lista ordenada. A trilha é uma jornada educativa abstrata, não um mapa geográfico nem uma sequência final de níveis. Selecionar uma parada revela uma pergunta breve de observação e marca o item como “Visto”, com estado guardado localmente. As perguntas convidam a pensar; não substituem conteúdo educativo curado, que virá depois. Histórias, quizzes, mascotes e pontuação não são implementados.

No mobile, os temas formam um caminho vertical com alvos confortáveis; em tablet e telas maiores, quatro paradas seguem uma linha sinuosa SVG decorativa. O HTML preserva a ordem e o texto, e a trilha é explicitamente conceitual, sem escala geográfica. Estados usam `aria-pressed`, texto “Visto”, lista semântica, região de anúncio e foco padrão. A marca “Visto” reflete temas guardados localmente. A contagem de paradas da experiência permanece contextual à visita.

### Fauna e registros educativos — fundação da Fase 6

O catálogo usa uma composição de caderno de campo, com registros de origem, tópicos sobre água, vegetação, fauna e preservação, e ficha individual sem parede de texto. Os itens (“Jacaré” e “Pato selvagem”) são observações relatadas em material acadêmico, não identificações científicas. A interface deixa esse limite claro e omite atributos que a fonte não documenta. A parada Fauna de Infantil II abre sua nota própria e encaminha ao catálogo; Infantil I revela o acesso após a escolha visual Animais.

Os SVGs dos animais são figuras educativas estilizadas criadas no repositório; não são identificação naturalista nem mascote definitivo. Fotos e referências visuais originais não foram reutilizadas enquanto licenças não forem confirmadas. A proveniência do conteúdo e dos assets está em `docs/CONTENT_SOURCES.md`. A falta de fotografia licenciada limita a riqueza visual das páginas internas e requer curadoria antes de ampliar a biblioteca de mídia.

### Minigames — fundação da Fase 7

Infantil I apresenta “Encontre os pares”: seis cartas grandes mostram símbolos do conjunto SVG do projeto para água, vegetação e fauna. A tarefa é visual, sem texto como pista nem limite de tempo. Um par encontrado permanece aberto e recebe um sinal gráfico e estado acessível; a conclusão grava o jogo localmente e o feedback anuncia o selo novo, quando houver.

Infantil II apresenta “Detetives do Pantanal”: a criança lê uma nota curta baseada numa observação registrada e escolhe, entre três cartões visuais, o tema correspondente. As opções são temas documentados, e cada nota mantém sua fonte. As respostas recebem feedback local e permitem avançar entre as notas; a conclusão dos desafios fica registrada localmente. Não há score, ranking, XP ou níveis.

### Gamificação local — Fase 8

A primeira coleção contém seis selos: Primeira descoberta, Explorador das águas, Amigo da vegetação, Observador da fauna, Cuidador do Pantanal e Detetive de temas. Os selos representam exploração e conclusão educativa, não competição. Infantil I mostra três símbolos grandes de tema e celebra novos selos sem exibir estatísticas. Infantil II mostra o caminho e os desafios; `#/jornada` apresenta a coleção completa e o resumo em linguagem simples. Progresso geral é a soma de quatro temas e dois desafios; o painel simplificado de Infantil I mostra apenas os três temas visuais. Percentual, pontuação e comparação entre pessoas não são usados. Painéis e símbolos são provisórios e ainda precisam de avaliação com crianças.

### Refinamento visual e progresso reativo — Fase 8.5

A jornada em Infantil II e `#/jornada` usa uma linha curva SVG ornamental que conecta paradas orgânicas em uma sequência conceitual; em 320–390px a linha decorativa some e a ordem segue clara em HTML. O painel compacto de Infantil I usa duas colunas em celulares estreitos, ícones grandes e um sinal ✓ junto aos rótulos para que não dependa de texto longo. Os seis selos usam formas e símbolos próprios, estado bloqueado desaturado e estado conquistado com aro/checagem e texto. Um toast não modal, dispensável por botão e anunciado em `role="status"`, mostra todos os títulos recém-desbloqueados sem mover o foco.

O armazenamento v2 contém apenas `version`, `visitedTopics` e `completedGames`; visitar um tema representa a descoberta nesta etapa, sem um campo redundante. As conquistas são derivadas e não persistidas. A migração v1 mantém atividades conhecidas e só remove a chave anterior depois de salvar a v2. Painéis assinam `progressService` no mount e atualizam apenas seu fragmento quando uma atividade muda; subscriptions são removidas no unmount. Microinterações CSS curtas dão feedback a seleção, selo, carta e resposta correta. `prefers-reduced-motion` remove animações e transições sem remover os estados.

Os jogos usam as superfícies, raios, ícones e tokens existentes; o símbolo de associação foi acrescentado ao conjunto inline do projeto. No mobile estreito, as cartas ficam em duas colunas e alvos grandes; em tablets, Chromebooks e telas maiores, a composição passa para três colunas. O jogo de pares tem frente e verso com flip CSS, mantendo rótulo e `aria-pressed` no botão; o caderno de observação recebe papel pautado e realce textual de resposta correta/tentativa. A conclusão adiciona um selo gráfico e mensagem. Não há cronômetro, áudio, asset externo nem regra nova de jogo. A apresentação dos jogos ainda precisa de avaliação com crianças.

## Estados e acessibilidade

Controles devem comunicar estados default, hover, `focus-visible`, active e disabled. Hover é aplicado somente em dispositivos que o suportam; toque e teclado mantêm feedback equivalente. Botões usam HTML nativo, ícones decorativos são ocultados da árvore acessível e controles têm nomes acessíveis. O foco é destacado, alvos de toque são confortáveis, texto respeita zoom e a interface não comunica estado apenas por cor. Diálogo usa `<dialog>` nativo. Animações respeitam `prefers-reduced-motion`.

## Responsividade

O layout começa em mobile, suporta mobile estreito, mobile comum, tablet, notebook e desktop. Em telas pequenas os painéis empilham e a navegação quebra sem exigir hover; em telas maiores a composição ganha colunas e margens limitadas por container. Verificar conteúdo com zoom e larguras intermediárias ao adicionar componentes.

### Refinamento das páginas internas

As páginas internas usam o mesmo cabeçalho em painel claro arredondado da Home, preservando uma navegação simplificada fora da página inicial. O catálogo de fauna abre como página editorial de caderno de campo: texto e paisagem SVG abstrata compartilham a faixa de entrada, com a mesma ilustração vetorial provisória usada no projeto. A paisagem é decorativa nessa posição e não comunica informação científica.

A navegação pública tem os mesmos oito destinos em todas as páginas: Início, Explorar, Jornada, Fauna, Jogos, Acessibilidade, Educadores e Sobre. Jogos abre um hub com as duas atividades implementadas. Educadores oferece um roteiro de observação imprimível, sem alegar que seja uma área docente completa. Cada parada de Infantil II tem página própria com resumo atribuído às fontes, pergunta de observação, fonte e navegação entre temas. Rotas desconhecidas exibem 404. A página de acessibilidade permite alto contraste, texto maior e redução de movimento, guardando essas preferências apenas neste dispositivo.

A área docente usa composição editorial mais sóbria que as experiências infantis: anotação de campo, orientações separadas por público, sequência de mediação e índice de materiais em linhas. O roteiro tem folha imprimível própria. Uma nota final separa claramente recursos presentes do que ainda aguarda revisão curricular, de conteúdo e de direitos.

Em telas estreitas a navegação usa um menu nativo `<details>` com alvos de toque amplos, reduzindo o cabeçalho sem ocultar destinos. Em telas maiores a lista de links segue visível. O desenho da onça é um símbolo SVG decorativo de autoria do projeto e não estabelece personagem/lore.

Fraunces e Work Sans são dependências locais de fonte aberta. `tokens.css` é a fonte de cores; a Home não mantém uma segunda paleta local. A aplicação mantém metadados Open Graph, canonical, favicon SVG, Web Manifest, robots e sitemap; o hash router não permite canonical/SEO independente para cada experiência.

## Direção visual atual — novembro de 2026

A revisão orientada pela observação do site publicado reduz duplicações e encurta o caminho até uma atividade. A Home abre com uma frase e uma fotografia, mostra dois acessos por idade e um convite curto aos recursos para educadores. A legenda sobre a paisagem e a antiga faixa genérica de quatro passos foram removidas. A navegação reúne os destinos principais e Acessibilidade. As páginas Jornada e Sobre e os painéis de selos/progresso foram removidos; seus caminhos antigos mostram 404. O hub de jogos apresenta somente duas atividades com uma linha de apoio.

“Água que vai e vem” transforma o ciclo de cheia e vazante em interação com a própria paisagem, com controles grandes para subir e baixar a água. “Canoa na correnteza” é um percurso com aceleração, corrente contínua, obstáculos, chegada assistida e dois trechos de largura/fluxo diferentes. Pausa e ritmo ajustável facilitam a entrada no jogo. Capi é um personagem original restrito a essas atividades, sem status de mascote do projeto. Ambos preservam o foco visível, controles por teclado e toque, mensagens curtas, área de status, alvos de toque amplos e movimento reduzido.

As composições específicas, estados, tamanhos e breakpoints estão em `src/styles/experience-refine.css`; os tokens e fotografia existentes continuam sendo a base do tema. A origem do conteúdo educativo e das referências de design está em `docs/CONTENT_SOURCES.md`. O texto e as interações ainda precisam ser observados com crianças e educadores.

Os jogos usam uma superfície de papel quente e cartas com verso texturizado por pontos gráficos discretos; o estado real continua expresso pelo botão, texto e anúncio acessível. A coleção de selos distingue itens ainda não conquistados por superfícies coloridas suaves e conquistados por aro, marca de confirmação e elevação discreta, mantendo nome e estado textual como informação principal. Essas escolhas aprimoram a apresentação sem mudar regras, estado, conteúdo ou comportamento das experiências.

## Decisões ainda abertas

- Aprovação da paleta, tipografia e direção ilustrativa após avaliação com usuários.
- Identidade e espécies dos mascotes, nomes e eventual narrativa; nenhuma foi definida nesta fase.
- Hierarquia final da Home e relação entre apresentação pública e entradas infantis.
- Tratamento visual e navegação da futura área docente.
- Ilustrações e fotografias finais, com origem, licenças e direitos confirmados.
- Validação dos selos e do resumo de progresso com crianças, famílias e docentes.

## Fase 9.5 — direção editorial e natureza

A composição passa a usar margens editoriais, placas de observação grandes, papel de campo, separadores finos e menos superfícies elevadas. A paleta foi recalibrada em `tokens.css`: verde de margem, azul de água, argila, palha e céu. Fraunces e Work Sans continuam locais. `editorial.css` é a camada final compartilhada de composição por domínio; não muda contratos dos componentes, rotas ou estado. Seus estilos são limitados à tela para preservar a folha docente de impressão.

Infantil I tem fundo de céu e cena ampliada com os dois SVGs educativos existentes, sem novos fatos ou áudio. A seleção continua nos botões nativos grandes; figuras decorativas não duplicam anúncios. Infantil II abre uma composição editorial com ilustração panorâmica recortada, notas de campo e paradas em papel. A Jornada usa um rio conceitual contínuo entre ilhas, sem coordenadas geográficas. Fauna organiza pranchas grandes assimétricas; jogos usam mesa de brincadeira e folha de observação; Educadores mantém sobriedade editorial. Nenhuma regra ou persistência foi alterada.

Fotografia real permanece pendente: o acesso à fonte externa foi bloqueado e nenhuma licença pôde ser verificada. `src/assets/photography/README.md` documenta os espaços, cortes e requisitos de aquisição. A mídia atual continua sendo ilustração, não fotografia nem identificação naturalista. O redesign não substitui avaliação com crianças/docentes ou curadoria de mídia.

### Fotografias recebidas e verificadas

A atualização de 26/10/2026 incorpora panorama, rio Pixaim e vegetação dos arquivos enviados, além de jacarés fotografados no Pantanal por Leyo. Imagens são locais, comprimidas em WebP, com variante mobile da abertura. Infantil I troca a imagem da cena ao selecionar o tema; jogos, trilhas e jornada reutilizam as mesmas referências visuais, mantendo regras e nomes acessíveis. Educadores usa uma foto de margem/água como elemento editorial. O rodapé oferece créditos e licenças. A ave do catálogo e os painéis ilustrados de entrada da Home continuam sendo ilustrações, enquanto faltarem fotos/arte com proveniência verificada. O briefing `docs/GEMINI_SYMBOL_BRIEF.md` orienta a futura família de símbolos; controles funcionais continuam SVGs simples.
