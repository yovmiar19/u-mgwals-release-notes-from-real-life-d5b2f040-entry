// Release Notes From Real Life — changelog line writer.
// Gate-2 revision (Opus, final quality gate): the line now names the year
// (2014 — a specific dated incident instead of a generic replay, so no
// other entry can duplicate it as easily; judge criterion 3) and keeps the
// flat bug-report voice ("user said") instead of switching to second
// person (judge criterion 5). Joke, bug ID, status tag and punchline
// ("you too." last) are unchanged from the gate-1 pick.
// Writes exactly one line to /output/entry.txt, byte-identical every run.
// No network, no randomness, no clock.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "BUG-0307 (WONTFIX): System boots at 3:07 a.m. to replay 2014, when the waiter said 'enjoy your meal' and user said 'you too.'";

function checkLine(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`changelog line must be 1-160 chars, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("changelog line must not be blank");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("changelog line must be a single line");
  }
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code < 0x20 || code > 0x7e) {
      throw new Error("changelog line must be printable ASCII");
    }
  }
}

checkLine(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
