// Seed data for the illustrated thematic kanji card grid (SPEC 6.1,
// scoped to 2 groups). glossVi is the everyday Vietnamese gloss shown as
// the card's primary meaning; cardReading is the single kana reading
// shown on the card face (SPEC 3.2 — kun'yomi for concrete standalone
// nouns). Kept side-effect free so tests can assert on the data directly.
export interface SeedGroupMember {
  character: string;
  cardReading: string;
  glossVi: string;
  illustrationAssetId?: string;
}

export interface SeedThemeGroup {
  slug: string;
  titleVi: string;
  titleJa: string;
  dayIndex: number;
  sortOrder: number;
  members: SeedGroupMember[];
}

export const KANJI_THEME_GROUPS: SeedThemeGroup[] = [
  {
    slug: "an-uong",
    titleVi: "Ăn uống",
    titleJa: "食べ物・飲み物",
    dayIndex: 1,
    sortOrder: 1,
    members: [
      { character: "米", cardReading: "こめ", glossVi: "gạo" },
      { character: "水", cardReading: "みず", glossVi: "nước" },
      { character: "茶", cardReading: "ちゃ", glossVi: "trà" },
      { character: "酒", cardReading: "さけ", glossVi: "rượu" },
      { character: "肉", cardReading: "にく", glossVi: "thịt" },
      { character: "卵", cardReading: "たまご", glossVi: "trứng" },
      { character: "魚", cardReading: "さかな", glossVi: "cá" },
      { character: "塩", cardReading: "しお", glossVi: "muối" },
      { character: "豆", cardReading: "まめ", glossVi: "đậu" },
      { character: "麦", cardReading: "むぎ", glossVi: "lúa mì" }
    ]
  },
  {
    slug: "dong-vat",
    titleVi: "Động vật",
    titleJa: "動物",
    dayIndex: 2,
    sortOrder: 2,
    members: [
      { character: "猫", cardReading: "ねこ", glossVi: "mèo" },
      { character: "犬", cardReading: "いぬ", glossVi: "chó" },
      { character: "鳥", cardReading: "とり", glossVi: "chim" },
      { character: "牛", cardReading: "うし", glossVi: "bò" },
      { character: "馬", cardReading: "うま", glossVi: "ngựa" },
      { character: "羊", cardReading: "ひつじ", glossVi: "cừu" },
      { character: "豚", cardReading: "ぶた", glossVi: "lợn, heo" },
      { character: "兎", cardReading: "うさぎ", glossVi: "thỏ" },
      { character: "熊", cardReading: "くま", glossVi: "gấu" },
      { character: "鶏", cardReading: "にわとり", glossVi: "gà" }
    ]
  }
];
