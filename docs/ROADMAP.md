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
| 8    | Gamificação                                  | Futuro                                           |
| 9    | Área docente                                 | Futura                                           |
| 10   | Backend                                      | Futuro                                           |
| 11   | Acessibilidade, testes, performance e deploy | Evolução contínua e etapas futuras               |

A Fase 3 entrega a Home pública e a navegação principal. A Fase 4 entrega a exploração visual inicial de Infantil I. A Fase 5 entrega uma trilha conceitual para Infantil II, com quatro temas e perguntas de observação; as paradas vistas ficam apenas em memória durante a rota. A confirmação da publicação automática no Vercel ainda faz parte da validação desta entrega.

A Fase 6 implementa uma base data-driven de conteúdo com proveniência. A primeira entrega apresenta somente observações de fauna encontradas no relatório local, não fichas científicas; campos biológicos sem evidência ficam `TBD`. Os SVGs são ilustrações abstratas provisórias. Catálogo, dados e fontes podem crescer após verificação e curadoria. O commit foi enviado a `main`; o acesso HTTP ao deployment Vercel e à API pública de estados não pôde ser confirmado neste ambiente porque o túnel de saída respondeu 403.

A Fase 7 adiciona um jogo visual de pares para Infantil I e uma atividade de associação de observações para Infantil II. Ambos usam dados/tópicos rastreados, têm estado somente em memória e não introduzem pontuação, níveis ou persistência. A publicação automática desta fase precisa ser confirmada após o push.

O material original também descreve uma visão em três etapas: começar pelo público infantil e mascotes; ampliar recursos de acessibilidade; e integrar com escolas/divulgação. Essa visão é contexto do projeto, não substitui os critérios técnicos deste roteiro.

Não ampliar esta fundação para gamificação, autenticação, backend, banco de produção ou área docente completa antes das respectivas fases. Jogos completos e novas mecânicas também permanecem fora do escopo da primeira camada da Fase 7.
