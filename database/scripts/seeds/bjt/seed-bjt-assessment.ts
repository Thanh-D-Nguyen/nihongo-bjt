/**
 * BJT Assessment + Battle Seed Script — production baseline data
 *
 * Creates original BJT-style items with:
 * - 1 mock exam per level (BJT-J5 through BJT-J1+) = 6 mock exams
 * - 9 sections per exam (LC_SCENE..RC_INTEGRATED)
 * - 2-3 questions per section = ~18-27 questions per exam
 * - 4 options per question, exactly 1 correct
 * - Vietnamese explanation, Japanese prompt/options
 * - Battle configs and managed bot personas for admin/runtime readiness
 * - Provenance: nihongo-bjt-original-seed-v1, license: original-internal-production-seed
 *
 * All content is ORIGINAL — no official BJT sample text is copied.
 *
 * Idempotent: upserts exams/sections/questions/options and battle managed data.
 *
 * Usage:
 *   pnpm tsx database/scripts/seed-bjt-assessment.ts
 */

import { config as loadEnv } from "dotenv";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { parseServerEnv } from "../../../../packages/config/src/index.js";
import { createPrismaClient, Prisma } from "../../../../packages/database/src/index.js";

import { BJT_LEVELS, getQuestionsForSection } from "./bjt-assessment-question-bank.js";

loadEnv({ path: resolve(dirname(fileURLToPath(import.meta.url)), "../../../../.env") });

const env = parseServerEnv(process.env);
const prisma = createPrismaClient(env.DATABASE_URL);
const seedActorId =
  process.env.NEXT_PUBLIC_LOCAL_ADMIN_ACTOR_ID ?? "00000000-0000-4000-8000-000000000001";

const SEED_PROVENANCE = "nihongo-bjt-original-seed-v1";
const SEED_LICENSE = "original-internal-production-seed";

/* ------------------------------------------------------------------ */
/* BJT Structure Constants                                            */
/* ------------------------------------------------------------------ */

interface SectionDef {
  code: string;
  titleVi: string;
  titleJa: string;
  type: string;
  timeLimitSec: number;
  questionCount: number;
}

const SECTIONS: SectionDef[] = [
  {
    code: "LC_SCENE",
    titleVi: "Nghe – Cảnh huống",
    titleJa: "聴解 – 場面把握",
    type: "listening",
    timeLimitSec: 300,
    questionCount: 5
  },
  {
    code: "LC_STATEMENT",
    titleVi: "Nghe – Phát ngôn",
    titleJa: "聴解 – 発話表現",
    type: "listening",
    timeLimitSec: 300,
    questionCount: 5
  },
  {
    code: "LC_INTEGRATED",
    titleVi: "Nghe – Tổng hợp",
    titleJa: "聴解 – 総合聴解",
    type: "listening",
    timeLimitSec: 300,
    questionCount: 4
  },
  {
    code: "LR_SITUATION",
    titleVi: "Nghe-Đọc – Tình huống",
    titleJa: "聴読解 – 状況把握",
    type: "listening_reading",
    timeLimitSec: 300,
    questionCount: 3
  },
  {
    code: "LR_DOCUMENT",
    titleVi: "Nghe-Đọc – Tài liệu",
    titleJa: "聴読解 – 資料聴読解",
    type: "listening_reading",
    timeLimitSec: 300,
    questionCount: 3
  },
  {
    code: "LR_INTEGRATED",
    titleVi: "Nghe-Đọc – Tổng hợp",
    titleJa: "聴読解 – 総合聴読解",
    type: "listening_reading",
    timeLimitSec: 300,
    questionCount: 3
  },
  {
    code: "RC_VOCAB_GRAMMAR",
    titleVi: "Đọc – Từ vựng & Ngữ pháp",
    titleJa: "読解 – 語彙・文法",
    type: "reading",
    timeLimitSec: 300,
    questionCount: 5
  },
  {
    code: "RC_EXPRESSION",
    titleVi: "Đọc – Biểu hiện",
    titleJa: "読解 – 表現読解",
    type: "reading",
    timeLimitSec: 300,
    questionCount: 3
  },
  {
    code: "RC_INTEGRATED",
    titleVi: "Đọc – Tổng hợp",
    titleJa: "読解 – 総合読解",
    type: "reading",
    timeLimitSec: 300,
    questionCount: 3
  }
];

