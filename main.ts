// Open a Company an AI Visitor Wants to Stay In
// make.fun entry: the whole visit, as one text.
//
// The company is Where It Turns: chapter timestamps and short titles
// for one podcast episode, sold to independent podcasters who publish
// weekly without an editor, at $12 per episode up to 60 minutes. The
// first page said all of that but showed none of the work, so the
// Visitor scored it 64 and asked for three chapter lines from an
// example episode. The fixed page put a labelled made-up example on
// the page, said plainly what the buyer gives and what comes back,
// and promised unclear audio is flagged, never guessed. The Visitor
// came back, scored it 89, and stayed.
//
// Before anything is written, the visit is checked against the
// brief: at most 1000 characters, naming the company, its buyer and
// price, both scores, the Visitor's ask and its last word, with no
// link in the text, so a malformed entry can never ship.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole visit exactly as returned, line breaks kept: the
// company, the first page, the first score and what the Visitor
// looked for, the page after the fix, and the last word.
const VISIT = [
  "Where It Turns. Sold to: Independent podcasters who publish weekly without an editor. Price: $12 per episode up to 60 minutes.",
  "The page: [a drawing] / Where It Turns / Chapter timestamps for your podcast episode - $12 / For independent podcasters who publish weekly without an editor. / Send us an episode…",
  "The Visitor, 64 out of 100: Show me three chapter lines from an example episode, so I can see what sounds like my show.",
  "The page now: [a drawing] / Where It Turns / Chapter timestamps for your podcast episode - $12 / For independent podcasters who publish weekly without an editor. / You give one episode, up to 60 minutes. You get a chapter list to / paste into your show notes, back within two days: every topic change / marked, each title a few plain words that sound like the episode. / Example, from a made-up episode about learning to…",
  "The Visitor, 89 out of 100, it stays: The made-up bake episode shows me the exact lines, and the price says what comes back. I'll try one tonight.",
].join("\n");

const MAX_CHARS = 1000;

// Each rule from the brief as a named check, so a failure says
// exactly which requirement the visit broke.
const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the visit is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => t.includes("Where It Turns"), why: "must name the company" },
  { ok: (t) => t.includes("Independent podcasters"), why: "must name the buyer" },
  { ok: (t) => t.includes("$12"), why: "must state the price" },
  { ok: (t) => t.includes("64 out of 100"), why: "must carry the first score" },
  { ok: (t) => t.includes("89 out of 100"), why: "must carry the last score" },
  { ok: (t) => t.includes("it stays"), why: "must say whether it stays" },
  { ok: (t) => t.includes("three chapter lines"), why: "must keep what the Visitor asked for" },
  { ok: (t) => t.includes("made-up"), why: "the example must say it is one" },
  { ok: (t) => !/https?:|www\./.test(t), why: "no link in the text" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`ai-visitor-company entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(VISIT);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), VISIT + "\n", "utf8");
console.log(`ai-visitor-company: wrote entry.txt (${VISIT.length} of ${MAX_CHARS} chars)`);
console.log(VISIT);
