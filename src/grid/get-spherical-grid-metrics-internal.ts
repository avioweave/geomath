export type SphericalGridProfileLike = {
  /** A finite, non-negative integer detail level. */
  zoom: number;
  /** A finite, positive integer count at zoom 0. */
  baseBandCount: number;
  /** A finite, positive integer count at zoom 0. */
  baseColumnsPerBand: number;
  /** A finite, positive integer lower bound for column counts. */
  minColumnsPerBand: number;
};

export type SphericalGridMetricsLike = {
  bandCount: number;
  equatorColumnCount: number;
};

export function getSphericalGridMetricsInternal(
  profile: SphericalGridProfileLike
): SphericalGridMetricsLike {
  for (const [name, value] of Object.entries(profile)) {
    if (!Number.isFinite(value) || !Number.isInteger(value)) {
      throw new RangeError(`${name} must be a finite integer`);
    }
    if (name === 'zoom' ? value < 0 : value < 1) {
      throw new RangeError(
        `${name} must be ${name === 'zoom' ? 'non-negative' : 'positive'}`
      );
    }
  }

  const scale = 2 ** profile.zoom;

  return {
    bandCount: Math.max(1, profile.baseBandCount * scale),
    equatorColumnCount: Math.max(
      profile.minColumnsPerBand,
      profile.baseColumnsPerBand * scale
    ),
  };
}