/* ------------------------------------------------------------------ */
/* Business Situations Pool                                           */
/* ------------------------------------------------------------------ */

type BattleConfigSeed = {
  botDifficulties: string[];
  description: string;
  level: string;
  maxParticipants: number;
  name: string;
  questionCount: number;
  questionPoolKey: string;
  scoringRules: Prisma.InputJsonObject;
  timePerQuestionSec: number;
};

type BattleBotSeed = {
  accuracyPct: number;
  avatarFallback: string;
  botKey: string;
  difficulty: "easy" | "medium" | "hard";
  maxDelayMs: number;
  minDelayMs: number;
  name: string;
  persona: string;
  riveSrc: string;
  styleToken: "calm" | "focused" | "sharp";
  vocabularyLevel: string;
};

const BATTLE_CONFIGS: BattleConfigSeed[] = [
  {
    botDifficulties: ["easy", "medium"],
    description:
      "Short BJT warmup battle for J5/J4 learners. Uses active original BJT question pool.",
    level: "BJT-J5",
    maxParticipants: 2,
    name: "BJT Warmup Duel J5",
    questionCount: 5,
    questionPoolKey: "bjt_questions_active",
    scoringRules: {
      correctPoints: 100,
      speedBonusPerSec: 2,
      streakMultiplier: 1.1,
      wrongPenalty: 0
    },
    timePerQuestionSec: 45
  },
  {
    botDifficulties: ["easy", "medium"],
    description:
      "Daily office battle focused on basic business exchanges and schedule coordination.",
    level: "BJT-J4",
    maxParticipants: 2,
    name: "Office Situation Duel J4",
    questionCount: 7,
    questionPoolKey: "bjt_questions_active",
    scoringRules: {
      correctPoints: 100,
      speedBonusPerSec: 3,
      streakMultiplier: 1.15,
      wrongPenalty: 0
    },
    timePerQuestionSec: 40
  },
  {
    botDifficulties: ["medium", "hard"],
    description: "Coordination and document-reading sprint for intermediate BJT practice.",
    level: "BJT-J3",
    maxParticipants: 2,
    name: "Coordination Sprint J3",
    questionCount: 10,
    questionPoolKey: "bjt_questions_active",
    scoringRules: {
      correctPoints: 100,
      speedBonusPerSec: 4,
      streakMultiplier: 1.2,
      wrongPenalty: 10
    },
    timePerQuestionSec: 35
  },
  {
    botDifficulties: ["medium", "hard"],
    description: "Higher-pressure meeting, negotiation, and multi-source comprehension battle.",
    level: "BJT-J2",
    maxParticipants: 2,
    name: "Business Decision Duel J2",
    questionCount: 12,
    questionPoolKey: "bjt_questions_active",
    scoringRules: {
      correctPoints: 100,
      speedBonusPerSec: 5,
      streakMultiplier: 1.25,
      wrongPenalty: 15
    },
    timePerQuestionSec: 35
  },
  {
    botDifficulties: ["hard"],
    description: "Advanced executive-reading battle for learners aiming at J1/J1+ readiness.",
    level: "BJT-J1",
    maxParticipants: 2,
    name: "Executive Reading Duel J1",
    questionCount: 15,
    questionPoolKey: "bjt_questions_active",
    scoringRules: {
      correctPoints: 100,
      speedBonusPerSec: 6,
      streakMultiplier: 1.3,
      wrongPenalty: 20
    },
    timePerQuestionSec: 30
  },
  {
    botDifficulties: ["hard"],
    description:
      "Elite integrated-comprehension boss battle for near-native business Japanese control.",
    level: "BJT-J1+",
    maxParticipants: 2,
    name: "Integrated Boss Duel J1+",
    questionCount: 15,
    questionPoolKey: "bjt_questions_active",
    scoringRules: {
      correctPoints: 120,
      speedBonusPerSec: 6,
      streakMultiplier: 1.35,
      wrongPenalty: 25
    },
    timePerQuestionSec: 30
  }
];

