# Dados e banco de dados

## Modelo acadêmico preliminar

O documento de modelagem para BRModelo propõe dados de imagens de mascotes/tirinhas, sons, PDFs pedagógicos, perguntas e respostas, resultados de jogos, conquistas e métricas de acesso. Também sugere guardar nome/apelido de alunos para rankings de sala (dependente da dinâmica do professor) e cadastro docente opcional com nome, e-mail e instituição para baixar materiais.

O dicionário preliminar lista entidades `Aluno`, `Infantil_I`, `Infantil_II` e `Professor`, com chaves primárias e atributos ainda descritos em texto. O mesmo material menciona grupos “Biblioteca de Mídia”, “Banco do Jogo” e “Cadastro e Métricas”, além do termo “Flocore”, cujo significado e relação com os demais grupos não são explicados. Isso é um exercício acadêmico de modelagem inicial, não um esquema aprovado nem uma especificação de produção.

## Estado atual

- A Fase 10A adiciona uma migration PostgreSQL para `public.teacher_profiles`, com UUID referenciando `auth.users`, nome de exibição e timestamps. Um trigger cria o perfil no signup e RLS limita consulta/edição ao próprio docente.
- A migration não cria aluno, turma, ranking, progresso remoto, métrica de acesso nem perfil infantil.
- Supabase Auth usa PKCE e persiste somente sessão docente no navegador. O frontend usa a chave pública `anon`/publishable; uma chave `service_role` nunca deve ser exposta.
- O código e o SQL estão preparados, mas precisam de projeto Supabase conectado e migration aplicada antes da autenticação real.
- Preferências locais podem usar `src/services/storage/`; componentes não acessam `localStorage` diretamente.
- Animais, quizzes, conquistas e materiais educativos só devem entrar em `src/data/` depois de aprovados e referenciados.
- Turmas, sincronização, retenção/exclusão de dados docentes e permissões futuras permanecem TBD. Qualquer tratamento futuro de dados de crianças requer decisões explícitas de produto e privacidade.
