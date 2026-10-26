import { authErrorMessage } from "../../services/auth/teacher-auth-service.js";

export function createTeacherAuthController({ mode, auth }) {
  let state = { status: "idle", message: "", profileName: "" };
  const listeners = new Set();

  function publish(next) {
    state = { ...state, ...next };
    for (const listener of listeners) listener(state);
  }

  return {
    getState: () => state,

    subscribe(listener) {
      listeners.add(listener);
      listener(state);
      return () => listeners.delete(listener);
    },

    reset() {
      if (state.status !== "loading") {
        publish({ status: "idle", message: "", profileName: "" });
      }
    },

    async submit(values) {
      if (mode === "signup") {
        if (values.displayName.trim().length < 2) {
          publish({
            status: "error",
            message: "Informe como você gostaria de ser chamado(a).",
          });
          return state;
        }
        if (values.displayName.trim().length > 120) {
          publish({
            status: "error",
            message: "Use um nome com até 120 caracteres.",
          });
          return state;
        }
        if (values.password.length < 8) {
          publish({
            status: "error",
            message: "Use uma senha com pelo menos 8 caracteres.",
          });
          return state;
        }
        if (values.password !== values.confirmPassword) {
          publish({ status: "error", message: "As senhas não são iguais." });
          return state;
        }
      }

      if (!auth.isConfigured()) {
        publish({
          status: "error",
          message:
            "O acesso docente ainda não está conectado ao Supabase. Tente novamente mais tarde.",
        });
        return state;
      }

      publish({
        status: "loading",
        message:
          mode === "signup" ? "Criando sua conta…" : "Verificando seu acesso…",
        profileName: "",
      });

      try {
        if (mode === "signup") {
          const result = await auth.signUp(values);
          publish({
            status: "success",
            message: result.session
              ? "Conta criada. Seu perfil docente está pronto."
              : "Conta criada. Confira seu e-mail para confirmar o acesso; depois entre por aqui.",
          });
        } else {
          const result = await auth.signIn(values);
          const profileName = result.profile?.display_name ?? "";
          publish({
            status: "success",
            message: result.profileError
              ? "Entrada confirmada. Seu perfil não pôde ser carregado agora."
              : profileName
                ? `Bem-vindo(a), ${profileName}.`
                : "Entrada confirmada. Você já pode seguir para o espaço docente.",
            profileName,
          });
        }
      } catch (error) {
        publish({ status: "error", message: authErrorMessage(error, mode) });
      }

      return state;
    },
  };
}
