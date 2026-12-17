import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Home from "./page";

function render(): string {
  return renderToStaticMarkup(<Home />);
}

function linksTo(html: string, href: string): string[] {
  return html.match(new RegExp(`<a[^>]*href="${href}"[^>]*>[^<]*</a>`, "g")) ?? [];
}

describe("landing page", () => {
  it("has a header with the WorkBot name and a link to settings", () => {
    const header = render().match(/<header[\s\S]*<\/header>/)?.[0] ?? "";

    expect(header).toContain(">WorkBot<");
    expect(linksTo(header, "/settings")).toHaveLength(1);
  });

  it("explains that WorkBot is an enterprise AI workflow platform in one paragraph", () => {
    const paragraphs = render().match(/<p[^>]*>[\s\S]*?<\/p>/g) ?? [];

    expect(paragraphs).toHaveLength(1);
    expect(paragraphs[0]).toContain("enterprise AI workflow platform");
  });

  it("offers button-styled links to settings and to the health check", () => {
    const html = render();
    const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
    const settings = linksTo(main, "/settings");
    const health = linksTo(main, "/api/health");

    expect(settings).toHaveLength(1);
    expect(health).toHaveLength(1);
    expect(settings[0]).toContain("inline-flex");
    expect(health[0]).toContain("inline-flex");
  });

  it("gives the outline health button a visible border", () => {
    const health = linksTo(render(), "/api/health")[0] ?? "";

    expect(health).toContain("border-border");
    expect(health).not.toContain("border-transparent");
  });

  it("makes every link at least 44px tall on phones", () => {
    const html = render();
    const links = [...linksTo(html, "/settings"), ...linksTo(html, "/api/health")];

    expect(links).toHaveLength(3);
    for (const link of links) {
      expect(link).toMatch(/class="[^"]*(?<![:\w-])h-11[\s"]/);
    }
  });

  it("has exactly one main heading", () => {
    expect(render().match(/<h1[\s>]/g)).toHaveLength(1);
  });
});