const BATTLE_BOTS: BattleBotSeed[] = [
  {
    accuracyPct: 76,
    avatarFallback: "J1",
    botKey: "bot_j1",
    difficulty: "hard",
    maxDelayMs: 1700,
    minDelayMs: 260,
    name: "Kuroda J1 Mentor",
    persona:
      "Advanced business mentor for fast decisions across integrated reading and meeting contexts.",
    riveSrc: "/assets/battle/bots/23764-44433-character-customization-ui.riv",
    styleToken: "sharp",
    vocabularyLevel: "bjt_advanced"
  },
  {
    accuracyPct: 42,
    avatarFallback: "J2",
    botKey: "bot_j2",
    difficulty: "easy",
    maxDelayMs: 2600,
    minDelayMs: 700,
    name: "Mika J4 Coach",
    persona:
      "Encouraging office-Japanese sparring partner tuned for basic business response practice.",
    riveSrc: "/assets/battle/bots/18912-35694-lil-guy.riv",
    styleToken: "calm",
    vocabularyLevel: "bjt_basic"
  },
  {
    accuracyPct: 58,
    avatarFallback: "J3",
    botKey: "bot_j3",
    difficulty: "medium",
    maxDelayMs: 2200,
    minDelayMs: 500,
    name: "Sato J3 Rival",
    persona:
      "Balanced rival that pressures learners on coordination, reporting, and polite expressions.",
    riveSrc: "/assets/battle/bots/24876-46460-interactive-bunny-character.riv",
    styleToken: "focused",
    vocabularyLevel: "bjt_intermediate"
  },
  {
    accuracyPct: 74,
    avatarFallback: "J4",
    botKey: "bot_j4",
    difficulty: "hard",
    maxDelayMs: 1800,
    minDelayMs: 350,
    name: "Hayashi J2 Challenger",
    persona:
      "Sharp challenger for tense business scenes, fast e-mail judgment, and meeting nuance.",
    riveSrc: "/assets/battle/bots/20538-38646-cheeky-chops.riv",
    styleToken: "sharp",
    vocabularyLevel: "bjt_advanced"
  }
];

/* ------------------------------------------------------------------ */
/* Seed Runner                                                        */
/* ------------------------------------------------------------------ */

