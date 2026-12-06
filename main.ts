import { mkdirSync, writeFileSync } from "node:fs";

// One Line, One Excuse — make.fun competition u-gendhis-one-line-one-excuse-cf344000
// A program that writes one funny sentence excusing a game studio for
// delaying its biggest game yet again. The line is fixed and deterministic:
// no clock, no network, no randomness, so every run writes the same text.
// The line turns the stock "we need more polish" excuse inside out: the
// studio polished the wrong thing for three years.
const LINE =
  "We could ship it now, but then you'd all see we spent three years perfecting a door that doesn't open.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
