# AvioWeave Geomath

<img src="icon.svg" width="72" height="72" alt="icon" align="right">


Zero-dependency spherical geometry helpers: angular distance between two
points on a sphere, great-circle surface point/coordinate conversions,
local tangent-frame construction, pole-safe up-vectors, and the small
vector/radian primitives (`addVectors`, `crossProduct`, `normalizeVector`,
`projectOffsetToSphere`, `FULL_TURN_RADIANS`, longitude normalization, etc.)
those build on.

Part of the [AvioWeave](https://github.com/avioweave) family.

## Origin

Ported from [`kognabo/spherical-core`](https://git.lewismoten.com/kognabo/spherical-core),
the Kognabo project's shared spherical-geometry package. Kognabo is the
precursor to AvioWeave Sim. The source was dependency-free TypeScript with
no Kognabo-specific coupling (no imports from `@kognabo/*`), so it ported
directly.

## Vision

None of the existing AvioWeave repos currently do true spherical (great-
circle) math — `terrain`/`maps`/`trace` work with real-world GIS data in
Python and likely rely on `pyproj`/local projections, and `astronomy` deals
with celestial rather than terrestrial coordinates. This repo is a bet that
a clean, tested, dependency-free building block for "distance/bearing/local
frame on a sphere" is useful once AvioWeave needs accurate long-distance
calculations in a browser/TypeScript context (e.g. a future wide-area sim,
or cross-checking terrain's Python-side geodesy from the client).

## Open questions

- No current AvioWeave repo has an immediate consumer for this. It may be
  more honest to hold this as a documented candidate (this repo) than to
  wire it into anything until a real need shows up — flagging for Lewis
  rather than guessing at integration.
- Final name: `geomath` is a placeholder.

## License

MIT