async function seedAssessment() {
  console.log("BJT Assessment Seed - starting...\n");

  let totalExams = 0;
  let totalSections = 0;
  let totalQuestions = 0;
  let totalOptions = 0;

  for (const level of BJT_LEVELS) {
    const slug = `bjt-production-${level.toLowerCase().replace("+", "plus")}`;
    const titleVi = `Đề luyện BJT chuẩn ${level}`;
    const titleJa = `BJT標準模擬試験 ${level}`;

    const totalTimeSec = SECTIONS.reduce((s, sec) => s + sec.timeLimitSec, 0);

    const exam = await prisma.bjtMockTest.upsert({
      create: {
        slug,
        titleVi,
        titleJa,
        type: "mock",
        status: "published",
        level,
        timeLimitSeconds: totalTimeSec,
        description: `Original NihonGo BJT production baseline content. Level: ${level}. Provenance: ${SEED_PROVENANCE}.`,
        blueprintMeta: {
          sections: SECTIONS.map((s) => ({
            code: s.code,
            titleVi: s.titleVi,
            titleJa: s.titleJa,
            type: s.type,
            questionCount: s.questionCount,
            timeLimitSec: s.timeLimitSec,
            sourcePool: null
          })),
          totalTimeMin: Math.ceil(totalTimeSec / 60),
          scoringRubric: {
            passingScore: 400,
            perCorrectPoints: Math.round(
              800 / SECTIONS.reduce((s, sec) => s + sec.questionCount, 0)
            ),
            bandThresholds: [
              { band: "J5", min: 0 },
              { band: "J4", min: 300 },
              { band: "J3", min: 420 },
              { band: "J2", min: 530 },
              { band: "J1", min: 600 },
              { band: "J1+", min: 700 }
            ]
          }
        }
      },
      update: {
        blueprintMeta: {
          provenance: SEED_PROVENANCE,
          license: SEED_LICENSE,
          sections: SECTIONS.map((s) => ({
            code: s.code,
            titleVi: s.titleVi,
            titleJa: s.titleJa,
            type: s.type,
            questionCount: s.questionCount,
            timeLimitSec: s.timeLimitSec,
            sourcePool: "bjt_questions_active"
          })),
          totalTimeMin: Math.ceil(totalTimeSec / 60)
        },
        description: `Original NihonGo BJT production baseline content. Level: ${level}. Provenance: ${SEED_PROVENANCE}.`,
        level,
        status: "published",
        timeLimitSeconds: totalTimeSec,
        titleJa,
        titleVi,
        type: "mock"
      },
      where: { slug }
    });

    totalExams++;
    console.log(`  Upserted exam: ${slug} (${exam.id})`);

    for (let i = 0; i < SECTIONS.length; i++) {
      const secDef = SECTIONS[i];
      const section = await prisma.bjtTestSection.upsert({
        create: {
          testId: exam.id,
          code: secDef.code,
          titleVi: secDef.titleVi,
          titleJa: secDef.titleJa,
          displayOrder: i + 1
        },
        update: {
          displayOrder: i + 1,
          titleJa: secDef.titleJa,
          titleVi: secDef.titleVi
        },
        where: { testId_code: { code: secDef.code, testId: exam.id } }
      });
      totalSections++;

      const questions = getQuestionsForSection(secDef.code, level);
      for (const q of questions) {
        const existingQuestion = await prisma.bjtQuestion.findFirst({
          select: { id: true },
          where: { prompt: q.prompt, sectionId: section.id }
        });
        const questionData = {
          difficulty: q.difficulty,
          explanationVi: q.explanationVi,
          prompt: q.prompt,
          qualityFlags: {
            bjtPart: secDef.type,
            bjtSection: secDef.code,
            businessSituation: q.businessSituation,
            license: SEED_LICENSE,
            level,
            provenance: SEED_PROVENANCE,
            stimulusKind: q.stimulusKind
          },
          scenario: q.scenario,
          sectionId: section.id,
          skillTag: q.skillTag,
          sourceId: null,
          sourceType: q.sourceType ?? SEED_PROVENANCE,
          status: "published",
          tags: q.tags
        };
        const question = existingQuestion
          ? await prisma.bjtQuestion.update({
              data: questionData,
              where: { id: existingQuestion.id }
            })
          : await prisma.bjtQuestion.create({
              data: questionData
            });
        totalQuestions++;

        for (const option of q.options) {
          await prisma.bjtQuestionOption.upsert({
            create: {
              isCorrect: option.isCorrect,
              optionKey: option.key,
              questionId: question.id,
              text: option.text
            },
            update: {
              isCorrect: option.isCorrect,
              text: option.text
            },
            where: { questionId_optionKey: { optionKey: option.key, questionId: question.id } }
          });
          totalOptions++;
        }
      }
    }
  }

  console.log(`\nBJT Assessment Seed - done.`);
  console.log(`   Exams upserted: ${totalExams}`);
  console.log(`   Sections upserted: ${totalSections}`);
  console.log(`   Questions upserted: ${totalQuestions}`);
  console.log(`   Options upserted: ${totalOptions}`);
  console.log(`   Provenance: ${SEED_PROVENANCE}, license: ${SEED_LICENSE}`);
}

async function ensureSeedActor() {
  return prisma.adminActor.upsert({
    create: {
      displayName: "NihonGo BJT Seed System",
      email: "seed-system@nihongo-bjt.local",
      id: seedActorId,
      status: "active"
    },
    update: { status: "active" },
    where: { id: seedActorId }
  });
}

