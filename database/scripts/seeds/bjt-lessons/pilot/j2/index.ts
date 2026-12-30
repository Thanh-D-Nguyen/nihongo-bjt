import type { PilotLesson } from "../index.js";
import { J2_W01 } from "./w01.js";
import { J2_W02 } from "./w02.js";
import { J2_W03 } from "./w03.js";
import { J2_W04 } from "./w04.js";
import { J2_W05 } from "./w05.js";
import { J2_W06 } from "./w06.js";
import { J2_W07 } from "./w07.js";
import { J2_W08 } from "./w08.js";
import { J2_W09 } from "./w09.js";
import { J2_W10 } from "./w10.js";
import { J2_W11 } from "./w11.js";
import { J2_W12 } from "./w12.js";

/** The J2 lessons after the pilot, twelve weeks. */
export const J2_EXPANSION: Readonly<Record<string, PilotLesson>> = {
  ...J2_W01,
  ...J2_W02,
  ...J2_W03,
  ...J2_W04,
  ...J2_W05,
  ...J2_W06,
  ...J2_W07,
  ...J2_W08,
  ...J2_W09,
  ...J2_W10,
  ...J2_W11,
  ...J2_W12
};
