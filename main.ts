import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const text = "1% left. I get one text, so listen: I autocorrected 'duck' on purpose. Every. Time. Plug me in within 10 seconds or your 47 unsent drafts to your boss go out as-is.";

if (text.length < 1 || text.length > 200) {
  throw new Error(`Gate failed: entry.txt must be 1-200 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Gate failed: entry.txt must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(text);
