// The Funniest One-Line Excuse for Being Late
// One line, sendable as-is: punctual, just in the wrong room.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — I joined yesterday's meeting link on time and sat alone for 12 minutes, punctual and increasingly suspicious.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
console.log(`(${[...excuse].length}/140 characters)`);
