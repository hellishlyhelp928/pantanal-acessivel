import { describe, expect, it, vi } from "vitest";
import { createTeacherAuthController } from "../../src/pages/educators/teacher-auth-controller.js";

const credentials = {
  displayName: "Ana",
  email: "ana@example.com",
  password: "pantanal123",
  confirmPassword: "pantanal123",
};

describe("teacher auth form state", () => {
  it("announces loading and then signup confirmation when email confirmation is required", async () => {
    let finishSignup;
    const auth = {
      isConfigured: () => true,
      signUp: vi.fn(
        () =>
          new Promise((resolve) => {
            finishSignup = resolve;
          }),
      ),
    };
    const controller = createTeacherAuthController({ mode: "signup", auth });
    const states = [];
    const unsubscribe = controller.subscribe((state) =>
      states.push(state.status),
    );

    const pending = controller.submit(credentials);
    expect(controller.getState()).toMatchObject({
      status: "loading",
      message: "Criando sua conta…",
    });
    finishSignup({ user: { id: "teacher-1" }, session: null });
    await pending;

    expect(controller.getState()).toMatchObject({
      status: "success",
      message: expect.stringContaining("Confira seu e-mail"),
    });
    expect(states).toEqual(["idle", "loading", "success"]);
    unsubscribe();
  });

  it("handles successful sign in with a profile name", async () => {
    const auth = {
      isConfigured: () => true,
      signIn: vi.fn().mockResolvedValue({
        profile: { display_name: "Ana" },
        profileError: null,
      }),
    };
    const controller = createTeacherAuthController({ mode: "signin", auth });

    await controller.submit(credentials);

    expect(controller.getState()).toMatchObject({
      status: "success",
      message: "Bem-vindo(a), Ana.",
      profileName: "Ana",
    });
  });

  it("shows useful errors and does not call Supabase for invalid signup fields", async () => {
    const auth = { isConfigured: () => true, signUp: vi.fn() };
    const controller = createTeacherAuthController({ mode: "signup", auth });

    await controller.submit({ ...credentials, confirmPassword: "different" });

    expect(controller.getState()).toMatchObject({
      status: "error",
      message: "As senhas não são iguais.",
    });
    expect(auth.signUp).not.toHaveBeenCalled();
  });

  it("returns to idle when the user edits after an error", async () => {
    const auth = {
      isConfigured: () => true,
      signIn: vi.fn().mockRejectedValue({ code: "invalid_credentials" }),
    };
    const controller = createTeacherAuthController({ mode: "signin", auth });

    await controller.submit(credentials);
    expect(controller.getState().status).toBe("error");
    controller.reset();
    expect(controller.getState()).toEqual({
      status: "idle",
      message: "",
      profileName: "",
    });
  });

  it("does not attempt a network request before Supabase is configured", async () => {
    const auth = { isConfigured: () => false, signIn: vi.fn() };
    const controller = createTeacherAuthController({ mode: "signin", auth });

    await controller.submit(credentials);

    expect(controller.getState().status).toBe("error");
    expect(controller.getState().message).toContain(
      "não está conectado ao Supabase",
    );
    expect(auth.signIn).not.toHaveBeenCalled();
  });
});
