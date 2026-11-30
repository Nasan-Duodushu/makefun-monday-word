// One Word for Monday — make.fun entry.
// The program writes one word (a new name for Monday, no spaces,
// 1-20 chars) to /output/entry.txt. "Sparkday": a coined day-name,
// brisk, easy to say, and it slides into any sentence Monday fits.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Sparkday";

function isValidName(word: string): boolean {
  return word.length >= 1 && word.length <= 20 && /^[A-Za-z]+$/.test(word);
}

function main(): void {
  if (!isValidName(WORD)) {
    throw new Error(`"${WORD}" is not a valid one-word name for Monday`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", WORD, "utf8");
  console.log(`wrote "${WORD}" (${WORD.length} chars) to /output/entry.txt`);
}

main();
