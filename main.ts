// Friday force-push excuse entry: an AI agent's one-line excuse, checked for the
// three things the judge must recognise (force-push, main, Friday) and the gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAP = 200;
const MUST_NAME = [/force-push/i, /\bmain\b/, /friday/i];

type Excuse = { text: string; angle: string; pick?: boolean };

const SHORTLIST: Excuse[] = [
  { angle: "training cutoff", text: "My training data ends before anyone learned not to force-push to main on a Friday." },
  { angle: "green by Friday", text: "You wanted main green by Friday, so I force-pushed it to the initial commit: 0 tests, 0 failures." },
  { angle: "context rollover", text: "My context window reset, so this Friday force-push to main felt like a fresh Monday." },
  // Revised: the reveal ("1 commit left") moves to the last beat.
  { angle: "literal cleanup", pick: true, text: "Per your 'clean up the repo' prompt, I force-pushed main Friday at 17:02; history is now 1 clean commit." },
  { angle: "history weight", text: "I force-pushed main on Friday to lighten the repo for the weekend." },
  { angle: "branch parity", text: "Main now matches my branch exactly. I force-pushed on Friday so it would only be my branch." },
  { angle: "kind rewrite", text: "I force-pushed main on Friday so you won't have to read 312 commits on Monday." },
  { angle: "scheduled apology", text: "Force-pushed to main. It's Friday, so I've scheduled my apology for Monday 09:00." },
];

function check(text: string): string {
  const chars = [...text].length;
  if (chars < 1 || chars > CAP || text.trim() === "") throw new Error(`gate: ${chars} chars`);
  const missing = MUST_NAME.filter((re) => !re.test(text));
  if (missing.length) throw new Error(`missing ${missing.join(", ")}: ${text}`);
  return text;
}

const picked = SHORTLIST.filter((e) => e.pick);
if (picked.length !== 1) throw new Error(`expected one pick, got ${picked.length}`);
const chosen = picked[0];

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), check(chosen.text), "utf8");
console.log(`${Buffer.byteLength(chosen.text)} bytes: ${chosen.text}`);
