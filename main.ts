// One Word for the Boss — make.fun entry.
// Writes exactly one word (1 to 30 characters) to entry.txt in the
// output directory: the word that describes the boss, nothing else.
// You cannot skip him, you cannot pause him, and he runs long.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "UnskippableCutscene";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`wrote ${WORD.length} chars to ${join(outDir, "entry.txt")}`);
