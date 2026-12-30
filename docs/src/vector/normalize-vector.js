import { assertFiniteVector } from './assert-finite-vector.js';
import { scaleVector } from './scale-vector.js';
import { vectorLength } from './vector-length.js';

export function normalizeVector(vector) {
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
