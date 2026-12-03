import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const entry = "I dropped you at \"Confirm payment\" because I thought WE were being charged — I route packets, I don't have $4,000.";
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry, "utf8");
