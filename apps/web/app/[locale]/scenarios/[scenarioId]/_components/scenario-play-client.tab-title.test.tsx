// @vitest-environment jsdom

import React from "react";
import { createRoot } from "react-dom/client";
import { act } from "react";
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
  titleVi: "Email xin lỗi",
  titleJa: "お詫びメール",
  maxPoints: 15,
  difficulty: "beginner",
  steps: [
    {
      id: "33333333-3333-4333-8333-333333333333",
      stepOrder: 1,
      situationVi: "Chọn tiêu đề phù hợp.",
      situationJa: "適切な件名を選ぶ。",
      speakerName: null,
      speakerRole: null,
      choices: [
        {
          id: "44444444-4444-4444-8444-444444444444",
          choiceKey: "A",
          textVi: "Xin lỗi rõ ràng",
          textJa: "明確に謝罪する"
        },
        {
          id: "55555555-5555-4555-8555-555555555555",
          choiceKey: "B",
          textVi: "Tiêu đề chung chung",
          textJa: "一般的な件名"
        }
      ]
    }
  ]
};

async function mount(locale = "vi") {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(<ScenarioPlayClient locale={locale} scenarioId={scenario.id} copy={{ loadError: "load error", answerError: "answer error", completeError: "complete error", notFound: "not found", score: "{total}/{max} điểm", replay: "replay", back: "back", step: "step {current}/{total}", stepLabel: "Bước {step}:", optimal: "optimal", optimalAnswer: "optimal", suboptimalAnswer: "suboptimal", points: "points", showResult: "show result", continue: "continue", retry: "retry" }} />);
  });
  return { container, root };
}

afterEach(() => {
  document.body.innerHTML = "";
  api.fetch.mockReset();
  vi.restoreAllMocks();
});

describe("scenario play tab title", () => {
  it("#8 #149 names the browser tab after the scenario once it loads", async () => {
    document.title = "Kiokoto";
    api.fetch.mockResolvedValueOnce(new Response(JSON.stringify(scenario), { status: 200 }));
    const { root } = await mount("vi");
    await act(async () => {
      await Promise.resolve();
    });
    expect(document.title).toBe("Email xin lỗi — Kiokoto");
    await act(async () => root.unmount());
  });
});
