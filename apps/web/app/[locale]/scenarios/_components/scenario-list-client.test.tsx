// @vitest-environment jsdom

import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  fetch: vi.fn(),
  push: vi.fn(),
  userId: "learner-1",
}));
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
vi.mock("../../../../lib/go-auth-provider", () => ({
  useGoAuth: () => ({ userId: state.userId }),
}));
vi.mock("../../../../lib/learner-api", () => ({ learnerApiFetch: state.fetch }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: state.push }) }));

import enMessages from "../../../../messages/en.json";
import jaMessages from "../../../../messages/ja.json";
import viMessages from "../../../../messages/vi.json";
import { ScenarioListClient } from "./scenario-list-client";

const scenarios = [{
  id: "scenario-1",
  slug: "email-late-meeting",
  titleVi: "Email xin lỗi",
  titleJa: "お詫びメール",
  descriptionVi: "Mô tả",
  difficulty: "beginner",
  category: "email",
  iconEmoji: "📧",
  estimatedMin: 3,
  _count: { steps: 3, attempts: 2 },
}];

const copy = {
  title: "Business scenarios",
  description: "Practice Japanese workplace communication.",
  difficulty: { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" },
  categories: { email: "Email", shopping: "Shopping" },
  duration: "{count} min",
  steps: "{count} steps",
  attempts: "{count} attempts",
  empty: "No scenarios yet.",
  loadError: "Could not load scenarios.",
  retry: "Retry",
};

async function mount(locale = "en") {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(<ScenarioListClient locale={locale} copy={copy} />);
  });
  return { container, root };
}

afterEach(() => {
  document.body.innerHTML = "";
  state.fetch.mockReset();
  state.push.mockReset();
  state.userId = "learner-1";
});

