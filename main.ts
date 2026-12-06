import { mkdirSync, writeFileSync } from "node:fs";

// One Emoji for the Market Today — Sunday 2026-12-06.
// The stock market is closed today: it is still in bed.
// A single emoji, no words. The pick: 🛌
// Why this glyph, and not a generic 📈/📉/🚀:
//   - Today is a Sunday, so the market is literally not trading —
//     it is in bed, asleep, closed for the weekend. That is a read
//     that only works today, not on any other day.
//   - It is legible at a glance: one bed, one market, zero words.
//   - It is deadpan rather than loud: the joke lands on something
//     true about today's market (closed), not a vague mood.
const EMOJI = "\u{1F6CC}"; // 🛌 person in bed

// Self-check: the gate requires 1–280 chars of non-whitespace UTF-8,
// and the judge requires exactly one emoji and nothing else.
if ([...EMOJI].length !== 1) {
  throw new Error("entry must be exactly one emoji");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
