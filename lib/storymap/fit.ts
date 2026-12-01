/**
 * How much a card must shrink to fit the room the screen gives it: 1 when
 * it already fits (cards never grow), otherwise the ratio of the room to
 * the card's natural height.
 */
export function fitScale(naturalHeight: number, availableHeight: number): number {
  if (naturalHeight <= 0 || availableHeight <= 0) return 1;
  return Math.min(1, availableHeight / naturalHeight);
}
