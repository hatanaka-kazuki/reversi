export default function GameControls({
  open,
}: {
  open: (page: "home" | "stats" | "settings") => void;
}) {
  return (
    <nav className="flex gap-2">
      <button className="primary flex-1" onClick={() => open("home")}>
        新しい対局
      </button>
      <button onClick={() => open("stats")}>成績</button>
      <button onClick={() => open("settings")}>設定</button>
    </nav>
  );
}
