import { describe, expect, it } from 'vitest';
import {
  FULL_TURN_RADIANS,
  HALF_TURN_RADIANS,
  MIN_HORIZONTAL_SCALE,
  addVectors,
  createSurfaceNormal,
  crossProduct,
  getBandLatitudes,
  getHorizontalRadiusScale,
  getLongitudeRadians,
  getPoleSafeUpVector,
  getSphericalGridMetricsInternal,
  getSphericalAngularDistance,
  getSphericalSurfaceCoordinate,
  getSphericalSurfacePoint,
  normalizeLongitudeRadians,
  normalizeLongitudeRadiansPositive,
  normalizeVector,
  projectOffsetToSphere,
  scaleVector,
  vectorLength,
  wrapColumn,
} from './index.ts';

describe('spherical core', () => {
  it('exposes canonical radian constants', () => {
    expect(FULL_TURN_RADIANS).toBe(Math.PI * 2);
    expect(HALF_TURN_RADIANS).toBe(Math.PI);
    expect(MIN_HORIZONTAL_SCALE).toBe(1e-6);
  });

  it('supports basic vector operations', () => {
    expect(addVectors({ x: 1, y: 2, z: 3 }, { x: 4, y: -2, z: 1 })).toEqual({
      x: 5,
      y: 0,
      z: 4,
    });
    expect(scaleVector({ x: 1, y: -2, z: 3 }, 2)).toEqual({
      x: 2,
      y: -4,
      z: 6,
    });
    expect(vectorLength({ x: 3, y: 4, z: 12 })).toBe(13);
    expect(normalizeVector({ x: 0, y: 0, z: 0 })).toEqual({
      x: 0,
      y: 0,
      z: 0,
    });
    const large = normalizeVector({ x: 1e308, y: 1e308, z: 0 });
    expect(vectorLength(large)).toBeCloseTo(1);
    expect(large.x).toBeCloseTo(Math.SQRT1_2);
    expect(large.y).toBeCloseTo(Math.SQRT1_2);
    for (const value of [Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => normalizeVector({ x: value, y: 0, z: 0 })).toThrow(
        'finite vector components'
      );
    }
    expect(crossProduct({ x: 1, y: 0, z: 0 }, { x: 0, y: 1, z: 0 })).toEqual({
      x: 0,
      y: 0,
      z: 1,
    });
  });

  it('normalizes longitudes and round-trips surface coordinates', () => {
    expect(normalizeLongitudeRadians(Math.PI * 1.5)).toBeCloseTo(-Math.PI / 2);
    expect(normalizeLongitudeRadiansPositive(-Math.PI / 2)).toBeCloseTo(
      Math.PI * 1.5
    );

    const coordinate = {
      latitudeRadians: Math.PI / 6,
      longitudeRadians: -Math.PI / 3,
    };
    const point = getSphericalSurfacePoint(10, coordinate);

    const surfaceCoordinate = getSphericalSurfaceCoordinate(point);

    expect(surfaceCoordinate.latitudeRadians).toBeCloseTo(
      coordinate.latitudeRadians
    );
    expect(surfaceCoordinate.longitudeRadians).toBeCloseTo(
      coordinate.longitudeRadians
    );

    expect(() => getSphericalSurfaceCoordinate({ x: 0, y: 0, z: 0 })).toThrow(
      'non-zero point'
    );

    for (const value of [Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() =>
        getSphericalSurfaceCoordinate({ x: value, y: 0, z: 1 })
      ).toThrow('finite point components');
    }
  });

  it('supports grid band and column helpers', () => {
    expect(
      getSphericalGridMetricsInternal({
        zoom: 2,
        baseBandCount: 4,
        baseColumnsPerBand: 8,
        minColumnsPerBand: 2,
      })
    ).toEqual({
      bandCount: 16,
      equatorColumnCount: 32,
    });
    const bandLatitudes = getBandLatitudes(4, 1);

    expect(bandLatitudes.south).toBeCloseTo(-Math.PI / 4);
    expect(bandLatitudes.north).toBeCloseTo(0);
    expect(bandLatitudes.center).toBeCloseTo(-Math.PI / 8);
    expect(wrapColumn(-1, 8)).toBe(7);
    expect(getLongitudeRadians(8, 0, 0)).toBeCloseTo((-7 * Math.PI) / 8);
  });

  it('rejects grid profiles that cannot produce usable counts', () => {
    const profile = {
      zoom: 0,
      baseBandCount: 4,
      baseColumnsPerBand: 8,
      minColumnsPerBand: 2,
    };

    for (const [name, value] of [
      ['zoom', 0.5],
      ['zoom', -1],
      ['zoom', Number.NaN],
      ['baseBandCount', 0],
      ['baseBandCount', -1],
      ['baseBandCount', Number.POSITIVE_INFINITY],
      ['baseColumnsPerBand', 1.5],
      ['minColumnsPerBand', 0],
    ] as const) {
      expect(() =>
        getSphericalGridMetricsInternal({ ...profile, [name]: value })
      ).toThrow(name);
    }
  });

  it('rejects non-finite surface-normal angles', () => {
    const nonFiniteAngles: [number, number][] = [
      [Number.NaN, 0],
      [Number.POSITIVE_INFINITY, 0],
      [Number.NEGATIVE_INFINITY, 0],
      [0, Number.NaN],
      [0, Number.POSITIVE_INFINITY],
      [0, Number.NEGATIVE_INFINITY],
    ];

    for (const [latitudeRadians, longitudeRadians] of nonFiniteAngles) {
      expect(() =>
        createSurfaceNormal(latitudeRadians, longitudeRadians)
      ).toThrow(RangeError);
    }
  });

  it('supports spherical projection helpers', () => {
    const normal = createSurfaceNormal(0, 0);

    expect(getHorizontalRadiusScale(0)).toBeCloseTo(1);
    expect(getHorizontalRadiusScale(Math.PI / 2)).toBe(MIN_HORIZONTAL_SCALE);
    expect(getHorizontalRadiusScale(-Math.PI / 2)).toBe(MIN_HORIZONTAL_SCALE);
    expect(getHorizontalRadiusScale((3 * Math.PI) / 4)).toBeCloseTo(
      Math.SQRT1_2
    );
    expect(getHorizontalRadiusScale((-3 * Math.PI) / 4)).toBeCloseTo(
      Math.SQRT1_2
    );
    expect(getPoleSafeUpVector({ x: 0, y: 1, z: 0 })).toEqual({
      x: 0,
      y: 0,
      z: 1,
    });

    const projected = projectOffsetToSphere(
      {
        normal,
        east: { x: 0, y: 0, z: 1 },
        north: { x: 0, y: 1, z: 0 },
      },
      1,
      0,
      10
    );

    expect(vectorLength(projected)).toBeCloseTo(10);
    expect(projected.z).toBeGreaterThan(0);
  });

  it('measures angular distance from coordinates and points', () => {
    const left = { latitudeRadians: 0, longitudeRadians: 0 };
    const right = { latitudeRadians: 0, longitudeRadians: Math.PI / 2 };

    expect(getSphericalAngularDistance(left, right)).toBeCloseTo(Math.PI / 2);
    expect(
      getSphericalAngularDistance(
        createSurfaceNormal(left.latitudeRadians, left.longitudeRadians),
        createSurfaceNormal(right.latitudeRadians, right.longitudeRadians)
      )
    ).toBeCloseTo(Math.PI / 2);

    expect(() =>
      getSphericalAngularDistance({ x: 0, y: 0, z: 0 }, right)
    ).toThrow('non-zero vectors');

    for (const value of [Number.NaN, Number.NEGATIVE_INFINITY]) {
      expect(() =>
        getSphericalAngularDistance({ x: value, y: 0, z: 1 }, right)
      ).toThrow('finite vector components');
    }
  });
});
