import type { Mode } from "../features/game/types";
export default function Home({
  start,
  ongoing,
}: {
  start: (mode: Mode) => void;
  ongoing: boolean;
}) {
  return (
    <>
      <h2>新しい対局</h2>
      {ongoing && <p>開始すると進行中の対局は終了し、成績には残りません。</p>}
      <button className="primary" onClick={() => start("cpu")}>
        CPU と対戦（あなたが黒）
      </button>
      <button onClick={() => start("local")}>この端末で二人対戦</button>
    </>
  );
}
