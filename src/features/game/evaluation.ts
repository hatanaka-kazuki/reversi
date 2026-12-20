import type { GameState, Color } from "./types";
import { legal } from "./rules";
export function evaluate(state: GameState, color: Color) {
  const value = state.board.reduce<number>(
    (n, c, i) =>
      n + c * color * (!state.over && [0, 7, 56, 63].includes(i) ? 50 : 1),
    0,
  );
  return state.over
    ? value * 1000
    : value -
        legal(state.board, state.turn).length * (state.turn === color ? -2 : 2);
}
