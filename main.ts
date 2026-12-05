import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sales line selling something absurd to the person who needs it
// least: a parachute to a penguin. The gate keeps the line inside the
// competition's 1–199 character window before anything is written.
const line =
  "A parachute, only $59.99 — penguins were born to fly, and this one comes with a full refund if you bounce.";

if (line.length < 1 || line.length > 199) {
  throw new Error(
    `sales line must be 1–199 characters, got ${line.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
