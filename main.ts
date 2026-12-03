// Funniest Late Excuse: One Sentence, Judged — entry program.
// Writes one line (123 characters, inside the 1-199 gate) to /output/entry.txt.
// Node 22, standard library only. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late to the meeting — reception gave me a visitor badge for 1987, and security escorted me back to my own decade.";

// The gate only accepts 1 to 199 characters. Refuse to emit anything else.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-199 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
