import type { PilotLesson } from "../index.js";
import { J3_W01 } from "./w01.js";
import { J3_W02 } from "./w02.js";
import { J3_W03 } from "./w03.js";
import { J3_W04 } from "./w04.js";
import { J3_W05 } from "./w05.js";
import { J3_W06 } from "./w06.js";
import { J3_W07 } from "./w07.js";
import { J3_W08 } from "./w08.js";
import { J3_W09 } from "./w09.js";
import { J3_W10 } from "./w10.js";
import { J3_W11 } from "./w11.js";
import { J3_W12 } from "./w12.js";

/** The J3 lessons after the pilot, twelve weeks. */
export const J3_EXPANSION: Readonly<Record<string, PilotLesson>> = {
  ...J3_W01,
  ...J3_W02,
  ...J3_W03,
  ...J3_W04,
  ...J3_W05,
  ...J3_W06,
  ...J3_W07,
  ...J3_W08,
  ...J3_W09,
  ...J3_W10,
  ...J3_W11,
  ...J3_W12
};
