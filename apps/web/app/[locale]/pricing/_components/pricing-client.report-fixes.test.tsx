// @vitest-environment jsdom

import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

const { apiFetchMock } = vi.hoisted(() => ({ apiFetchMock: vi.fn() }));

vi.mock("../../../../lib/go-auth-provider", () => ({ useGoAuth: () => ({ userId: null }) }));
vi.mock("../../../../lib/learner-api", () => ({ learnerApiFetch: (...args: unknown[]) => apiFetchMock(...args) }));
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string }) =>
    createElement("a", { href, ...props }, children)
}));

import viMessages from "../../../../messages/vi.json";
import { PricingClient } from "./pricing-client";

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

const plans = [
  {
    config: { displayNameVi: "Tiêu chuẩn", price: 149000 },
    entitlements: ["learner.basic", "flashcard.deck.create", "quiz.bjt.start", "ads.reduced", "ads.remove", "quiz.official_simulation"],
    id: "3",
    nameKey: "plan.standard",
    quotas: [],
    slug: "standard"
  },
  {
    config: { displayNameVi: "Miễn phí", price: 0 },
    entitlements: ["learner.basic", "flashcard.deck.create", "quiz.bjt.start"],
    id: "1",
    nameKey: "plan.free",
    quotas: [],
    slug: "free"
  },
  {
    config: { displayNameVi: "Plus", price: 79000, recommended: true },
    entitlements: ["learner.basic", "flashcard.premium_styles", "ads.reduced"],
    id: "2",
    nameKey: "plan.plus",
    quotas: [],
    slug: "plus"
  }
];

let host: HTMLDivElement;
let root: ReturnType<typeof createRoot>;

afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
  apiFetchMock.mockReset();
});

async function renderPricing() {
  apiFetchMock.mockResolvedValue(new Response(JSON.stringify(plans), { status: 200 }));
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  await act(async () => {
    root.render(<PricingClient labels={viMessages.pricing} locale="vi" />);
  });
  await act(async () => {
    await Promise.resolve();
  });
  return [...host.querySelectorAll("h3")].map((heading) => heading.parentElement as HTMLElement);
}

describe("Pricing report fixes (#15)", () => {
  it("lists plans from cheapest up and writes prices the Vietnamese way", async () => {
    const cards = await renderPricing();
    expect(cards.map((card) => card.querySelector("h3")?.textContent)).toEqual(["Miễn phí", "Plus", "Tiêu chuẩn"]);
    expect(cards[1]?.textContent).toContain("79.000đ");
    expect(cards[2]?.textContent).toContain("149.000đ");
    expect(host.textContent).not.toContain("79,000");
  });

  it("names the highlighted plan's badge", async () => {
    const cards = await renderPricing();
    expect(cards[1]?.textContent).toContain("Phổ biến nhất");
  });

  it("lists what each plan adds to the one before", async () => {
    const cards = await renderPricing();
    expect(cards[1]?.textContent).toContain("Mọi thứ trong gói Miễn phí, cộng thêm:");
    expect(cards[1]?.textContent).not.toContain("Tính năng học cơ bản");
    expect(cards[2]?.textContent).toContain("Mọi thứ trong gói Plus, cộng thêm:");
  });

  it("doesn't list fewer ads next to no ads", async () => {
    const cards = await renderPricing();
    expect(cards[2]?.textContent).toContain("Xóa hoàn toàn quảng cáo");
    expect(cards[2]?.textContent).not.toContain("Giảm quảng cáo");
  });
});
