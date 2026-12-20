import { it, expect } from "vitest";
import { initial, move } from "../../src/features/game/engine";
import { legal, score, flips } from "../../src/features/game/rules";
import { choose } from "../../src/features/game/ai";
import { load, play } from "../../src/storage";
it("opens with four moves and rejects illegal moves", () => {
  const s = initial();
  expect(legal(s.board, 1)).toEqual([19, 26, 37, 44]);
  expect(move(s, 0)).toBe(s);
  expect(move(s, 27)).toBe(s);
  expect(score(move(s, 19).board)).toEqual({ black: 4, white: 1 });
  expect(s.board[27]).toBe(-1);
  expect(legal(s.board, 1)).toContain(choose(s));
});
it("flips in eight directions", () => {
  const b = initial().board.fill(0);
  for (const d of [-9, -8, -7, -1, 1, 7, 8, 9]) {
    b[27 + d] = -1;
    b[27 + 2 * d] = 1;
  }
  expect(flips(b, 1, 27)).toHaveLength(8);
});
it("passes and records a result only once", () => {
  let d = load(),
    passed = false;
  for (let i = 0; i < 60 && !d.game.over; i++) {
    d = play(d, legal(d.game.board, d.game.turn)[0]);
    passed ||= d.game.passed;
  }
  expect(passed).toBe(true);
  expect(d.game.over).toBe(true);
  expect(play(d, 0).history).toHaveLength(1);
  expect(d.stats.black + d.stats.white + d.stats.draw).toBe(1);
});
