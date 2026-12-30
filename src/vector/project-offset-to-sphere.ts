import type { SphericalVector3Like } from './add-vectors.ts';
import { addVectors } from './add-vectors.ts';
import { normalizeVector } from './normalize-vector.ts';
import { scaleVector } from './scale-vector.ts';

export type SphericalLocalFrameLike = {
  normal: SphericalVector3Like;
  east: SphericalVector3Like;
  north: SphericalVector3Like;
};

export function projectOffsetToSphere(
  frame: SphericalLocalFrameLike,
  eastOffset: number,
  northOffset: number,
  radius: number
): SphericalVector3Like {
  const { normal, east, north } = frame;

  return scaleVector(
    normalizeVector(
      addVectors(
        scaleVector(normal, radius),
        scaleVector(east, eastOffset),
        scaleVector(north, northOffset)
      )
    ),
    radius
  );
}
