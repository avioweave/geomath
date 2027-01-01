# AUDIT — avioweave/geomath (2027-01-01 cross-audit)

Cross-audit of `avioweave/geomath`, `charts`, `maps` and `astronomy` together, per Lewis's request:
verify live demos (real headless browser, no console errors), verify real test coverage, and
check whether `geomath` — named as a blocker in both `autopilot/AUDIT.md` and
`pathfinding/AUDIT.md` from earlier this session — is actually consumed yet.

## Real gap found and fixed: `package.json` had no test runner, no build, no devDependencies

Before this audit, `package.json` declared no `scripts` and no `devDependencies` at all. A
genuinely fresh clone + `npm install` installed **zero packages** (confirmed: `up to date,
audited 1 package`), and `npm test` failed outright (`Missing script: "test"`). The repo's own
test file (`src/spherical-core.test.ts`, 8 tests) only ran at all in this session because `npx
vitest run` happened to resolve a vitest binary from this environment's local/global npm cache —
it would NOT run in a genuinely clean environment with no such cache, which is not "real test
coverage" by the standard the other three repos in this audit (charts, astronomy) actually meet.

Fixed:
- Added `scripts.test` (`vitest run`), `scripts.test:watch`, `scripts.typecheck` (`tsc --noEmit`).
- Added `devDependencies`: `vitest` (pinned to `^4.1.10`, matching `charts`/`autopilot`'s own
  pin — `^5.1.2` was tried first and failed: vitest 5 doesn't export `bench` from the main
  entrypoint the way the repo's own `src/**/*.bench.ts` files expect, so `tsc --noEmit` failed on
  all three bench files; this is a genuine compatibility constraint, not a typo), `typescript`.
- Added `tsconfig.json` (mirrors `autopilot`/`charts`'s own: `moduleResolution: "Bundler"`,
  `allowImportingTsExtensions: true`, since this repo's own `src/index.ts` re-exports with
  explicit `.ts` extensions).
- Verified on a genuinely fresh clone + `rm -rf node_modules package-lock.json && npm install`:
  `npm test` — 8/8 passing; `npm run typecheck` — clean.
- Also added a `repository`/`homepage`/`bugs` block to `package.json`, matching every sibling
  repo's convention (was missing).

## Real gap found and fixed: zero consumers anywhere in the org (the actual blocker)

This repo's own README said explicitly: "No current AvioWeave repo has an immediate consumer for
this" — and that was true. Meanwhile, `avioweave/autopilot/AUDIT.md` (2027-01-01, same session)
explicitly named "real lateral/vertical 3D collision avoidance" as out of scope, blocked on
"real position data from `geomath`/`pathfinding`, which the README already states doesn't exist
yet." `avioweave/pathfinding/AUDIT.md` similarly deferred multi-agent/ground-position concerns.

This repo already had the exact primitive needed:
`getSphericalAngularDistance(left, right)` — a real great-circle angular distance between two
`{latitudeRadians, longitudeRadians}` points, trivially convertible to nautical miles. Per the
org's standing rule for an unconsumed shared library ("wire in a real consumer rather than
leaving it as a documented candidate"), wired `avioweave/autopilot`'s `TrafficManager` to use it
for a genuine 3D (lateral + vertical) conflict check between ANY two active aircraft, not just
same-route along-route-distance comparisons. Full details, tests (5 new, 55 total) and live
verification evidence are in `avioweave/autopilot/AUDIT.md`'s 2027-01-01 addendum — not
duplicated here since the actual code change lives in that repo, not this one.

README's "Open questions" section updated to remove the now-stale "no consumer" claim and added a
"Consumers" section pointing at `autopilot`.

## Live demo — verified, no genuine bugs found

`https://avioweave.github.io/geomath/` loaded in a real headless browser (fresh navigation, error
listeners injected before page load via CDP `Page.addScriptToEvaluateOnNewDocument` so load-time
errors aren't missed): zero console errors. Exercised real interactive controls — changed point A's
latitude spinbutton from `40.7` to `10`, confirmed the displayed angular/great-circle distance and
longitude recalculated live (`50.106°`/`5571.5 km` -> `72.175°`/`8025.5 km`), matching the real
library call, not a static/cached value. The grid-tiling and tangent-frame panels also report
live-computed numbers (band/column indices, horizontal radius scale) consistent with the real
exported functions.

## Not changed / no further scope found

- `src/**/*.bench.ts` (3 files) are real `vitest bench` benchmarks, not test assertions —
  confirmed they exist and are included in `tsconfig.json`'s `include`, but didn't add a
  `bench` npm script since no sibling repo in this audit batch has one either (consistent, not an
  omission specific to this repo).
- Final package name (`geomath` vs. something else) — still an open naming question per the
  README's own note; not this audit's call to make.

## Verification

- Fresh clone (`git clone https://github.com/avioweave/geomath.git`), `rm -rf node_modules
  package-lock.json && npm install && npm test && npm run typecheck` — all clean (8/8 tests,
  typecheck clean) after the `package.json`/`tsconfig.json` fixes above; failed before the fix
  (`npm install` installed nothing, `npm test` had no script to run).
- Live Pages demo verified in a real headless browser: zero console errors on fresh load, real
  interactive recalculation confirmed via a control change.
- `avioweave/autopilot`: 55/55 tests passing (5 new, exercising the real `geomath` import),
  `tsc --noEmit` clean, `npm run build` clean with `getSphericalAngularDistance` fully inlined
  into `dist/traffic.js` (verified via `grep`), live demo (both local and the deployed
  `https://avioweave.github.io/autopilot/`) verified in a real headless browser with zero console
  errors and the real conflict-resolution hold triggered live.

## Open question for Lewis

- The `package.json`/`tsconfig.json` additions above make this package buildable/testable
  standalone, but it still has no `dist/` build of its own (ships raw TypeScript via `"main":
  "src/index.ts"`). `autopilot` works around this by inlining geomath into its own `dist/*.js`
  via `tsup`'s `noExternal` (see `autopilot/AUDIT.md`). If more TypeScript consumers adopt this
  library, worth deciding whether geomath should ship its own compiled `dist/` (consistent with
  `charts`/`autopilot`'s own packaging) rather than relying on every consumer separately working
  around raw-source-only distribution. Not fixed here — a genuine packaging-strategy call for
  Lewis, not a bug in this repo as it stands.
