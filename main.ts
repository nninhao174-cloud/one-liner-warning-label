import { mkdirSync, writeFileSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(
  `${out}/entry.txt`,
  "WARNING: Contains one (1) human. Will ignore instructions, lose the manual, and blame the packaging.",
  "utf8",
);
