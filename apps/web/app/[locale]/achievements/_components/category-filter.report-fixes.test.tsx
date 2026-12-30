// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";

import messages from "../../../../messages/vi.json";
import { CategoryFilter } from "./category-filter";

describe("Achievement category filter report fixes (WEB-467)", () => {
  it("names the filter in the page's language (report #133)", async () => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    const host = document.createElement("div");
    document.body.appendChild(host);
    const root = createRoot(host);
    await act(async () => {
      root.render(
        <CategoryFilter
          allLabel={messages.gamification.allCategories}
          ariaLabel={messages.gamification.categoryFilterLabel}
          categories={{ learning: messages.gamification.categories?.learning ?? "learning" }}
          selected={null}
          onSelect={() => {}}
        />
      );
    });
    const label = host.querySelector('[role="tablist"]')?.getAttribute("aria-label");
    expect(label).not.toBe("Filter by category");
    expect(label).toBe(messages.gamification.categoryFilterLabel);
    await act(async () => root.unmount());
    host.remove();
  });
});
