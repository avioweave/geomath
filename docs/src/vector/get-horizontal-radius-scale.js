import { MIN_HORIZONTAL_SCALE } from '../radians/min-horizontal-scale.js';

export function getHorizontalRadiusScale(latitudeRadians) {
  return Math.max(MIN_HORIZONTAL_SCALE, Math.abs(Math.cos(latitudeRadians)));
}
