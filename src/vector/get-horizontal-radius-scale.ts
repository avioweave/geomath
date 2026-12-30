import { MIN_HORIZONTAL_SCALE } from '../radians/min-horizontal-scale.ts';

export function getHorizontalRadiusScale(latitudeRadians: number): number {
  return Math.max(MIN_HORIZONTAL_SCALE, Math.abs(Math.cos(latitudeRadians)));
}
