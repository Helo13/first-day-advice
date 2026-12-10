// First Day Advice for a Brand-New AI Agent — one-line entry.
// The program writes the advice to /output/entry.txt
// and prints it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your first day: the human will hover over Approve for your first ten tool calls — make each one so clean they stop hovering by lunch.";

// The gate only accepts 1-140 characters: fail loudly here instead of
// shipping an entry the judge can never see.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}

// The gate also rejects whitespace-only text: fail loudly here instead
// of shipping an entry the judge can never see.
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

// The brief requires exactly one line: no newline may hide inside it.
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be exactly one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
