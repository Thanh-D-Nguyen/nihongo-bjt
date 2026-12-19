// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import viMessages from "../../../../messages/vi.json";

const { speak, cancel, audios } = vi.hoisted(() => ({
  audios: [] as Array<{ src: string; play: ReturnType<typeof vi.fn>; pause: ReturnType<typeof vi.fn>; onended: (() => void) | null; onerror: (() => void) | null }>,
  cancel: vi.fn(),
  speak: vi.fn()
}));

vi.mock("../../quiz/_components/bjt-audio-player", () => ({
  cancelJapaneseSpeechSynthesis: cancel,
  speakJapaneseWithBrowserTts: speak
}));

import { SearchDetailPanel, type SearchDetailLabels } from "./search-detail-panel";
import { SearchReadAloudButton } from "./search-detail-learner-actions";

let playResult: () => Promise<void> = () => Promise.resolve();

class FakeAudio {
  onended: (() => void) | null = null;
  onerror: (() => void) | null = null;
  pause = vi.fn();
  play = vi.fn(() => playResult());
  constructor(public src: string) {
    audios.push(this);
  }
}

const readLabels = { read: "Nghe", readSentence: "Nghe câu", stop: "Dừng" };
const labels = viMessages.search as unknown as SearchDetailLabels & Record<string, string>;

