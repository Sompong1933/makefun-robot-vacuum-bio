// main.ts — writes the robot-vacuum dating bio to /output/entry.txt.
// Entry for make.fun bounty "Funniest Robot Vacuum Dating Bio"
// (u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b).
// Run with Node 22: `node main.ts`
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const text = raw.trim();
// The judge's gate is 1-160 characters, one line, not only white space.
const chars = [...text].length;
if (chars < 1 || chars > 160) {
  throw new Error(`bio must be 1-160 characters, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("bio must not be only white space");
}
if (text.includes("\n")) {
  throw new Error("bio must be a single line, no line breaks");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${join(outDir, "entry.txt")} (${chars} characters).`);
console.log(`Bio: ${text}`);
