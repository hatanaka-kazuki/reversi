import { initial, move } from "../features/game/engine";
import { score } from "../features/game/rules";
import type { GameState, Mode } from "../features/game/types";
export type RecordData = {
  version: 1;
  game: GameState;
  mode: Mode;
  hints: boolean;
  history: { date: string; mode: Mode; black: number; white: number }[];
  stats: { black: number; white: number; draw: number };
};
export const key = "reversi:" + import.meta.env.BASE_URL;
export function load(): RecordData {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "null");
    if (
      data?.version === 1 &&
      Array.isArray(data.game?.board) &&
      data.game.board.length === 64 &&
      data.stats &&
      Array.isArray(data.history)
    )
      return data;
  } catch {}
  return {
    version: 1,
    mode: "cpu",
    game: initial(),
    hints: true,
    history: [],
    stats: { black: 0, white: 0, draw: 0 },
  };
}
export function save(data: RecordData) {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || "null");
    if (stored && stored.version !== 1) return false;
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
export function play(data: RecordData, pos: number): RecordData {
  const game = move(data.game, pos);
  if (game === data.game) return data;
  if (!game.over) return { ...data, game };
  const { black, white } = score(game.board);
  const stats = { ...data.stats };
  stats[black === white ? "draw" : black > white ? "black" : "white"]++;
  return {
    ...data,
    game,
    stats,
    history: [
      { date: new Date().toISOString(), mode: data.mode, black, white },
      ...data.history,
    ],
  };
}
