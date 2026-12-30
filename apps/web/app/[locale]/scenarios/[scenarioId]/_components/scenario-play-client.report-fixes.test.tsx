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

import viMessages from "../../../../../messages/vi.json";
import { ScenarioPlayClient } from "./scenario-play-client";

const scenario = {
  id: "22222222-2222-4222-8222-222222222222",
  titleVi: "Email xin lỗi đến muộn họp",
  titleJa: "会議遅刻のお詫びメール",
  difficulty: "beginner",
  steps: [
    {
      id: "step-1",
      stepOrder: 1,
      situationVi: "Chọn cách ghi người nhận.",
      situationJa: null,
      speakerName: null,
      speakerRole: null,
      choices: [
        { id: "c1", choiceKey: "A", textVi: "Gửi trưởng phòng Tanaka", textJa: "田中部長殿" },
        { id: "c2", choiceKey: "B", textVi: "Kính gửi trưởng phòng Tanaka", textJa: "田中部長" }
      ]
    },
    {
      id: "step-2",
      stepOrder: 2,
      situationVi: "Chọn lời xin lỗi.",
      situationJa: null,
      speakerName: null,
      speakerRole: null,
      choices: [
        { id: "c3", choiceKey: "A", textVi: "Xin lỗi vì đến muộn.", textJa: "遅刻して申し訳ございません。" },
        { id: "c4", choiceKey: "B", textVi: "Xin lỗi nhé.", textJa: "ごめんね。" }
      ]
    }
  ]
};

async function mount() {
  api.fetch.mockResolvedValueOnce(new Response(JSON.stringify(scenario), { status: 200 }));
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(<ScenarioPlayClient locale="vi" scenarioId={scenario.id} copy={viMessages.scenarios.play} />);
  });
  const choices = () => [...container.querySelectorAll<HTMLButtonElement>("button[data-choice-key]")];
  const button = (text: string) =>
    [...container.querySelectorAll<HTMLButtonElement>("button")].find((b) => b.textContent?.trim() === text);
  return { container, root, choices, button };
}

function answer(body: Record<string, unknown>) {
  api.fetch.mockResolvedValueOnce(new Response(JSON.stringify(body), { status: 200 }));
}

afterEach(() => {
  document.body.innerHTML = "";
  api.fetch.mockReset();
});

describe("scenario play report fixes (WEB-469)", () => {
  it("#99 marks the best choice after a weaker answer and lets the learner retry the step", async () => {
    const { root, choices, button } = await mount();
    answer({ choiceKey: "A", isOptimal: false, pointsAwarded: 5, feedbackVi: "Chưa tối ưu", optimalChoiceKey: "B" });
    await act(async () => {
      choices()[0]?.click();
    });
    const best = choices().find((c) => c.dataset.choiceKey === "B");
    expect(best?.textContent).toContain("Lựa chọn tốt nhất");
    expect(best?.className).toContain("border-matcha-strong");

    await act(async () => {
      button("Làm lại bước này")?.click();
    });
    expect(choices().every((c) => !c.disabled)).toBe(true);
    expect(choices()[1]?.textContent).not.toContain("Lựa chọn tốt nhất");
    act(() => root.unmount());
  });

  it("#105 ends with the model piece built from the best choices and a Làm lại button", async () => {
    const { container, root, choices, button } = await mount();
    answer({ choiceKey: "A", isOptimal: false, pointsAwarded: 5, feedbackVi: "Chưa tối ưu", optimalChoiceKey: "B" });
    await act(async () => {
      choices()[0]?.click();
    });
    await act(async () => {
      button(viMessages.scenarios.play.continue)?.click();
    });
    answer({ choiceKey: "A", isOptimal: true, pointsAwarded: 10, feedbackVi: "Tốt", optimalChoiceKey: "A" });
    await act(async () => {
      choices()[0]?.click();
    });
    api.fetch.mockResolvedValueOnce(new Response(JSON.stringify({ id: "attempt", totalPoints: 15, maxPoints: 20 }), { status: 200 }));
    await act(async () => {
      button(viMessages.scenarios.play.showResult)?.click();
    });

    const model = [...container.querySelectorAll("section")].find((s) => s.textContent?.includes("Bài mẫu"));
    expect(model?.textContent).toContain("田中部長");
    expect(model?.textContent).toContain("遅刻して申し訳ございません。");
    expect(model?.textContent).not.toContain("田中部長殿");
    expect(container.textContent).toContain("Lựa chọn tốt nhất: 田中部長");
    expect(button("Làm lại")).toBeDefined();
    expect(button("Chơi lại")).toBeUndefined();
    act(() => root.unmount());
  });

  it("#106 links back to every scenario from inside one", async () => {
    const { container, root } = await mount();
    const back = [...container.querySelectorAll("a")].find((a) => a.textContent?.includes("Tất cả tình huống"));
    expect(back?.getAttribute("href")).toBe("/vi/scenarios");
    act(() => root.unmount());
  });
});
