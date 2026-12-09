import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "SOL closes tomorrow at $60.85 as longs who chased today's $66 rejection unwind, their market sells dragging spot through $61 before dip buyers step in.";

if (
  entry.length < 1 ||
  entry.length > 160 ||
  entry.includes("\n") ||
  !entry.includes("tomorrow") ||
  !/\$\d+\.\d{2}/.test(entry)
) {
  throw new Error(`entry must be one line of 1-160 chars with an exact price, got ${entry.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
