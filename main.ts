import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Joke mechanism: the owner nicknamed their thumb "the future" for the
// fingerprint smart lock, so being locked in/out is reframed as waiting
// for "the future" itself to let them in — the key is literally at hand,
// yet useless from the wrong side of the door.
const ENTRY =
  "You started calling your thumb 'the future' after you got that smart lock, so we're staying inside and the future can let you in.";

function assertEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`Entry must be 1-200 characters, got ${text.length}`);
  }
  if (!/^[\x20-\x7E]+$/.test(text)) {
    throw new Error("Entry must be printable ASCII only");
  }
  const endings = text.match(/[.!?]/g) ?? [];
  if (endings.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("Entry must be a single sentence ending with one punctuation mark");
  }
}

assertEntry(ENTRY);

const here = dirname(fileURLToPath(import.meta.url));
const outPath = join(here, "output", "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`Characters: ${ENTRY.length}`);
console.log("Validation passed: 1-200 chars, single sentence, printable ASCII");
console.log(`Wrote: ${outPath}`);
