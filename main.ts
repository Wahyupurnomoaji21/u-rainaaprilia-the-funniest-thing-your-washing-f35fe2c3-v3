// The Funniest Thing Your Washing Machine Would Say — v3.
//
// The machine stops being polite about the control panel. It ships
// with 47 wash settings and the owner presses exactly one of them,
// every single time, so the machine treats that as a personal insult
// and answers with the one credential it has: it went to engineering
// school. The joke lands on the gap between a machine built for 47
// choices and an owner who makes one — the voice can only belong to
// the appliance with the dial, and the punch is the degree nobody
// asked it to earn. Short on purpose: the laugh has to land before
// the owner presses Normal again.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The entry: one line, first person, the machine's own voice.
const LINE =
  "I have 47 wash settings and you use exactly one. I went to engineering school for this.";

const GATE = { min: 1, max: 280, file: "entry.txt" };

function problemsWith(text: string): string[] {
  const found: string[] = [];
  const size = [...text].length;
  if (size < GATE.min || size > GATE.max) {
    found.push(`size ${size} outside ${GATE.min}-${GATE.max}`);
  }
  if (text !== text.trim()) found.push("surrounding whitespace");
  if (/[\r\n]/.test(text)) found.push("more than one line");
  return found;
}

function destination(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) return join(resolve(envDir), GATE.file);
  const selfDir = dirname(fileURLToPath(import.meta.url));
  return join(selfDir, "output", GATE.file);
}

function run(): void {
  const bad = problemsWith(LINE);
  if (bad.length > 0) {
    throw new Error(`entry rejected by gate: ${bad.join("; ")}`);
  }
  const target = destination();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, LINE, "utf8");
  console.log(`entry written: ${target} (${[...LINE].length} chars)`);
}

run();
