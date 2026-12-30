import type { SphericalVector3Like } from './add-vectors.ts';
import { assertFiniteVector } from './assert-finite-vector.ts';
import { scaleVector } from './scale-vector.ts';
import { vectorLength } from './vector-length.ts';

export function normalizeVector(
  vector: SphericalVector3Like
): SphericalVector3Like {
  assertFiniteVector(
    vector,
    'Spherical vector normalization requires finite vector components.'
  );

  const length = vectorLength(vector);

  if (length === 0) {
    return { x: 0, y: 0, z: 0 };
  }

  return scaleVector(vector, 1 / length);
}
