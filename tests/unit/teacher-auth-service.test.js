import { describe, expect, it, vi } from "vitest";
import {
  AuthConfigurationError,
  authErrorMessage,
  createTeacherAuthService,
} from "../../src/services/auth/teacher-auth-service.js";

function mockSupabase() {
  const query = {
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    maybeSingle: vi.fn().mockResolvedValue({
      data: { id: "teacher-1", display_name: "Ana" },
      error: null,
    }),
  };
  const client = {
    auth: {
      signInWithPassword: vi.fn().mockResolvedValue({
        data: { user: { id: "teacher-1" }, session: { access_token: "local" } },
        error: null,
      }),
      signUp: vi.fn().mockResolvedValue({
        data: { user: { id: "teacher-1" }, session: null },
        error: null,
      }),
      getSession: vi
        .fn()
        .mockResolvedValue({ data: { session: null }, error: null }),
      signOut: vi.fn().mockResolvedValue({ error: null }),
      onAuthStateChange: vi.fn(() => ({
        data: { subscription: { unsubscribe: vi.fn() } },
      })),
    },
    from: vi.fn(() => query),
  };
  const clientFactory = vi.fn(() => client);
  return { client, clientFactory, query };
}

describe("teacher auth service", () => {
  it("stays safely unavailable when Supabase environment values are missing", async () => {
    const service = createTeacherAuthService({ url: "", anonKey: "" });

    expect(service.isConfigured()).toBe(false);
    await expect(service.getSession()).rejects.toBeInstanceOf(
      AuthConfigurationError,
    );
    expect(service.onAuthStateChange(vi.fn())).toBeTypeOf("function");
  });

  it("creates a PKCE client with only the provided public project values", async () => {
    const { clientFactory } = mockSupabase();
    const service = createTeacherAuthService({
      url: "https://pantanal.example.supabase.co",
      anonKey: "public-anon-key",
      clientFactory,
    });

    expect(service.isConfigured()).toBe(true);
    expect(clientFactory).toHaveBeenCalledWith(
      "https://pantanal.example.supabase.co",
      "public-anon-key",
      expect.objectContaining({
        auth: expect.objectContaining({
          flowType: "pkce",
          persistSession: true,
          detectSessionInUrl: true,
        }),
      }),
    );
  });

  it("signs in and reads only the matching teacher profile", async () => {
    const { clientFactory, client, query } = mockSupabase();
    const service = createTeacherAuthService({
      url: "https://pantanal.example.supabase.co",
      anonKey: "public-anon-key",
      clientFactory,
    });

    const result = await service.signIn({
      email: " ana@example.com ",
      password: "password",
    });

    expect(client.auth.signInWithPassword).toHaveBeenCalledWith({
      email: "ana@example.com",
      password: "password",
    });
    expect(client.from).toHaveBeenCalledWith("teacher_profiles");
    expect(query.eq).toHaveBeenCalledWith("id", "teacher-1");
    expect(result.profile.display_name).toBe("Ana");
    expect(result.profileError).toBeNull();
  });

  it("sends the docente display name as signup metadata", async () => {
    const { clientFactory, client } = mockSupabase();
    const service = createTeacherAuthService({
      url: "https://pantanal.example.supabase.co",
      anonKey: "public-anon-key",
      clientFactory,
    });

    await service.signUp({
      displayName: " Ana ",
      email: " ana@example.com ",
      password: "password",
    });

    const payload = client.auth.signUp.mock.calls[0][0];
    expect(payload.email).toBe("ana@example.com");
    expect(payload.options.data).toEqual({ display_name: "Ana" });
    expect(payload.options.emailRedirectTo).toBeUndefined();
  });

  it("returns friendly errors without exposing provider details", () => {
    expect(
      authErrorMessage({
        code: "invalid_credentials",
        message: "secret detail",
      }),
    ).toContain("E-mail ou senha não conferem");
    expect(authErrorMessage({ message: "secret detail" }, "signup")).toContain(
      "Não foi possível criar sua conta",
    );
    expect(authErrorMessage(new AuthConfigurationError())).toContain(
      "não está conectado",
    );
  });
});
