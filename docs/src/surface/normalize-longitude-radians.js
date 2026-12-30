import { FULL_TURN_RADIANS } from '../radians/full-turn-radians.js';
import { HALF_TURN_RADIANS } from '../radians/half-turn-radians.js';

export function normalizeLongitudeRadians(longitudeRadians) {
  return (
    ((((longitudeRadians + HALF_TURN_RADIANS) % FULL_TURN_RADIANS) +
      FULL_TURN_RADIANS) %
      FULL_TURN_RADIANS) -
    HALF_TURN_RADIANS
  );
}
