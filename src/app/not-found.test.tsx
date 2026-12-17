import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import NotFound, { metadata } from "./not-found";

describe("not-found page", () => {
  const html = renderToStaticMarkup(<NotFound />);

  it("says the page was not found in a heading and one explanatory sentence", () => {
    expect(html).toMatch(/<h1[^>]*>Page not found<\/h1>/);
    expect(html.match(/<p[^>]*>[\s\S]*?<\/p>/g)).toHaveLength(1);
  });

  it("offers a button-styled link back to the home page", () => {
    const home = html.match(/<a[^>]*href="\/"[^>]*>[^<]*<\/a>/g) ?? [];

    expect(home).toHaveLength(1);
    expect(home[0]).toContain(">Back to home<");
    expect(home[0]).toContain("inline-flex");
  });

  it("sets its own page title", () => {
    expect(metadata.title).toBe("Page not found");
  });
});
