// @vitest-environment jsdom

import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { apiFetchMock, routerMock } = vi.hoisted(() => ({
  apiFetchMock: vi.fn(),
  routerMock: { push: vi.fn(), replace: vi.fn() }
}));

vi.mock("next/navigation", () => ({ useRouter: () => routerMock }));
vi.mock("../../../../lib/go-auth-provider", () => ({
  useGoAuth: () => ({ userId: "11111111-1111-4111-8111-111111111111" })
}));
vi.mock("../../../../lib/learner-api", () => ({
  learnerApiFetch: (...args: unknown[]) => apiFetchMock(...args)
}));
vi.mock("../../../../components/reading-assist/annotated-japanese-text", () => ({
  AnnotatedJapaneseText: ({ text }: { text: string }) => <span>{text}</span>
}));

import enMessages from "../../../../messages/en.json";
import jaMessages from "../../../../messages/ja.json";
import viMessages from "../../../../messages/vi.json";
import { ExamCard, QuizClient, QuizModeSelector, type Template } from "./quiz-client";

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function template(overrides: Partial<Template>): Template {
  return {
    createdAt: "2026-10-08T00:00:00.000Z",
    description: "",
    id: "t",
    level: "BJT-J5",
    sectionCount: 9,
    sessionCount: 0,
    timeLimitSeconds: 2700,
    titleJa: null,
    title: "",
    titleVi: "",
    type: "mock",
    ...overrides
  };
}

const TEMPLATES = [
  template({ id: "j1-short", level: "BJT-J1", titleVi: "Đề luyện BJT chuẩn BJT-J1", title: "Đề luyện BJT chuẩn BJT-J1" }),
  template({ id: "j5-full", level: "J5", type: "practice", timeLimitSeconds: 6300, titleVi: "Đề luyện BJT J5 — Cơ bản", title: "Đề luyện BJT J5 — Cơ bản" }),
  template({ id: "j5-short", level: "BJT-J5", titleVi: "Đề luyện BJT chuẩn BJT-J5", title: "Đề luyện BJT chuẩn BJT-J5" }),
  template({ id: "j3-short", level: "BJT-J3", titleVi: "Đề luyện BJT chuẩn BJT-J3", title: "Đề luyện BJT chuẩn BJT-J3" })
];

let root: Root | null = null;
let host: HTMLDivElement | null = null;

beforeEach(() => {
  apiFetchMock.mockReset();
});

afterEach(() => {
  if (root) act(() => root?.unmount());
  root = null;
  host?.remove();
  host = null;
});

async function renderHub(history: unknown[], templates: Template[] = TEMPLATES) {
  apiFetchMock.mockImplementation(async (path: string) => {
    if (path.startsWith("/api/quiz/templates")) return new Response(JSON.stringify(templates), { status: 200 });
    if (path.startsWith("/api/quiz/official-simulation/status")) {
      return new Response(
        JSON.stringify({ availableTemplates: 3, enabled: true, entitled: false, entitlementKey: "k", featureFlag: "f", planSlug: "free" }),
        { status: 200 }
      );
    }
    if (path.startsWith("/api/quiz/session/history")) return new Response(JSON.stringify(history), { status: 200 });
    if (path.startsWith("/api/quiz/session/active")) return new Response(JSON.stringify({ session: null }), { status: 200 });
    return new Response(JSON.stringify({}), { status: 200 });
  });
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  await act(async () => {
    root!.render(<QuizClient labels={viMessages.quiz} locale="vi" />);
  });
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  return host;
}

describe("Quiz hub report fixes (WEB-468)", () => {
  it("names each level's short and full test without repeating BJT (report #87)", () => {
    const short = renderToStaticMarkup(
      <ExamCard labels={viMessages.quiz} locale="vi" onStart={() => undefined} submitting={false} template={TEMPLATES[2]!} userId="u" />
    );
    const full = renderToStaticMarkup(
      <ExamCard labels={viMessages.quiz} locale="vi" onStart={() => undefined} submitting={false} template={TEMPLATES[1]!} userId="u" />
    );
    expect(short).toContain("Đề luyện BJT chuẩn J5");
    expect(short).toContain("Đề ngắn");
    expect(full).toContain("Đề đầy đủ");
    expect(short).not.toContain(">Luyện tập<");
  });

  it("marks the locked simulation as part of a paid plan (report #89)", () => {
    const html = renderToStaticMarkup(
      <QuizModeSelector labels={viMessages.quiz} mode="practice" officialLocked onChange={() => undefined} />
    );
    expect(html).toContain("Gói trả phí");
  });

  it("lists tests from J5 up (report #91) and shows the 80 / 0–800 facts once (report #92)", async () => {
    const page = await renderHub([]);
    const titles = [...page.querySelectorAll("form h3")].map((h) => h.textContent);
    expect(titles).toEqual([
      "Đề luyện BJT chuẩn J5",
      "Đề luyện BJT J5 — Cơ bản",
      "Đề luyện BJT chuẩn J3",
      "Đề luyện BJT chuẩn J1"
    ]);
    const statValues = [...page.querySelectorAll("p, span, dd, strong")]
      .filter((el) => el.children.length === 0)
      .map((el) => el.textContent?.trim());
    expect(statValues.filter((text) => text === "0–800")).toHaveLength(1);
    expect(statValues.filter((text) => text === "80")).toHaveLength(1);
  });

  it("shows history dates the Vietnamese way and hides unfinished sessions (reports #94, #95)", async () => {
    const page = await renderHub([
      { id: "open", completedAt: null, totalQuestions: 34, correctCount: 0, estimatedScore: null, estimatedBjtBand: null, testTitleVi: "Đề luyện BJT chuẩn BJT-J5", testTitleJa: null, testLevel: "BJT-J5", testType: "mock" },
      { id: "done", completedAt: "2026-11-24T05:00:00.000Z", totalQuestions: 25, correctCount: 12, estimatedScore: 384, estimatedBjtBand: "J4", testTitleVi: "Đề luyện BJT chuẩn BJT-J5", testTitleJa: null, testLevel: "BJT-J5", testType: "mock" }
    ]);
    const historyHeading = [...page.querySelectorAll("h3")].find((h) => h.textContent === "Lịch sử luyện tập");
    const history = historyHeading?.closest("section");
    expect(history?.textContent).toContain("24/11/2026");
    expect(history?.textContent).not.toContain("11/24/2026");
    expect(history?.textContent).not.toContain("—");
  });

  it("uses plain Vietnamese for score and timing words (report #93)", () => {
    const text = JSON.stringify(viMessages.quiz);
    expect(text).not.toMatch(/\b(scale|timed|review|template)\b/u);
  });

  it("labels the document reading part with its Japanese name like the others (report #97)", () => {
    expect(viMessages.quiz.sectionNameLabels.LR_DOCUMENT).toContain("聴読解");
    expect(enMessages.quiz.sectionNameLabels.LR_DOCUMENT).toContain("Listening and reading");
    expect(jaMessages.quiz.sectionNameLabels.LR_DOCUMENT).toContain("聴読解");
  });
});