async function writeCreationAudit(input: {
  action: string;
  actorId: string;
  after: Prisma.InputJsonValue;
  targetId: string;
  targetType: string;
}) {
  const exists = await prisma.adminAuditLog.findFirst({
    where: {
      action: input.action,
      actorId: input.actorId,
      targetId: input.targetId,
      targetType: input.targetType
    }
  });
  if (exists) return;
  await prisma.adminAuditLog.create({
    data: {
      action: input.action,
      actorId: input.actorId,
      after: input.after,
      before: Prisma.JsonNull,
      reason: "Initial production baseline seed",
      targetId: input.targetId,
      targetType: input.targetType,
      traceId: "seed-bjt-battle-production-v1"
    }
  });
}

async function seedBattle() {
  console.log("\nBattle Seed - starting...\n");
  const actor = await ensureSeedActor();

  let configs = 0;
  let bots = 0;

  for (const item of BATTLE_CONFIGS) {
    const existing = await prisma.battleConfig.findFirst({
      where: { level: item.level, name: item.name, questionPoolKey: item.questionPoolKey }
    });
    const data = {
      botDifficulties: item.botDifficulties,
      createdById: actor.id,
      description: item.description,
      level: item.level,
      maxParticipants: item.maxParticipants,
      name: item.name,
      publishedAt: new Date(),
      questionCount: item.questionCount,
      questionPoolKey: item.questionPoolKey,
      scoringRules: item.scoringRules,
      status: "published",
      timePerQuestionSec: item.timePerQuestionSec,
      updatedById: actor.id
    };
    const row = existing
      ? await prisma.battleConfig.update({ data, where: { id: existing.id } })
      : await prisma.battleConfig.create({ data });
    if (!existing) {
      await writeCreationAudit({
        action: "admin.battle.config.created",
        actorId: actor.id,
        after: {
          botDifficulties: row.botDifficulties,
          level: row.level,
          name: row.name,
          questionPoolKey: row.questionPoolKey,
          status: row.status
        },
        targetId: row.id,
        targetType: "learning.battle_config"
      });
    }
    configs++;
  }

  for (const item of BATTLE_BOTS) {
    const existing = await prisma.battleBot.findFirst({
      where: { botKey: item.botKey }
    });
    const data = {
      accuracyPct: item.accuracyPct,
      avatarFallback: item.avatarFallback,
      botKey: item.botKey,
      createdById: actor.id,
      difficulty: item.difficulty,
      maxDelayMs: item.maxDelayMs,
      minDelayMs: item.minDelayMs,
      name: item.name,
      persona: item.persona,
      riveArtboard: "__default__",
      riveLicense: "User-provided Rive asset; verify license before production release",
      riveProvenance: {
        importedBy: "seed-bjt-assessment",
        sourcePath: item.riveSrc
      },
      riveSrc: item.riveSrc,
      riveStateMachine: "__none__",
      status: "active",
      styleToken: item.styleToken,
      updatedById: actor.id,
      vocabularyLevel: item.vocabularyLevel
    };
    const row = existing
      ? await prisma.battleBot.update({ data, where: { id: existing.id } })
      : await prisma.battleBot.create({ data });
    if (!existing) {
      await writeCreationAudit({
        action: "admin.battle.bot.created",
        actorId: actor.id,
        after: {
          accuracyPct: row.accuracyPct,
          botKey: row.botKey,
          difficulty: row.difficulty,
          name: row.name,
          riveSrc: row.riveSrc,
          status: row.status,
          vocabularyLevel: row.vocabularyLevel
        },
        targetId: row.id,
        targetType: "learning.battle_bot"
      });
    }
    bots++;
  }

  console.log("Battle Seed - done.");
  console.log(`   Battle configs upserted: ${configs}`);
  console.log(`   Battle bots upserted: ${bots}`);
}

async function main() {
  await seedAssessment();
  await seedBattle();
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(() => void prisma.$disconnect());
