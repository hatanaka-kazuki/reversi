export default function Settings({
  hints,
  toggle,
}: {
  hints: boolean;
  toggle: () => void;
}) {
  return (
    <>
      <h2>設定</h2>
      <label>
        <input type="checkbox" checked={hints} onChange={toggle} />{" "}
        置ける場所に点を表示
      </label>
      <p>配色は端末の設定に合わせて切り替わります。</p>
      <details>
        <summary>ホーム画面に追加するには</summary>iPhone・iPad は Safari
        の共有メニューから「ホーム画面に追加」を選びます。Android は Chrome
        のメニューから「ホーム画面に追加」を選びます。
      </details>
    </>
  );
}
