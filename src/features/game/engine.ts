import { opposite, type GameState, type Cell } from "./types";
import { flips, legal } from "./rules";
export function initial(): GameState {
  const board = Array<Cell>(64).fill(0);
  board[27] = board[36] = -1;
  board[28] = board[35] = 1;
  return { board, turn: 1, passed: false, over: false, last: null };
}
export function move(state: GameState, pos: number): GameState {
  const changes = flips(state.board, state.turn, pos);
  if (state.over || !changes.length) return state;
  const board = state.board.slice();
  for (const i of [pos, ...changes]) board[i] = state.turn;
  const next = opposite(state.turn);
  const skip = !legal(board, next).length;
  const over = skip && !legal(board, state.turn).length;
  return {
    board,
    turn: skip ? state.turn : next,
    passed: skip && !over,
    over,
    last: pos,
  };
}