describe("scenario list", () => {
  it("groups scenarios by category while preserving navigation and unknown categories", async () => {
    state.fetch.mockResolvedValueOnce(new Response(JSON.stringify([
      scenarios[0],
      { ...scenarios[0], id: "shop-1", category: "shopping", titleJa: "買い物" },
      { ...scenarios[0], id: "email-2", titleJa: "メール２" },
      { ...scenarios[0], id: "other-1", category: "future_category", titleJa: "未来" },
    ]), { status: 200 }));
    const { container, root } = await mount("ja");
    const sections = [...container.querySelectorAll("section")];
    expect(sections.map((section) => section.querySelector("h2")?.textContent)).toEqual(["Email", "Shopping", "future category"]);
    expect(sections[0]?.querySelectorAll("button")).toHaveLength(2);
    expect(sections[1]?.textContent).toContain("買い物");
    await act(async () => sections[1]?.querySelector("button")?.click());
    expect(state.push).toHaveBeenCalledWith("/ja/scenarios/shop-1");
    act(() => root.unmount());
  });

  it("shows localized scenario data and navigates to the selected detail", async () => {
    state.fetch.mockResolvedValueOnce(new Response(JSON.stringify(scenarios), { status: 200 }));
    const { container, root } = await mount("en");

    expect(container.textContent).toContain("お詫びメール");
    expect(container.textContent).toContain("Beginner");
    expect(container.textContent).not.toContain("Mô tả");
    await act(async () => container.querySelector<HTMLButtonElement>("section button")?.click());
    expect(state.push).toHaveBeenCalledWith("/en/scenarios/scenario-1");

    act(() => root.unmount());
  });

  it("shows a retryable error instead of treating an API failure as an empty list", async () => {
    state.fetch
      .mockResolvedValueOnce(new Response(JSON.stringify({ error: "unavailable" }), { status: 503 }))
      .mockResolvedValueOnce(new Response("[]", { status: 200 }));
    const { container, root } = await mount();

    expect(container.querySelector('[role="alert"]')?.textContent).toContain(copy.loadError);
    expect(container.textContent).not.toContain(copy.empty);
    await act(async () => container.querySelector("button")?.click());
    expect(state.fetch).toHaveBeenCalledTimes(2);
    expect(container.textContent).toContain(copy.empty);

    act(() => root.unmount());
  });

  it("does not request protected data before a learner session is available", async () => {
    state.userId = null as unknown as string;
    const { container, root } = await mount();
    expect(state.fetch).not.toHaveBeenCalled();
    act(() => root.unmount());
    container.remove();
  });

  it("renders WCAG AA contrast tokens on beginner, intermediate, advanced badges and load-error retry controls", async () => {
    state.fetch.mockResolvedValueOnce(
      new Response(
        JSON.stringify([
          { ...scenarios[0], id: "s-beg", difficulty: "beginner" },
          { ...scenarios[0], id: "s-int", difficulty: "intermediate" },
          { ...scenarios[0], id: "s-adv", difficulty: "advanced" },
        ]),
        { status: 200 },
      ),
    );
    const { container, root } = await mount("en");
    const badges = [...container.querySelectorAll("span.rounded-full")];
    expect(badges).toHaveLength(3);
    expect(badges[0]?.className, "beginner badge must use WCAG AA matcha tokens").toContain("bg-matcha-soft");
    expect(badges[0]?.className).toContain("text-matcha-strong");
    expect(badges[0]?.className).toContain("dark:text-matcha");
    expect(badges[1]?.className, "intermediate badge must use WCAG AA amber tokens").toContain("bg-amber-soft");
    expect(badges[1]?.className).toContain("text-amber-strong");
    expect(badges[1]?.className).not.toContain("--color-gold");
    expect(badges[2]?.className, "advanced badge must use WCAG AA sakura tokens").toContain("bg-sakura-soft");
    expect(badges[2]?.className).toContain("text-sakura-strong");
    act(() => root.unmount());

    state.fetch.mockResolvedValueOnce(new Response(JSON.stringify({ error: "down" }), { status: 503 }));
    const errMount = await mount("en");
    const alert = errMount.container.querySelector('[role="alert"]');
    expect(alert?.querySelector("p")?.className, "load error message must use text-sakura-strong").toContain("text-sakura-strong");
    const retryBtn = alert?.querySelector("button");
    expect(retryBtn?.className, "retry button must declare explicit text-ink and surface/border tokens").toContain("text-ink");
    expect(retryBtn?.className).toContain("bg-surface");
    expect(retryBtn?.className).toContain("border-border");
    act(() => errMount.root.unmount());
  });

  it("renders StudyTrackTabs with Tình huống giao tiếp active and navigation links to /levels and /news", async () => {
    state.fetch.mockResolvedValueOnce(new Response(JSON.stringify(scenarios), { status: 200 }));
    const { container, root } = await mount("vi");

    const levelsTab = container.querySelector<HTMLAnchorElement>('a[href="/vi/levels"]');
    const scenariosTab = container.querySelector<HTMLAnchorElement>('a[href="/vi/scenarios"]');
    const readingTab = container.querySelector<HTMLAnchorElement>('a[href="/vi/news"]');

    expect(levelsTab, "/scenarios must render StudyTrackTabs with link to /vi/levels").not.toBeNull();
    expect(scenariosTab, "/scenarios must render active StudyTrackTabs link to /vi/scenarios").not.toBeNull();
    expect(readingTab, "/scenarios must render StudyTrackTabs with link to /vi/news").not.toBeNull();
    expect(scenariosTab!.getAttribute("aria-current")).toBe("page");
    expect(levelsTab!.getAttribute("aria-current")).toBeNull();
    expect(readingTab!.getAttribute("aria-current")).toBeNull();
    expect(levelsTab!.textContent?.trim()).toBe("Lộ trình BJT");
    expect(scenariosTab!.textContent?.trim()).toBe("Tình huống giao tiếp");
    expect(readingTab!.textContent?.trim()).toBe("Đọc NHK");

    act(() => root.unmount());
  });

  it("pluralizes step and play counts accurately for 1 vs many across en, vi, and ja", async () => {
    const pair = [
      { ...scenarios[0], id: "one-step", _count: { steps: 1, attempts: 1 } },
      { ...scenarios[0], id: "many-steps", _count: { steps: 3, attempts: 2 } }
    ];

    const locales = [
      {
        locale: "en",
        copy: enMessages.scenarios.list,
        mustContain: ["📋 1 step", "🎮 1 play", "📋 3 steps", "🎮 2 plays"],
        mustNotContain: ["1 steps", "1 plays"]
      },
      {
        locale: "vi",
        copy: viMessages.scenarios.list,
        mustContain: ["📋 1 bước", "🎮 1 lượt chơi", "📋 3 bước", "🎮 2 lượt chơi"],
        mustNotContain: []
      },
      {
        locale: "ja",
        copy: jaMessages.scenarios.list,
        mustContain: ["📋 1ステップ", "🎮 1回プレイ", "📋 3ステップ", "🎮 2回プレイ"],
        mustNotContain: []
      }
    ] as const;

    for (const item of locales) {
      state.fetch.mockResolvedValueOnce(new Response(JSON.stringify(pair), { status: 200 }));
      const container = document.createElement("div");
      document.body.appendChild(container);
      const root = createRoot(container);
      await act(async () => {
        root.render(<ScenarioListClient locale={item.locale} copy={item.copy} />);
      });
      for (const expected of item.mustContain) {
        expect(container.textContent, `${item.locale} should render "${expected}"`).toContain(expected);
      }
      for (const forbidden of item.mustNotContain) {
        expect(container.textContent, `${item.locale} must not render "${forbidden}"`).not.toContain(forbidden);
      }
      act(() => root.unmount());
      container.remove();
    }
  });
});
