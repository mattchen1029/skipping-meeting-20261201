// The Funniest Excuse for Skipping a Meeting — make.fun entry (Node 22,
// standard library only).
//
// What it does, in plain terms: it writes one line — the funniest excuse
// for skipping a meeting — to /output/entry.txt (or to the directory named
// by MAKEFUN_OUTPUT_DIR when run locally). The line is a single line of
// UTF-8 text, 1 to 140 characters, as the gate requires.
//
// Run it locally first to see the line:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
//
// Inside the grader the output directory is /output; outside it, the
// MAKEFUN_OUTPUT_DIR environment variable stands in for /output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line, written by hand for this competition. Why this one:
// - It IS an excuse for skipping a meeting ("I have to skip it").
// - The laugh comes from one small true detail: the oven has supposedly
//   been on since 2019, so the "emergency" is seven years overdue and
//   still, somehow, urgent right now.
// - It sounds like something a real person would actually say in a chat
//   message to dodge a meeting — deadpan, specific, no setup wasted.
// - It is fresh: the classic "left the oven on" excuse, twisted by a date
//   that makes it absurd instead of believable.
const LINE =
  'Sorry, I have to skip it — I just remembered I left my oven on in 2019 and I need to go check.';

const MIN_CHARS = 1;
const MAX_CHARS = 140;
const OUTPUT_NAME = 'entry.txt';

function validateLine(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(`line must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('line must be a single line');
  }
  if (!line.trim()) {
    throw new Error('line must not be only whitespace');
  }
  // The gate reads the file as UTF-8 text; a stray control character would
  // still count toward the 140 but could garble the line on the feed, so
  // refuse any character below the space that is not already excluded above.
  for (const ch of line) {
    if (ch.codePointAt(0)! < 0x20) {
      throw new Error('line must not contain control characters');
    }
  }
}

function writeEntry(line: string, outDir: string): void {
  validateLine(line);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_NAME), line, 'utf8');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeEntry(LINE, outDir);
console.log(`Wrote ${LINE.length} chars to ${join(outDir, OUTPUT_NAME)}`);
