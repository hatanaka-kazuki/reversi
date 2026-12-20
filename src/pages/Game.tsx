import Board from "../components/Board";
import ScoreBoard from "../components/ScoreBoard";
import { score } from "../features/game/rules";
import type { RecordData } from "../storage";
export default function Game({
  data,
  thinking,
  onMove,
}: {
  data: RecordData;
  thinking: boolean;
  onMove: (i: number) => void;
}) {
  const { game, mode } = data;
  const { black, white } = score(game.board);
  const turn = game.turn === 1 ? "黒" : "白";
  return (
    <>
      <ScoreBoard {...data} />
      <Board game={game} locked={thinking} hints={data.hints} onMove={onMove} />
      <div role="status" className="text-center font-bold">
        {game.passed && (game.turn === 1 ? "白はパス ・ " : "黒はパス ・ ")}
        {game.over
          ? black === white
            ? "引き分け"
            : (black > white ? "黒" : "白") + "の勝ち"
          : thinking
            ? "CPU が思考中…"
            : mode === "cpu"
              ? "あなたの番です"
              : turn + "の番です"}
      </div>
    </>
  );
}
