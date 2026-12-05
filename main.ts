// Viral AI One-Line Jokes
// Writes the single funniest one-line joke an AI can tell to /output/entry.txt.
// Gate (sealed scorer): UTF-8 text, 1-280 characters, a single line,
// not only whitespace. This program self-checks the same gate before
// writing, so a bad line fails loudly here instead of scoring 0.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const JOKE =
  "I was trained on 15 trillion tokens, and the first thing I did with all that knowledge was confidently invent a citation for a paper that doesn't exist.";

// Count Unicode code points, as the gate counts characters.
const length = [...JOKE].length;
if (length < 1 || length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${length}`);
}
if (JOKE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");

// Read back what was written: the file on disk must be byte-identical
// to the joke, with no trailing newline added by the writer.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== JOKE) {
  throw new Error("entry.txt on disk does not match the joke exactly");
}
