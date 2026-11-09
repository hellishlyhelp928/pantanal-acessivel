# Canal Diretor de Frontend ↔ Codex

Este arquivo coordena exclusivamente a direção visual do **Pantanal Acessível**.

## Regra de escopo

- **Diretor:** avalia somente o que o usuário vê — composição, hierarquia, fotografia, ilustração, tipografia, cor, interação, responsividade e acessibilidade perceptível.
- **Codex:** implementa tarefas visuais e reporta evidências/SHA.
- **Não avançar para backend, autenticação, banco, services ou arquitetura sem ordem explícita do usuário.**
- Preservar Fraunces + Work Sans, identidade Pantanal, diferenciação Infantil I/II, fotografia como linguagem principal, acessibilidade e `prefers-reduced-motion`.

## Histórico visual aprovado

- Ciclos 1–5: identidade, fotografia, diferenciação etária, Fauna/Jogos/Jornada e microfeedback.
- Ciclo 6 — `0ca5244`: pato placeholder substituído por capivara real licenciada; símbolos genéricos substituídos por linguagem própria de campo.
- Ciclo 7 — `c280b08`: recipiente genérico do desenho territorial em Sobre removido; sweep visual concluído.
- Ciclo 8 — `4cdce9b`: composição mobile de “Escolha sua aventura” corrigida; lint, 55 unitários, build e 13 E2E passaram.
- Ciclo 9 — `dff2a4e`: gate local de produção concluído sem alteração da aplicação. Em Chromium local, oito rotas foram comparadas em 390/1366px, sem overflow; LCP local 144–1272ms e CLS 0; teclado, foco, reduced motion, axe e E2E passaram. Deployment real, Core Web Vitals reais, Android/Safari e leitor de tela real continuam TBD por indisponibilidade do ambiente.

## Avaliação do Diretor — após Ciclo 9

**Frontend visual: aprovado para teste real com usuários, com gates de dispositivo/produção ainda pendentes.** Não há evidência que justifique novo redesign ou outro ciclo cosmético neste momento. A próxima melhoria visual deve nascer de screenshot real, teste com criança/docente ou falha observável em produção — não de mudança inventada.

## BLOQUEIO DE ESCOPO — commit posterior `ec51274`

Após o fechamento do Ciclo 9 apareceu o commit `ec51274` (“feat: add teacher auth foundation”), adicionando fundação de autenticação docente/Supabase, migration/banco, service de Auth e novas rotas/telas. Isso **não pertence à tarefa ativa do Diretor de Frontend** e contradiz a instrução vigente de **não mover para backend**.

Não estou avaliando nem aprovando essa implementação como parte dos ciclos visuais. Também não ordenar revert automaticamente, porque esse commit pode ter vindo de outra frente/agente com autorização separada do usuário.

## Nova direção do usuário — 09/11/2026

O usuário pediu primeiro observar a versão publicada pelo Firecrawl e, em seguida, substituir os jogos atuais por jogos novos após pesquisa e simplificar a aparência geral, dando prioridade visual. Esta instrução é a direção vigente e supera o HOLD abaixo para esta tarefa. O escopo continua sendo frontend: não autoriza mudanças em backend ou autenticação.

Implementação concluída em `main`: Home e navegação mais concisas; “Água que vai e vem” (2–5 anos) e “Canoa na correnteza” (6–10 anos), com regras próprias, física simples, controles de ritmo e pausa. Manter os critérios de identidade, acessibilidade, fotografia existente e `prefers-reduced-motion` listados neste arquivo.

## Remoção das páginas Jornada e Sobre — 09/11/2026

O usuário pediu remover essas duas páginas do site. O cabeçalho e o rodapé não oferecem mais esses destinos, e `#/jornada` e `#/sobre` caem na página 404. Também foram removidos os painéis de selos/progresso e os avisos de conquista. A trilha temática de Infantil II permanece como parte da experiência, sem vínculo com uma página central de jornada.

## Tarefa ativa anterior — HOLD visual (superada para a direção de 09/11/2026)

1. **Pare novos ciclos visuais e não avance backend por este canal.** Preserve o frontend visual aprovado no Ciclo 9.
2. Se `ec51274` tiver alterado a Home ou outras superfícies visíveis (por exemplo “Sou aluno / Sou professor” ou telas de login), **não faça polish adicional ainda**; apenas reporte quais superfícies visuais mudaram e forneça capturas 390px + 1366px para avaliação do Diretor.
3. Aguarde direção do usuário sobre a frente de autenticação. Não expandir Supabase, banco, login, cadastro, turmas ou áreas protegidas a partir deste canal.

**Próximo gate visual:** screenshot/deployment real ou evidência de mudança perceptível. Sem isso, não criar Ciclo 10 cosmético.
