// @vitest-environment jsdom

import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import viMessages from "../../../../../../messages/vi.json";
import { PrintExamClient } from "./print-exam-client";

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT =
  true;

let root: ReturnType<typeof createRoot> | null = null;
let host: HTMLDivElement | null = null;

afterEach(() => {
  if (root) act(() => root?.unmount());
  root = null;
  host?.remove();
  host = null;
  vi.unstubAllGlobals();
});

// Same shape as the live J5 printable: 45 minutes, 9 sections, 21 questions,
// blueprint titles straight from the database.
const SECTIONS: Array<[string, string, number]> = [
  ["LC_SCENE", "Nghe – Cảnh huống", 3],
  ["LC_STATEMENT", "Nghe – Phát ngôn", 3],
  ["LC_INTEGRATED", "Nghe – Tổng hợp", 2],
  ["LR_SITUATION", "Nghe-Đọc – Tình huống", 2],
  ["LR_DOCUMENT", "Nghe-Đọc – Tài liệu", 2],
  ["LR_INTEGRATED", "Nghe-Đọc – Tổng hợp", 2],
  ["RC_VOCAB_GRAMMAR", "Đọc – Từ vựng & Ngữ pháp", 3],
  ["RC_EXPRESSION", "Đọc – Biểu hiện", 2],
  ["RC_INTEGRATED", "Đọc – Tổng hợp", 2]
];

function printableExam() {
  let number = 0;
  const sections = SECTIONS.map(([code, titleVi, count], sectionIndex) => ({
    code,
    displayOrder: sectionIndex + 1,
    id: `section-${code}`,
    questions: Array.from({ length: count }, () => {
      number += 1;
      return {
        audioScript: code.startsWith("LC") ? `男：会議は何時からですか。(${number})` : null,
        correctKey: "A",
        id: `q-${number}`,
        number,
        options: [{ key: "A", text: "Một" }, { key: "B", text: "Hai" }],
        prompt: code.startsWith("LC") ? `Câu hỏi nghe số ${number}` : `Câu hỏi đọc số ${number}`
      };
    }),
    titleVi
  }));
  return {
    id: "exam-j5",
    level: "J5",
    sections,
    slug: "mock-j5",
    timeLimitSeconds: 2700,
    titleVi: "Đề luyện BJT chuẩn BJT-J5",
    totalQuestions: number,
    type: "mock"
  };
}

async function renderPrint() {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify(printableExam()), { status: 200 })));
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  await act(async () => {
    root?.render(createElement(PrintExamClient, { examId: "exam-j5", labels: viMessages.quiz, locale: "vi" }));
  });
  return host;
}

describe("PrintExamClient report fixes (WEB-468)", () => {
  it("#88 shares the cover time limit among the parts so they add up to it", async () => {
    const page = await renderPrint();
    const unit = viMessages.quiz.print.minuteUnit;
    const partMinutes = Array.from(page.querySelectorAll("header span"))
      .map((node) => node.textContent ?? "")
      .filter((text) => text.startsWith("~") && text.endsWith(unit))
      .map((text) => Number(text.replace("~", "").replace(unit, "").trim()));
    expect(partMinutes).toHaveLength(3);
    expect(partMinutes.reduce((sum, n) => sum + n, 0)).toBe(45);
  });

  it("#90 keeps listening lines out of the question pages and prints them in the script", async () => {
    const page = await renderPrint();
    const articles = Array.from(page.querySelectorAll("article"));
    const firstListening = articles.find((node) => node.textContent?.includes("Một") && node.textContent?.startsWith("1"));
    expect(firstListening?.textContent).not.toContain("会議は何時からですか");
    expect(firstListening?.textContent).not.toContain("Câu hỏi nghe số 1");
    expect(firstListening?.textContent).toContain(viMessages.quiz.print.listeningPrompt);

    const script = Array.from(page.querySelectorAll("section")).find((node) =>
      node.querySelector("h2")?.textContent === viMessages.quiz.print.listeningScriptTitle
    );
    expect(script).toBeDefined();
    expect(script?.textContent).toContain("Câu hỏi nghe số 1");
    expect(script?.textContent).toContain("男：会議は何時からですか。(1)");
    expect(script?.textContent).not.toContain("Câu hỏi đọc số");
  });

  it("#96 names the sections with the app's own labels, not the raw blueprint titles", async () => {
    const page = await renderPrint();
    expect(page.textContent).not.toContain("Cảnh huống");
    expect(page.textContent).toContain(viMessages.quiz.sectionNameLabels.LC_SCENE);
    expect(page.textContent).toContain(viMessages.quiz.sectionNameLabels.LR_DOCUMENT);
  });
});
