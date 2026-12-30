const QUARTER_TURN_RADIANS = Math.PI / 2;

export function getBandLatitudes(bandCount, band) {
  const bandSize = Math.PI / bandCount;
  const south = -QUARTER_TURN_RADIANS + band * bandSize;
  const north = south + bandSize;

  return {
    south,
    north,
    center: south + bandSize / 2,
  };
}
