// The 3 A.M. Outage Status Page: One Calm Line
// Writes the single status line to entry.txt in the output directory.
// Node 22 standard library only; no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after sweeping the field: coffee, sleep and named engineers are
// saturated, so the specific detail moved to the end of the line and a
// concrete next-update time was added for honesty and usefulness.
const line =
  "3 a.m. outage: we're down, your data isn't — next update in 30, and the engineer fixing it just put both contacts in one eye.";

// Gate: UTF-8 text of 1 to 140 characters, not only white space.
if (line.trim().length === 0 || [...line].length > 140) {
  throw new Error(`entry line fails the gate: ${[...line].length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
