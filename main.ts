// The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in the Rain.
// The umbrella is not scared of rain or wind; it is fed up with being
// remembered only when its owner is already wet, shaken over the sink,
// and banished dripping to the bathtub. Vanishing was a custody decision.
// Gate: one line, 1-280 characters; verified locally at 158 characters.
// Keep the line verbatim — the last word is the punchline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "You only remember me when you're already wet, shake me over the sink, then banish me dripping to the bathtub. I didn't vanish — I filed for custody of myself.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
