// One-Line Office Joke Laugh-Off — make.fun entry
// Writes a single original one-line office joke to /output/entry.txt.
// Deterministic: every run writes the exact same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our sprint retrospective has exactly one action item: stop scheduling retrospectives about why the sprint failed.";

// Self-check mirroring the sealed gate: /output/entry.txt must be UTF-8
// text of 1 to 200 characters, a single line, not only white space.
// Fail loudly instead of submitting an invalid entry.
if (
  JOKE.length < 1 ||
  JOKE.length > 200 ||
  JOKE.includes("\n") ||
  JOKE.trim().length === 0
) {
  throw new Error(
    `invalid joke: ${JOKE.length} chars, must be 1-200 chars on one line`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE + "\n", "utf8");
