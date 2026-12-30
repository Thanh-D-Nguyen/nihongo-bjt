// @vitest-environment jsdom

import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

const api = vi.hoisted(() => ({ fetch: vi.fn() }));
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
vi.mock("../../../../../lib/go-auth-provider", () => ({
  useGoAuth: () => ({ userId: "11111111-1111-4111-8111-111111111111" })
}));
vi.mock("../../../../../lib/learner-api", () => ({ learnerApiFetch: api.fetch }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

import { ScenarioPlayClient } from "./scenario-play-client";

const scenario = {
  id: "22222222-2222-4222-8222-222222222222",
  titleVi: "Email xin lỗi đến muộn họp",
  titleJa: "会議遅刻のお詫びメール",
  maxPoints: 10,
  difficulty: "beginner",
  steps: [
    {
      id: "33333333-3333-4333-8333-333333333333",
      stepOrder: 1,
      situationVi: "Bạn đến muộn cuộc họp. Chọn câu mở đầu email.",
      situationJa: "会議に遅れました。メールの書き出しを選びます。",
      speakerName: null,
      speakerRole: null,
      choices: [
        { id: "44444444-4444-4444-8444-444444444444", choiceKey: "A", textVi: "Thành thật xin lỗi vì đã đến muộn.", textJa: "遅刻してしまい、申し訳ございません。" },
        { id: "55555555-5555-4555-8555-555555555555", choiceKey: "B", textVi: "Xin chào, hôm nay trời đẹp.", textJa: "こんにちは、今日はいい天気ですね。" },
        { id: "66666666-6666-4666-8666-666666666666", choiceKey: "C", textVi: "Chỉ có tiếng Việt", textJa: null }
      ]
    }
  ]
};

const copy = { loadError: "load error", answerError: "answer error", completeError: "complete error", notFound: "not found", score: "{total}/{max}", replay: "replay", back: "back", step: "step {current}/{total}", stepLabel: "Bước {step}:", optimal: "optimal", optimalAnswer: "optimal", suboptimalAnswer: "suboptimal", points: "points", showResult: "show result", continue: "continue", retry: "retry" };

async function mount(locale: string) {
  api.fetch.mockResolvedValueOnce(new Response(JSON.stringify(scenario), { status: 200 }));
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(<ScenarioPlayClient locale={locale} scenarioId={scenario.id} copy={copy} />);
  });
  const choices = () => [...container.querySelectorAll<HTMLButtonElement>("button[data-choice-key]")];
  return { container, root, choices };
}

afterEach(() => {
  document.body.innerHTML = "";
  api.fetch.mockReset();
  vi.restoreAllMocks();
});

describe("scenario choices hide the Vietnamese meaning until answered (report #98)", () => {
  it("shows only the Japanese text of each choice before the learner answers", async () => {
    const { root, choices } = await mount("vi");
    const [a, b, c] = choices();
    expect(a?.textContent).toContain("遅刻してしまい、申し訳ございません。");
    expect(a?.textContent).not.toContain("Thành thật xin lỗi");
    expect(b?.textContent).not.toContain("Xin chào");
    expect(c?.textContent, "a choice with no Japanese text still shows its Vietnamese text").toContain("Chỉ có tiếng Việt");
    act(() => root.unmount());
  });

  it("reveals the Vietnamese meaning under every choice once the answer is graded", async () => {
    const { root, choices } = await mount("vi");
    api.fetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ choiceKey: "A", isOptimal: true, pointsAwarded: 10, feedbackVi: "Tốt" }), { status: 200 })
    );
    await act(async () => {
      choices()[0]?.click();
    });
    const [a, b] = choices();
    expect(a?.textContent).toContain("遅刻してしまい、申し訳ございません。");
    expect(a?.textContent).toContain("Thành thật xin lỗi vì đã đến muộn.");
    expect(b?.textContent).toContain("Xin chào, hôm nay trời đẹp.");
    act(() => root.unmount());
  });

  it("keeps the ja locale on the Japanese text only", async () => {
    const { root, choices } = await mount("ja");
    expect(choices()[0]?.textContent).toContain("遅刻してしまい、申し訳ございません。");
    expect(choices()[0]?.textContent).not.toContain("Thành thật");
    act(() => root.unmount());
  });
});
