import { bench, describe } from 'vitest';

import { getBandLatitudes } from './get-band-latitudes.ts';
import { getLongitudeRadians } from './get-longitude-radians.ts';
import { getSphericalGridMetricsInternal } from './get-spherical-grid-metrics-internal.ts';
import { wrapColumn } from './wrap-column.ts';

const profile = {
  zoom: 4,
  baseBandCount: 8,
  baseColumnsPerBand: 16,
  minColumnsPerBand: 4,
};

describe('grid', () => {
  bench('getSphericalGridMetricsInternal', () => {
    getSphericalGridMetricsInternal(profile);
  });

  bench('getBandLatitudes', () => {
    getBandLatitudes(128, 37);
  });

  bench('wrapColumn', () => {
    wrapColumn(-517, 256);
  });

  bench('getLongitudeRadians', () => {
    getLongitudeRadians(256, 191, -517);
  });
});
