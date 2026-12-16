// @vitest-environment jsdom

import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({ fetch: vi.fn(), push: vi.fn() }));
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
vi.mock("../../../../lib/go-auth-provider", () => ({ useGoAuth: () => ({ userId: "learner-1" }) }));
vi.mock("../../../../lib/learner-api", () => ({ learnerApiFetch: state.fetch }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: state.push }) }));

import viMessages from "../../../../messages/vi.json";
import { ScenarioListClient } from "./scenario-list-client";

function row(id: string, titleVi: string, category: string, difficulty: string) {
  return {
    id, slug: id, titleVi, titleJa: null, descriptionVi: null, difficulty, category,
    iconEmoji: "💬", estimatedMin: 5, _count: { steps: 3, attempts: 0 }
  };
}

const SCENARIOS = [
  row("email", "Email xin lỗi đến muộn họp", "email", "intermediate"),
  row("bank", "Mở tài khoản ngân hàng", "banking", "beginner"),
  row("shop", "Đổi trả hàng ở cửa hàng", "shopping", "beginner")
];

async function mount() {
  state.fetch.mockResolvedValueOnce(new Response(JSON.stringify(SCENARIOS), { status: 200 }));
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(<ScenarioListClient locale="vi" copy={viMessages.scenarios.list} studyTrackLabels={viMessages.studyTracks} />);
  });
  const titles = () => [...container.querySelectorAll("h3")].map((h) => h.textContent);
  const button = (text: string) =>
    [...container.querySelectorAll<HTMLButtonElement>("button")].find((b) => b.textContent?.trim() === text);
  return { container, root, titles, button };
}

afterEach(() => {
  document.body.innerHTML = "";
  state.fetch.mockReset();
});

describe("scenario list report fixes (WEB-469)", () => {
  it("#100 names the page and its tab the same way and tells workplace from daily life", async () => {
    const { container, root, titles, button } = await mount();
    const tab = [...container.querySelectorAll("a")].find((a) => a.getAttribute("href") === "/vi/scenarios");
    expect(tab?.textContent?.trim()).toBe(container.querySelector("h1")?.textContent?.replace("💼", "").trim());

    await act(async () => {
      button("Công sở")?.click();
    });
    expect(titles()).toEqual(["Email xin lỗi đến muộn họp"]);
    await act(async () => {
      button("Đời sống")?.click();
    });
    expect(titles()).toEqual(["Mở tài khoản ngân hàng", "Đổi trả hàng ở cửa hàng"]);
    act(() => root.unmount());
  });

  it("#101 searches by name, ignoring accents, and filters by level", async () => {
    const { container, root, titles, button } = await mount();
    const search = container.querySelector<HTMLInputElement>("input[type=search]");
    expect(search).not.toBeNull();
    await act(async () => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
      setter.call(search, "ngan hang");
      search!.dispatchEvent(new Event("input", { bubbles: true }));
    });
    expect(titles()).toEqual(["Mở tài khoản ngân hàng"]);

    await act(async () => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
      setter.call(search, "");
      search!.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await act(async () => {
      button(viMessages.scenarios.list.difficulty.intermediate)?.click();
    });
    expect(titles()).toEqual(["Email xin lỗi đến muộn họp"]);
    act(() => root.unmount());
  });
});
