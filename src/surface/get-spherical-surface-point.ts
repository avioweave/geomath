import { createSurfaceNormal } from '../vector/create-surface-normal.ts';
import { scaleVector } from '../vector/scale-vector.ts';
import type { SphericalSurfaceCoordinateLike } from './get-spherical-surface-coordinate.ts';

export function getSphericalSurfacePoint(
  radius: number,
  coordinate: SphericalSurfaceCoordinateLike
) {
  return scaleVector(
    createSurfaceNormal(
      coordinate.latitudeRadians,
      coordinate.longitudeRadians
    ),
    radius
  );
}
