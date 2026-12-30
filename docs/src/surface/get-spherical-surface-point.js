import { createSurfaceNormal } from '../vector/create-surface-normal.js';
import { scaleVector } from '../vector/scale-vector.js';

export function getSphericalSurfacePoint(radius, coordinate) {
  return scaleVector(
    createSurfaceNormal(coordinate.latitudeRadians, coordinate.longitudeRadians),
    radius
  );
}
