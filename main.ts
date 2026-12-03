import { mkdirSync, writeFileSync } from "node:fs";

// One line: the warning label for the box of a human being.
// The grader reads /output/entry.txt (1-180 chars, at most 25 words).
const LABEL =
  "WARNING: Contains one (1) human. Will ignore instructions, lose the manual, and blame the packaging.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, LABEL, "utf8");
