const QUARTER_TURN_RADIANS = Math.PI / 2;

export function getBandLatitudes(
  bandCount: number,
  band: number
): { south: number; north: number; center: number } {
  const bandSize = Math.PI / bandCount;
  const south = -QUARTER_TURN_RADIANS + band * bandSize;
  const north = south + bandSize;

  return {
    south,
    north,
    center: south + bandSize / 2,
  };
}
