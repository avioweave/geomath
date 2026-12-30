import { FULL_TURN_RADIANS } from '../radians/full-turn-radians.js';

export function normalizeLongitudeRadiansPositive(longitudeRadians) {
  return (
    ((longitudeRadians % FULL_TURN_RADIANS) + FULL_TURN_RADIANS) %
    FULL_TURN_RADIANS
  );
}
