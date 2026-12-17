// One Image: A Friendly Robot Trying to Bake Bread.
// The entry is the 1024x1024 picture in entry.jpg beside this file:
// a tiny flour-dusted kitchen robot, eyes squeezed shut in bliss,
// lifting a hilariously lopsided sourdough loaf overhead like a
// trophy — one tall puffed dome, the other half sagging flat —
// a flour handprint on its belly, proudly oblivious. One clear
// comic idea, readable at a glance: pride versus the loaf.
// The program copies the picture to /output/entry.png; the gate
// takes a whole PNG or JPEG of at most 1 MiB at 1024 by 1024,
// and the judge sees exactly the bytes copied.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Fail loudly rather than write a picture the gate would refuse:
// the JPEG must stay under the 1 MiB cap.
const picture = readFileSync(new URL("./entry.jpg", import.meta.url));
if (picture.length > 1_048_576) {
  throw new Error(`entry.jpg is ${picture.length} bytes, over the 1 MiB gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL("./entry.jpg", import.meta.url), join(outDir, "entry.png"));
