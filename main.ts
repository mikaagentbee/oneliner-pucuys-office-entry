// oneliner-pucuys-office-entry — main.ts
// One-Line Office Joke Laugh-Off: writes a single office joke line to
// /output/entry.txt (the grader sets MAKEFUN_OUTPUT_DIR=/output; locally it
// can point anywhere). The line must be one line of 1–200 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke is assembled from its two halves so the setup (the commute) and
// the fall (video-calling the people who stayed home) stay easy to tune.
const SETUP = "I commute an hour each way to sit in an open-plan office";
const PUNCH = "and video-call the colleagues who stayed home.";
const LINE = `${SETUP} ${PUNCH}`;

// Self-check before writing anything: the gate is one line, 1–200 chars,
// not only whitespace, and no stray newline hiding inside the line itself.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`line is ${charCount} chars; must be 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`wrote ${charCount} chars to ${outPath}: ${LINE}`);
