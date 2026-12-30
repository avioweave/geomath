export function scaleVector({ x, y, z }, scale) {
  return {
    x: x * scale,
    y: y * scale,
    z: z * scale,
  };
}
