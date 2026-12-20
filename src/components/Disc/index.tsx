import type { Color } from "../../features/game/types";
export default function Disc({
  color,
  last = false,
}: {
  color: Color;
  last?: boolean;
}) {
  return (
    <span
      className={
        "disc " + (color === 1 ? "black" : "white") + (last ? " last" : "")
      }
    />
  );
}
