import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

async function renderSettingsPage(): Promise<string> {
  vi.resetModules();
  const { default: SettingsPage } = await import("./page");
  return renderToStaticMarkup(<SettingsPage />);
}

describe("settings page", () => {
  it("shows the Vercel environment in a badge and the 7-character commit", async () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("VERCEL_GIT_COMMIT_SHA", "1ed958e71a5f30f19f17aac0f3a1aebef895e864");

    const html = await renderSettingsPage();

    expect(html).toMatch(/data-slot="badge"[^>]*>preview</);
    expect(html).toMatch(/<code[^>]*>1ed958e<\/code>/);
    expect(html).not.toContain("1ed958e71a5f");
  });

  it("shows the local fallbacks when Vercel has not set the variables", async () => {
    vi.stubEnv("VERCEL_ENV", undefined);
    vi.stubEnv("VERCEL_GIT_COMMIT_SHA", undefined);

    const html = await renderSettingsPage();

    expect(html).toMatch(/data-slot="badge"[^>]*>development</);
    expect(html).toMatch(/<code[^>]*>local<\/code>/);
  });

  it("labels each value so it reads clearly", async () => {
    const html = await renderSettingsPage();

    expect(html).toContain(">Environment<");
    expect(html).toContain(">Commit<");
  });

  it("gives the page a heading for screen readers", async () => {
    const html = await renderSettingsPage();

    expect(html).toMatch(/<h1[^>]*>Settings<\/h1>/);
  });
});
