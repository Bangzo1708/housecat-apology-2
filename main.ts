// Sincerely Not Sorry: A Housecat's One-Line Apology (round 2 entry)
//
// Writes a single unapologetic one-line apology from a housecat that
// knocked a full cup of coffee onto a keyboard, to /output/entry.txt.
// Deterministic: no network, no model calls, no randomness, no clock.

import { mkdirSync, writeFileSync, chmodSync, existsSync } from "node:fs";
import { dirname } from "node:path";

// The chosen line (round 2). The cat blames the keyboard itself:
// it kept clicking at the cat, so the spill was the keyboard's fault.
const ENTRY =
  "Sorry I knocked your coffee onto the keyboard, but it kept clicking at me, the mug was in my way, and frankly it started it.";

// The gate: /output/entry.txt must be UTF-8 text of 1-200 characters,
// not only whitespace, and a single sentence on a single line.
function validateGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`gate: entry is ${text.length} characters, must be 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1) {
    throw new Error(`gate: entry must be exactly one sentence, found ${terminators} terminators`);
  }
}

validateGate(ENTRY);

const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

const dir = dirname(OUTPUT_PATH);
if (!existsSync(dir)) {
  mkdirSync(dir, { recursive: true });
}

writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
chmodSync(OUTPUT_PATH, 0o644);