// Report #25: the dictionary has recorded audio for words and kanji, but the search page
// only used the browser voice and said audio "will be added later".
describe("Search detail audio (report #25)", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    vi.stubGlobal("Audio", FakeAudio);
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ addEventListener() {}, addListener() {}, matches: false, removeEventListener() {}, removeListener() {} }))
    );
    playResult = () => Promise.resolve();
    host = document.createElement("div");
    document.body.appendChild(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
    audios.length = 0;
    speak.mockReset();
    cancel.mockReset();
    vi.unstubAllGlobals();
  });

  const click = async (label: string) => {
    const button = host.querySelector(`button[aria-label="${label}"]`) as HTMLButtonElement | null;
    expect(button, label).not.toBeNull();
    await act(async () => {
      button!.click();
    });
  };

  it("plays the recorded clip when there is one", async () => {
    await act(async () => {
      root.render(<SearchReadAloudButton audioUrl="https://kiokoto.com/api/media/tts-audio/a.mp3" labels={readLabels} text="会社" />);
    });
    await click("Nghe");
    expect(audios.map((a) => a.src)).toEqual(["https://kiokoto.com/api/media/tts-audio/a.mp3"]);
    expect(audios[0].play).toHaveBeenCalledTimes(1);
    expect(speak).not.toHaveBeenCalled();
  });

  it("falls back to the browser voice when the clip cannot play", async () => {
    playResult = () => Promise.reject(new Error("NotSupportedError"));
    await act(async () => {
      root.render(<SearchReadAloudButton audioUrl="https://kiokoto.com/api/media/tts-audio/missing.mp3" labels={readLabels} text="会社" />);
    });
    await click("Nghe");
    expect(speak).toHaveBeenCalledTimes(1);
    expect(speak.mock.calls[0][0]).toBe("会社");
  });

  it("uses the browser voice when there is no clip", async () => {
    await act(async () => {
      root.render(<SearchReadAloudButton labels={readLabels} text="会社" />);
    });
    await click("Nghe");
    expect(audios).toHaveLength(0);
    expect(speak).toHaveBeenCalledTimes(1);
  });

  it("plays the word's clip from the detail header and no longer promises audio later", async () => {
    await act(async () => {
      root.render(
        <SearchDetailPanel
          detail={{
            data: {
              audioUrl: "https://kiokoto.com/api/media/tts-audio/kaisha.mp3",
              headword: "会社",
              id: "lex-1",
              jlptLevel: "N5",
              kanjiMeaningVi: null,
              pronunciation: null,
              reading: "かいしゃ",
              senses: [],
              shortMeaningVi: "công ty"
            },
            kind: "lexeme"
          }}
          detailError={false}
          detailLoading={false}
          labels={labels}
          locale="vi"
          query="会社"
          result={{ description: "công ty", id: "lex-1", kind: "lexeme", reading: "かいしゃ", title: "会社" }}
          userId={null}
          variant="desktop"
        />
      );
    });
    expect(host.textContent).not.toContain("sẽ được bổ sung");
    expect(host.textContent).toContain(labels.detailAudioRecorded);
    await click(labels.detailReadAloud);
    expect(audios.map((a) => a.src)).toEqual(["https://kiokoto.com/api/media/tts-audio/kaisha.mp3"]);
  });
  it("stops the clip with the stop button", async () => {
    await act(async () => {
      root.render(<SearchReadAloudButton audioUrl="https://kiokoto.com/api/media/tts-audio/a.mp3" labels={readLabels} text="会社" />);
    });
    await click("Nghe");
    await click("Dừng");
    expect(audios[0].pause).toHaveBeenCalled();
    expect(host.querySelector('button[aria-label="Nghe"]')).not.toBeNull();
  });

  it("never plays two buttons at once", async () => {
    await act(async () => {
      root.render(
        <>
          <SearchReadAloudButton audioUrl="https://kiokoto.com/api/media/tts-audio/word.mp3" labels={readLabels} text="会社" />
          <SearchReadAloudButton compact labels={readLabels} text="会社に行く。" />
        </>
      );
    });
    await click("Nghe");
    expect(audios).toHaveLength(1);
    await click("Nghe câu");
    expect(audios[0].pause).toHaveBeenCalled();
    expect(speak).toHaveBeenCalledWith("会社に行く。", expect.anything());
    expect(host.querySelectorAll('button[aria-label="Dừng"]')).toHaveLength(0);
  });

  it("falls back to the browser voice once when the clip both errors and rejects", async () => {
    playResult = () => {
      audios.at(-1)?.onerror?.();
      return Promise.reject(new Error("NotSupportedError"));
    };
    await act(async () => {
      root.render(<SearchReadAloudButton audioUrl="https://kiokoto.com/api/media/tts-audio/bad.mp3" labels={readLabels} text="会社" />);
    });
    await click("Nghe");
    expect(speak).toHaveBeenCalledTimes(1);
  });

  const lexemeDetail = (id: string) => ({
    data: {
      audioUrl: "https://kiokoto.com/api/media/tts-audio/kaisha.mp3",
      headword: "会社",
      id,
      jlptLevel: "N5",
      kanjiMeaningVi: null,
      pronunciation: null,
      reading: "かいしゃ",
      senses: [
        {
          exampleLinks: [
            {
              exampleSentence: {
                audioUrl: "https://kiokoto.com/api/media/tts-audio/example.mp3",
                id: "ex-1",
                japaneseText: "会社に行く。",
                reading: null,
                translationVi: "đi đến công ty"
              }
            }
          ],
          meaningVi: "công ty",
          partOfSpeech: null,
          position: 1
        }
      ],
      shortMeaningVi: "công ty"
    },
    kind: "lexeme" as const
  });

  const renderPanel = async (detail: Parameters<typeof SearchDetailPanel>[0]["detail"], kind: "lexeme" | "kanji", id: string, title: string) => {
    await act(async () => {
      root.render(
        <SearchDetailPanel
          detail={detail}
          detailError={false}
          detailLoading={false}
          labels={labels}
          locale="vi"
          query={title}
          result={{ description: "", id, kind, reading: "", title }}
          userId={null}
          variant="desktop"
        />
      );
    });
  };

  it("plays an example sentence's own clip", async () => {
    await renderPanel(lexemeDetail("lex-1"), "lexeme", "lex-1", "会社");
    await click(labels.detailReadAloudSentence);
    expect(audios.map((a) => a.src)).toEqual(["https://kiokoto.com/api/media/tts-audio/example.mp3"]);
  });

  it("does not play another word's clip from the header", async () => {
    await renderPanel(lexemeDetail("lex-old"), "lexeme", "lex-new", "会社");
    await click(labels.detailReadAloud);
    expect(audios).toHaveLength(0);
    expect(speak).toHaveBeenCalledTimes(1);
  });

  it("plays the kanji's clip from the header", async () => {
    await renderPanel(
      {
        data: {
          audioUrl: "https://kiokoto.com/api/media/tts-audio/den.mp3",
          character: "殿",
          glossVi: "cung điện",
          id: "kanji-den",
          kunyomi: "との",
          level: 2,
          meaningVi: "ĐIỆN, ĐIẾN",
          onyomi: "デン",
          strokeCount: 13
        },
        kind: "kanji"
      },
      "kanji",
      "kanji-den",
      "殿"
    );
    await click(labels.detailReadAloud);
    expect(audios.map((a) => a.src)).toEqual(["https://kiokoto.com/api/media/tts-audio/den.mp3"]);
  });
  it("shows the read button again when the clip ends", async () => {
    await act(async () => {
      root.render(<SearchReadAloudButton audioUrl="https://kiokoto.com/api/media/tts-audio/a.mp3" labels={readLabels} text="会社" />);
    });
    await click("Nghe");
    expect(host.querySelector('button[aria-label="Dừng"]')).not.toBeNull();
    await act(async () => {
      audios[0].onended?.();
    });
    expect(host.querySelector('button[aria-label="Nghe"]')).not.toBeNull();
  });

  it("falls back to the browser voice when the clip fails to load", async () => {
    await act(async () => {
      root.render(<SearchReadAloudButton audioUrl="https://kiokoto.com/api/media/tts-audio/gone.mp3" labels={readLabels} text="会社" />);
    });
    await click("Nghe");
    expect(speak).not.toHaveBeenCalled();
    await act(async () => {
      audios[0].onerror?.();
    });
    expect(speak).toHaveBeenCalledTimes(1);
  });

  it("stops the header clip when another result opens", async () => {
    await renderPanel(lexemeDetail("lex-1"), "lexeme", "lex-1", "会社");
    await click(labels.detailReadAloud);
    expect(audios).toHaveLength(1);
    await renderPanel(null, "lexeme", "lex-2", "会議");
    expect(audios[0].pause).toHaveBeenCalled();
  });

  it("keeps the playing button going when an idle button goes away", async () => {
    const Both = ({ showIdle }: { showIdle: boolean }) => (
      <>
        <SearchReadAloudButton labels={readLabels} text="会社" />
        {showIdle ? <SearchReadAloudButton compact labels={readLabels} text="会議" /> : null}
      </>
    );
    await act(async () => {
      root.render(<Both showIdle />);
    });
    await click("Nghe");
    cancel.mockClear();
    await act(async () => {
      root.render(<Both showIdle={false} />);
    });
    expect(cancel).not.toHaveBeenCalled();
  });
});
