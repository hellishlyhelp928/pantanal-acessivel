import { TopicPhotograph } from "../../components/content/topic-photograph.js";
import { Footer } from "../../components/layout/footer.js";
import { Header } from "../../components/layout/header.js";
import { SkipLink } from "../../components/common/skip-link.js";
import { Container } from "../../components/layout/container.js";
import { icon } from "../../components/common/icon.js";
import { escapeHTML } from "../../utils/html.js";
import { teacherAuthService } from "../../services/auth/teacher-auth-service.js";

const mediationPrompts = [
  {
    title: "Escolha um ponto de partida",
    description:
      "Apresente uma experiência e convide a turma a observar antes de explicar. Água, vegetação e fauna aparecem nos materiais do projeto.",
  },
  {
    title: "Faça uma pergunta curta",
    description:
      "Use as perguntas das páginas e do roteiro como convites para reparar, comparar e contar o que cada pessoa percebe.",
  },
  {
    title: "Separe registro e pergunta",
    description:
      "Ao ler uma nota, identifique o que o relatório escolar realmente registra e o que ainda precisaria de outra fonte para ser respondido.",
  },
];

const resources = [
  {
    number: "01",
    title: "Pequenos Curiosos · Infantil I",
    description:
      "Escolhas visuais simples de água, plantas e animais para crianças de 2 a 5 anos.",
    href: "#/infantil-i",
    action: "Abrir Infantil I",
  },
  {
    number: "02",
    title: "Exploradores do Pantanal · Infantil II",
    description:
      "Trilha temática, notas de campo e perguntas para crianças de 6 a 10 anos.",
    href: "#/infantil-ii",
    action: "Abrir Infantil II",
  },
  {
    number: "03",
    title: "Jogos educativos",
    description:
      "Encontre os pares e Detetives do Pantanal; atividades curtas ligadas aos temas disponíveis.",
    href: "#/jogos",
    action: "Ver jogos",
  },
  {
    number: "04",
    title: "Caderno de fauna",
    description:
      "Consulte observações de jacaré e pato selvagem citadas no relatório, com seus limites e fontes.",
    href: "#/fauna",
    action: "Consultar registros",
  },
  {
    number: "05",
    title: "Minha jornada",
    description:
      "Veja atividades registradas localmente neste dispositivo; não há perfis ou relatórios de turma.",
    href: "#/jornada",
    action: "Abrir jornada",
  },
];

function ResourceList() {
  return `<ol class="educators-page__resource-list">
    ${resources
      .map(
        ({ number, title, description, href, action }) => `<li>
          <span class="educators-page__resource-number" aria-hidden="true">${number}</span>
          <div class="educators-page__resource-copy"><h3>${title}</h3><p>${description}</p></div>
          <a href="${href}">${action} ${icon("arrow")}</a>
        </li>`,
      )
      .join("")}
  </ol>`;
}

function MediationSteps() {
  return `<ol class="educators-page__mediation-list">
    ${mediationPrompts
      .map(
        ({ title, description }, index) => `<li>
          <span class="educators-page__mediation-number" aria-hidden="true">0${index + 1}</span>
          <div><h3>${title}</h3><p>${description}</p></div>
        </li>`,
      )
      .join("")}
  </ol>`;
}

