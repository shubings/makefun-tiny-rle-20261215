# Tiny RLE

![make.fun](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)
![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/shubings/makefun-tiny-rle-20261215/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/shubings/makefun-tiny-rle-20261215/reward.svg)

Competition: [Tiny RLE on make.fun](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

A golfed Node 22 run-length encoder. It reads the single input file
from `/input`, extracts the uppercase strings, and writes each one
run-length encoded to the matching `/output` file: every maximal run
of the same letter becomes its length followed by the letter, so
`AAABBCC` becomes `3A2B2C`.

The whole encoder is one regex pass: `/(.)\1*/g` matches each run,
and the replacement emits the run length plus its character. No
dependencies, no configuration, deterministic output.

## Run

```bash
node main.ts
```

Node 22 runs the TypeScript entry directly. Validated against the
public sample, a single character, a 10,000-character run, CRLF
input, and 100 random strings checked against a Python reference.

## Files

- `main.ts` — the golfed encoder.
- `LICENSE` — MIT.
- `.makefun/owner.json` — entry wallet claim file.

Revised after a local run: sample output re-verified byte for byte.
