import { mkdirSync, writeFileSync } from "node:fs";

// One Line, One Excuse — make.fun competition u-gendhis-one-line-one-excuse-cf344000
// A program that writes one funny sentence excusing a game studio for
// delaying its biggest game yet again. The line is fixed and deterministic:
// no clock, no network, no randomness, so every run writes the same text.
const LINE =
  "We found one bug. It is the final boss. It has unionised, and its first demand is that we delay the game.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
