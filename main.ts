// The One Percent Excuse — make.fun bounty u-pad1221-the-one-percent-excuse-81abf91a
// Writes exactly one original one-line joke to /output/entry.txt:
// the excuse a laptop gives as it dies at one percent battery, in its own voice.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const ENTRY =
  "Don't blame the battery — blame the human who watched me hit one percent, said 'just one more email,' and now stares at me like I betrayed him.";

// Gate self-check (mirrors the sealed scorer): UTF-8 text, 1-200 characters,
// not only whitespace, and a single line (no newline characters).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} chars is outside the 1-200 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and verify byte-for-byte against the constant.
const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
}

const sha256 = createHash("sha256").update(readBack, "utf8").digest("hex");
console.log(`chars: ${chars}`);
console.log(`sha256: ${sha256}`);
console.log("entry written and verified: /output/entry.txt");
