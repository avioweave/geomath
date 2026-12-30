export function wrapColumn(column: number, columnCount: number): number {
  return ((column % columnCount) + columnCount) % columnCount;
}
