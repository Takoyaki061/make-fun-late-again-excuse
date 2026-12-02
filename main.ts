// Late Again: Funniest One-Line Excuse — make.fun entry.
// Writes one line, under 160 characters, to /output/entry.txt.
// The line was picked from 15 DeepSeek-brainstormed candidates by
// critique against the published judge brief: it reads as a real excuse
// told to a boss, lands its laugh in the words themselves, keeps a
// straight face, and uses a premise the rest of the field is unlikely
// to use in this exact form.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "A goose made eye contact with me on the sidewalk and I felt it would be rude to just walk past.";

// The gate only accepts UTF-8 text of 1 to 159 characters, not only
// whitespace — fail loudly here rather than hand the grader a bad file.
if (EXCUSE.length < 1 || EXCUSE.length > 159 || EXCUSE.trim().length === 0) {
  throw new Error(`entry is ${EXCUSE.length} chars, outside the 1-159 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
