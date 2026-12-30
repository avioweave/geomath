import type { SphericalVector3Like } from './add-vectors.ts';

export function scaleVector(
  { x, y, z }: SphericalVector3Like,
  scale: number
): SphericalVector3Like {
  return {
    x: x * scale,
    y: y * scale,
    z: z * scale,
  };
}
