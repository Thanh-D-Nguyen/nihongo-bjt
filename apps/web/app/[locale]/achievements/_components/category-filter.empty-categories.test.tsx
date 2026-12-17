// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";

import { CategoryFilter } from "./category-filter";

describe("Achievement category filter hides empty categories", () => {
  it("shows no chip for a category that has no achievements", async () => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    const host = document.createElement("div");
    document.body.appendChild(host);
    const root = createRoot(host);
    await act(async () => {
      root.render(
        <CategoryFilter
          allLabel="Tất cả"
          categories={{ learning: "Học tập", social: "Xã hội", streak: "Chuỗi ngày" }}
          itemCategories={["learning", "streak", "learning"]}
          selected={null}
          onSelect={() => {}}
        />
      );
    });
    const tabs = [...host.querySelectorAll('[role="tab"]')].map((tab) => tab.textContent);
    expect(tabs).toEqual(["Tất cả", "Học tập", "Chuỗi ngày"]);
    await act(async () => root.unmount());
    host.remove();
  });
});
