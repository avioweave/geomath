import type { SphericalVector3Like } from '../vector/add-vectors.ts';
import { assertFiniteVector } from '../vector/assert-finite-vector.ts';
import { normalizeVector } from '../vector/normalize-vector.ts';
import { vectorLength } from '../vector/vector-length.ts';
import { normalizeLongitudeRadians } from './normalize-longitude-radians.ts';

export type SphericalSurfaceCoordinateLike = {
  latitudeRadians: number;
  longitudeRadians: number;
};

export function getSphericalSurfaceCoordinate(
  point: SphericalVector3Like
): SphericalSurfaceCoordinateLike {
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
