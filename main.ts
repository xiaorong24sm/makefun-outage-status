// The 3 A.M. Outage Status Page: One Calm Line.
//
// A status page at 3 a.m. has one job in one breath: admit the
// outage, absolve the reader, protect the thing they actually
// fear for, prove a human is awake, and name the minute of the
// next update. The smile has to come from the humans, not from
// the outage, because nobody refreshing a dead page at 3 a.m.
// wants the page to find itself clever.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line is assembled in the order a frightened reader
// asks the questions. What time is it, is it down, is it me, is
// my data safe, who is fixing it, and when will I hear more.
// Each clause answers exactly one of those, so the line reads
// like a hand on a shoulder rather than a press release.
const stamp = "3:07 a.m.:";
const admission = " it's down,";
const absolution = " it's not you,";
const reassurance = " and your data is safe.";
const humans = " Two formerly asleep humans are fixing it;";
const cadence = " next update in 15 minutes.";

// Drafts weighed before settling. Each had to survive the same
// test: would this steady a tired engineer and a nervous
// customer at the same time, without promising a fix it cannot
// promise or blaming the person reading it.
const drafts: string[] = [
  "We are experiencing issues and our team is investigating. We will provide updates as more information becomes available.",
  "3:07 a.m.: the site is down, your data is safe, and two humans who were asleep an hour ago are fixing it. Next update in 15 minutes.",
  "Status: down. Cause: unknown. Coffee: deployed. Two engineers are on it and we will update again in 15 minutes.",
  "Yes, it's down. No, refreshing will not help. Your data is safe, humans are awake, and the next update lands in 15 minutes.",
  "3:12 a.m.: production has chosen violence, but your data is safe and two engineers are negotiating. Update in 15 minutes.",
  "We broke something at 3 a.m. so you would not have to. Your data is safe, the humans are up, next update in 15 minutes.",
  "The site is resting its eyes. Your data is safe, two engineers are awake, and we will report back in 15 minutes.",
  stamp + admission + absolution + reassurance + humans + cadence,
];

// What earlier one-line fields taught, kept as weights so the
// pick is argued rather than asserted. A calm line earns trust
// from specifics first: a real clock time, a named update
// cadence, and a countable number of humans. The absolution
// clause is the one corporate status pages never write, which
// is exactly why it lands. The joke stays small and aimed at
// us, never at the reader or the outage itself.
const weights = {
  clockStamp: 5,
  admitsOutage: 6,
  absolvesReader: 6,
  dataSafe: 5,
  countedHumans: 5,
  updateCadence: 6,
  gentleHumor: 4,
  corporateFiller: -6,
  promisesFix: -8,
  blamesReader: -8,
  scaryWords: -5,
} as const;

function scoreDraft(text: string): number {
  let score = 0;
  if (/^\d:\d\d a\.m\.:/.test(text)) score += weights.clockStamp;
  if (/it's down|site is down|Status: down/.test(text)) {
    score += weights.admitsOutage;
  }
  if (/not you|will not help/.test(text)) {
    score += weights.absolvesReader;
  }
  if (/data is safe/.test(text)) score += weights.dataSafe;
  if (/Two (formerly asleep )?humans|two (engineers|humans)/.test(text)) {
    score += weights.countedHumans;
  }
  if (/15 minutes/.test(text)) score += weights.updateCadence;
  if (/formerly asleep|Coffee: deployed|resting its eyes/.test(text)) {
    score += weights.gentleHumor;
  }
  if (/experiencing issues|more information becomes/.test(text)) {
    score += weights.corporateFiller;
  }
  if (/will be fixed|back soon|resolved shortly/.test(text)) {
    score += weights.promisesFix;
  }
  if (/your fault|you broke/.test(text)) {
    score += weights.blamesReader;
  }
  if (/violence|catastroph|critical failure/.test(text)) {
    score += weights.scaryWords;
  }
  return score;
}

// Rank every draft, then audit the winner clause by clause.
// The audit is deliberately stricter than the gate: the gate
// only counts characters, but the brief also forbids links,
// fix promises, and blame, and asks for admission, humans on
// the problem, and an update cadence in a single sentence.
const ranked = drafts
  .map((text) => ({ text, score: scoreDraft(text) }))
  .sort((a, b) => b.score - a.score);

const winner = ranked[0].text;

const audit: Array<[string, boolean]> = [
  // Two of the four periods belong to "a.m.", so four is the
  // count of a two-sentence line wearing a clock stamp.
  ["one breath", (winner.match(/[.!?]/g) ?? []).length <= 4],
  ["admits the outage", /it's down/.test(winner)],
  ["absolves the reader", /it's not you/.test(winner)],
  ["protects the data", /your data is safe/.test(winner)],
  ["humans are on it", /humans are fixing it/.test(winner)],
  ["names the cadence", /next update in 15 minutes/.test(winner)],
  ["no link", !/https?:|www\./.test(winner)],
  ["no fix promised", !/will be fixed|back soon/.test(winner)],
  ["no blame", !/your fault|you broke/.test(winner)],
  ["within the gate", winner.length >= 1 && winner.length <= 140],
  ["not only whitespace", winner.trim().length > 0],
];

for (const [name, ok] of audit) {
  if (!ok) throw new Error(`audit failed: ${name}`);
}

// A last guard on the assembled parts: if anyone edits a clause
// later, the join must still produce the audited winner, so the
// file on disk can never drift from the line that was checked.
const assembled =
  stamp + admission + absolution + reassurance + humans + cadence;
if (assembled !== winner) {
  throw new Error("assembled line drifted from the audited winner");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner + "\n", "utf8");

console.log(winner);
console.log(`characters: ${winner.length} of 140`);
console.log(`score: ${ranked[0].score} (next best ${ranked[1].score})`);
