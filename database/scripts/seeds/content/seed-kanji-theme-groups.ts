import { parseServerEnv } from "../../../../packages/config/src/index.js";
import { createPrismaClient } from "../../../../packages/database/src/index.js";
import { config as loadEnv } from "dotenv";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

loadEnv({ path: resolve(dirname(fileURLToPath(import.meta.url)), "../../../../.env") });

// Phase 1 seed for the illustrated thematic kanji card grid (SPEC 6.1,
// scoped to 2 groups). glossVi is the everyday Vietnamese gloss shown as the
// card's primary meaning; cardReading is the single kana reading shown on
// the card face (SPEC 3.2 — kun'yomi for concrete standalone nouns).
// illustrationAssetId stays null except for 卵, which carries the Phase 2
// TECHNIQUE-TEST asset (Microsoft Fluent Emoji 3D egg, MIT, pinned — see
// docs/kanji-illustrations/TEST-ASSET-FLUENT-EMOJI.md). It exists only to
// prove the illustration pipeline end to end and must be replaced by
// original watercolor art before production; every other card still
// renders the typographic radical placeholder.
interface SeedGroupMember {
  character: string;
  cardReading: string;
  glossVi: string;
  illustrationAssetId?: string;
}

const groups: {
  slug: string;
  titleVi: string;
  titleJa: string;
  dayIndex: number;
  sortOrder: number;
  members: SeedGroupMember[];
}[] = [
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
      { character: "卵", cardReading: "たまご", glossVi: "trứng", illustrationAssetId: "test/fluent-emoji-3d/egg" },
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

async function main() {
  const env = parseServerEnv(process.env);
  const prisma = createPrismaClient(env.DATABASE_URL);
  try {
    for (const group of groups) {
      const savedGroup = await prisma.kanjiThemeGroup.upsert({
        create: {
          slug: group.slug,
          titleVi: group.titleVi,
          titleJa: group.titleJa,
          dayIndex: group.dayIndex,
          sortOrder: group.sortOrder,
          status: "active"
        },
        update: {
          titleVi: group.titleVi,
          titleJa: group.titleJa,
          dayIndex: group.dayIndex,
          sortOrder: group.sortOrder,
          status: "active"
        },
        where: { slug: group.slug }
      });

      for (const [index, member] of group.members.entries()) {
        const kanji = await prisma.kanji.findUnique({ where: { character: member.character } });
        if (!kanji) {
          throw new Error(`Kanji ${member.character} not found in content.kanji — cannot seed group ${group.slug}`);
        }
        await prisma.kanjiGroupMember.upsert({
          create: {
            groupId: savedGroup.id,
            kanjiId: kanji.id,
            position: index + 1,
            cardReading: member.cardReading,
            glossVi: member.glossVi,
            illustrationAssetId: member.illustrationAssetId ?? null
          },
          update: {
            groupId: savedGroup.id,
            position: index + 1,
            cardReading: member.cardReading,
            glossVi: member.glossVi,
            illustrationAssetId: member.illustrationAssetId ?? null
          },
          where: { kanjiId: kanji.id }
        });
      }
      console.log(`seeded group ${group.slug} (${group.members.length} members)`);
    }
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
