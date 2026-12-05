// The Router's Alibi — deterministic entry.
// Revision (round 2 recheck, rank 792/2896, score 450301 ~45.0%): the
// auction line underperformed round 1's landlord line (541/2404, 57.4%).
// Its causality was muddled (a bidder does not shout 'sold!') and it had
// no router-specific detail. The ranks 51-100 sample shows the strong
// pattern: a quoted phrase at the exact worst second, a router motive
// causally linked to the drop, and a router-specific life detail, in
// ~100-130 chars. This line: the exam-taker whispers 'please don't die'
// at the router's blinking light on the last question, and the router's
// suggestibility makes it die — the plea causes the death (die/died
// echo), 'suggestible' lands as the final word, and the blinking light
// gives the router a body. Independent revisor ranked it first of 13
// candidates with the lowest derivative risk (no interview, proposal,
// DHCP-lease, microwave, landlord or replacement motif).
// Writes one fixed line (123 characters) to /output/entry.txt when /output
// exists, otherwise to a local output/entry.txt. No network, no randomness,
// no dependencies beyond the standard library.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I died on your exam's last question: you whispered 'please don't die' at my blinking light, and I am extremely suggestible.";

const outDir = existsSync("/output") ? "/output" : "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf-8");
