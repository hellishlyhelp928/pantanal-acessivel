import { art } from "../../expedition/art.js";
import { teacherAuthService } from "../../services/auth/teacher-auth-service.js";
import { createTeacherAuthController } from "./teacher-auth-controller.js";
export { teacherAuthPage as TeacherAuthPage } from "../../expedition/teacher-pages.js";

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
      submit.innerHTML = `${state.status === "loading" ? "Aguarde…" : mode === "signup" ? "Criar conta" : "Entrar"} ${art("arrow")}`;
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
