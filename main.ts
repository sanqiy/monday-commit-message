// The Monday Morning Commit Message — make.fun bounty entry.
//
// The entry is a single sentence, in the voice of a git commit message,
// explaining why production broke on Monday morning. This program writes
// that line to /output/entry.txt, where a sealed scorer checks it is 1-200
// characters of UTF-8 text and an AI judge compares it pairwise against the
// other entries, keeping the line that lands hardest.
//
// The line itself: a commit-message voice, a plausible Monday-morning cause
// with a surprise reversal — the Friday deploy did not fail on Friday, it
// waited all weekend and failed the moment the CEO opened the dashboard.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The commit message. One sentence, no trailing newline in the file.
const MESSAGE =
  "fix: Monday outage — Friday's deploy waited all weekend, then failed the moment the CEO opened the dashboard";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the entry is one sentence, so it must hold no newline —
// a line that wraps would read as two entries, not one commit message.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`Message must be 1-200 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Message must not be only white space.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Message must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(MESSAGE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, MESSAGE, "utf8");
  console.log(`Wrote ${[...MESSAGE].length} characters to ${OUTPUT_PATH}`);
}

main();
