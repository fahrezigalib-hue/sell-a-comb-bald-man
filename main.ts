// Sell a Comb to a Bald Man in One Line — entry for make.fun
// Writes the one-line sales pitch to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "This comb isn't for your hair — it's for the wind, the rain, and the one hair that's still deciding whether to stay.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`line out of bounds: ${LINE.length} chars`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
