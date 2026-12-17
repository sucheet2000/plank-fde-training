import { describe, expect, it, vi } from "vitest";
import { getConfig } from "./config";

describe("getConfig", () => {
  it("reads the Vercel environment", () => {
    vi.stubEnv("VERCEL_ENV", "preview");

    expect(getConfig().env).toBe("preview");
  });

  it("shortens the Vercel commit SHA to 7 characters", () => {
    vi.stubEnv("VERCEL_GIT_COMMIT_SHA", "0cab5425e1f3a9d2b7c8e6f4a1b2c3d4e5f6a7b8");

    expect(getConfig().commit).toBe("0cab542");
  });

  it("falls back to development and local when the Vercel variables are missing", () => {
    vi.stubEnv("VERCEL_ENV", undefined);
    vi.stubEnv("VERCEL_GIT_COMMIT_SHA", undefined);

    expect(getConfig()).toEqual({ env: "development", commit: "local" });
  });

  it("falls back when the Vercel variables are empty", () => {
    vi.stubEnv("VERCEL_ENV", "");
    vi.stubEnv("VERCEL_GIT_COMMIT_SHA", "");

    expect(getConfig()).toEqual({ env: "development", commit: "local" });
  });
});

describe("env and commit exports", () => {
  it("are read from Vercel when the module loads", async () => {
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("VERCEL_GIT_COMMIT_SHA", "1ed958e71a5f30f19f17aac0f3a1aebef895e864");
    vi.resetModules();

    const { env, commit } = await import("./config");

    expect({ env, commit }).toEqual({ env: "production", commit: "1ed958e" });
  });

  it("fall back to development and local", async () => {
    vi.stubEnv("VERCEL_ENV", undefined);
    vi.stubEnv("VERCEL_GIT_COMMIT_SHA", undefined);
    vi.resetModules();

    const { env, commit } = await import("./config");

    expect({ env, commit }).toEqual({ env: "development", commit: "local" });
  });
});
