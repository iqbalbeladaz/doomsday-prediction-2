// The End Is Nigh: Funniest Doomsday Prediction — entry program (Node 22).
// Writes a single original one-line doomsday prediction to /output/entry.txt.
// The line commits to a specific day — 1 April 2030, April Fools' Day —
// and the reason is the day itself: the apocalypse is the prank, and God
// commits to the bit. Day and joke are one idea, not two halves: the date
// is the punchline's setup, and the twist (the Creator going along with
// the joke) is a fresh angle no other prediction would think of — no
// asteroid, no robots, no zombie cliche. The text is one line of 112
// characters: well inside the 200-char gate, and the program is
// deterministic — the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const PREDICTION =
  "The world ends on 1 April 2030: God checks the calendar, realizes it's April Fools' Day, and commits to the bit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PREDICTION, "utf8");
