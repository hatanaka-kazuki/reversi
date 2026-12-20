import { move } from "./engine";
import { legal } from "./rules";
import { evaluate } from "./evaluation";
import type { GameState } from "./types";
export function choose(s: GameState) {
  return legal(s.board, s.turn)
    .map((i) => {
      const next = move(s, i);
      const replies = legal(next.board, next.turn);
      const values = replies.map((j) => evaluate(move(next, j), s.turn));
      return {
        i,
        value: next.over
          ? evaluate(next, s.turn)
          : (next.turn === s.turn ? Math.max : Math.min)(...values),
      };
    })
    .sort((a, b) => b.value - a.value)[0]?.i;
}
