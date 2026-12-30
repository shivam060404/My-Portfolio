export function grid(seed: number) {
  let n = seed;
  const blocked = Array.from({ length: 36 }, (_, i) => {
    n = (n * 16807) % 2147483647;
    return (
      i !== 0 &&
      i % 6 !== 0 &&
      i % 6 !== 5 &&
      Math.floor(i / 6) % 2 === 1 &&
      n % 3 === 0
    );
  });
  const route = [0],
    seen = new Set(route);
  function walk(cell: number) {
    const x = cell % 6;
    for (const next of [
      x < 5 ? cell + 1 : -1,
      cell + 6,
      x > 0 ? cell - 1 : -1,
      cell - 6,
    ]) {
      if (next < 0 || next >= 36 || blocked[next] || seen.has(next)) continue;
      seen.add(next);
      route.push(next);
      walk(next);
      route.push(cell);
    }
  }
  walk(0);
  return {
    route: route.slice(
      0,
      Math.max(...Array.from(seen, (x) => route.indexOf(x))) + 1,
    ),
    blocked,
  };
}
