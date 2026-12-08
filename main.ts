// The Hundred-Play Pitch Jam — make.fun bounty
// u-stephenc98-the-hundred-play-pitch-jam-03cea4bd
//
// Writes one four-line game pitch to /output/entry.txt.
// Plain text, no code, no images. The gate (RULES.txt) requires
// /output/entry.txt to be UTF-8 text of 1 to 800 characters, not only
// whitespace. The pitch below is 4 lines, 97 words, 530 characters.
//
// The pitch is a fixed string: the program's job is only to emit it
// exactly, deterministically, every run. Standard input is closed and
// standard output is not read by the grader, so this program uses
// files only, as RULES.txt requires.
//
// Rules that shape this code (from the kit's RULES.txt):
// - Exactly four lines: Name, Hook (one sentence), Core loop (what the
//   player does in the first 30 seconds), Why replay (what makes every
//   run different and pulls you back).
// - Within 120 words or 800 characters, plain text.
// - Judged on replayability first, then originality, clarity and
//   buildability. The Why replay line therefore names concrete things
//   that change between runs (spell stock, customers, town events) and
//   a specific pull-back (unlocking pages of the cursed ledger).
// - The idea is original: no famous game's name, setting or rules, and
//   no generic label like roguelike, sandbox or battle royale.
// - The output dir is MAKEFUN_OUTPUT_DIR when set, else /output, the
//   same convention as the sibling entries in this workspace.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const PITCH = [
  'Name: Secondhand Spells',
  'Hook: You run the only pawn shop that buys used magic, where every spell on the shelf has a side effect nobody wrote down.',
  'Core loop: In the first 30 seconds a customer slides a cursed teapot across the counter, you test-fire one spell to guess what it really does, then haggle before the teapot boils over.',
  'Why replay: Every run restocks the shop with a new set of spells, customers and town events, and each sale unlocks another page of the cursed ledger, so no two shops ever sell the same magic twice.',
].join('\n');

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), PITCH + '\n', 'utf8');
