import { FULL_TURN_RADIANS } from '../radians/full-turn-radians.ts';
import { HALF_TURN_RADIANS } from '../radians/half-turn-radians.ts';

export function normalizeLongitudeRadians(longitudeRadians: number): number {
  return (
    ((((longitudeRadians + HALF_TURN_RADIANS) % FULL_TURN_RADIANS) +
      FULL_TURN_RADIANS) %
      FULL_TURN_RADIANS) -
    HALF_TURN_RADIANS
  );
}
