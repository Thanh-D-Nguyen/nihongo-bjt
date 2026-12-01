import { parseServerEnv } from "../../../../packages/config/src/index.js";
import { createPrismaClient } from "../../../../packages/database/src/index.js";
import { config as loadEnv } from "dotenv";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { KANJI_THEME_GROUPS } from "./seed-kanji-theme-groups-data.js";

loadEnv({ path: resolve(dirname(fileURLToPath(import.meta.url)), "../../../../.env") });

// Phase 1 seed for the illustrated thematic kanji card grid. The seed data
// itself lives in seed-kanji-theme-groups-data.ts (side-effect free, unit
// tested). illustrationAssetId stays null for every member: the Phase 2
// technique-test asset (Microsoft Fluent Emoji 3D egg) was removed from
// the seed by WEB-453 before the production merge — production cards
// render the typographic radical placeholder until original watercolor
// art lands.
async function main() {
  const env = parseServerEnv(process.env);
  const prisma = createPrismaClient(env.DATABASE_URL);
  try {
    for (const group of KANJI_THEME_GROUPS) {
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
