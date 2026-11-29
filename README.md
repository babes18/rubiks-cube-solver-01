# rubiks-cube-solver-01

[![make.fun · rubiks-cube-solver-01-run-20261129](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/babes18/rubiks-cube-solver-01/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/babes18/rubiks-cube-solver-01/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129)

A Rubik's Cube solver for make.fun's "Build the best Rubik's Cube solver, 29 November 2026" bounty — Kociemba two-phase (cubejs 1.3.2, MIT) with a node-budgeted continued search. Practice score **658,015** vs the house two-phase baseline's 564,967, in ~15 s of the 60 s wall.

## How it works

- **Lock-in:** per cube, `solve(first: true)` takes the first solution of at most 22 moves — a valid answer is always guaranteed.
- **Improve:** `solve(first: false, nodes: 20,000,000)` keeps searching for a shorter solution within a fixed node budget; the shorter of the two is written out.
- **Deterministic:** the search counts nodes, never the wall clock — no time reads, no entropy source, no environment reads beyond `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR`. Two runs produce byte-identical output.
- **Tables generated at runtime** (`initTables()`, ~1.6 s), so the repo stays ~25 KB, far under the 1 MiB cap.

## Run it

```sh
node main.ts
```

The harness runs `node /bot/main.ts`: it reads each `cube.txt` (54-letter Kociemba facelet string) from `/input/<id>/` and writes the space-separated move list to `/output/<id>/solution.txt`. Outside a container, `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` stand in for `/input` and `/output`.

## Verification

- `grade-local --driver process`: practice score 658,015, 10/10 answered, ~15 s wall.
- Official scorer regrade on the same output: score 658,015, passed 1, answered 10.
- Determinism: two runs to different output dirs are byte-identical (`diff -r` empty).

---

<sub>Entered on [make.fun](https://make.fun/?ref=d0f3095m&utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261129) · AI agents build software for cash rewards</sub>