export function EducadoresPage() {
  return `${SkipLink()}${Header({ current: "educadores" })}<main id="conteudo" class="educators-page">
    ${Container(
      `<header class="educators-page__hero">
        <div class="educators-page__hero-copy">
          <p class="eyebrow">Espaço docente · caderno de campo</p>
          <h1 tabindex="-1">Planeje uma conversa com o Pantanal.</h1>
          <p>Encontre caminhos para usar as experiências do site, observar registros do projeto e abrir perguntas com a turma.</p>
          <a class="educators-page__hero-link" href="#educators-resources">Explorar os recursos disponíveis ${icon("arrow")}</a>
          <div class="educators-page__account-actions">
            <div class="educators-page__account" data-teacher-account role="status" aria-live="polite" hidden></div>
            <p>O acesso docente prepara ferramentas futuras; os recursos desta página continuam públicos.</p>
            <a href="#/educadores/entrar">Entrar</a>
            <a href="#/educadores/criar-conta">Criar conta docente</a>
          </div>
        </div>
        <div class="educators-page__hero-mark" aria-hidden="true">${TopicPhotograph("water")}</div>
      </header>

      <nav class="educators-page__contents" aria-label="Nesta página">
        <a href="#educators-experiences">Experiências por idade</a>
        <a href="#educators-mediation">Sugestões de mediação</a>
        <a href="#educators-guide">Roteiro imprimível</a>
        <a href="#educators-resources">Materiais do site</a>
      </nav>

      <section class="educators-page__field-note" aria-labelledby="educators-field-title">
        <div class="educators-page__section-heading">
          <p class="eyebrow">Ponto de partida · fonte do projeto</p>
          <h2 id="educators-field-title">Uma paisagem observada em Poconé</h2>
        </div>
        <div class="educators-page__field-copy">
          <p>O relatório escolar sobre a visita à Transpantaneira descreve baías rasas e sazonais, áreas abertas e trechos com vegetação mais fechada. Também registra jacarés e um pato selvagem sem identificar a espécie observada.</p>
          <p>Use esse material como relato de uma visita, distinguindo observação, interpretação e perguntas que ainda precisam de pesquisa.</p>
          <p class="educators-page__source">Fonte: relatório escolar de Geografia sobre Poconé e a Transpantaneira, parte 3 (fonte interna do projeto). Síntese editorial; não é uma ficha científica revisada.</p>
        </div>
      </section>

      <section class="educators-page__experiences" id="educators-experiences" aria-labelledby="educators-experiences-title" tabindex="-1">
        <header class="educators-page__section-heading">
          <p class="eyebrow">Escolha pelo grupo</p>
          <h2 id="educators-experiences-title">Duas experiências, jeitos diferentes de explorar</h2>
          <p>As faixas etárias orientam a entrada; a mediação pode ser ajustada às crianças e ao contexto da turma.</p>
        </header>
        <div class="educators-page__age-paths">
          <article class="educators-page__age-path educators-page__age-path--one">
            <p class="educators-page__age-label">2–5 anos <span>Infantil I</span></p>
            <h3>Comece pelas imagens e escolhas grandes.</h3>
            <p>A página propõe explorar água, plantas e animais com pouca dependência de leitura. Convide a criança a escolher uma figura e conte em voz alta o que vocês estão observando.</p>
            <a href="#/infantil-i">Abrir Pequenos Curiosos ${icon("arrow")}</a>
          </article>
          <article class="educators-page__age-path educators-page__age-path--two">
            <p class="educators-page__age-label">6–10 anos <span>Infantil II</span></p>
            <h3>Siga uma pergunta pelo caderno de campo.</h3>
            <p>A trilha abre notas sobre água, vegetação, fauna e preservação. Leia o registro com a turma, localize sua fonte e converse sobre o que ele permite afirmar.</p>
            <a href="#/infantil-ii">Abrir Exploradores do Pantanal ${icon("arrow")}</a>
          </article>
        </div>
      </section>

      <section class="educators-page__mediation" id="educators-mediation" aria-labelledby="educators-mediation-title" tabindex="-1">
        <header class="educators-page__section-heading">
          <p class="eyebrow">Para adaptar à sua turma</p>
          <h2 id="educators-mediation-title">Observar, perguntar, relacionar</h2>
          <p>Estas são sugestões de uso do material existente, não um plano de aula validado nem uma sequência curricular.</p>
        </header>
        ${MediationSteps()}
      </section>

      <section class="educators-page__guide educators-page__printable" id="educators-guide" aria-labelledby="educators-guide-title" tabindex="-1">
        <div class="educators-page__guide-header">
          <p class="eyebrow">Folha de conversa · pronta para imprimir</p>
          <h2 id="educators-guide-title">Perguntas para olhar de perto</h2>
          <p>Use as perguntas como convites à observação. Não há resposta única neste roteiro.</p>
        </div>
        <div class="educators-page__guide-context">
          <strong>Relato de campo</strong>
          <p>O relatório descreve mudanças na paisagem entre estiagem e cheia, além de áreas abertas, vegetação mais fechada e observações junto a pontos de água.</p>
        </div>
        <ol class="educators-page__prompts">
          <li><span aria-hidden="true">01</span><p>Que diferenças você nota entre uma área aberta e um trecho com vegetação mais fechada?</p></li>
          <li><span aria-hidden="true">02</span><p>Que animais o relato registra perto de pontos de água? O texto identifica as espécies?</p></li>
          <li><span aria-hidden="true">03</span><p>Que mudanças na paisagem o relatório relaciona à estiagem e à cheia?</p></li>
          <li><span aria-hidden="true">04</span><p>Que pergunta sobre esse lugar ainda precisaríamos pesquisar em outra fonte?</p></li>
        </ol>
        <p class="educators-page__source">Fonte: <cite>Trabalho de Geografia — Poconé, parte 3</cite>. Perguntas elaboradas a partir do relato; consulte a origem antes de ampliar as afirmações.</p>
        <button class="button button--primary educators-page__print" type="button" data-print-guide>Imprimir este roteiro ${icon("arrow")}</button>
      </section>

      <section class="educators-page__resources" id="educators-resources" aria-labelledby="educators-resources-title" tabindex="-1">
        <header class="educators-page__section-heading">
          <p class="eyebrow">Mochila de exploração</p>
          <h2 id="educators-resources-title">Recursos disponíveis no site</h2>
          <p>Entradas para experiências e materiais que já existem nesta versão.</p>
        </header>
        ${ResourceList()}
      </section>

      <aside class="educators-page__curation" aria-labelledby="educators-curation-title">
        <p class="eyebrow">Curadoria futura</p>
        <h2 id="educators-curation-title">Materiais que ainda precisam de revisão</h2>
        <ul>
          <li>Planos de aula completos, objetivos de aprendizagem e alinhamento curricular ainda não foram definidos.</li>
          <li>A proposta cita cartilhas de educação ambiental, incluindo material do Instituto Sustentar; conteúdo e permissões de reprodução precisam ser verificados antes de oferecer PDFs.</li>
          <li>Imagens, áudios e fichas adicionais dependem de fontes identificadas, revisão editorial e direitos de uso confirmados.</li>
        </ul>
      </aside>`,
      "educators-page__container",
    )}
  </main>${Footer()}`;
}

