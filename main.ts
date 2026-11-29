// Rubik's Cube solver for make.fun (rubiks-cube-solver-01-run-20261129).
// Kociemba two-phase (cubejs 1.3.2, MIT — see LICENSE/NOTICE) with a
// node-budgeted continued search: lock in the first solution (<=22 moves),
// then keep searching for a shorter one within a fixed node budget.
// Node-counted, never the clock: fully deterministic across runs.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const NODES_PER_CUBE = 20_000_000;
const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(id + ' bad cube');
  const lock = solve(cube, { maxLength: 22, first: true });
  const imp = solve(cube, { maxLength: 22, nodes: NODES_PER_CUBE, first: false });
  const best = imp.moves && imp.moves.length < lock.moves.length ? imp.moves : lock.moves;
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), best.map(moveName).join(' ') + '\n');
}
