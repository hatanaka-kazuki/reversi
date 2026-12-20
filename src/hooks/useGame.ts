import { useEffect, useState } from "react";
import { load, save, play } from "../storage";
export function useGame() {
  const [data, set] = useState(load);
  const [saved, setSaved] = useState(true);
  const { game, mode } = data;
  const thinking = mode === "cpu" && game.turn === -1 && !game.over;
  useEffect(() => setSaved(save(data)), [data]);
  useEffect(() => {
    if (!thinking) return;
    const worker = new Worker(
      new URL("../workers/ai.worker.ts", import.meta.url),
      { type: "module" },
    );
    worker.onmessage = (e) =>
      set((d) => (d.game === game ? play(d, e.data) : d));
    worker.postMessage(game);
    return () => worker.terminate();
  }, [game, thinking]);
  return { data, set, saved, thinking };
}
