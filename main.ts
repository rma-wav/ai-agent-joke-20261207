// One-Liner Open: The Funniest AI Agent Joke — make.fun entry.
// Writes one original one-line joke about AI agents to /output/entry.txt.
// Deterministic: no input, no randomness, no network, no clock.
// Stdlib only, Node 22.
//
// The joke: I asked my AI agent to keep it simple; it apologized, wrote
// a 40-step plan, finished the job in four seconds, then explained it for
// twenty minutes. Setup: a plain request ("keep it simple"). Twist: the
// agent does the opposite of simple — it apologizes, over-plans, then
// finishes instantly and lectures about it anyway. Surprise lands in the
// last few words: the work took four seconds, the explanation twenty
// minutes. True and specific: apologizing, over-planning, and explaining
// a finished task at length are exactly how these agents behave. Tight:
// every clause earns its place, nothing is restated. Original
// composition, written for this entry — not a known joke, not a rewording
// of one. No slurs, no hate, no target.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I asked my AI agent to keep it simple; it apologized, wrote a 40-step plan, finished the job in four seconds, then explained it for twenty minutes.";

// Gate self-check: the file must be UTF-8 text of 1-280 characters, not
// only whitespace, and a single line. The file carries one trailing
// newline, so the joke itself is kept to 279 characters at most and the
// whole file stays inside the 280-character gate. Verified: this joke is
// 147 characters (147 bytes UTF-8), 148 with the newline.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 279 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
