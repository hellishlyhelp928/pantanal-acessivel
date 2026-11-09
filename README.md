# Pantanal Acessível

Plataforma educativa em português para explorar o Pantanal de Poconé. A expedição infantil inclui duas trilhas por idade, três jogos, um álbum de fauna e um diário de campo. O caderno docente reúne roteiros públicos para mediação e impressão.

## Executar

Requer Node.js 20 ou superior.

```sh
npm ci
npm run dev
npm run lint
npm test
npm run build
npm run test:e2e
```

Os testes de navegador usam Chromium em `/usr/bin/chromium` por padrão. Configure `PANTANAL_CHROMIUM_EXECUTABLE` para outro caminho.

## Experiências

- **Pequenos Curiosos (2–5 anos)** encontra animais em esconderijos ilustrados e explora o álbum de fauna.
- **Exploradores (6–10 anos)** escolhe caminhos em dois tabuleiros, compara níveis da água e lê notas de campo.
- **Educadores** têm dois roteiros públicos com objetivos, mediação acessível e versão imprimível.

O diário registra identificadores de temas visitados e jogos concluídos neste dispositivo. O formato de armazenamento é compatível com o progresso salvo na versão anterior. Os links de jogos antigos abrem as atividades substitutas.

O login docente usa Supabase Auth com chave pública e perfil protegido por RLS. A ativação requer as variáveis de ambiente e a migration descritas em [SUPABASE_SETUP](docs/SUPABASE_SETUP.md). Crianças entram direto nas atividades e o progresso infantil permanece no navegador.

Consulte [ARCHITECTURE](docs/ARCHITECTURE.md) e [DESIGN](docs/DESIGN.md). A seção Sobre reúne créditos das fotografias e referências pedagógicas. Os materiais originais estão em `docs/original/`.
