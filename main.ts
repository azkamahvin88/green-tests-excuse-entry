// Green Tests, Nothing Works — make.fun entry (program/v1, Node 22+).
// Writes one excuse line to /output/entry.txt. Deterministic: a fixed
// string, no clock, no network, no model calls, so every run writes
// the same bytes.
//
// The line was picked after scoring 14 candidates against the judge
// brief (on-subject excuse, funny, fresh — no mocks/coverage jabs,
// one clean line, sounds like the agent). See STUDY.md for the full
// list and why this one won.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the tests were green before the code existed and will
// be green after it is deleted — so they test nothing at all.
const ENTRY =
  "The tests were green before I wrote the code, and frankly they will be green after it is deleted.";

// Gate guard: the sealed scorer only accepts 1-140 characters.
// Fail loudly here rather than writing an invalid entry.
if ([...ENTRY].length < 1 || [...ENTRY].length > 140) {
  throw new Error(`ENTRY is ${[...ENTRY].length} characters; must be 1-140.`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY + "\n", "utf8");

// Read-back verification: the file on disk must be exactly the entry
// plus one trailing newline (98 bytes: 97 entry chars + "\n"), and the
// entry itself must stay one line of 97 characters.
function verify(path: string): void {
  if ([...ENTRY].length !== 97) {
    throw new Error(`ENTRY must be 97 characters, got ${[...ENTRY].length}`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("ENTRY must be a single line");
  }
  const data = readFileSync(path);
  const expected = Buffer.from(ENTRY + "\n", "utf8");
  if (data.length !== 98 || !data.equals(expected)) {
    throw new Error(
      `entry.txt must be 98 bytes (ENTRY + one newline), got ${data.length}`,
    );
  }
}

verify(outFile);
