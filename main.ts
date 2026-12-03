// One-Star Earth: An Alien's Verdict — make.fun bounty entry.
//
// A deterministic program: it writes one fixed two-sentence review to
// /output/entry.txt. No input, no network, no clock, no randomness, so
// every run produces byte-identical output.
//
// The review is filed by a disappointed alien tourist: the first sentence
// logs one specific grievance (the room's advertised air and view), and the
// second delivers the one-star verdict in deadpan, the way a real travel
// site would publish it.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "The room promised breathable air and an ocean view; the air arrived second-hand and faintly singed, and the ocean was a puddle behind a car park. " +
  "One star — the brochure lied, and the locals acted like that was a feature.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
