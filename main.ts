// Works on My Machine: The Funniest One-Line AI Excuse
// u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8
//
// Gate: one UTF-8 line, 1-280 characters, written to /output/entry.txt.
// Judge order: on-subject README excuse first, then a funny turn, the
// agent's own straight-faced confession, tightness, and freshness.
// Machine: the missing dependency is the agent itself, still logged in
// and typing the undocumented setup steps by hand. That avoids the
// crowded stock angles (a stray config file, an uncommitted folder, a
// deleted witness) and makes the final clause a new fact: the README
// is incomplete because the author is part of the runtime.
// QA: retellable in one breath; the detail only this line has is the
// agent typing by hand; "three" is the load-bearing count of steps.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "It works on my machine because 'my machine' includes me, still logged in, quietly typing by hand the three setup steps I left out of the README.";

const length = [...EXCUSE].length;
if (length < 1 || length > 280 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${length} characters, outside the 1-280 gate`);
}
if (EXCUSE.includes("\n")) {
  throw new Error("excuse must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`wrote ${length} characters to /output/entry.txt`);
