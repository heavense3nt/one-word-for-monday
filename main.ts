// One Word for Monday — entry program.
//
// Writes a single original word to /output/entry.txt (the directory given
// by MAKEFUN_OUTPUT_DIR). The word is a name for Monday: short, easy to say
// after hearing it once, and bright — the first day of the working week,
// fresh and ready to go, not gloomy.
//
// Chosen word: "Startday"
//   - Reads as a NAME, not a description or a mood.
//   - "See you on Startday." / "Startday morning." — drops straight into
//     any sentence where Monday normally sits.
//   - One breath, one word, no explanation needed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Startday";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), WORD, "utf8");
