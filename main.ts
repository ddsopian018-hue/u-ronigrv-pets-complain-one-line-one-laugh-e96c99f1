// Pets Complain: One Line, One Laugh — a cat's grievance about its human.
// Pure Node.js stdlib, no dependencies, no randomness, no network.
// Writes exactly one original funny line (119 chars) to entry.txt.
// Deterministic by design: the same fixed line is written on every run.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "He bought me a $40 scratching post, then screamed when I scratched the $400 couch — I was only using the expensive one.";

// Validation guard: the entry must be exactly one non-blank line, 1-140 chars,
// with no line breaks hiding inside it, and no stray leading/trailing space
// (the payoff lands on the final clause, so the line must end exactly there).
if (
  LINE.trim().length === 0 ||
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE !== LINE.trim() ||
  LINE.includes("\n") ||
  LINE.includes("\r")
) {
  console.error(
    `entry line must be a single non-blank line of 1-140 characters (got ${LINE.length})`,
  );
  process.exit(1);
}

function writeEntry(outDir: string, line: string): void {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
writeEntry(outDir, LINE);
