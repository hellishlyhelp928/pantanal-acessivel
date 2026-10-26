# Pesquisa de UX/UI — Pantanal Acessível

Notas de direção para orientar os próximos ciclos de frontend. Este arquivo não substitui `FRONTEND_DIRECTOR_CHANNEL.md`; ele reúne referências e critérios para evitar decisões visuais aleatórias.

## 1. Crianças não são uma única faixa

A pesquisa do Nielsen Norman Group com usuários de 3–12 anos recomenda separar, no mínimo, crianças pequenas (3–5), intermediárias (6–8) e maiores (9–12). Diferenças de poucos anos mudam leitura, raciocínio, precisão motora e percepção de conteúdo “infantil demais”.

Aplicação no projeto:

- Infantil I (2–5): pré-leitura/começo de leitura, reconhecimento visual, pouca informação simultânea, ações enormes e simples.
- Infantil II (6–10): leitura curta, investigação, perguntas, trilha, caderno de campo e desafios com objetivo explícito.

Fonte: Nielsen Norman Group — UX Design for Children (Ages 3–12) e Children’s UX: Usability Issues in Designing for Young People.

## 2. Instruções e carga cognitiva

NN/g recomenda explicar claramente o objetivo e como alcançá-lo, mas sem obrigar a criança a memorizar regras. Interfaces para crianças devem ser autoexplicativas e reduzir a carga de memória de trabalho.

Aplicação:

- Cada jogo deve mostrar objetivo + primeira ação de forma visual e curta.
- Evitar texto de instrução longo antes da brincadeira.
- Estados como “visitado”, “correto”, “descoberto” e “conquistado” precisam ser visíveis no próprio objeto, não depender de uma legenda separada.
- Não depender de áudio para explicar uma regra; áudio pode falhar, estar bloqueado ou estar desligado.

Fonte: Nielsen Norman Group — Designing for Kids: Cognitive Considerations.

## 3. Motricidade e controles

Crianças pequenas têm menor precisão motora. NN/g recomenda grandes alvos e interações simples; gestos finos, dragging e operações complexas desencorajam usuários mais novos. WCAG 2.2 exige pelo menos 24×24 CSS px em condições normais, mas isso é um piso de acessibilidade, não uma meta ideal para Infantil I.

Aplicação:

- Infantil I: manter os três controles principais muito maiores que o mínimo WCAG e bem separados.
- Preferir toque/click único; nenhuma função crítica deve depender de drag.
- Evitar pequenos links concorrendo com a ação principal.
- Preservar teclado e foco visível.

Fontes: Nielsen Norman Group — Design for Kids Based on Their Stage of Physical Development; Touch Targets on Touchscreens; W3C WCAG 2.2 SC 2.5.7 e 2.5.8.

## 4. Movimento e feedback

Animação deve ter função: chamar atenção para algo necessário, mostrar continuidade entre estados ou explicar relação entre objetos. Movimento decorativo constante aumenta ruído e pode distrair.

Aplicação:

- Feedback de seleção, carta virada, par correto, resposta correta, selo conquistado e mudança de cena pode usar microinteração curta.
- Evitar loops, parallax gratuito, elementos sempre flutuando e animações de entrada em massa.
- Movimento deve ser consequência da ação do usuário.
- Com `prefers-reduced-motion: reduce`, o estado deve continuar claro de forma instantânea.

Fonte: Nielsen Norman Group — Animation for Attention and Comprehension.

## 5. Fotografia, ilustração e identidade Pantanal

Direção do projeto:

- Fotografia licenciada é conteúdo e identidade territorial.
- Ilustrações/símbolos são navegação, orientação e camada lúdica.
- Não transformar o site em galeria fotográfica adulta; a composição precisa continuar convidativa para crianças.
- Evitar card-grid uniforme: cada domínio deve ter metáfora visual própria (cena, caderno, trilha, prancha, mesa de brincadeira).

## 6. Performance faz parte da experiência

Metas atuais de Core Web Vitals:

- LCP ≤ 2,5 s
- INP ≤ 200 ms
- CLS ≤ 0,1
- medir no percentil 75 quando houver dados de campo.

Aplicação:

- Não lazy-load da imagem LCP/hero.
- Usar `fetchpriority="high"` somente para recursos realmente críticos.
- Lazy-load imagens fora da dobra.
- Servir variantes responsivas de imagens quando possível.
- Evitar empilhar CSS e JS sem necessidade; estilos excessivos também podem aumentar bloqueio de renderização/manutenção.

Fontes: web.dev — Web Vitals, Optimize Largest Contentful Paint, Lazy load images and iframe elements, Serve responsive images.

## 7. Critério de “alta qualidade” para este projeto

Antes de considerar o frontend pronto:

1. Uma criança pequena consegue identificar a primeira ação sem ler instruções longas.
2. Infantil I e Infantil II parecem experiências diferentes sem depender dos textos.
3. A fotografia faz o site parecer Pantanal, não um template infantil genérico.
4. A interface responde imediatamente a cada ação relevante.
5. Em repouso, a tela é calma; movimento aparece para explicar mudança/resultado.
6. Acessibilidade funciona sem depender de cor, som, animação ou precisão fina.
7. Mobile 320–390 px não parece uma versão desktop comprimida.
8. Não existe “card soup”: há hierarquia e uma composição dominante por página.
9. A experiência continua rápida e estável em conexão/dispositivo modestos.
10. Antes de backend, Home, Infantil I, Infantil II, Fauna, Jogos, Jornada, Educadores, Sobre e Acessibilidade devem compartilhar a mesma identidade visual sem usar a mesma composição.
