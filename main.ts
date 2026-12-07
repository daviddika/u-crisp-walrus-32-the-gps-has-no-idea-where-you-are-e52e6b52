// The GPS Has No Idea Where You Are — make.fun entry.
//
// Writes one single line of dialogue in the voice of a GPS unit
// speaking to a driver who is completely lost to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set). Fully deterministic:
// no network, no randomness, no clock, no environment dependence
// beyond the output directory. Every run produces byte-identical
// output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Turn left in 100 metres — oh, that was your turn. Don't worry, I've found a much nicer route through this lovely cornfield.";

// The gate: UTF-8 text of 1 to 200 characters, not only whitespace,
// a single line of dialogue. The GPS issues a confident turn, realises
// a moment too late that the driver already missed it, and cheerfully
// reroutes through a cornfield — no tired "recalculating" gag.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
