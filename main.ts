// The One-Liner Room: Funniest Programmer Joke
// u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802
// One programmer one-liner (49 chars): every dev's week, twist on the
// last word ("witnesses"), nothing cuttable. Deterministic, no
// network, no dependencies. Writes the joke to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE = "Production is just my laptop with more witnesses.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
console.log(JOKE);
