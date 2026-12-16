// The Funniest One-Line Excuse Your Bed Gave (make.fun entry, verified 145 chars)
// Gate 1-280 characters, one line, in the bed's own voice. Checked.
// Countable sabotage first (slipper, warm dent, lied to the alarm),
// then a short kicker that does not explain the joke.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I hid your left slipper, warmed the exact dent you sleep in, and told the alarm clock you were in a very important meeting. You're welcome. Stay.";

const n = [...line].length;
if (n < 1 || n > 280 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-280 chars, got ${n}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
