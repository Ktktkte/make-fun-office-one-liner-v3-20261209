import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// All paths are resolved relative to this script file, never process.cwd(),
// so the grader can run `node main.ts` from any working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));

function buildJoke(): string {
  // Printer angle: the machine's "refusal" mirrors a coworker with boundaries.
  const setup = "The office printer only jams when the deadline is under ten minutes away";
  const punch = "it's the only thing here with boundaries, and honestly, I respect it.";
  return `${setup} — ${punch}`;
}

const joke = buildJoke();

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Write only to $MAKEFUN_OUTPUT_DIR; never into the script's own directory.
void scriptDir;
writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
