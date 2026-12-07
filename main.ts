import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — my dog ate my car keys, then my backup keys, then filed a complaint about the taste.";

// The gate only accepts 1–120 characters: fail loudly here instead of
// submitting an entry the scorer would refuse.
const length = [...line].length;
if (length < 1 || length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
