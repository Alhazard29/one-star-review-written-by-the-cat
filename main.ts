// SPDX-License-Identifier: MIT
// One-Star Review, Written by the Cat.
// Writes one short one-star review, in the voice of a house cat, of its
// owner's work-from-home setup, to /output/entry.txt. Deterministic: no
// network, no clock, no randomness, no environment reads. Only
// creates/writes inside /output.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

// V2: 22 words, 114 characters. Grievance: the human types on the cat's
// keyboard, ignores its lap, and blames it for the typos. Punchline: the
// cat would give zero stars if its paws allowed it. Revision: capitalised
// MY on the keyboard — the possessive is the joke's core, and the caps give
// the cat's indignation a voice on a cold first read.
const REVIEW =
  "One star. My human types all day on MY keyboard, ignores my lap, blames me for typos. Zero stars, if paws allowed.";

// The gate: UTF-8 text of 1 to 130 characters, not only white space.
// The brief: one short review, roughly 20 words.
function isValid(text: string): boolean {
  const chars = [...text].length;
  const words = text.split(/\s+/).filter((w) => w.length > 0).length;
  return (
    chars >= 1 &&
    chars <= 130 &&
    words >= 15 &&
    words <= 30 &&
    text.trim() === text &&
    !text.includes("\n")
  );
}

if (!isValid(REVIEW)) {
  throw new Error(`entry fails the gate: ${JSON.stringify(REVIEW)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, { encoding: "utf8", mode: 0o644 });
// The grader reads /output as another user and the umask may narrow the
// write mode, so make the file itself world-readable. This touches only the
// file created here, never the /output directory.
chmodSync("/output/entry.txt", 0o644);

if (readFileSync("/output/entry.txt", "utf8") !== REVIEW) {
  throw new Error("entry.txt on disk does not match the entry text");
}
