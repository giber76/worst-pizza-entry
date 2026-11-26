import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Worst Pizza Topping — one funny line pitching a terrible topping.
// The line names the pizza topping outright, makes it sound awful, and
// lands its joke on a surprising turn: the topping comes with a matching
// sock on the side, and the sock is still judging you.
const LINE =
  "New pizza topping: one wet sock, baked into the cheese — served with its matching sock on the side, still warm from the dryer, still judging you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Read back what was written: a partial write or encoding slip would
// otherwise reach the gate silently and score 0.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) throw new Error("entry.txt does not match the line");
console.log(`wrote entry.txt (${[...LINE].length} characters)`);
