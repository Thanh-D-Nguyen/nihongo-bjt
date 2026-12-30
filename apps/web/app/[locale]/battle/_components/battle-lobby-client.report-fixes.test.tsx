// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import viMessages from "../../../../messages/vi.json";
import { fallbackBotChoices, type BattleBotStageProfile, type BattlePageLabels } from "./battle-types";

const runtime = vi.hoisted(() => ({
  socketConnected: true,
  bots: [] as unknown[]
}));

vi.mock("./battle-runtime-provider", () => ({
  useBattleRuntime: () => ({
    battleMode: "bot",
    botChoices: runtime.bots,
    botChoicesLoading: false,
    botKey: "bot_j3",
    botState: "idle",
    connectAndStart: vi.fn(),
    isMatchUiActive: false,
    labels: viMessages.battle as unknown as BattlePageLabels,
    locale: "vi",
    opponentName: null,
    pickBot: vi.fn(),
    socketConnected: runtime.socketConnected,
    status: null,
    userId: "user-1",
    displayedBot: fallbackBotChoices[2]!,
    setSelectedConfigId: vi.fn(),
    setActiveGameType: vi.fn()
  })
}));
vi.mock("./battle-lobby-leaderboard", () => ({
  BattleLobbyLeaderboardPanel: () => <div data-testid="battle-leaderboard" />
}));
vi.mock("../../../_components/battle-bot-avatar", () => ({
  BattleBotAvatar: () => <span data-testid="bot-avatar" />
}));

import { BattleLobbyClient } from "./battle-lobby-client";

const bots = (): BattleBotStageProfile[] => [
  { ...fallbackBotChoices[0]!, key: "bot_j1", difficulty: "expert", accuracyPct: 92 },
  { ...fallbackBotChoices[3]!, key: "bot_j4", difficulty: "hard", accuracyPct: 80 },
  { ...fallbackBotChoices[1]!, key: "bot_j2", difficulty: "easy", accuracyPct: 55 },
  { ...fallbackBotChoices[2]!, key: "bot_j3", difficulty: "medium", accuracyPct: 70 }
];

describe("Battle lobby report fixes", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    runtime.socketConnected = true;
    runtime.bots = bots();
    host = document.createElement("div");
    document.body.appendChild(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
    vi.useRealTimers();
  });

  async function render() {
    await act(async () => root.render(<BattleLobbyClient />));
  }

  function cards() {
    return [...host.querySelectorAll<HTMLElement>(".battle-bot-card")];
  }

  it("#119 #151 names the bot count and says the percentage is correct answers", async () => {
    await render();
    expect(host.textContent).not.toMatch(/\d+ online/);
    for (const card of cards()) {
      expect(card.textContent).toMatch(/đúng \d+%/);
    }
  });

  it("#120 #121 lists bots from easy to expert with Vietnamese difficulty names", async () => {
    await render();
    const text = cards().map((card) => card.textContent ?? "");
    expect(text.join(" ")).not.toContain("expert");
    expect(text[0]).toContain("Dễ");
    expect(text[1]).toContain("Vừa");
    expect(text[2]).toContain("Khó");
    expect(text[3]).toContain("Chuyên gia");
  });

  it("#122 shows the pick-a-bot line only once", async () => {
    await render();
    expect(host.textContent?.split(viMessages.battle.pickBot).length).toBe(2);
  });

  it("#118 explains a realtime connection that never comes and offers a retry", async () => {
    vi.useFakeTimers();
    runtime.socketConnected = false;
    await render();
    expect(host.querySelector('[role="alert"]')).toBeNull();
    await act(async () => {
      vi.advanceTimersByTime(10_000);
    });
    const alert = host.querySelector('[role="alert"]');
    expect(alert?.textContent).toContain("Chưa kết nối được");
    expect(alert?.querySelector("button")).not.toBeNull();
  });

  it("#123 #124 #125 keeps one feature name and plain ranking words", () => {
    const battle = viMessages.battle;
    expect(battle.leaderboardHeading).toBe("Bảng xếp hạng đấu");
    expect(battle.leaderboardSubtitle).toContain("bằng số trận thắng");
    expect(viMessages.practiceModes.battleLink.replace(/\s*→$/, "")).toBe(battle.title);
    expect(JSON.stringify(Object.values(battle))).not.toMatch(/battle/i);
  });
});
