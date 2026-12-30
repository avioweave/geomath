import { bench, describe } from 'vitest';

import { getSphericalAngularDistance } from './get-spherical-angular-distance.ts';
import { getSphericalSurfaceCoordinate } from './get-spherical-surface-coordinate.ts';
import { getSphericalSurfacePoint } from './get-spherical-surface-point.ts';
import { normalizeLongitudeRadians } from './normalize-longitude-radians.ts';
import { normalizeLongitudeRadiansPositive } from './normalize-longitude-radians-positive.ts';

const coordinate = { latitudeRadians: 0.61, longitudeRadians: -2.4 };
const otherCoordinate = { latitudeRadians: -0.22, longitudeRadians: 1.87 };
const point = { x: 0.3, y: -0.7, z: 0.64 };

describe('surface', () => {
  bench('getSphericalSurfacePoint', () => {
    getSphericalSurfacePoint(1000, coordinate);
  });

  bench('getSphericalSurfaceCoordinate', () => {
    getSphericalSurfaceCoordinate(point);
  });

  // Both input shapes: the coordinate path builds normals, the vector path
  // normalizes, and they are not the same cost.
  bench('getSphericalAngularDistance (coordinates)', () => {
    getSphericalAngularDistance(coordinate, otherCoordinate);
  });

  bench('getSphericalAngularDistance (vectors)', () => {
    getSphericalAngularDistance(point, { x: -0.51, y: 0.22, z: 0.83 });
  });

  bench('normalizeLongitudeRadians', () => {
    normalizeLongitudeRadians(19.4);
  });

  bench('normalizeLongitudeRadiansPositive', () => {
    normalizeLongitudeRadiansPositive(-19.4);
  });
});
