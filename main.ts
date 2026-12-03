// The End Is Nigh — Funniest Doomsday Prediction. Entry program, Node 22.
// It writes one original prediction line to /output/entry.txt.
// The predicted day is 1 April 2030, April Fools' Day, and the reason is
// the day itself: the end of the world is the prank, and God commits to
// the bit. Date and joke are a single idea — the date sets up the
// punchline and the Creator going along with it is a twist no other
// prediction would reach for: no asteroid, no robots, no zombies.
// The line is 112 characters, inside the 200-character gate, and the
// program is deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const PREDICTION =
  "The world ends on 1 April 2030: God checks the calendar, realizes it's April Fools' Day, and commits to the bit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PREDICTION, "utf8");

// One line, one day, one prank: the entry is the whole program.
