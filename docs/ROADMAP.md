# Roteiro

| Fase | Escopo                                       | Estado                                           |
| ---- | -------------------------------------------- | ------------------------------------------------ |
| 0    | Documentação e fontes do projeto             | Concluída                                        |
| 1    | Fundação técnica                             | Concluída                                        |
| 2    | Design system e fundação visual              | Concluída                                        |
| 3    | Home definitiva e navegação principal        | Concluída                                        |
| 4    | Experiência Infantil I                       | Concluída                                        |
| 5    | Experiência Infantil II                      | Concluída                                        |
| 6    | Animais e conteúdo educativo                 | Implementada; publicação não verificada          |
| 7    | Jogos                                        | Implementada; publicação pendente de verificação |
| 8    | Gamificação                                  | Implementada; publicação pendente de verificação |
| 8.5  | Refinamento visual, UX e feedback            | Implementada; publicação pendente de verificação |
| 9    | Área docente                                 | Concluída                                        |
| 10A  | Entrada de públicos e Auth docente           | Fundação pronta; projeto/migration pendentes     |
| 10B  | Backend, turmas e sincronização              | Futuro                                           |
| 11   | Acessibilidade, testes, performance e deploy | Evolução contínua e etapas futuras               |

A Fase 3 entrega a Home pública e a navegação principal. A Fase 4 entrega a exploração visual inicial de Infantil I. A Fase 5 entrega uma trilha conceitual para Infantil II, com quatro temas e perguntas de observação; temas visitados são registrados pelo serviço local de progresso. A confirmação da publicação automática no Vercel ainda faz parte da validação desta entrega.

A Fase 6 implementa uma base data-driven de conteúdo com proveniência. A primeira entrega apresenta somente observações de fauna encontradas no relatório local, não fichas científicas; campos biológicos sem evidência ficam `TBD`. Os SVGs são ilustrações abstratas provisórias. Catálogo, dados e fontes podem crescer após verificação e curadoria. O commit foi enviado a `main`; o acesso HTTP ao deployment Vercel e à API pública de estados não pôde ser confirmado neste ambiente porque o túnel de saída respondeu 403.

A Fase 7 adiciona um jogo visual de pares para Infantil I e uma atividade de associação de observações para Infantil II. Ambos usam dados/tópicos rastreados, têm estado somente em memória e não introduzem pontuação, níveis ou persistência. A publicação automática desta fase precisa ser confirmada após o push.

A Fase 8 registra IDs locais de temas visitados e jogos concluídos; seis selos são derivados dessas atividades. O armazenamento v2 migra `visitedTopics` e `completedGames` válidos da v1, sem conservar `discoveries` redundante ou `achievements` como fonte independente. Nenhum dado pessoal é armazenado. Não há conta, XP, ranking, sincronização ou pontuação. Se `localStorage` estiver indisponível, o estado funciona apenas durante a sessão. A publicação depende da validação do deployment após push.

A Fase 8.5 torna painéis de jornada reativos via subscriptions com cleanup, redesenha trilha/selos e feedback, e cobre persistência/fluxos principais com Playwright e Chromium local. Nenhuma nova mecânica de jogo ou funcionalidade docente entra nesta etapa. A publicação desta revisão depende da confirmação do deployment após o push.

A Fase 9 oferece orientações para usar Infantil I e II, sugestões de mediação ligadas ao conteúdo existente, roteiro de conversa imprimível, índice de experiências/jogos/fauna/jornada e indicação de materiais que aguardam curadoria. A página não adiciona login, dados de turma, planos de aula validados nem PDFs sem direitos confirmados.

## Refinamento de produto e QA

A revisão posterior à Fase 8.5 uniformiza os destinos da navegação e inclui hub de jogos, páginas de detalhe para os quatro temas de Infantil II, página Educadores com roteiro imprimível, rota Sobre, preferências de acessibilidade e 404. Corrige foco em Explorar, remove lacunas científicas da interface pública, centraliza footer e tokens de cor da Home, inclui fontes locais Fraunces/Work Sans e metadados básicos de compartilhamento. A fonte de fauna permanece deliberadamente pequena até conteúdo e mídia serem curados e licenciados; fotografia stock não foi adicionada sem licença verificável. Playwright e axe-core foram executados em Chromium: fluxos e matriz de larguras passaram; nenhuma violação WCAG A/AA automatizada apareceu nas páginas principais.

O material original também descreve uma visão em três etapas: começar pelo público infantil e mascotes; ampliar recursos de acessibilidade; e integrar com escolas/divulgação. Essa visão é contexto do projeto, não substitui os critérios técnicos deste roteiro.

Turmas, ranking, sincronização de progresso, backend de conteúdo e área docente complexa permanecem futuros. A fundação de autenticação docente está detalhada abaixo.

### Fase 9.5 — redesign editorial do frontend

Composição por público, nova calibração de tokens, cena infantil ampliada, caderno de expedição, pranchas de fauna, rio conceitual de jornada e superfícies editoriais. Fotografia real aguarda licença e proveniência verificadas; os espaços de substituição estão documentados em `src/assets/photography/README.md`.

### Fase 10A — entrada de aluno/professor e fundação de autenticação

A Home oferece `Sou aluno` para seguir diretamente às experiências sem conta e `Sou professor` para autenticação tradicional. Docentes podem entrar/criar conta via Supabase Auth; `teacher_profiles` guarda apenas UUID, nome de exibição e timestamps, com RLS por usuário. Educadores continua público e nenhuma rota atual exige sessão. O progresso infantil continua local. Antes de testar credenciais reais, conecte o projeto, configure `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` e aplique a migration; consulte `docs/SUPABASE_SETUP.md`.
