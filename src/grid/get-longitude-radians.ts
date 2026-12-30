import { FULL_TURN_RADIANS } from '../radians/full-turn-radians.ts';
import { HALF_TURN_RADIANS } from '../radians/half-turn-radians.ts';
import { wrapColumn } from './wrap-column.ts';

export function getLongitudeRadians(
  columnCount: number,
  column: number,
  offset: number
): number {
  const wrappedIndex = wrapColumn(column + offset, columnCount);
  const step = FULL_TURN_RADIANS / columnCount;
  return -HALF_TURN_RADIANS + (wrappedIndex + 0.5) * step;
}
