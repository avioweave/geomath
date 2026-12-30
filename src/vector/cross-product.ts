import type { SphericalVector3Like } from './add-vectors.ts';

export function crossProduct(
  { x, y, z }: SphericalVector3Like,
  { x: x2, y: y2, z: z2 }: SphericalVector3Like
): SphericalVector3Like {
  return {
    x: y * z2 - z * y2,
    y: z * x2 - x * z2,
    z: x * y2 - y * x2,
  };
}
