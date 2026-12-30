import { bench, describe } from 'vitest';

import { addVectors } from './add-vectors.ts';
import { createSurfaceNormal } from './create-surface-normal.ts';
import { crossProduct } from './cross-product.ts';
import { getHorizontalRadiusScale } from './get-horizontal-radius-scale.ts';
import { getPoleSafeUpVector } from './get-pole-safe-up-vector.ts';
import { normalizeVector } from './normalize-vector.ts';
import { projectOffsetToSphere } from './project-offset-to-sphere.ts';
import { scaleVector } from './scale-vector.ts';
import { vectorLength } from './vector-length.ts';

// Fixed inputs: benchmarks compare revisions, so the work must not vary.
const left = { x: 0.3, y: -0.7, z: 0.64 };
const right = { x: -0.51, y: 0.22, z: 0.83 };
const frame = {
  normal: normalizeVector(left),
  east: normalizeVector(crossProduct({ x: 0, y: 1, z: 0 }, left)),
  north: normalizeVector(right),
};

describe('vector', () => {
  bench('addVectors', () => {
    addVectors(left, right);
  });

  bench('scaleVector', () => {
    scaleVector(left, 1.5);
  });

  bench('crossProduct', () => {
    crossProduct(left, right);
  });

  bench('vectorLength', () => {
    vectorLength(left);
  });

  bench('normalizeVector', () => {
    normalizeVector(left);
  });

  bench('createSurfaceNormal', () => {
    createSurfaceNormal(0.61, -2.4);
  });

  bench('getHorizontalRadiusScale', () => {
    getHorizontalRadiusScale(0.61);
  });

  bench('getPoleSafeUpVector', () => {
    getPoleSafeUpVector(frame.normal);
  });

  bench('projectOffsetToSphere', () => {
    projectOffsetToSphere(frame, 12.5, -4.25, 1000);
  });
});
