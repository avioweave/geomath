export function crossProduct({ x, y, z }, { x: x2, y: y2, z: z2 }) {
  return {
    x: y * z2 - z * y2,
    y: z * x2 - x * z2,
    z: x * y2 - y * x2,
  };
}
