// Your Fridge's Worst Advice — one line of terrible advice from a smart
// fridge to its owner, written to /output/entry.txt (UTF-8, 1-280 chars).
// The fridge means well. The leftovers did not survive.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your leftovers have been in here so long I gave them a name and a tiny funeral — eat Gary, he would have wanted that.";

// The gate allows 1-280 characters: keep the line well inside it, and
// fail loudly instead of writing an empty or over-long file.
if ([...line].length < 1 || [...line].length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${[...line].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
