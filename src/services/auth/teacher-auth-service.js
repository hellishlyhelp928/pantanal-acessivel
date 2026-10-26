import { createClient } from "@supabase/supabase-js";

export class AuthConfigurationError extends Error {
  constructor() {
    super("A autenticação docente ainda não foi conectada ao Supabase.");
    this.name = "AuthConfigurationError";
  }
}

export function createTeacherAuthService({
  url,
  anonKey,
  clientFactory = createClient,
} = {}) {
  const configured = Boolean(url && anonKey);
  const client = configured
    ? clientFactory(url, anonKey, {
        auth: {
          autoRefreshToken: true,
          detectSessionInUrl: true,
          flowType: "pkce",
          persistSession: true,
          storageKey: "pantanal-acessivel.teacher-auth.v1",
        },
      })
    : null;

  function requireClient() {
    if (!client) throw new AuthConfigurationError();
    return client;
  }

  async function getTeacherProfile(userId) {
    const { data, error } = await requireClient()
      .from("teacher_profiles")
      .select("id, display_name, created_at")
      .eq("id", userId)
      .maybeSingle();

    if (error) throw error;
    return data;
  }

  return {
    isConfigured: () => configured,

    async signIn({ email, password }) {
      const { data, error } = await requireClient().auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) throw error;

      let profile = null;
      let profileError = null;
      try {
        profile = await getTeacherProfile(data.user.id);
      } catch (caught) {
        profileError = caught;
      }

      return { user: data.user, session: data.session, profile, profileError };
    },

    async signUp({ displayName, email, password }) {
      const { data, error } = await requireClient().auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { display_name: displayName.trim() },
          emailRedirectTo: globalThis.location?.origin,
        },
      });
      if (error) throw error;
      return data;
    },

    async getSession() {
      const { data, error } = await requireClient().auth.getSession();
      if (error) throw error;
      return data.session;
    },

    getTeacherProfile,

    async signOut() {
      const { error } = await requireClient().auth.signOut();
      if (error) throw error;
    },

    onAuthStateChange(listener) {
      if (!client) return () => {};
      const { data } = client.auth.onAuthStateChange(listener);
      return () => data.subscription.unsubscribe();
    },
  };
}

const environment = import.meta.env ?? {};

export const teacherAuthService = createTeacherAuthService({
  url: environment.VITE_SUPABASE_URL,
  anonKey: environment.VITE_SUPABASE_ANON_KEY,
});

export function authErrorMessage(error, mode = "signin") {
  if (error instanceof AuthConfigurationError) {
    return "O acesso docente ainda não está conectado. Tente novamente mais tarde.";
  }

  const code = `${error?.code ?? ""} ${error?.message ?? ""}`.toLowerCase();
  if (
    code.includes("invalid_login_credentials") ||
    code.includes("invalid_credentials")
  ) {
    return "E-mail ou senha não conferem. Confira os dados e tente novamente.";
  }
  if (code.includes("email_not_confirmed")) {
    return "Confirme seu e-mail antes de entrar.";
  }
  if (
    code.includes("user_already_exists") ||
    code.includes("already registered")
  ) {
    return "Já existe uma conta com esse e-mail. Entre ou use outro endereço.";
  }
  if (code.includes("password") && mode === "signup") {
    return "A senha não atende aos requisitos do serviço. Revise os dados e tente novamente.";
  }
  if (error?.status === 429) {
    return "Muitas tentativas em pouco tempo. Aguarde um pouco e tente novamente.";
  }

  return mode === "signup"
    ? "Não foi possível criar sua conta agora. Confira os dados e tente novamente."
    : "Não foi possível entrar agora. Confira os dados e tente novamente.";
}
