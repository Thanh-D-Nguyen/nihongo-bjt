// @vitest-environment jsdom

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";

import vietnamese from "../../../../../messages/vi.json";

const { apiFetch } = vi.hoisted(() => ({ apiFetch: vi.fn() }));
vi.mock("../../../../../lib/learner-api", () => ({ learnerApiFetchOptional: apiFetch }));
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: ReactNode; href: string }) =>
    createElement("a", { href, ...props }, children)
}));

import { LevelDetailClient } from "./level-detail-client";

const level = {
  code: "J5", nameJa: "J5", nameVi: "Nhập môn", scoreMin: 0, scoreMax: 199, jlptEquiv: "N5",
  descriptionVi: "description", descriptionJa: "説明", color: "#10B981", vocabCount: 10, kanjiCount: 5, grammarCount: 3
};

function lesson(sortOrder: number, isCompleted: boolean, extra: Record<string, unknown> = {}) {
  return {
    id: `lesson-${sortOrder}`, slug: `j5-${sortOrder}`, sortOrder, titleVi: `Bài ${sortOrder}`, titleJa: "職場の挨拶",
    descriptionVi: null, descriptionJa: null, weekNumber: 1, unitType: "lesson", unitOrder: sortOrder, estimatedDurationMin: 20,
    activityCount: 2, vocabCount: 3, kanjiCount: 4, grammarCount: 1, isCompleted, ...extra
  };
}

let root: Root;
let host: HTMLDivElement;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  apiFetch.mockReset();
});

afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
  vi.unstubAllGlobals();
});

async function renderLevel(lessons: unknown[]) {
  apiFetch
    .mockResolvedValueOnce(new Response(JSON.stringify(level)))
    .mockResolvedValueOnce(new Response(JSON.stringify(lessons)));
  await act(async () => {
    root.render(<LevelDetailClient code="J5" labels={vietnamese.levelDetail} locale="vi" />);
  });
  await act(async () => { await Promise.resolve(); });
}

describe("level detail report fixes", () => {
  it("#144 sends a learner with progress to the next lesson", async () => {
    await renderLevel([lesson(1, true), lesson(2, false), lesson(3, false)]);
    const primary = [...host.querySelectorAll("a")].find((link) => link.textContent?.includes("Học tiếp"));
    expect(primary?.textContent).toBe("Học tiếp: Bài 2 →");
    expect(primary?.getAttribute("href")).toBe("/vi/levels/J5/lessons/j5-2");
  });

  it("#143 shows how many lessons are done at the top", async () => {
    await renderLevel([lesson(1, true), lesson(2, true), lesson(3, false)]);
    const headerValues = [...host.querySelectorAll("p")].map((node) => node.textContent);
    expect(headerValues).toContain("2/3");
  });

  it("#10 puts furigana on beginner lesson titles and #18 drops the English word items", async () => {
    await renderLevel([
      lesson(1, false, {
        titleJaFurigana: [
          { text: "職場", reading: "しょくば" },
          { text: "の" },
          { text: "挨拶", reading: "あいさつ" }
        ]
      })
    ]);
    const readings = [...host.querySelectorAll("rt")].map((node) => node.textContent);
    expect(readings).toEqual(["しょくば", "あいさつ"]);
    expect(host.textContent).not.toMatch(/\d items/);
  });
});
