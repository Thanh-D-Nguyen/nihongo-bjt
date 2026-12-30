// @vitest-environment jsdom

import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import enMessages from "../../../../../../messages/en.json";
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

describe("PrintExamClient", () => {
  it("retries a failed request, renders the printable exam, and reveals its answer key", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response("unavailable", { status: 503 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({
        id: "exam-1",
        level: "J2",
        sections: [{
          code: "LC1",
          displayOrder: 1,
          id: "section-1",
          questions: [{
            correctKey: "B",
            explanationVi: "Đáp án B",
            id: "question-1",
            number: 1,
            options: [{ key: "A", text: "Sai" }, { key: "B", text: "Đúng" }],
            prompt: "Chọn đáp án phù hợp"
          }],
          titleVi: "Nghe hiểu"
        }],
        slug: "practice-j2",
        timeLimitSeconds: 2700,
        titleVi: "Đề luyện J2",
        totalQuestions: 1,
        type: "practice"
      }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);

    await act(async () => {
      root?.render(createElement(PrintExamClient, {
        examId: "exam/1",
        labels: viMessages.quiz,
        locale: "vi"
      }));
    });
    expect(host.textContent).toContain(viMessages.quiz.print.loadError);

    await act(async () => {
      host?.querySelector("button")?.click();
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock).toHaveBeenLastCalledWith("/api/quiz/templates/exam%2F1/printable", {
      cache: "no-store",
      credentials: "include"
    });
    expect(host.textContent).toContain("Đề luyện J2");
    expect(host.textContent).toContain("Chọn đáp án phù hợp");
    expect(host.querySelector(".print\\:hidden")).not.toBeNull();

    await act(async () => {
      (host?.querySelector("input[type=checkbox]") as HTMLInputElement).click();
    });
    expect(host.querySelectorAll(".border-positive")).toHaveLength(1);
  });

  it("hides the answer-key toggle when the server withholds the key (R2 F5)", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({
      id: "exam-2",
      level: "J3",
      sections: [{
        code: "LC_SCENE",
        displayOrder: 1,
        id: "section-1",
        questions: [{
          id: "question-1",
          number: 1,
          options: [{ key: "A", text: "Sai" }, { key: "B", text: "Đúng" }],
          prompt: "議長が「…」と述べています。"
        }],
        titleVi: "Nghe hiểu"
      }],
      slug: "practice-j3",
      timeLimitSeconds: 2700,
      titleVi: "Đề luyện J3",
      totalQuestions: 1,
      type: "practice"
    }), { status: 200 })));
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
    await act(async () => {
      root?.render(createElement(PrintExamClient, { examId: "exam-2", labels: viMessages.quiz, locale: "vi" }));
    });
    expect(host.textContent).toContain("議長が「…」と述べています。");
    expect(host.querySelector("input[type=checkbox]")).toBeNull();
    expect(host.textContent).not.toContain(viMessages.quiz.print.showAnswers);
  });

  it("prints positional A/B/C/D option badges and aligns the answer-sheet bubble for shuffled options", async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          id: "exam-shuffled",
          level: "J2",
          sections: [
            {
              code: "RC1",
              displayOrder: 1,
              id: "section-1",
              questions: [
                {
                  correctKey: "B",
                  explanationVi: "Đáp án đúng",
                  id: "question-1",
                  number: 1,
                  options: [
                    { key: "C", text: "Sai C" },
                    { key: "A", text: "Sai A" },
                    { key: "D", text: "Sai D" },
                    { key: "B", text: "Đúng B" }
                  ],
                  prompt: "Chọn đáp án đúng"
                }
              ],
              titleVi: "Đọc hiểu"
            }
          ],
          slug: "practice-shuffled",
          timeLimitSeconds: 2700,
          titleVi: "Đề luyện xáo trộn",
          totalQuestions: 1,
          type: "practice"
        }),
        { status: 200 }
      )
    );
    vi.stubGlobal("fetch", fetchMock);
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);

    await act(async () => {
      root?.render(
        createElement(PrintExamClient, {
          examId: "exam-shuffled",
          labels: viMessages.quiz,
          locale: "vi"
        })
      );
    });

    const optionRows = Array.from(host.querySelectorAll("article .grid > div"));
    expect(optionRows).toHaveLength(4);
    const printedBadges = optionRows.map((row) => row.querySelector("span")?.textContent?.trim());
    expect(printedBadges).toEqual(["A", "B", "C", "D"]);

    await act(async () => {
      (host?.querySelector("input[type=checkbox]") as HTMLInputElement).click();
    });
    const highlightedBubbles = Array.from(host.querySelectorAll(".border-positive")).map((el) =>
      el.textContent?.trim()
    );
    expect(highlightedBubbles).toEqual(["D"]);
  });

  it("renders localized generic exam title on /en instead of leaking Vietnamese titleVi", async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          id: "exam-en-j2",
          level: "BJT-J2",
          sections: [
            {
              code: "RC1",
              displayOrder: 1,
              id: "section-1",
              questions: [
                {
                  correctKey: "A",
                  explanationVi: "Đáp án A",
                  id: "q-1",
                  number: 1,
                  options: [{ key: "A", text: "選択肢A" }],
                  prompt: "設問"
                }
              ],
              titleJa: "読解",
              titleVi: "Đọc hiểu"
            }
          ],
          slug: "practice-j2",
          timeLimitSeconds: 2700,
          titleJa: "BJT模擬テスト J2",
          titleVi: "Đề luyện BJT chuẩn BJT-J2",
          totalQuestions: 1,
          type: "practice"
        }),
        { status: 200 }
      )
    );
    vi.stubGlobal("fetch", fetchMock);
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);

    await act(async () => {
      root?.render(
        createElement(PrintExamClient, {
          examId: "exam-en-j2",
          labels: enMessages.quiz,
          locale: "en"
        })
      );
    });

    expect(host.textContent).toContain("BJT Practice Test — J2");
    expect(host.textContent).not.toContain("Đề luyện BJT");
  });
});
