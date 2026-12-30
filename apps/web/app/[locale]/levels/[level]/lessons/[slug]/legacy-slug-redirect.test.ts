import { beforeEach, describe, expect, it, vi } from "vitest";

// The real permanentRedirect throws to stop rendering; recording the call is enough here.
// proxy.ts answers old addresses with an HTTP 308 before the page streams; the
// page keeps the same mapping as a second line.
const redirect = vi.hoisted(() => vi.fn((url: string) => url));
const temporaryRedirect = vi.hoisted(() => vi.fn((url: string) => url));
vi.mock("next/navigation", () => ({ permanentRedirect: redirect, redirect: temporaryRedirect }));
vi.mock("./_components/lesson-detail-client", () => ({ LessonDetailClient: () => null }));

import LessonDetailPage from "./page";

const open = (slug: string, level = "J5", locale: string = "vi") =>
  LessonDetailPage({ params: Promise.resolve({ level, slug, locale: locale as "vi" }) });

beforeEach(() => {
  redirect.mockClear();
  temporaryRedirect.mockClear();
});

describe("lesson page keeps old lesson addresses working (report #6)", () => {
  it("permanently redirects each old slug to its week 1 lesson", async () => {
    const cases: Array<[string, string, string]> = [
      ["J5", "j5-01-greetings-intro", "/vi/levels/J5/lessons/j5-w01-l01"],
      ["J5", "j5-03-email-writing", "/vi/levels/J5/lessons/j5-w01-l03"],
      ["J1+", "j1plus-05-numbers-data", "/vi/levels/J1+/lessons/j1plus-w01-l05"],
      ["j2", "j2-04-meeting-discussion", "/vi/levels/j2/lessons/j2-w01-l04"]
    ];
    for (const [level, slug] of cases) {
      await open(slug, level);
    }
    await open("j4-02-office-daily", "J4", "ja");
    cases.push(["J4", "j4-02-office-daily", "/ja/levels/J4/lessons/j4-w01-l02"]);
    expect(temporaryRedirect, "the move is permanent").not.toHaveBeenCalled();
    expect(redirect.mock.calls.map(([url]) => url), "old slugs redirect to their new address").toEqual(cases.map(([, , target]) => target));
  });

  it("leaves current and unknown slugs alone", async () => {
    for (const slug of ["j5-w01-l03", "j5-w02-l01", "j5-03-numbers-data", "j6-01-greetings-intro", "j5-01-greetings-intro-x"]) {
      await open(slug);
    }
    expect(redirect).not.toHaveBeenCalled();
  });

  it("only redirects for a locale the site serves", async () => {
    for (const locale of ["//evil.example", "fr"]) {
      await open("j5-03-email-writing", "J5", locale);
    }
    expect(redirect, "no redirect outside vi/ja/en").not.toHaveBeenCalled();
  });
});
