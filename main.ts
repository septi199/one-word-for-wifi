// One Word for Your Wi-Fi — entry word: "Liar"
//
// The program writes exactly one word to the shared output path, byte-exact:
// the four letters L-i-a-r, no trailing newline, no extra whitespace, plain
// UTF-8. The kit gate accepts 1-20 non-whitespace characters, so four bytes
// is comfortably inside it, and the smaller size also wins the byte-count
// tie-break if two entries ever tie on judge win rate.
//
// Deterministic by construction: a fixed literal, no randomness, no network,
// no environment reads, no time dependence. Every run produces the same
// four bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const WORD_PARTS = ["Li", "ar"];

function assembleWord(parts: readonly string[]): string {
  return parts.reduce((word, part) => word + part, "");
}

function validateWord(word: string): void {
  if (word.length < 1 || word.length > 20) {
    throw new Error(`entry word must be 1-20 characters, got ${word.length}`);
  }
  if (word.trim().length === 0) {
    throw new Error("entry word must not be whitespace-only");
  }
}

function writeEntry(word: string): void {
  validateWord(word);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, word, "utf8");
}

writeEntry(assembleWord(WORD_PARTS));
