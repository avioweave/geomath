export function addVectors(...vectors) {
  return vectors.reduce(
    ({ x: xx, y: yy, z: zz }, { x, y, z }) => ({
      x: xx + x,
      y: yy + y,
      z: zz + z,
    }),
    { x: 0, y: 0, z: 0 }
  );
}
