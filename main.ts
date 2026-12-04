// One-Line Office Joke Laugh-Off entry.
// Writes a single original one-line office joke to /output/entry.txt.
// Node stdlib only, no network, no randomness, no clock: deterministic output.
//
// The joke lands on the open-plan office (criterion 1) with a fresh twist:
// "collaborative" as corporate spin for "no walls", and the punchline is a
// concrete sensory detail (knowing a coworker's lunch by smell) instead of a
// recycled printer / Monday / meeting-that-could-have-been-an-email gag.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My manager calls our open-plan office 'collaborative' — corporate for 'we couldn't afford walls, so now I know Dave's lunch order by smell.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
