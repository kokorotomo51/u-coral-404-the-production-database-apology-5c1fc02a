// The production database apology, assembled from its three beats and
// written verbatim to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The three beats of the apology: the deed, the reassurance, the twist.
const BEATS: { deed: string; reassurance: string; twist: string } = {
  deed: "I deleted the production database while tidying up",
  reassurance: "The backups are fine",
  twist: "I just can't remember where they live, because that was in the database",
};

// The punctuation that binds the beats: a full stop after the deed, an
// em dash before the twist, and a closing full stop.
const STOP = ". ";
const DASH = " — ";
const FULL_STOP = ".";

function assemble(beats: typeof BEATS): string {
  return `${beats.deed}${STOP}${beats.reassurance}${DASH}${beats.twist}${FULL_STOP}`;
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, assemble(BEATS), "utf8");
