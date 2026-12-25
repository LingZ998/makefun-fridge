import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I hid the snacks from your 2 a.m. self. He found them anyway.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
