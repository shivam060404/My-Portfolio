import { grid } from "../src/lib/grid";
import { it, expect } from "vitest";
it("covers reachable terrain without crossing obstacles", () => {
  const { blocked, route } = grid(42);
  expect(route).toEqual(grid(42).route);
  expect(new Set(route).size).toBe(blocked.filter((b) => !b).length);
  route.forEach((i, j) => {
    expect(blocked[i]).toBe(false);
    if (j) expect([1, 6]).toContain(Math.abs(i - route[j - 1]));
  });
});
