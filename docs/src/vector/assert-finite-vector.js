export function assertFiniteVector(vector, message) {
  if (![vector.x, vector.y, vector.z].every(Number.isFinite)) {
    throw new RangeError(message);
  }
}
