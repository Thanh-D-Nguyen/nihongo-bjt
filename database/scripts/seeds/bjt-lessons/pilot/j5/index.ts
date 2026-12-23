import type { PilotLesson } from "../index.js";
import { J5_W01 } from "./w01.js";
import { J5_W02 } from "./w02.js";
import { J5_W03 } from "./w03.js";
import { J5_W04 } from "./w04.js";
import { J5_W05 } from "./w05.js";
import { J5_W06 } from "./w06.js";
import { J5_W07 } from "./w07.js";
import { J5_W08 } from "./w08.js";
import { J5_W09 } from "./w09.js";
import { J5_W10 } from "./w10.js";
import { J5_W11 } from "./w11.js";
import { J5_W12 } from "./w12.js";

/** The J5 lessons after the pilot, twelve weeks. */
export const J5_EXPANSION: Readonly<Record<string, PilotLesson>> = {
  ...J5_W01,
  ...J5_W02,
  ...J5_W03,
  ...J5_W04,
  ...J5_W05,
  ...J5_W06,
  ...J5_W07,
  ...J5_W08,
  ...J5_W09,
  ...J5_W10,
  ...J5_W11,
  ...J5_W12
};
