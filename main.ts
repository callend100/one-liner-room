// The One-Liner Room: Funniest Programmer Joke
// u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802
// One programmer one-liner (49 chars): every dev's week, twist on the
// last word ("witnesses"), nothing cuttable. Deterministic, no
// network, no dependencies. Writes the joke to /output/entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE = "Production is just my laptop with more witnesses.";

// The gate takes 1-140 chars of UTF-8; fail loudly rather than ship
// an entry the grader would refuse.
if (JOKE.length < 1 || JOKE.length > 140) {
  throw new Error(`joke is ${JOKE.length} chars, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, JOKE + "\n", "utf8");
// Outputs are collected as another user: leave the file world-readable.
chmodSync(outPath, 0o644);
console.log(JOKE);
