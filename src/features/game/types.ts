export type Color = 1 | -1;
export type Cell = Color | 0;
export type Mode = "cpu" | "local";
export type GameState = {
  board: Cell[];
  turn: Color;
  passed: boolean;
  over: boolean;
  last: number | null;
};
export const opposite = (color: Color): Color => (color === 1 ? -1 : 1);
