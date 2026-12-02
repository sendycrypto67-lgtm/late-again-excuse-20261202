// Late Again: Funniest One-Line Excuse — entry program.
//
// Writes the single line an employee gives their boss for being late
// to work, to /output/entry.txt.
//
// The gate (sealed scorer): /output/entry.txt must be UTF-8 text of
// 1 to 159 characters, not only white space. This program checks that
// before writing, so a bad line can never reach the judge. The output
// is a fixed string, so repeated runs write byte-identical files.
//
// Run: node main.ts  (grader runs Node 22.23.4; main.ts runs as-is)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: 81 characters, 15 words, one line.
// A goose has claimed the footbridge, and the employee is not about
// to argue with it. The laugh lands in the surrender: the excuse is
// delivered deadpan, as if deferring to a territorial goose were the
// only reasonable thing to do, and the boss is expected to accept it.
const LINE =
  "A goose has claimed the footbridge as its territory, and I wasn't about to argue.";

const MAX_CHARS = 159;

function main(): void {
  const text = LINE.trim();

  // Single line: no line breaks, no stage directions, just the text.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Gate: 1 to 159 characters of UTF-8 text, not only white space.
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`${text.length} chars: ${text}`);
}

main();
