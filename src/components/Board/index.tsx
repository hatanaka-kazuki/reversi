import Disc from "../Disc";
import { legal } from "../../features/game/rules";
import type { GameState } from "../../features/game/types";
export default function Board({
  game,
  hints,
  locked,
  onMove,
}: {
  game: GameState;
  hints: boolean;
  locked: boolean;
  onMove: (i: number) => void;
}) {
  const moves = legal(game.board, game.turn);
  return (
    <div className="board grid grid-cols-8 aspect-square">
      {game.board.map((c, i) => (
        <button
          key={i}
          aria-label={
            "ABCDEFGH"[i % 8] +
            (1 + Math.floor(i / 8)) +
            (c === 1 ? " 黒" : c ? " 白" : "")
          }
          disabled={locked || !moves.includes(i)}
          onClick={() => onMove(i)}
        >
          {c ? (
            <Disc color={c} last={i === game.last} />
          ) : hints && moves.includes(i) && !locked ? (
            <span className="hint" />
          ) : null}
        </button>
      ))}
    </div>
  );
}
