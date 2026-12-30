export function wrapColumn(column, columnCount) {
  return ((column % columnCount) + columnCount) % columnCount;
}
