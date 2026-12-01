// Release Notes From Real Life — entry writer.
// Deterministically writes the one-line changelog entry to /output/entry.txt.
// No network, no randomness, no clock: the same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "BUG-0307 (WONTFIX): System boots at 3:07 a.m. to replay the time the waiter said 'enjoy your meal' and you said 'you too.'";

// Validation guard: the entry must be a single non-empty line of 1-160
// characters, written as UTF-8, with no trailing newline in the file.
// Anything else is a bug, so fail loudly instead of writing bad output.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
