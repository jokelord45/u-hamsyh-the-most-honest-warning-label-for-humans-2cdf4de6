// The Most Honest Warning Label for Humans — one-line entry.
// Writes exactly one warning label to /output/entry.txt.
// Node 22 stdlib only. No deps, no network, no secrets.
//
// REVISION (second pass, genuine change from the draft): the draft read
// "require 8 hours of sleep, regular meals, and constant reassurance, yet
// will insist they are fine." Three tightens:
//   - "require" -> "need": plainer verb, sounds like a real label.
//   - "regular meals" -> "three meals": specific and countable, more
//     quotable; a label lists quantities, not adjectives.
//   - "yet will insist" -> "and will still insist": the added "still"
//     makes the denial its own beat — the contents do not just deny the
//     list, they deny it *after* receiving all of it. That stubbornness
//     is the painfully true part, and it is what makes the line land.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "WARNING: Contents need 8 hours of sleep, three meals, and constant reassurance, and will still insist they are fine.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
