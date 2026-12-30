import { assertFiniteVector } from '../vector/assert-finite-vector.js';
import { normalizeVector } from '../vector/normalize-vector.js';
import { vectorLength } from '../vector/vector-length.js';
import { normalizeLongitudeRadians } from './normalize-longitude-radians.js';

export function getSphericalSurfaceCoordinate(point) {
  assertFiniteVector(
    point,
    'Spherical surface coordinates require finite point components.'
  );

  if (vectorLength(point) === 0) {
    throw new RangeError(
      'Spherical surface coordinates require a non-zero point.'
    );
  }

  const normalizedPoint = normalizeVector(point);

  return {
    latitudeRadians: Math.asin(normalizedPoint.y),
    longitudeRadians: normalizeLongitudeRadians(
      Math.atan2(normalizedPoint.z, normalizedPoint.x)
    ),
  };
}
