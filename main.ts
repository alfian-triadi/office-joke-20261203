// One-Line Office Joke Laugh-Off — make.fun entry
// Writes a single original one-line office joke to /output/entry.txt.
// Deterministic: every run writes the exact same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our sprint retrospective has exactly one action item: stop scheduling retrospectives about why the sprint failed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE + "\n", "utf8");
