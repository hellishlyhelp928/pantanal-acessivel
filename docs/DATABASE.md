# Dados e banco de dados

## Modelo acadêmico preliminar

O documento de modelagem para BRModelo propõe dados de imagens de mascotes/tirinhas, sons, PDFs pedagógicos, perguntas e respostas, resultados de jogos, conquistas e métricas de acesso. Também sugere guardar nome/apelido de alunos para rankings de sala (dependente da dinâmica do professor) e cadastro docente opcional com nome, e-mail e instituição para baixar materiais.

O dicionário preliminar lista entidades `Aluno`, `Infantil_I`, `Infantil_II` e `Professor`, com chaves primárias e atributos ainda descritos em texto. O mesmo material menciona grupos “Biblioteca de Mídia”, “Banco do Jogo” e “Cadastro e Métricas”, além do termo “Flocore”, cujo significado e relação com os demais grupos não são explicados. Isso é um exercício acadêmico de modelagem inicial, não um esquema aprovado nem uma especificação de produção.

## Estado atual

- A Fase 1 não implementa banco, backend, autenticação, ranking ou cadastro.
- Preferências locais podem usar `src/services/storage/`; componentes não acessam `localStorage` diretamente.
- Animais, quizzes, conquistas e materiais educativos só devem entrar em `src/data/` depois de aprovados e referenciados.
- Banco, entidades, relações, campos, sincronização, retenção e proteção de dados permanecem TBD. Qualquer tratamento futuro de dados de crianças requer decisões explícitas de produto e privacidade.
