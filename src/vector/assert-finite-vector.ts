import type { SphericalVector3Like } from './add-vectors.ts';

export function assertFiniteVector(
  vector: SphericalVector3Like,
  message: string
): void {
  if (![vector.x, vector.y, vector.z].every(Number.isFinite)) {
    throw new RangeError(message);
  }
}
