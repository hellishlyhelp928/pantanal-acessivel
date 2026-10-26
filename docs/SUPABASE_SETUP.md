# Conectar o Supabase

A Fase 10A adiciona o cliente de autenticação docente e a primeira migração PostgreSQL. O repositório ainda não está ligado a um projeto Supabase: URL, chave pública e aplicação da migração precisam ser configuradas antes que entrar/criar conta funcione.

## Variáveis do frontend

Crie `.env.local` a partir de `.env.example` e informe:

- `VITE_SUPABASE_URL`: Project URL exibida nas configurações da API do projeto.
- `VITE_SUPABASE_ANON_KEY`: chave pública `anon`/publishable do projeto. Ela pode estar no frontend; a segurança dos dados depende de RLS.

Nunca adicione `service_role` ou outra chave secreta a variáveis `VITE_*`. `.env.local` está ignorado pelo Git. Reinicie o Vite depois de editar o arquivo.

No Vercel, cadastre as mesmas duas variáveis no ambiente apropriado e gere um novo deployment. Configure a URL pública e `http://localhost:4173` como URLs de redirecionamento permitidas no Supabase Auth. A confirmação por e-mail volta à raiz pública; o client usa PKCE para trocar o código.

## Perfil docente

A migração `supabase/migrations/20261026000000_create_teacher_profiles.sql` cria `public.teacher_profiles`, vinculada ao UUID do usuário do Supabase Auth. Um trigger cria o perfil no cadastro com `display_name`; o fallback é `Professor(a)`. RLS permite que cada usuário autenticado consulte o próprio perfil e altere somente o próprio nome. Não existe política de insert/delete para o navegador.

Para aplicar pelo CLI após instalar o Supabase CLI e autenticar no seu projeto:

```sh
supabase link --project-ref SEU_PROJECT_REF
supabase db push
```

Também é possível executar a migração pelo SQL Editor do projeto, preservando o arquivo no diretório de migrations para histórico. Verifique no dashboard se a tabela tem RLS habilitado e se os dois triggers foram criados.

## Limites e privacidade

- Só há autenticação tradicional de docentes. O fluxo de aluno abre Infantil I/II sem chamar Auth.
- `#/educadores` permanece público. Nenhuma rota atual exige sessão; não há área docente protegida nesta fase.
- O progresso infantil segue em `localStorage` e não é enviado ao Supabase.
- A conta docente usa o e-mail no Supabase Auth. O perfil guarda apenas `display_name` e timestamps, sem instituição, turma ou dados de alunos.
- A sessão do professor é persistida pelo SDK no navegador sob uma chave própria. A aplicação nunca recebe nem usa a service-role key.
- Turmas, ranking, relatórios, sincronização infantil, recuperação de senha e autenticação social não fazem parte da Fase 10A.

Enquanto URL/chave ou migração estiverem ausentes, as páginas de acesso mostram a dependência pendente e desativam o envio, em vez de simular autenticação.
