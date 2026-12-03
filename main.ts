// The Router's Alibi — deterministic entry.
// Writes one fixed line (119 characters) to /output/entry.txt when /output
// exists, otherwise to a local output/entry.txt. No network, no randomness,
// no dependencies beyond the standard library.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I cut your landlord call as he agreed to fix the leak: he called the house 'old and unreliable'; I thought he meant me.";

const outDir = existsSync("/output") ? "/output" : "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf-8");
