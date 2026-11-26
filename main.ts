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

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
console.log(`wrote ${outFile} (${ENTRY.length} chars) from ${scriptDir}`);
