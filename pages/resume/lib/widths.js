// percentage widths for `n` colours that shrink by `ratio` each step, handed out by rank (lowest = widest).
// five colours at 0.618 -> 42, 26, 16, 10, 6. adds up to 100 when every colour has its own rank
export const widths = (n, ranks, ratio = 0.618) => {
  // only the order of the ranks is used, so a list that's too long or has gaps still works
  const mine = Array.from({ length: n }, (_, i) => ranks[i] ?? Infinity)
  const sorted = [...mine].sort((a, b) => a - b)
  const total = mine.reduce((sum, _, i) => sum + ratio ** i, 0)
  return mine.map((r) => (100 * ratio ** sorted.indexOf(r)) / total)
}
