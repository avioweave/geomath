import { FULL_TURN_RADIANS } from '../radians/full-turn-radians.js';
import { HALF_TURN_RADIANS } from '../radians/half-turn-radians.js';
import { wrapColumn } from './wrap-column.js';

export function getLongitudeRadians(columnCount, column, offset) {
  const wrappedIndex = wrapColumn(column + offset, columnCount);
  const step = FULL_TURN_RADIANS / columnCount;
  return -HALF_TURN_RADIANS + (wrappedIndex + 0.5) * step;
}
