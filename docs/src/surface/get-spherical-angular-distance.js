import { assertFiniteVector } from '../vector/assert-finite-vector.js';
import { createSurfaceNormal } from '../vector/create-surface-normal.js';
import { normalizeVector } from '../vector/normalize-vector.js';
import { vectorLength } from '../vector/vector-length.js';

export function getSphericalAngularDistance(left, right) {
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

function normalizeAngularDistanceInput(input) {
  if ('latitudeRadians' in input) {
    return createSurfaceNormal(input.latitudeRadians, input.longitudeRadians);
  }

  assertFiniteVector(
    input,
    'Spherical angular distance requires finite vector components.'
  );

  return normalizeVector(input);
}
