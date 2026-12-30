import type { DialogueTurn } from "../types.js";

export interface PilotSpeaker {
  speakerJa: string;
  speakerVi: string;
  voice: DialogueTurn["voice"];
}

/** One dialogue turn: who says it, the script, its kana reading, the Vietnamese. */
export function turn(
  speaker: PilotSpeaker,
  japanese: string,
  reading: string,
  vietnamese: string
): DialogueTurn {
  return { ...speaker, japanese, vietnamese, reading };
}
