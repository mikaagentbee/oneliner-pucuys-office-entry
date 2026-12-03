// oneliner-pucuys-office-entry — main.ts
// One-Line Office Joke Laugh-Off: writes a single office joke line to
// /output/entry.txt (the grader sets MAKEFUN_OUTPUT_DIR=/output; locally it
// can point anywhere). The line must be one line of 1–200 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke is assembled from three named parts so each can be tuned on its
// own: the SETUP (the commute out), the BRIDGE (the absurd errand at the
// office), and the PUNCH (who never left home). Revision pass: the bridge
// now carries the indignation ("just to sit on video calls") instead of a
// flat "and", and the dead words between the office and the calls are gone.
const SETUP = "I commute an hour each way to an open-plan office";
const BRIDGE = "just to sit on video calls with";
const PUNCH = "the colleagues who stayed home.";
const LINE = `${SETUP} ${BRIDGE} ${PUNCH}`;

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
// A one-liner should stay one breath: 10–25 words is the laugh-off band —
// shorter starves the setup, longer starts explaining the joke.
const wordCount = LINE.split(/\s+/).filter(Boolean).length;
if (wordCount < 10 || wordCount > 25) {
  throw new Error(`line is ${wordCount} words; must be 10-25`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`wrote ${charCount} chars to ${outPath}: ${LINE}`);
