import { useState } from "react";
import { useGame } from "./hooks/useGame";
import { initial } from "./features/game/engine";
import { play } from "./storage";
import GameControls from "./components/GameControls";
import Game from "./pages/Game";
import Home from "./pages/Home";
import Statistics from "./pages/Statistics";
import Settings from "./pages/Settings";
export default function App() {
  const { data, set, saved, thinking } = useGame();
  const [page, open] = useState<"game" | "home" | "stats" | "settings">("game");
  return (
    <main className="mx-auto flex flex-col gap-4">
      <header className="flex items-center gap-2">
        <img
          width="34"
          className="rounded-xl"
          src={import.meta.env.BASE_URL + "icons/192.png"}
          alt=""
        />
        <h1 className="text-3xl font-bold tracking-tight">Reversi</h1>
        <small className="ml-auto">
          {data.mode === "cpu" ? "CPU 対戦" : "二人対戦"}
        </small>
      </header>
      {!saved && <p>この端末に保存できません。</p>}
      {page === "game" ? (
        <>
          <Game
            data={data}
            thinking={thinking}
            onMove={(i) => set((d) => play(d, i))}
          />
          <GameControls open={open} />
        </>
      ) : (
        <>
          {page === "home" && (
            <Home
              ongoing={!data.game.over && data.game.last !== null}
              start={(mode) => {
                set((d) => ({ ...d, mode, game: initial() }));
                open("game");
              }}
            />
          )}
          {page === "stats" && <Statistics {...data} />}
          {page === "settings" && (
            <Settings
              hints={data.hints}
              toggle={() => set((d) => ({ ...d, hints: !d.hints }))}
            />
          )}
          <button onClick={() => open("game")}>盤面に戻る</button>
        </>
      )}
    </main>
  );
}
