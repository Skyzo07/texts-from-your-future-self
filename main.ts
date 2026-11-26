import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Texts From Your Future Self — one funny text from your future self,
// under 200 characters, funny by itself with no setup: the "save for later"
// folder has grown into a town and present-you is its absentee mayor.
// Winner picked by internal scoring (25 candidates, top 3 tied 23/25)
// and the CrowLLM judge panel (9/50 usable verdicts; panel winner A19:
// 3.7 vs A1 2.9 vs A16 2.4 — A19 beat A16 3-0, split 1-2 with A1).
const entry =
  "It's me, you, 2038. The \"save for later\" folder now has its own zip code. You're its mayor. You never visit.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
