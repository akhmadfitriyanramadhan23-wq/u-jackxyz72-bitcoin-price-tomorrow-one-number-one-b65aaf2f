// Bitcoin Price Tomorrow: One Number, One Reason — make.fun entry
// Writes one call (one exact price + one sentence of reasoning, <=280
// chars) to /output/entry.txt.
// Node 22+ stdlib only, deterministic, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 280;

const CALL =
  "$44,750. After Friday’s quantum-panic flash crash liquidated $3.79 billion of leveraged longs in a 16% one-day plunge, leverage is reset and ETF sellers are exhausted after two days of outflows, so dip buyers defend the crash low and Bitcoin closes Sunday toward Friday’s close.";

// The gate rejects anything over 280 chars or whitespace-only, so fail
// loudly here instead of shipping an invalid entry.
if (CALL.length > MAX_CHARS) {
  throw new Error(`call is ${CALL.length} chars, over the ${MAX_CHARS} limit`);
}
if (CALL.trim().length === 0) {
  throw new Error("call must not be blank");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, CALL + "\n", "utf8");
// Read back and verify: the file the judge reads must be exactly the call.
const written = readFileSync(outPath, "utf8");
if (written !== CALL + "\n") {
  throw new Error("entry.txt does not match the call");
}
