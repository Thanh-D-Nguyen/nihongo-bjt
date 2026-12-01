import { describe, expect, it } from "vitest";

import { KANJI_THEME_GROUPS } from "../database/scripts/seeds/content/seed-kanji-theme-groups-data.js";

// Lives under scripts/ (not beside the seed) because the root vitest
// config only collects database/scripts/seeds/bjt*/ tests today; this
// guard must run in the default suite without a config change.
describe("kanji theme group seed data", () => {
  it("seeds two groups of ten members with the 卵 card intact", () => {
    expect(KANJI_THEME_GROUPS).toHaveLength(2);
    for (const group of KANJI_THEME_GROUPS) {
      expect(group.members).toHaveLength(10);
    }
    const egg = KANJI_THEME_GROUPS.flatMap((g) => g.members).find((m) => m.character === "卵");
    expect(egg).toBeDefined();
    expect(egg?.cardReading).toBe("たまご");
    expect(egg?.glossVi).toBe("trứng");
  });

  it("never assigns an illustration asset in seed data (production safety)", () => {
    // The seed upserts illustrationAssetId on both create and update, so
    // any id present here would be written straight to production. The
    // Phase 2 technique-test asset (test/fluent-emoji-3d/egg) must never
    // ship in seed data; production cards use the radical placeholder
    // until original art is registered per card.
    for (const group of KANJI_THEME_GROUPS) {
      for (const member of group.members) {
        expect(member.illustrationAssetId ?? null).toBeNull();
      }
    }
  });
});
