import type { SphericalVector3Like } from './add-vectors.ts';

export function vectorLength({ x, y, z }: SphericalVector3Like): number {
  return Math.hypot(x, y, z);
}
