import Disc from "../Disc";
import type { RecordData } from "../../storage";
import { score } from "../../features/game/rules";
export default function ScoreBoard({ game, mode }: RecordData) {
  const { black, white } = score(game.board);
  return (
    <div className="flex gap-3">
      {([1, -1] as const).map((c) => (
        <div
          key={c}
          className={
            "player flex flex-1 items-center gap-2 " +
            (!game.over && game.turn === c ? "active" : "")
          }
        >
          <Disc color={c} />
          {mode === "cpu"
            ? c === 1
              ? "あなた"
              : "CPU"
            : c === 1
              ? "黒"
              : "白"}
          <b className="ml-auto text-2xl">{c === 1 ? black : white}</b>
        </div>
      ))}
    </div>
  );
}
