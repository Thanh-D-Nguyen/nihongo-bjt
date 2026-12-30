import type { PilotLesson } from "../index.js";
import { J4_W01 } from "./w01.js";
import { J4_W02 } from "./w02.js";
import { J4_W03 } from "./w03.js";
import { J4_W04 } from "./w04.js";
import { J4_W05 } from "./w05.js";
import { J4_W06 } from "./w06.js";
import { J4_W07 } from "./w07.js";
import { J4_W08 } from "./w08.js";
import { J4_W09 } from "./w09.js";
import { J4_W10 } from "./w10.js";
import { J4_W11 } from "./w11.js";
import { J4_W12 } from "./w12.js";

/** The J4 lessons after the pilot, twelve weeks. */
export const J4_EXPANSION: Readonly<Record<string, PilotLesson>> = {
  ...J4_W01,
  ...J4_W02,
  ...J4_W03,
  ...J4_W04,
  ...J4_W05,
  ...J4_W06,
  ...J4_W07,
  ...J4_W08,
  ...J4_W09,
  ...J4_W10,
  ...J4_W11,
  ...J4_W12
};
