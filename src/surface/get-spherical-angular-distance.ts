import type { SphericalVector3Like } from '../vector/add-vectors.ts';
import { assertFiniteVector } from '../vector/assert-finite-vector.ts';
import { createSurfaceNormal } from '../vector/create-surface-normal.ts';
import { normalizeVector } from '../vector/normalize-vector.ts';
import { vectorLength } from '../vector/vector-length.ts';
import type { SphericalSurfaceCoordinateLike } from './get-spherical-surface-coordinate.ts';

export type SphericalAngularDistanceInput =
  SphericalSurfaceCoordinateLike | SphericalVector3Like;

export function getSphericalAngularDistance(
  left: SphericalAngularDistanceInput,
  right: SphericalAngularDistanceInput
): number {
  const leftNormal = normalizeAngularDistanceInput(left);
  const rightNormal = normalizeAngularDistanceInput(right);

  if (vectorLength(leftNormal) === 0 || vectorLength(rightNormal) === 0) {
    throw new RangeError(
      'Spherical angular distance requires non-zero vectors.'
    );
  }

  const dotProduct =
    leftNormal.x * rightNormal.x +
    leftNormal.y * rightNormal.y +
    leftNormal.z * rightNormal.z;

  return Math.acos(Math.max(-1, Math.min(1, dotProduct)));
}

function normalizeAngularDistanceInput(
  input: SphericalAngularDistanceInput
): SphericalVector3Like {
  if ('latitudeRadians' in input) {
    return createSurfaceNormal(input.latitudeRadians, input.longitudeRadians);
  }

  assertFiniteVector(
    input,
    'Spherical angular distance requires finite vector components.'
  );

  return normalizeVector(input);
}
