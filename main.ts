import { mkdirSync as mkOut, writeFileSync as putEntry } from "node:fs";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; mkOut(targetDir, { recursive: true }); putEntry(targetDir + "/entry.txt", "The boss was at 2% health. So was my patience. I installed firmware 2.4.1: 'stability improvements.' You're welcome.");
