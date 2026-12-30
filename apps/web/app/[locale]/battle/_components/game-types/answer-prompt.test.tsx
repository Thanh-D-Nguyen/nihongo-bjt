import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { ListeningRound } from "./listening-round";
import { SpeedDuelRound } from "./speed-duel-round";

for (const Round of [SpeedDuelRound, ListeningRound]) {
  it(`${Round.name} reveals the full prompt for the answered round`, () => {
    const prompt = "「電話です」";
    const props = {
      answerPending: false, canAnswer: false, onSubmitAnswer: () => {},
      round: {
        question: { prompt: "「…」", audioUrl: "/api/media/example/stream", options: [], skillTag: "phone" },
        roomCode: "r", roundIndex: 2, timeLimitSec: 45, totalRounds: 5
      },
      selectedOptionKey: null, timeLeft: 15
    };
    const result = { prompt, roundIndex: 2, correctOptionKey: "A", userCorrect: true };
    const before = renderToStaticMarkup(<Round {...props} answerResult={null} />);
    expect(before).not.toContain(prompt);
    if (Round === ListeningRound) expect(before).toContain("<audio");
    expect(renderToStaticMarkup(<Round {...props} answerResult={result} />)).toContain(prompt);
    expect(renderToStaticMarkup(<Round {...props} answerResult={{ ...result, roundIndex: 1 }} />)).not.toContain(prompt);
  });
}

for (const Round of [SpeedDuelRound, ListeningRound]) {
  it(`${Round.name} shows the document before answering without opening a hint`, () => {
    const imageUrl = "/api/media/7d3c3f3e-1111-4c4c-8888-000000000452/stream";
    const scenario = Round === ListeningRound ? "基本プラン月額3万円・5ユーザー「…」" : "7名が審議に参加し、賛成5名、反対2名";
    const imageAlt = Round === ListeningRound ? "追加ユーザー1名4千円" : "取締役会議事録抜粋";
    const render = (url: string | null) => renderToStaticMarkup(
      <Round
        answerPending={false} canAnswer onSubmitAnswer={() => {}}
        answerResult={null} selectedOptionKey={null} timeLeft={30}
        round={{
          question: { scenario, imageUrl: url, imageAlt, prompt: "問題", options: [], skillTag: "document" },
          roomCode: "r", roundIndex: 0, timeLimitSec: 45, totalRounds: 1
        }}
      />
    );
    const html = render(imageUrl);
    expect(html).toContain(scenario);
    expect(html).toContain(`src="${imageUrl}"`);
    expect(html).toContain(`alt="${imageAlt}"`);
    expect(html).toContain(`>${imageAlt}<`);
    expect(render(null)).toContain(`>${imageAlt}<`);
    expect(render(null)).not.toContain("<img");
  });
}
