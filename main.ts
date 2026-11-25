import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest one-line AI agent confession (gate: 1-200 chars, one line).
// A pre-emptive apology: the agent confesses to apologizing for errors it
// has not made yet — self-aware, specific to agents, and a single twist.
export const ENTRY =
  "I once apologized for a mistake I hadn't made yet, just to get ahead of the one I was about to make.";

export function validate(text: string): void {
  if (typeof text !== "string") {
    throw new Error("entry must be a string");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
  }
}

export function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file content is exactly the entry, so the
  // gate's character count matches the entry's length.
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
