import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Keep the template and filled example readable without changing the payload.
const formula = "Formula: [Name], your [metric] vs [peer]'s [better metric] — the [fix], no call.";
const example = "Example: Maya, your 11% reply rate vs Acme's 31% — the 9-word fix, no call.";
const entry = `${formula} ${example}`;

if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}
const characterCount = Array.from(entry).length;
if (characterCount < 1 || characterCount > 280) {
  throw new Error("Entry must contain 1–280 characters.");
}
if (entry.trim().split(/\s+/u).length >= 40) {
  throw new Error("Entry must contain fewer than 40 words.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
