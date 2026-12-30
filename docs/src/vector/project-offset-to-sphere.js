import { addVectors } from './add-vectors.js';
import { normalizeVector } from './normalize-vector.js';
import { scaleVector } from './scale-vector.js';

export function projectOffsetToSphere(frame, eastOffset, northOffset, radius) {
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
