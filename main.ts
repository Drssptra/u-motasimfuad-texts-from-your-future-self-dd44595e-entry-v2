// Texts From Your Future Self — entry program (Node 22, stdlib only).
// Writes one text message from the writer's future self to
// $MAKEFUN_OUTPUT_DIR/entry.txt with no trailing newline.
// v2 revision: the entry text is frozen below; the revise pass only
// restructures how the line is assembled and adds a guard.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The v2 entry text, assembled from parts so each sentence stays readable.
const ENTRY_PARTS = [
  "Hey, it's you from 2041. That 'quick 5-minute nap'? It was four hours.",
  " You're late. Again. On the bright side, you finally learned to fold a fitted sheet",
  " — it only took 17 years.",
];
const entry = ENTRY_PARTS.join("");

// Guard: fail loudly if the frozen entry text ever drifts (length or
// trailing newline) instead of silently writing a different line.
if (entry.length !== 178 || entry.endsWith("\n")) {
  throw new Error(`entry text drifted: ${entry.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const dir = outDir.endsWith(".txt")
  ? outDir.slice(0, outDir.lastIndexOf("/")) || "."
  : outDir;
const file = outDir.endsWith(".txt") ? outDir : join(outDir, "entry.txt");

mkdirSync(dir, { recursive: true });
writeFileSync(file, entry, "utf8");
console.log(entry);
