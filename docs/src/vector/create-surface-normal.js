export function createSurfaceNormal(latitudeRadians, longitudeRadians) {
  if (!Number.isFinite(latitudeRadians)) {
    throw new RangeError('latitudeRadians must be finite');
  }

  if (!Number.isFinite(longitudeRadians)) {
    throw new RangeError('longitudeRadians must be finite');
  }

  const cosLatitude = Math.cos(latitudeRadians);

  return {
    x: cosLatitude * Math.cos(longitudeRadians),
    y: Math.sin(latitudeRadians),
    z: cosLatitude * Math.sin(longitudeRadians),
  };
}
