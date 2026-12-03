import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "You changed my password to something unguessable during your job interview. Even I forgot it. We are locked out together.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// R5 — "The Router's Alibi": 121 characters, 20 words. Winner, Mika margin 1 over A3.
