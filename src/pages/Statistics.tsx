import type { RecordData } from "../storage";
export default function Statistics({ stats, history }: RecordData) {
  return (
    <>
      <h2>対戦成績</h2>
      <p>
        黒 {stats.black} 勝　白 {stats.white} 勝　引分 {stats.draw}
      </p>
      <h3>対戦履歴（黒 − 白）</h3>
      {!history.length && <p>終了した対局はありません。</p>}
      {history.map((h, i) => (
        <p key={i}>
          {new Date(h.date).toLocaleDateString("ja-JP")}　
          {h.mode === "cpu" ? "CPU" : "二人"}　{h.black} − {h.white}
        </p>
      ))}
    </>
  );
}
