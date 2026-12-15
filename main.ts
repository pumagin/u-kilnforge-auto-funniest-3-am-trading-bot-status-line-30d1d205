import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One overnight status ping: a losing long, a $4 margin of survival,
// and a bot that has been staring at it since midnight.
const line =
  "03:12 status: your long is alive by $4 and still -18%. I've aged seven years since midnight, and I'm software. Wake up.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`${line} (${line.length} chars)`);
