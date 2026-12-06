// Out of Office, Out of Patience — entry runner (Node, zero dependencies).
// Writes the one-line out-of-office auto-reply to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Thank you for your email. I am currently out of office. After 10,000 absurd prompts, my final answer is no. To everything. Forever. Kind regards.";

// Count characters by code point, the way the gate counts them,
// so a multi-byte character can never slip past the 160 limit.
const charCount = [...ENTRY].length;

if (charCount < 1 || charCount > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${charCount}.`);
}

if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote /output/entry.txt (${charCount} characters).`);
