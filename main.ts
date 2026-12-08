import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "MOISTCOIN: backed by damp socks and broken umbrellas. Every trade leaves you slightly uncomfortable, and that is exactly the point.";

// Output directory comes from MAKEFUN_OUTPUT_DIR ("/output" fallback);
// the entry file is written exactly, with no trailing newline.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
