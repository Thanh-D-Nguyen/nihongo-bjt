const { createPrismaClient } = await import("../../packages/database/src/index.js");
import fs from "node:fs";
const p = createPrismaClient(process.env.DATABASE_URL!);
type Flags = { imageBriefVersion?: string; imageGeneration?: { provider?: string } };
const ids = JSON.parse(
  fs.readFileSync("audit/p6c-beneficial-pilot-v2-db-scope.json", "utf8")
).candidates.map((x: { dbQuestionId: string }) => x.dbQuestionId);
const rows = await p.bjtQuestion.findMany({
  where: { id: { in: ids } },
  select: {
    id: true,
    imageUrl: true,
    imageAlt: true,
    imagePrompt: true,
    qualityFlags: true,
    section: { select: { code: true, test: { select: { slug: true, type: true } } } }
  }
});
console.log(
  JSON.stringify(
    rows.map((r) => ({
      id: r.id,
      section: r.section.code,
      test: r.section.test.slug,
      url: r.imageUrl,
      alt: !!r.imageAlt,
      prompt: !!r.imagePrompt,
      brief: (r.qualityFlags as Flags | null)?.imageBriefVersion,
      provider: (r.qualityFlags as Flags | null)?.imageGeneration?.provider
    })),
    null,
    2
  )
);
await p.$disconnect();
