export function getSphericalGridMetricsInternal(profile) {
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
