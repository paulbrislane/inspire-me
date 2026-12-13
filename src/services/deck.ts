/** Draw each brief once per cycle and avoid repeats where cycles meet. */
export function drawBrief(
  catalogue: readonly string[],
  remaining: readonly string[],
  current: string | undefined,
  random = Math.random,
) {
  const pool = remaining.length ? remaining : catalogue;
  const eligible = pool.filter((id) => id !== current);
  const next = eligible[Math.floor(random() * eligible.length)];

  if (next === undefined) return null;

  return { id: next, remaining: pool.filter((id) => id !== next) };
}