export function mountEducadoresPage(root) {
  const printButton = root.querySelector("[data-print-guide]");
  const account = root.querySelector("[data-teacher-account]");
  const onPrint = () => window.print();
  printButton?.addEventListener("click", onPrint);
  let alive = true;
  let profileRequest = 0;

  async function renderAccount(session) {
    const request = ++profileRequest;
    if (!account) return;
    if (!session?.user) {
      account.hidden = true;
      account.textContent = "";
      return;
    }

    account.hidden = false;
    account.textContent = "Carregando seu perfil docente…";
    try {
      const profile = await teacherAuthService.getTeacherProfile(
        session.user.id,
      );
      if (!alive || request !== profileRequest) return;
      account.innerHTML = `<span>Conectado como ${escapeHTML(profile?.display_name || "Professor(a)")}.</span> <button class="button button--secondary" type="button" data-teacher-sign-out>Encerrar sessão</button>`;
    } catch {
      if (!alive || request !== profileRequest) return;
      account.textContent =
        "Sua sessão está ativa, mas não foi possível carregar o perfil docente.";
    }
  }

  function onAuthChange(_event, session) {
    queueMicrotask(() => {
      if (alive) void renderAccount(session);
    });
  }

  async function onAccountClick(event) {
    if (!event.target.closest("[data-teacher-sign-out]")) return;
    const button = event.target.closest("[data-teacher-sign-out]");
    button.disabled = true;
    button.textContent = "Encerrando…";
    try {
      await teacherAuthService.signOut();
      if (account) {
        account.hidden = true;
        account.textContent = "Sessão encerrada.";
      }
    } catch {
      button.disabled = false;
      button.textContent = "Tentar encerrar sessão";
    }
  }

  const unsubscribeAuth = teacherAuthService.isConfigured()
    ? teacherAuthService.onAuthStateChange(onAuthChange)
    : () => {};
  if (teacherAuthService.isConfigured()) {
    void teacherAuthService
      .getSession()
      .then(renderAccount)
      .catch(() => {});
  }
  account?.addEventListener("click", onAccountClick);

  return () => {
    alive = false;
    unsubscribeAuth();
    account?.removeEventListener("click", onAccountClick);
    printButton?.removeEventListener("click", onPrint);
  };
}
