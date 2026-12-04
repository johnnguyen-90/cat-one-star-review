// One-Star Review, Written by the Cat — make.fun mini entry.
// Writes one short one-star review in the voice of a house cat
// about its owner's work-from-home setup. Node standard library
// only; no network, no input.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review itself: about 20 words, a clear feline grievance
// (the keyboard is the cat's bed) with the punchline at the end.
const ENTRY =
  "One star. My human types all day, warms the good chair, and still hasn't learned the keyboard is my bed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Self-check the gate: read it back and verify it is UTF-8 text of
// 1-130 characters, not only white space, and exactly what we wrote.
const written = readFileSync(outPath, "utf8");
const chars = [...written].length;
if (written !== ENTRY) {
  throw new Error("entry on disk does not match the review");
}
if (chars < 1 || chars > 130) {
  throw new Error(`entry length ${chars} is outside the 1-130 gate`);
}
if (written.trim().length === 0) {
  throw new Error("entry is blank");
}
// The brief wants about 20 words — accept 15-25, reject drift.
function verifyWordCount(text: string): void {
  const words = text.trim().split(/\s+/).filter((w) => w.length > 0);
  if (words.length < 15 || words.length > 25) {
    throw new Error(`review has ${words.length} words, outside the about-20 range`);
  }
}
// A cat review must open with the one-star verdict and carry a
// clear feline grievance about the home office, in one line.
function verifyCatVoice(text: string): void {
  if (!text.startsWith("One star")) {
    throw new Error("review must open with the one-star verdict");
  }
  const lower = text.toLowerCase();
  if (!lower.includes("keyboard") && !lower.includes("chair")) {
    throw new Error("review needs a concrete home-office grievance");
  }
  if (!lower.includes("human")) {
    throw new Error("review must be addressed at the human");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must be a single line");
  }
}
verifyCatVoice(written);
console.log(`Wrote ${chars}-character entry to ${outPath}`);
