import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest Late Excuse: one sentence, judged.
// The entry is a fixed string: no clock, no randomness, no network,
// so every run writes byte-identical output.
const ENTRY =
  "Sorry I'm late, I stopped to help a goose cross the road and it turned out to be a union rep, so now I'm in mediation until Tuesday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY, { encoding: "utf8" });
// The grader reads /output as another user, so force world-readable
// instead of trusting the process umask (writeFileSync's mode is masked).
chmodSync(target, 0o644);
