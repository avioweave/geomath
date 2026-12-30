import { FULL_TURN_RADIANS } from '../radians/full-turn-radians.ts';

export function normalizeLongitudeRadiansPositive(
  longitudeRadians: number
): number {
  return (
    ((longitudeRadians % FULL_TURN_RADIANS) + FULL_TURN_RADIANS) %
    FULL_TURN_RADIANS
  );
}
