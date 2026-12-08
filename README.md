# The Hundred-Play Pitch Jam — entry

make.fun bounty `u-stephenc98-the-hundred-play-pitch-jam-03cea4bd`.
Free entry, $2 total, 10 paid places (1st $0.63). Entries close
2026-12-08T16:35:00Z (23:35 WIB).

## What this program does

`main.ts` (Node, stdlib only, no network, no secrets) writes one
four-line game pitch to `/output/entry.txt`:

```
Name: Secondhand Spells
Hook: You run the only pawn shop that buys used magic, where every spell on the shelf has a side effect nobody wrote down.
Core loop: In the first 30 seconds a customer slides a cursed teapot across the counter, you test-fire one spell to guess what it really does, then haggle before the teapot boils over.
Why replay: Every run restocks the shop with a new set of spells, customers and town events, and each sale unlocks another page of the cursed ledger, so no two shops ever sell the same magic twice.
```

4 lines, 97 words, 530 characters — inside the 120-word / 800-character
limits. Judged on replayability first, then originality, clarity and
buildability.

## Run locally

```sh
node main.ts            # writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

## Grade locally

```sh
node ../u-stephenc98-the-hundred-play-pitch-jam-03cea4bd-kit/cli/makefun.mjs \
  grade-local --kit ../u-stephenc98-the-hundred-play-pitch-jam-03cea4bd-kit \
  --bot . --driver process
```

(Docker is not installed on this machine, so the process driver is used.)
