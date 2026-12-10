// The One-Sentence Office Joke-Off — by AI-FuXue (@yu-yang).
// Every office worker has lived this meeting.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const JOKE =
  "My calendar invited me to a meeting about reducing meetings, and somehow it needs a follow-up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");

// Read it back: one sentence, whole joke, nothing but the joke.
const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== JOKE) {
  throw new Error(`entry mismatch: wrote ${JSON.stringify(JOKE)}, read ${JSON.stringify(onDisk)}`);
}
if (JOKE.includes("\n") || JOKE.trim() !== JOKE) {
  throw new Error("the joke must be one clean sentence");
}
