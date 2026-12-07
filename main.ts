// One-line bounty entry: a single deterministic line written to the output dir.
import { mkdirSync, writeFileSync } from "node:fs";

const parts: string[] = [
  `It's 4:55pm, the change is three lines, and if it breaks I'll fix it Monday — I've never once fixed anything on a Monday.`,
];
const entry = parts.join("");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry, { encoding: "utf8" });
