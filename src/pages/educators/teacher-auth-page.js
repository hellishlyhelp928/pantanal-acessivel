import { icon } from "../../components/common/icon.js";
import { Container } from "../../components/layout/container.js";
import { Footer } from "../../components/layout/footer.js";
import { Header } from "../../components/layout/header.js";
import { SkipLink } from "../../components/common/skip-link.js";
import { photographs } from "../../data/photographs.js";
import { teacherAuthService } from "../../services/auth/teacher-auth-service.js";
import { createTeacherAuthController } from "./teacher-auth-controller.js";

function FormField({
  id,
  label,
  name,
  type,
  autocomplete,
  help = "",
  minLength,
  maxLength,
}) {
  return `<div class="teacher-auth__field">
    <label for="${id}">${label}</label>
    <input id="${id}" name="${name}" type="${type}" autocomplete="${autocomplete}" required ${minLength ? `minlength="${minLength}"` : ""} ${maxLength ? `maxlength="${maxLength}"` : ""} ${help ? `aria-describedby="${id}-help"` : ""} />
    ${help ? `<p id="${id}-help">${help}</p>` : ""}
  </div>`;
}

export function TeacherAuthPage({
  mode = "signin",
  auth = teacherAuthService,
} = {}) {
  const signup = mode === "signup";
  const image = photographs.water;

  return `${SkipLink()}${Header({ current: "educadores" })}<main id="conteudo" class="teacher-auth-page">
    ${Container(
      `<div class="teacher-auth__layout">
        <figure class="teacher-auth__landscape">
          <img src="${image.src}" alt="${image.alt}" width="1536" height="1024" fetchpriority="high" />
          <figcaption>
            <p class="eyebrow">Caderno docente · Pantanal Acessível</p>
            <h2>${signup ? "Uma nova conversa começa com uma pergunta." : "Seu caminho de volta ao caderno."}</h2>
            <p>Entre para organizar seus próximos passos de exploração com a turma.</p>
          </figcaption>
        </figure>

        <section class="teacher-auth__sheet" aria-labelledby="teacher-auth-title">
          <a class="teacher-auth__back" href="#/educadores">${icon("arrow")} Voltar ao espaço docente</a>
          <p class="eyebrow">Acesso de professores</p>
          <h1 id="teacher-auth-title" tabindex="-1">${signup ? "Criar conta docente" : "Entrar no caderno"}</h1>
          <p class="teacher-auth__intro">${signup ? "Crie um acesso de professor para futuras ferramentas docentes." : "Use seu e-mail para continuar sua jornada como professor."}</p>

          ${!auth.isConfigured() ? `<p class="teacher-auth__configuration" role="status" aria-live="polite">A conexão com o Supabase ainda precisa ser configurada. O formulário ficará disponível quando o projeto estiver conectado.</p>` : ""}

          <form class="teacher-auth__form" data-teacher-auth-form data-mode="${signup ? "signup" : "signin"}">
            ${signup ? FormField({ id: "teacher-display-name", name: "displayName", label: "Como devemos chamar você?", type: "text", autocomplete: "name", minLength: 2, maxLength: 120 }) : ""}
            ${FormField({ id: "teacher-email", name: "email", label: "E-mail", type: "email", autocomplete: "email", maxLength: 254 })}
            ${FormField({ id: "teacher-password", name: "password", label: "Senha", type: "password", autocomplete: signup ? "new-password" : "current-password", help: signup ? "Use pelo menos 8 caracteres." : "", minLength: signup ? 8 : undefined })}
            ${signup ? FormField({ id: "teacher-confirm-password", name: "confirmPassword", label: "Confirme a senha", type: "password", autocomplete: "new-password", minLength: 8 }) : ""}
            <p class="teacher-auth__feedback" data-auth-feedback role="status" aria-live="polite"></p>
            <a class="button button--secondary teacher-auth__continue" data-auth-continue href="#/educadores" hidden>Abrir espaço docente ${icon("arrow")}</a>
            <button class="button button--primary teacher-auth__submit" data-auth-submit type="submit" ${auth.isConfigured() ? "" : "disabled"}>${signup ? "Criar conta" : "Entrar"} ${icon("arrow")}</button>
          </form>

          <p class="teacher-auth__switch">${signup ? `Já tem uma conta? <a href="#/educadores/entrar">Entrar</a>` : `Primeira vez aqui? <a href="#/educadores/criar-conta">Criar conta docente</a>`}</p>
          <p class="teacher-auth__privacy">A conta é somente para professores. Crianças não precisam de conta; o progresso infantil permanece neste dispositivo.</p>
        </section>
      </div>`,
      "teacher-auth__container",
    )}
  </main>${Footer()}`;
}

export function mountTeacherAuthPage(root, mode, auth = teacherAuthService) {
  const form = root.querySelector("[data-teacher-auth-form]");
  if (!form) return () => {};

  const feedback = form.querySelector("[data-auth-feedback]");
  const submit = form.querySelector("[data-auth-submit]");
  const continueLink = form.querySelector("[data-auth-continue]");
  const controller = createTeacherAuthController({ mode, auth });

  const unsubscribe = controller.subscribe((state) => {
    if (feedback) {
      feedback.textContent = state.message;
      feedback.setAttribute(
        "role",
        state.status === "error" ? "alert" : "status",
      );
      feedback.setAttribute(
        "aria-live",
        state.status === "error" ? "assertive" : "polite",
      );
    }
    form.setAttribute("aria-busy", String(state.status === "loading"));
    for (const field of form.querySelectorAll("input")) {
      field.disabled = state.status === "loading";
    }
    if (submit) {
      submit.disabled = state.status === "loading" || !auth.isConfigured();
      submit.innerHTML = `${state.status === "loading" ? "Aguarde…" : mode === "signup" ? "Criar conta" : "Entrar"} ${icon("arrow")}`;
    }
    if (continueLink) continueLink.hidden = state.status !== "success";
  });

  async function onSubmit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form).entries());
    await controller.submit({
      displayName: values.displayName ?? "",
      email: values.email ?? "",
      password: values.password ?? "",
      confirmPassword: values.confirmPassword ?? "",
    });
  }

  function onInput() {
    controller.reset();
  }

  form.addEventListener("submit", onSubmit);
  form.addEventListener("input", onInput);
  return () => {
    unsubscribe();
    form.removeEventListener("submit", onSubmit);
    form.removeEventListener("input", onInput);
  };
}
