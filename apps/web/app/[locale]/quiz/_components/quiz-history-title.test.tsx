// @vitest-environment jsdom

import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { apiFetchMock, routerMock } = vi.hoisted(() => ({
  apiFetchMock: vi.fn(),
  routerMock: { replace: vi.fn(), push: vi.fn() }
}));

vi.mock("next/navigation", () => ({
  useRouter: () => routerMock
}));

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
import { QuizClient } from "./quiz-client";

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT =
  true;

let activeRoot: Root | null = null;
let activeContainer: HTMLDivElement | null = null;

beforeEach(() => {
  apiFetchMock.mockReset();
});

afterEach(() => {
  if (activeRoot) {
    act(() => activeRoot?.unmount());
    activeRoot = null;
  }
  activeContainer?.remove();
  activeContainer = null;
});

describe("QuizClient session history title localization (WEB-452 item 4)", () => {
  it("renders localized generic title in session history on /en instead of leaking Vietnamese testTitleVi", async () => {
    apiFetchMock.mockImplementation(async (path: string) => {
      if (path.startsWith("/api/quiz/templates")) {
        return new Response(JSON.stringify([]), { status: 200 });
      }
      if (path.startsWith("/api/quiz/official-simulation/status")) {
        return new Response(
          JSON.stringify({
            availableTemplates: 0,
            enabled: false,
            entitlementKey: "official_sim",
            entitled: false,
            featureFlag: "official_sim",
            planSlug: "free"
          }),
          { status: 200 }
        );
      }
      if (path.startsWith("/api/quiz/session/active")) {
        return new Response(JSON.stringify({ session: null }), { status: 200 });
      }
      if (path.startsWith("/api/quiz/session/history")) {
        return new Response(
          JSON.stringify([
            {
              id: "hist-1",
              completedAt: "2026-11-20T10:00:00Z",
              totalQuestions: 10,
              correctCount: 8,
              estimatedScore: 480,
              estimatedBjtBand: "J2",
              testTitleVi: "Đề luyện BJT chuẩn BJT-J3",
              testTitleJa: "BJT模擬テスト J3",
              testType: "practice",
              testLevel: "BJT-J3"
            }
          ]),
          { status: 200 }
        );
      }
      return new Response(JSON.stringify({}), { status: 404 });
    });

    activeContainer = document.createElement("div");
    document.body.appendChild(activeContainer);
    activeRoot = createRoot(activeContainer);

    await act(async () => {
      activeRoot!.render(<QuizClient labels={enMessages.quiz} locale="en" />);
    });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(activeContainer.textContent).toContain("BJT Practice Test — J3");
    expect(activeContainer.textContent).not.toContain("Đề luyện BJT");
  });
});
