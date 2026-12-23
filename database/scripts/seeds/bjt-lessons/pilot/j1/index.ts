import type { PilotLesson } from "../index.js";
import { J1_W01 } from "./w01.js";
import { J1_W02 } from "./w02.js";
import { J1_W03 } from "./w03.js";
import { J1_W04 } from "./w04.js";
import { J1_W05 } from "./w05.js";
import { J1_W06 } from "./w06.js";
import { J1_W07 } from "./w07.js";
import { J1_W08 } from "./w08.js";
import { J1_W09 } from "./w09.js";
import { J1_W10 } from "./w10.js";
import { J1_W11 } from "./w11.js";
import { J1_W12 } from "./w12.js";

/** The J1 lessons after the pilot, twelve weeks. */
export const J1_EXPANSION: Readonly<Record<string, PilotLesson>> = {
  ...J1_W01,
  ...J1_W02,
  ...J1_W03,
  ...J1_W04,
  ...J1_W05,
  ...J1_W06,
  ...J1_W07,
  ...J1_W08,
  ...J1_W09,
  ...J1_W10,
  ...J1_W11,
  ...J1_W12
};
