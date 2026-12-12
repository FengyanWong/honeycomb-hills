'use strict';

const assert = require('node:assert/strict');
const game = require('./dist/engine.js');

// Rebuild the neighbourhood by measuring Euclidean distance on the drawn grid.
const links = game.cells.map(a => game.cells.flatMap((b, j) => {
  const distance = Math.hypot(a.x - b.x, a.y - b.y);
  return distance > 0 && distance < 2 ? [j] : [];
}));
assert.deepEqual(links, game.adjacent);
assert.equal(links.flat().length, 84);

function total(board) {
  let result = 0;
  for (let i = 0; i < board.length; i++) {
    const tile = board[i];
    if (!tile) continue;
    const around = links[i].map(j => board[j]);
    if (tile === 4) {
      if ([1, 2, 3].every(t => around.includes(t))) result += 5;
    } else {
      for (const other of around) {
        if (other === tile) result += 0.5;
        if (other === 4) result += 2;
      }
    }
  }
  return result;
}

const demonstration = Array(19).fill(0);
demonstration[9] = 4;
[1,2,3,1,2,3].forEach((t,i) => demonstration[links[9][i]] = t);
assert.equal(game.score(demonstration).total, total(demonstration));
assert.deepEqual(game.score(demonstration).full,[9]);

const hashes = new Set();
for (let seed = 1; seed <= 9999; seed++) {
  const s = game.start(seed);
  hashes.add(s.bag.join('') + s.board.join(''));
  assert.deepEqual(game.start(String(seed)), s);
  assert.equal(s.bag.length,16);
  assert.equal(s.board[9],4);
  assert.equal(game.score(s.board).total,0);
  assert.deepEqual([...s.bag,...s.board.filter(Boolean)].sort(),
    [1,1,1,1,1,2,2,2,2,2,3,3,3,3,3,4,4,4,4]);
  assert.equal(new Set(game.hand(s)).size,3);
}

let peak = 0;
for (const seed of ['2026-12-12',...Array.from({length:512},(_,i) => String(i+1))]) {
  const moves = [];
  let state = game.start(seed);
  const start = JSON.stringify(state);
  assert.throws(() => game.place(state, game.hand(state)[0], 9));
  assert.throws(() => game.place(state, 0, 0));
  assert.throws(() => game.place(state, game.hand(state)[0], 19));
  while (state.bag.length) {
    let best = -1;
    let choice;
    for (const tile of game.hand(state)) {
      state.board.forEach((v, i) => {
        if (v !== 0) return;
        const next = game.place(state, tile, i);
        const expected = total(next.board);
        assert.equal(game.score(next.board).total, expected);
        if (expected > best) {
          choice = [tile, i];
          best = expected;
        }
      });
    }
    assert.deepEqual(game.replay(seed, moves), state);
    moves.push(choice);
    state = game.place(state,...choice);
  }
  assert.equal(moves.length, 16);
  assert.deepEqual(game.replay(seed,moves), state);
  assert.equal(JSON.stringify(game.start(seed)),start);
  assert(!state.board.includes(0));
  peak = Math.max(peak,total(state.board));
}
assert(peak >= game.goals[2]);
console.log('Verified 9999 seeds (' + hashes.size + ' deals) and all candidate placements during 513 full games. Peak honey:', peak);
