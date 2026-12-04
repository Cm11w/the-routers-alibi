// The Router's Alibi — deterministic entry.
// Revision (round 1 recheck, rank 541/2404 at 57.4%): the landlord line's
// misheard-insult turn was only mid-field. The auction line raises the
// worst-moment stakes (a house mid-bid), turns on "sold!" -> "mine", and
// gives the router a longing personality (it serves a house it does not
// own). Auction/bid premises are fresh in this field (0-2 of 2,712 public
// titles; interviews, microwaves and proposals are saturated).
// Writes one fixed line (84 characters) to /output/entry.txt when /output
// exists, otherwise to a local output/entry.txt. No network, no randomness,
// no dependencies beyond the standard library.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I froze mid-bid: you shouted 'sold!' and I thought the house was finally mine.";

const outDir = existsSync("/output") ? "/output" : "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf-8");
