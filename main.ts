// One-Sentence Moon Restaurant Review
// Writes a single-sentence review of the Moon as a restaurant to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "At 9 p.m. the waiter floated a $340 tasting menu past the crater window, and you paid it gladly, because Mara's grey-dust risotto was the best meal ever served 384,400 kilometres from home — and the view, unlike the bread, was free.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`Wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
