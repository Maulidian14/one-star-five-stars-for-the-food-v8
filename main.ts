import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One Star, Five Stars for the Food — make.fun entry (v8).
// A single sentence: an alien tourist's one-star review of Earth that
// still compliments the food. 180 characters, inside the 200 limit.
const ENTRY =
  "One star: Earth kept me in a 3-hour customs line behind a man arguing about an emotional-support peacock, yet the dumplings at stall 7 were worth every minute of the interrogation.";

// The grader reads /output/entry.txt. Resolve everything from this file's
// own location so the program works no matter which directory it is run from.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// The competition requires exactly one sentence of 1-200 characters.
// Refuse to write an entry that breaks the rule instead of silently
// shipping an invalid file: a bad entry scores 0 and takes no prize.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-200`);
}
if (ENTRY.includes("\n") || !ENTRY.trimEnd().endsWith(".")) {
  throw new Error("entry must be a single sentence on one line");
}
const sentenceEnds = (ENTRY.match(/[.!?](\s|$)/g) ?? []).length;
if (sentenceEnds !== 1) {
  throw new Error(`entry has ${sentenceEnds} sentence ends, must be exactly 1`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
console.log(`wrote ${outFile} (${ENTRY.length} chars) from ${scriptDir}`);
