import { beforeEach, expect, it, vi } from "vitest";

const { fetchPublicJson } = vi.hoisted(() => ({ fetchPublicJson: vi.fn() }));
vi.mock("../../../../../../lib/public-api", () => ({ fetchPublicJson }));
vi.mock("next/navigation", () => ({ permanentRedirect: vi.fn() }));
vi.mock("./_components/lesson-detail-client", () => ({ LessonDetailClient: () => null }));

import { generateMetadata } from "./page";

// WEB-651: the tab title is in the page before the learner listens.
const TARGET = "おはようございます";
const pilot = {
  levelCode: "J5",
  sortOrder: 1,
  unitType: "lesson",
  titleVi: "Chào hỏi tại nơi làm việc",
  titleJa: `職場の挨拶：${TARGET}。`,
  lessonContent: { dialogue: [{ japanese: `${TARGET}。` }] }
};
const title = async (locale: string, lesson: unknown) => {
  fetchPublicJson.mockResolvedValue(lesson);
  const params = Promise.resolve({ locale, level: "J5", slug: "j5-w01-l01" });
  return (await generateMetadata({ params })).title;
};

beforeEach(() => fetchPublicJson.mockReset());

it("the Japanese title of a pilot lesson leaves out the target sentence", async () => {
  expect(await title("ja", pilot)).toBe("J5 レッスン 1: 職場の挨拶 — Kiokoto");
  const ascii = { ...pilot, titleJa: `職場の挨拶:${TARGET}。` };
  expect(await title("ja", ascii)).toBe("J5 レッスン 1: 職場の挨拶 — Kiokoto");
});

it("the Vietnamese and English titles never fall back to the target sentence", async () => {
  expect(await title("vi", pilot)).toBe("J5 Bài 1: Chào hỏi tại nơi làm việc — Kiokoto");
  for (const locale of ["vi", "en"]) {
    expect(await title(locale, pilot)).not.toContain(TARGET);
    expect(await title(locale, { ...pilot, titleVi: "" })).not.toContain(TARGET);
  }
});

it("a regular lesson keeps its full Japanese title", async () => {
  const regular = { ...pilot, lessonContent: {} };
  expect(await title("ja", regular)).toBe(`J5 レッスン 1: 職場の挨拶：${TARGET}。 — Kiokoto`);
});

// WEB-655: 週間復習 and 実務チェック name the unit; there is no target sentence to hide.
it("a review with a dialogue keeps its full Japanese title", async () => {
  const review = { ...pilot, unitType: "review", sortOrder: 6, titleJa: "職場の挨拶：週間復習" };
  expect(await title("ja", review)).toBe("J5 レッスン 6: 職場の挨拶：週間復習 — Kiokoto");
});

it("a checkpoint with a dialogue keeps its full Japanese title", async () => {
  const checkpoint = { ...pilot, unitType: "checkpoint", sortOrder: 7, titleJa: "職場の挨拶：実務チェック" };
  expect(await title("ja", checkpoint)).toBe("J5 レッスン 7: 職場の挨拶：実務チェック — Kiokoto");
});

it("a dialogue lesson of unknown type still leaves out the target sentence", async () => {
  expect(await title("ja", { ...pilot, unitType: undefined })).toBe("J5 レッスン 1: 職場の挨拶 — Kiokoto");
});
