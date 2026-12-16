import type { AnchorHTMLAttributes } from "react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) =>
    createElement("a", { href, ...props }, children)
}));

import en from "../../../../messages/en.json";
import vi_ from "../../../../messages/vi.json";
import { DeckCard } from "./deck-card";
import type { DeckApiRow } from "./deck-types";

const deck: DeckApiRow & { dueCount: number; masteredCount: number } = {
  _count: { cards: 20 },
  createdAt: "2026-12-01T00:00:00Z",
  descriptionJa: null,
  descriptionVi: null,
  dueCount: 12,
  id: "deck-1",
  masteredCount: 8,
  ownerUserId: "learner-1",
  status: "active",
  titleJa: null,
  titleVi: "Từ vựng họp",
  visibility: "private"
};

function render(locale: "vi" | "en", row: DeckApiRow, mode: "grid" | "list" = "grid") {
  const labels = (locale === "en" ? en : vi_).decks;
  return renderToStaticMarkup(<DeckCard deck={row} href="/vi/flashcards/decks/deck-1" labels={labels} locale={locale} mode={mode} />);
}

describe("deck card report #70", () => {
  it("shows the learner's due cards and how much of the deck they know", () => {
    expect(render("vi", deck)).toContain("12 thẻ đến hạn · đã thuộc 40%");
    expect(render("vi", deck, "list")).toContain("12 thẻ đến hạn · đã thuộc 40%");
    expect(render("en", deck)).toContain("12 due · 40% known");
  });

  it("says cards, not sheets, in English", () => {
    expect(render("en", deck)).toContain("20 cards");
  });

  it("shows no progress for an empty deck", () => {
    expect(render("vi", { ...deck, _count: { cards: 0 } })).not.toContain("đến hạn");
  });
});
