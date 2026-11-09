# Arquitetura

`index.html` carrega `src/main.js`. Vite gera um site estático com fontes locais e navegação por hash. O roteador valida a origem das trilhas e atualiza título, descrição e foco. O link de salto leva ao conteúdo principal sem trocar a rota.

- `src/expedition/field-pages.js` compõe as trilhas, álbum, notas, diário e créditos.
- `src/expedition/teacher-pages.js` compõe o caderno docente, a impressão e as telas de conta.
- `src/expedition/game-rules.js` define os mapas, valida movimentos e descreve os estágios da água.
- `src/expedition/game-pages.js` mantém o estado temporário dos jogos e anuncia o resultado.
- `src/data/` guarda conteúdo e referências.
- `src/services/` guarda armazenamento local, progresso, preferências, fundação de áudio e autenticação docente.

## Compatibilidade

Rotas antigas de pares e observação resolvem para Bicho à vista! e Travessia da baía. O diário usa `pantanal-acessivel.progress.v2`, conserva conclusões antigas e deriva selos a partir das atividades. O acesso ao armazenamento passa pelo serviço local e funciona em memória quando indisponível.

As páginas docentes são públicas. A sessão docente usa a integração Supabase documentada em [SUPABASE_SETUP](SUPABASE_SETUP.md). Nenhuma atividade infantil é enviada ao backend.
