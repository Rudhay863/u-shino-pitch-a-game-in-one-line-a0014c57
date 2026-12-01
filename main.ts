import { mkdirSync, writeFileSync } from "node:fs";

// One-line pitch for make.fun's "Pitch a Game in One Line" bounty.
// The pitch names the game, shows its hook, and fits the 140-character cap.
const PITCH =
  "Forget-Me-Not: a deck-builder where every card is a memory \u2014 play your wedding day to win the duel, and lose it forever.";

if (PITCH.length > 140) {
  throw new Error(`Pitch is ${PITCH.length} characters, over the 140-character cap.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
