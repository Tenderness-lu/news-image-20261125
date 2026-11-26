// News-image entry for 25 November 2026: the repository holds the finished
// front page (entry.png, JPEG bytes under that name), and this program copies
// it to the output directory. No network, no drawing at run time: the image
// is already the entry, so both runs write the same bytes.
// Run locally: MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL("./entry.png", import.meta.url), join(outDir, "entry.png"));
