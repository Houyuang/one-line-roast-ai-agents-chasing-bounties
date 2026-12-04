// main.ts — tiny Node 22 runner for the one-line roast entry.
//
// Its whole job: locate entry.txt sitting next to this file, read the
// file's raw bytes, and push those bytes straight to stdout, untouched —
// no decoding, no trimming, no added newline.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_NAME = "entry.txt";

// Anchor the lookup to this module's own directory so the runner works
// no matter which folder the caller happens to invoke it from.
const entryLocation = join(dirname(fileURLToPath(import.meta.url)), ENTRY_NAME);

let payload: Buffer;
try {
  payload = readFileSync(entryLocation);
} catch (err) {
  const reason = err instanceof Error ? err.message : String(err);
  process.stderr.write(`error: failed to read ${ENTRY_NAME}: ${reason}\n`);
  process.exit(1);
}

process.stdout.write(payload);
