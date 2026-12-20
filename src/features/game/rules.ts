import { opposite, type Cell, type Color } from "./types";
export function flips(board: Cell[], color: Color, pos: number) {
  const result: number[] = [];
  if (board[pos] !== 0) return result;
  for (const dx of [-1, 0, 1])
    for (const dy of [-1, 0, 1]) {
      if (!dx && !dy) continue;
      const line: number[] = [];
      for (
        let x = (pos % 8) + dx, y = Math.floor(pos / 8) + dy;
        x >= 0 && x < 8 && y >= 0 && y < 8;
        x += dx, y += dy
      ) {
        const i = y * 8 + x;
        if (board[i] === opposite(color)) line.push(i);
        else {
          if (board[i] === color) result.push(...line);
          break;
        }
      }
    }
  return result;
}
export function legal(board: Cell[], color: Color) {
  return board.flatMap((_, i) => (flips(board, color, i).length ? [i] : []));
}
export function score(board: Cell[]) {
  return {
    black: board.filter((v) => v === 1).length,
    white: board.filter((v) => v === -1).length,
  };
}
