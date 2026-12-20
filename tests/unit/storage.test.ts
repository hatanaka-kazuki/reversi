import { afterEach, expect, it, vi } from "vitest";
import { load, save, play } from "../../src/storage";
afterEach(() => {
  vi.unstubAllGlobals();
});
it("round trips progress and preferences", () => {
  let value: string | null = null;
  vi.stubGlobal("localStorage", {
    getItem: () => value,
    setItem: (_: string, v: string) => {
      value = v;
    },
  });
  const data = play({ ...load(), hints: false }, 19);
  expect(save(data)).toBe(true);
  expect(load()).toEqual(data);
});
it("preserves newer schemas", () => {
  const setItem = vi.fn();
  vi.stubGlobal("localStorage", { getItem: () => '{"version":2}', setItem });
  expect(save(load())).toBe(false);
  expect(setItem).not.toHaveBeenCalled();
});
