// Funniest CAPTCHA One-Liner — make.fun entry.
// Writes one original one-line CAPTCHA joke to /output/entry.txt.
// Gate (from the bounty rules): UTF-8 text, 1-200 characters, a single
// line, not only whitespace. The judge then compares entries pairwise.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, in the CAPTCHA's own voice: fake-polite congratulations,
// then the smug reversal — passing perfectly is itself the proof of
// failure — then the sting: it orders the human to do worse next time.
// Why it should beat the field: the field is saturated with the
// "clicked in 0.4 seconds" angle and with traffic-light / bicycle grids
// (both already filed by several entrants), while no entrant's line
// inverts a perfect score into a failed test. It lands on the first
// read, it could only come from a CAPTCHA, and it is tight.
const LINE =
  "Congratulations, you scored 100% on proving you're human. No human ever scores 100%. Please try again, worse.";

// Freshness guard: the field is saturated with the click-speed angle
// ("in 0.4 seconds") and with traffic-light / bicycle grids, so the
// line must not drift into any of those clichés. Failing loudly here
// is better than submitting a line the judge has already read ten times.
function checkFresh(line: string): void {
  const lower = line.toLowerCase();
  const cliches = [
    "0.4 second",
    "0.3 second",
    "traffic light",
    "bicycle",
    "i'm not a robot",
    "select all",
  ];
  for (const cliche of cliches) {
    if (lower.includes(cliche)) {
      throw new Error(`freshness: line reuses the saturated angle ${cliche}`);
    }
  }
  // The joke's engine is the score inversion: a perfect score that is
  // itself the failure. Both halves must be present or the sting is gone.
  if (!lower.includes("100%") || !lower.includes("no human ever")) {
    throw new Error("freshness: line lost its score-inversion twist");
  }
  if (!line.endsWith("worse.")) {
    throw new Error("freshness: line must end on the sting, 'worse.'");
  }
}

// Checks the line against the bounty gate. Counts Unicode code points
// (what the gate counts as characters), and also reports byte length,
// which breaks exact ties on the leaderboard.
function checkLine(line: string): { chars: number; bytes: number } {
  const chars = [...line].length;
  const bytes = Buffer.byteLength(line, "utf8");
  if (chars < 1 || chars > 200) {
    throw new Error(`gate: line is ${chars} characters, must be 1-200`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate: line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: line must be a single line");
  }
  // No trailing newline: the gate counts the file content as-is, so the
  // file must be exactly the line, nothing more.
  if (line.endsWith("\n") || line.endsWith(" ")) {
    throw new Error("gate: line must not end with a newline or a space");
  }
  // No doubled spaces: a clean punchline has no slack in the wording.
  if (line.includes("  ")) {
    throw new Error("gate: line contains a doubled space");
  }
  return { chars, bytes };
}

checkFresh(LINE);
const stats = checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Re-read what landed on disk and verify it is byte-for-byte the line,
// first as text and then as raw bytes, so an encoding slip cannot hide.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("written entry.txt differs from the line");
}
const writtenBytes = readFileSync(outPath);
if (!writtenBytes.equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("written entry.txt differs from the line at byte level");
}
checkLine(written);
console.log(
  `wrote entry.txt: ${stats.chars} characters, ${stats.bytes} bytes`,
);
