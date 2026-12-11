// It Works on My Machine: One Line Excuse — Akun 3
// Writes exactly one line (max 200 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt,
// then verifies the written file by reading it back (round-trip check).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "It worked on my laptop at 2 a.m. — then production, the stale cache, and the CEO watching the live demo at 9 a.m. all disagreed at once.";

// Shared gate validation, applied both before writing and after reading back.
function assertGate(text: string, label: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`${label}: entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error(`${label}: entry must be exactly one line`);
  }
  if (text.trim().length === 0) {
    throw new Error(`${label}: entry must not be whitespace only`);
  }
  if (text !== text.trim()) {
    throw new Error(`${label}: entry must not start or end with whitespace`);
  }
}

assertGate(ENTRY, "pre-write");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file must contain exactly one line.
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip verification: read the file back and confirm it is byte-for-byte
// the entry we intended, and that the written content still passes the gate.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error(
    `round-trip mismatch: file content differs from entry (${roundTrip.length} vs ${ENTRY.length} chars)`,
  );
}
assertGate(roundTrip, "round-trip");
console.log(`Wrote and verified ${ENTRY.length}-character entry at ${outPath}`);
