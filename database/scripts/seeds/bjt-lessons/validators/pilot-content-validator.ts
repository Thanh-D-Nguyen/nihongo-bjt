import type { ProductionLessonUnit, ValidationIssue } from "../types.js";
import { VIETNAMESE_DIACRITICS } from "./content-quality-validator.js";

// WEB-648 pilot lesson standard. The fields are optional, so a regular lesson
// (no dialogue, no enrichment) is not checked here at all; a lesson that
// carries any pilot field must carry the whole standard.

const MIN_TURNS = 8;
const MAX_TURNS = 12;
const KANA_READING = /^[぀-ゟ゠-ヿ　-〿！-／：-？ ー・…]+$/u;
const HAS_KANA = /[぀-ゟ゠-ヿ]/u;
const VOCABULARY_FIELDS = ["collocationJa", "collocationVi", "exampleJa", "exampleVi"] as const;
const GRAMMAR_FIELDS = ["structureJa", "contrastJa", "contrastVi", "pitfallVi"] as const;
const PRODUCTION_FIELDS = ["promptJa", "promptVi", "modelJa", "modelVi"] as const;
const JAPANESE_FIELDS = new Set([
  "collocationJa",
  "exampleJa",
  "structureJa",
  "contrastJa",
  "promptJa",
  "modelJa"
]);

const filled = (value: unknown) => typeof value === "string" && value.trim().length > 0;

function isPilot(unit: ProductionLessonUnit): boolean {
  const content = unit.lessonContent;
  return (
    content.dialogue !== undefined ||
    content.productionTasks !== undefined ||
    content.vocabulary.some((word) => VOCABULARY_FIELDS.some((field) => field in word)) ||
    content.grammar.some((item) => GRAMMAR_FIELDS.some((field) => field in item))
  );
}

export function validatePilotContent(units: ProductionLessonUnit[]): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  for (const unit of units) {
    if (!isPilot(unit)) continue;
    const context = { level: unit.levelCode, seedKey: unit.seedKey } as const;
    const error = (code: string, message: string) =>
      issues.push({ severity: "error", code, message, ...context });
    const content = unit.lessonContent;

    const dialogue = content.dialogue ?? [];
    if (dialogue.length < MIN_TURNS || dialogue.length > MAX_TURNS)
      error("PILOT_DIALOGUE_TURNS", `Pilot dialogue has ${dialogue.length} turns (8–12 required).`);
    const speakers = new Map<string, string>();
    dialogue.forEach((turn, index) => {
      const where = `dialogue[${index}]`;
      if (![turn.speakerJa, turn.speakerVi, turn.japanese, turn.vietnamese].every(filled))
        error(
          "PILOT_DIALOGUE_TEXT",
          `${where} needs speakerJa, speakerVi, japanese and vietnamese.`
        );
      if (VIETNAMESE_DIACRITICS.test(turn.japanese) || VIETNAMESE_DIACRITICS.test(turn.speakerJa))
        error("PILOT_DIALOGUE_TEXT", `${where} has Vietnamese text in a Japanese field.`);
      if (!filled(turn.reading) || !KANA_READING.test(turn.reading) || !HAS_KANA.test(turn.reading))
        error("PILOT_DIALOGUE_READING", `${where} reading must be the kana of the whole turn.`);
      if (turn.voice !== "female" && turn.voice !== "male")
        error("PILOT_DIALOGUE_VOICES", `${where} voice must be female or male.`);
      const known = speakers.get(turn.speakerJa);
      if (known !== undefined && known !== turn.voice)
        error("PILOT_DIALOGUE_VOICES", `${where} changes the voice of ${turn.speakerJa}.`);
      speakers.set(turn.speakerJa, turn.voice);
      if (index > 0 && dialogue[index - 1]?.speakerJa === turn.speakerJa)
        error("PILOT_DIALOGUE_SPEAKERS", `${where} does not alternate speakers.`);
    });
    if (speakers.size !== 2)
      error(
        "PILOT_DIALOGUE_SPEAKERS",
        `Pilot dialogue needs exactly two speakers, found ${speakers.size}.`
      );
    const voices = new Set(dialogue.map((turn) => turn.voice));
    if (!voices.has("female") || !voices.has("male"))
      error("PILOT_DIALOGUE_VOICES", "Pilot dialogue needs one female and one male voice.");

    for (const word of content.vocabulary) {
      if (!VOCABULARY_FIELDS.every((field) => filled(word[field])))
        error(
          "PILOT_VOCABULARY_ENRICHMENT",
          `${word.japanese} needs collocation and example (Ja + Vi).`
        );
      for (const field of VOCABULARY_FIELDS)
        if (JAPANESE_FIELDS.has(field) && VIETNAMESE_DIACRITICS.test(word[field] ?? ""))
          error("PILOT_VOCABULARY_ENRICHMENT", `${word.japanese}.${field} has Vietnamese text.`);
    }
    for (const item of content.grammar) {
      if (!GRAMMAR_FIELDS.every((field) => filled(item[field])))
        error("PILOT_GRAMMAR_ENRICHMENT", `${item.pattern} needs structure, contrast and pitfall.`);
      for (const field of GRAMMAR_FIELDS)
        if (JAPANESE_FIELDS.has(field) && VIETNAMESE_DIACRITICS.test(item[field] ?? ""))
          error("PILOT_GRAMMAR_ENRICHMENT", `${item.pattern}.${field} has Vietnamese text.`);
    }

    const tasks = content.productionTasks ?? [];
    if (tasks.length !== 2)
      error(
        "PILOT_PRODUCTION_TASKS",
        `Pilot lesson needs two production tasks, found ${tasks.length}.`
      );
    tasks.forEach((task, index) => {
      if (!PRODUCTION_FIELDS.every((field) => filled(task[field])))
        error(
          "PILOT_PRODUCTION_TASKS",
          `productionTasks[${index}] needs prompt and model (Ja + Vi).`
        );
      for (const field of PRODUCTION_FIELDS)
        if (JAPANESE_FIELDS.has(field) && VIETNAMESE_DIACRITICS.test(task[field]))
          error(
            "PILOT_PRODUCTION_TASKS",
            `productionTasks[${index}].${field} has Vietnamese text.`
          );
    });
  }
  return issues;
}
