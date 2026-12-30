import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";

import { config, proxy } from "./proxy";

function rootRequest(acceptLanguage?: string) {
  const headers = acceptLanguage ? { "accept-language": acceptLanguage } : undefined;
  return new NextRequest("https://kiokoto.com/?ref=abc", { headers });
}

describe("proxy", () => {
  it("redirects with 307 to the browser locale and keeps the query string", () => {
    const response = proxy(rootRequest("ja-JP,ja;q=0.9,en;q=0.8"));

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("https://kiokoto.com/ja?ref=abc");
  });

  it("falls back to /vi and varies the response on Accept-Language", () => {
    const response = proxy(rootRequest("fr-FR,de;q=0.8"));

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("https://kiokoto.com/vi?ref=abc");
    expect(response.headers.get("vary")).toBe("Accept-Language");
  });

  it("falls back to /vi when the browser sends no Accept-Language header", () => {
    const response = proxy(rootRequest());

    expect(response.headers.get("location")).toBe("https://kiokoto.com/vi?ref=abc");
  });

  it("runs on the site root and on locale pages only", () => {
    expect(config.matcher).toEqual(["/", "/(vi|ja|en)", "/(vi|ja|en)/:path*"]);
  });

  it("passes a locale page through with its path for <html lang> and canonical links (report #7)", () => {
    const response = proxy(new NextRequest("https://kiokoto.com/ja/levels/J5"));

    expect(response.status).toBe(200);
    expect(response.headers.get("location")).toBeNull();
    expect(response.headers.get("x-middleware-request-x-kiokoto-pathname")).toBe("/ja/levels/J5");
  });
});

describe("proxy: old lesson addresses (report #6)", () => {
  it("permanently redirects an old week 1 slug, keeping locale, level and query", () => {
    for (const [from, to] of [
      ["https://kiokoto.com/vi/levels/J5/lessons/j5-03-email-writing", "https://kiokoto.com/vi/levels/J5/lessons/j5-w01-l03"],
      ["https://kiokoto.com/en/levels/J1%2B/lessons/j1plus-05-numbers-data?from=mail", "https://kiokoto.com/en/levels/J1%2B/lessons/j1plus-w01-l05?from=mail"],
      ["https://kiokoto.com/ja/levels/j2/lessons/j2-01-greetings-intro", "https://kiokoto.com/ja/levels/j2/lessons/j2-w01-l01"]
    ]) {
      const response = proxy(new NextRequest(from));
      expect(response.status, from).toBe(308);
      expect(response.headers.get("location"), from).toBe(to);
    }
  });

  it("passes current and unknown lesson slugs through", () => {
    for (const path of ["/vi/levels/J5/lessons/j5-w01-l03", "/vi/levels/J5/lessons/j5-03-numbers-data", "/vi/levels/J5/lessons/j5-03-email-writing/extra"]) {
      const response = proxy(new NextRequest(`https://kiokoto.com${path}`));
      expect(response.status, path).toBe(200);
      expect(response.headers.get("location"), path).toBeNull();
    }
  });
});
