import { art } from "./art.js";
import { action, heading, layout, photograph } from "./layout.js";
import { teacherAuthService } from "../services/auth/teacher-auth-service.js";

const lessons = [
  {
    title: "Quem apareceu na margem?",
    age: "2–5 anos",
    time: "15 min",
    game: "bicho-a-vista",
    objective: "Reconhecer os animais da cena e descrever onde apareceram.",
    steps: [
      "Mostre as fotografias de jacaré e capivara. Convide a turma a apontar a água e a margem.",
      "Abra Bicho à vista! e deixe cada criança escolher um esconderijo. Nomeie o animal descoberto e repita a localização em voz alta.",
      "Peça que cada criança desenhe um dos esconderijos ou mostre com gestos onde encontrou um animal.",
    ],
    access:
      "Descreva a cena oralmente. Aceite respostas por fala, gesto, apontar ou comunicação alternativa.",
  },
  {
    title: "O que muda quando a água sobe?",
    age: "6–10 anos",
    time: "30 min",
    game: "cheia-e-seca",
    objective:
      "Comparar os níveis de água e reconhecer o que muda em uma paisagem alagável.",
    steps: [
      "Pergunte: se a água de uma baía subir, quais partes do chão aparecem e quais ficam cobertas?",
      "Em duplas, alterne os níveis no jogo A água sobe! e descreva o que mudou na mesma paisagem.",
      "Desenhe a baía em dois momentos e compare os contornos da água. Use a Travessia da baía para pensar em como o acesso muda quando a água ocupa o caminho.",
    ],
    access:
      "Faça a comparação em voz alta. Use gestos ou objetos sobre a mesa para representar níveis e caminhos.",
  },
];

export function educatorsPage() {
  return layout({
    active: "educadores",
    mode: "teacher",
    mainClass: "teacher-area",
    content: `
    <div class="wrap teacher-wrap">
      <header class="teacher-hero">
        <div>${heading("Pantanal Acessível / Caderno docente", "O Pantanal em sala.", "Dois roteiros de aula a partir dos jogos e dos registros da Transpantaneira.")}
        <div class="button-row">${action("educadores/roteiros", "Roteiros para imprimir")}${action("educadores/entrar", "Acesso docente", "outline")}</div></div>
        <figure>${photograph("landscape", "", true)}<figcaption>Pantanal, Mato Grosso · vista aérea</figcaption></figure>
      </header>
      <section class="teacher-lessons" aria-labelledby="roteiros"><div><p class="kicker">Planejamento</p><h2 id="roteiros">Da observação à conversa</h2><p>Os roteiros e jogos são públicos. Crianças entram direto na atividade.</p></div>
        <ol>${lessons.map((lesson, index) => `<li><span class="lesson-index">0${index + 1}</span><div><p class="kicker">${lesson.age} · ${lesson.time}</p><h3>${lesson.title}</h3><p>${lesson.objective}</p><a href="#/jogos/${lesson.game}">Abrir atividade</a></div></li>`).join("")}</ol>
      </section>
      <div class="teacher-resources"><a href="#/fauna">Álbum de fauna</a><a href="#/infantil-ii">Notas de campo</a><a href="#/sobre">Fontes e créditos</a><a href="#/acessibilidade">Preferências de acesso</a></div>
    </div>`,
  });
}

export function lessonsPage() {
  return layout({
    active: "educadores",
    mode: "teacher",
    mainClass: "teacher-area print-page",
    content: `<div class="wrap teacher-wrap flow">
    <a class="back-link" href="#/educadores">‹ Caderno docente</a>
    ${heading("Material de sala de aula", "Roteiros de campo")}
    <button type="button" class="action action--primary" data-print>Imprimir roteiros ${art("book")}</button>
    ${lessons.map((lesson) => `<article class="lesson-sheet"><p class="kicker">${lesson.age} · ${lesson.time}</p><h2>${lesson.title}</h2><p><strong>Objetivo.</strong> ${lesson.objective}</p><ol>${lesson.steps.map((step) => `<li>${step}</li>`).join("")}</ol><p><strong>Mediação acessível.</strong> ${lesson.access}</p><a href="#/jogos/${lesson.game}">Abrir atividade</a></article>`).join("")}
  </div>`,
  });
}

export function mountLessons(root) {
  const button = root.querySelector("[data-print]");
  const print = () => window.print();
  button.addEventListener("click", print);
  return () => button.removeEventListener("click", print);
}

function field({ name, label, type, autocomplete, constraints = "" }) {
  return `<label for="auth-${name}">${label}<input id="auth-${name}" name="${name}" type="${type}" autocomplete="${autocomplete}" ${constraints} required></label>`;
}

export function teacherAuthPage({
  mode = "signin",
  auth = teacherAuthService,
} = {}) {
  const signup = mode === "signup";
  const configured = auth.isConfigured();
  return layout({
    active: "educadores/entrar",
    mode: "teacher",
    mainClass: "teacher-area",
    content: `<div class="wrap teacher-wrap auth-layout">
    <div><a class="back-link" href="#/educadores">‹ Caderno docente</a>${heading("Acesso de professores", signup ? "Criar conta docente" : "Entrar no caderno", "O caderno e os roteiros podem ser consultados sem conta.")}</div>
    <div class="auth-sheet">
      ${!configured ? '<p role="status">O acesso por conta está indisponível neste ambiente. Os roteiros públicos continuam disponíveis.</p>' : ""}
      <form data-teacher-auth-form data-mode="${mode}">
        <fieldset ${configured ? "" : "disabled"}>
          ${signup ? field({ name: "displayName", label: "Nome de exibição", type: "text", autocomplete: "name", constraints: 'minlength="2" maxlength="120"' }) : ""}
          ${field({ name: "email", label: "E-mail", type: "email", autocomplete: "email", constraints: 'maxlength="254"' })}
          ${field({ name: "password", label: signup ? "Senha, com pelo menos 8 caracteres" : "Senha", type: "password", autocomplete: signup ? "new-password" : "current-password", constraints: signup ? 'minlength="8"' : "" })}
          ${signup ? field({ name: "confirmPassword", label: "Confirme a senha", type: "password", autocomplete: "new-password", constraints: 'minlength="8"' }) : ""}
          <p data-auth-feedback role="status" aria-live="polite"></p>
          <button class="action action--primary" type="submit" data-auth-submit ${configured ? "" : "disabled"}>${signup ? "Criar conta" : "Entrar"}</button>
        </fieldset>
        <a class="back-link" href="#/educadores" data-auth-continue hidden>Abrir caderno docente</a>
      </form>
      <a href="#/educadores/${signup ? "entrar" : "criar-conta"}">${signup ? "Já tenho conta" : "Criar conta docente"}</a>
    </div>
  </div>`,
  });
}
