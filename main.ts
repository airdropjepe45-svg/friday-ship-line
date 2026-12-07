// Friday, 4:55pm: the three-line change ships, Monday fixes nothing — told deadpan.
import { mkdirSync, writeFileSync } from "node:fs";

const setup = "It's 4:55pm, the change is three lines,";
const promise = " and if it breaks I'll fix it Monday —";
const truth = " I've never once fixed anything on a Monday.";
const line = setup + promise + truth;

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, line, "utf8");