async function renderCompletedSession(estimatedScore: number | null, estimatedBjtBand: string | null) {
  const session = {
    id: "qa-result", status: "completed", testType: estimatedScore == null ? "practice" : "official",
    correctCount: 6, totalQuestions: 21, estimatedScore, estimatedBjtBand
  };
  apiFetchMock.mockImplementation(async (path: string) => {
    if (path.startsWith("/api/quiz/session/active")) return Response.json({ session });
    if (path.startsWith("/api/quiz/session/qa-result/question")) return Response.json({ session });
    if (path.includes("/results/breakdown")) return Response.json({ breakdown: [] });
    if (path.startsWith("/api/quiz/templates") || path.startsWith("/api/quiz/session/history")) return Response.json([]);
    return Response.json({});
  });
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  await act(async () => { root!.render(<QuizClient labels={viMessages.quiz} locale="vi" focusMode />); });
  return host;
}

describe("BJT score presentation (WEB-643)", () => {
  it("does not advertise an estimated score or band on an unscored result", async () => {
    const page = await renderCompletedSession(null, null);
    expect(page.textContent).toContain("6 / 21");
    expect(page.textContent, "unscored practice must not show empty BJT metrics").not.toContain("/ 800");
    expect(page.textContent).not.toContain(viMessages.quiz.bandLabel);
    expect(page.textContent).not.toContain(viMessages.quiz.estimatedScoreCaveat);
    expect(page.querySelector("h1")?.textContent).toBe("Kết quả luyện tập");
  });

  it("retains a real zero score, the band and the unofficial score caveat", async () => {
    const page = await renderCompletedSession(0, "J5");
    expect(page.textContent).toContain("/ 800");
    expect(page.textContent).toContain(viMessages.quiz.bandLabel);
    expect(page.textContent).toContain(viMessages.quiz.estimatedScoreCaveat);
  });
});

describe("shared legacy practice (WEB-644)", () => {
  it("shows shared short practice once and keeps level filters specific", async () => {
    const page = await renderHub([], [
      template({ id: "old-j1", slug: "bjt-production-bjt-j1", level: "BJT-J1" }),
      template({ id: "old-j3", slug: "bjt-production-bjt-j3", level: "BJT-J3" }),
      template({ id: "old-j2", slug: "bjt-production-bjt-j2", level: "BJT-J2" }),
      template({ id: "old-j1plus", slug: "bjt-production-bjt-j1plus", level: "BJT-J1+" }),
      template({ id: "short-j5", slug: "bjt-production-bjt-j5", level: "BJT-J5", titleVi: "J5 short" }),
      template({ id: "short-j4", slug: "bjt-production-bjt-j4", level: "BJT-J4", titleVi: "J4 short" }),
      template({ id: "fresh-j5", slug: "bjt-j5-practice-v3", type: "practice", level: "J5", titleVi: "Đề luyện BJT J5 — Cơ bản", timeLimitSeconds: 6300 })
    ]);
    const titles = () => [...page.querySelectorAll("form h3")].map((heading) => heading.textContent);
    expect(titles(), "WEB646 distinct J5 and J4 short forms must not be deduplicated").toEqual([
      "J5 short", "Đề luyện BJT J5 — Cơ bản", "J4 short", "Bài luyện chung từ đề cũ"
    ]);
    const j5 = [...page.querySelectorAll("button")].find(button => button.textContent === "J5");
    expect(j5).toBeDefined();
    await act(async () => { j5!.click(); });
    expect(titles()).toEqual(["J5 short", "Đề luyện BJT J5 — Cơ bản"]);
    expect(page.querySelector('a[href="/vi/quiz/print/short-j5"]')).not.toBeNull();
    const j4 = [...page.querySelectorAll("button")].find(button => button.textContent === "J4");
    expect(j4).toBeDefined();
    await act(async () => { j4!.click(); });
    expect(titles()).toEqual(["J4 short"]);
    expect(page.querySelector('a[href="/vi/quiz/print/short-j4"]')).not.toBeNull();
  });
});
