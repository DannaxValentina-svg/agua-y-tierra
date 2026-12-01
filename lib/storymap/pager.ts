/**
 * The card a one-step move lands on: from the card nearest the current
 * scroll position, one forward or back, kept within the first and last.
 * `tops` are the cards' page offsets, in order.
 */
export function nextCardTop(tops: number[], scrollY: number, direction: 1 | -1): number | null {
  if (tops.length === 0) return null;
  let current = 0;
  for (let i = 1; i < tops.length; i++) {
    if (Math.abs(tops[i] - scrollY) < Math.abs(tops[current] - scrollY)) current = i;
  }
  const target = Math.min(tops.length - 1, Math.max(0, current + direction));
  return target === current ? null : tops[target];
}
