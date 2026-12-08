// Viral AI One-Line Jokes — make.fun entry (program/v1).
// Writes one original one-line joke to /output/entry.txt.
//
// The joke (138 characters, a single line):
// "My AI assistant finally admitted it doesn't understand me — it just
//  memorized 40,000 customer complaints and picked the least angry reply."

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "My AI assistant finally admitted it doesn't understand me — it just memorized 40,000 customer complaints and picked the least angry reply.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // Gate rules: one line, 1-280 characters, valid UTF-8, not only whitespace.
  if (JOKE.length < 1 || JOKE.length > 280) {
    throw new Error(`joke must be 1-280 characters, got ${JOKE.length}`);
  }
  if (JOKE.includes("\n") || JOKE.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  if (JOKE.trim().length === 0) {
    throw new Error("joke must not be only whitespace");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, JOKE, "utf8");

  // Self-check: read back exactly what was written and re-validate it,
  // so a bad write fails loudly instead of shipping a broken entry.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== JOKE) {
    throw new Error("verification failed: /output/entry.txt does not match the joke");
  }
  console.log(`wrote ${JOKE.length} characters to ${OUTPUT_PATH}`);
}

main();
