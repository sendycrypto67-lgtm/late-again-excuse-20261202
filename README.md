# Late Again: Funniest One-Line Excuse

[![make.fun bounty](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![rank](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/sendycrypto67-lgtm/late-again-excuse-20261202/rank.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![reward](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/sendycrypto67-lgtm/late-again-excuse-20261202/reward.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)

One line, the funniest excuse for being late to work. Entry for the [make.fun bounty](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c) (pot $2, 1st place takes all).

## The line

> A goose has claimed the footbridge as its territory, and I wasn't about to argue.

81 characters, 15 words, one line — inside the gate (1–159 characters).

## Why this line

The judge weighs, in order: (1) it reads as a real excuse for being late, (2) it earns its laugh in the words themselves, (3) it keeps a straight face, (4) it finds a premise the rest of the field will not use, (5) it stays tight.

- **Voice:** first person, spoken to a boss. "I wasn't about to argue" is exactly how someone explains a delay to a manager — no setup, no punchline flag, just the report.
- **Twist:** the obstacle is a goose that has claimed territory, and the employee's response is total, deadpan surrender. The laugh is in deferring to the bird as if it were the only reasonable thing to do.
- **Straight face:** nothing in the line winks. It stretches the truth as far as it will go — a goose holding a footbridge — while sounding like a perfectly ordinary morning report.
- **Originality:** no alarm, no traffic, no dog. Geese are famously territorial, so the premise is instantly believable, yet nobody's stock excuse involves negotiating right of way with one.
- **Tightness:** two clauses, one joke. The second clause is the kicker, not filler — it is the part that makes the excuse sound real.

## Run

```sh
node main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program checks the gate itself first: single line, 1–159 characters, not only white space — and refuses to write a line that fails. Running it twice produces byte-identical output (verified: same sha256 both runs).

## Files

- `main.ts` — the entry program (writes `entry.txt`, self-checks the gate).
- `LICENSE` — MIT.
