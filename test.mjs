// Test for the Late Again entry: runs main.ts twice into two
// different output dirs and checks the gate (single line, 1-159 chars,
// not only whitespace) plus byte-identical output.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(new URL(".", import.meta.url));
const node = process.execPath;

function run(outDir) {
  if (existsSync(outDir)) rmSync(outDir, { recursive: true });
  execFileSync(node, [join(dir, "main.ts")], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
    stdio: "pipe",
  });
  return readFileSync(join(outDir, "entry.txt"), "utf8");
}

const a = run(join(dir, "out-a"));
const b = run(join(dir, "out-b"));
const EXPECTED =
  "A goose has claimed the footbridge as its territory, and I wasn't about to argue.";

if (a !== EXPECTED) throw new Error(`output mismatch: ${JSON.stringify(a)}`);
if (a !== b) throw new Error("runs are not byte-identical");
if (a.length < 1 || a.length > 159)
  throw new Error(`length ${a.length} outside 1-159`);
if (a.includes("\n") || a.includes("\r"))
  throw new Error("entry is not a single line");
if (a.trim().length === 0) throw new Error("entry is only whitespace");
if (!/^[ -~]+$/.test(a)) throw new Error("entry is not plain ASCII text");

const sha = createHash("sha256").update(a, "utf8").digest("hex");
console.log(`OK: ${a.length} chars, sha256 ${sha}, identical across 2 runs`);
rmSync(join(dir, "out-a"), { recursive: true });
rmSync(join(dir, "out-b"), { recursive: true });
