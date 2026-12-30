import { MIN_HORIZONTAL_SCALE } from '../radians/min-horizontal-scale.ts';
import type { SphericalVector3Like } from './add-vectors.ts';

export function getPoleSafeUpVector(
  normal: SphericalVector3Like
): SphericalVector3Like {
  if (Math.abs(normal.y) > 1 - MIN_HORIZONTAL_SCALE) {
    return { x: 0, y: 0, z: 1 };
  }

  return { x: 0, y: 1, z: 0 };
}
