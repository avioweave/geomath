export type SphericalVector3Like = {
  x: number;
  y: number;
  z: number;
};

export function addVectors<TVector extends SphericalVector3Like>(
  ...vectors: TVector[]
): SphericalVector3Like {
  return vectors.reduce(
    ({ x: xx, y: yy, z: zz }, { x, y, z }) => ({
      x: xx + x,
      y: yy + y,
      z: zz + z,
    }),
    { x: 0, y: 0, z: 0 }
  );
}
