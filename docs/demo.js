// Demo wiring for @avioweave/geomath — imports the real mirrored source.
import {
  FULL_TURN_RADIANS,
  addVectors,
  createSurfaceNormal,
  crossProduct,
  getBandLatitudes,
  getHorizontalRadiusScale,
  getLongitudeRadians,
  getPoleSafeUpVector,
  getSphericalAngularDistance,
  getSphericalGridMetricsInternal,
  getSphericalSurfaceCoordinate,
  normalizeLongitudeRadiansPositive,
  normalizeVector,
  projectOffsetToSphere,
  scaleVector,
  wrapColumn,
} from './src/index.js';

const EARTH_RADIUS_M = 6371000;
const degToRad = (d) => (d * Math.PI) / 180;
const radToDeg = (r) => (r * 180) / Math.PI;

const canvas = document.getElementById('map');
const ctx = canvas.getContext('2d');
const W = canvas.width;
const H = canvas.height;

const state = {
  active: 'a',
  a: { lat: 40.7, lon: -74.0 },
  b: { lat: 51.5, lon: -0.12 },
};

const els = {
  aLat: document.getElementById('a-lat'),
  aLon: document.getElementById('a-lon'),
  bLat: document.getElementById('b-lat'),
  bLon: document.getElementById('b-lon'),
  btnA: document.getElementById('btn-point-a'),
  btnB: document.getElementById('btn-point-b'),
  offsetEast: document.getElementById('offset-east'),
  offsetNorth: document.getElementById('offset-north'),
  distanceReadout: document.getElementById('distance-readout'),
  frameReadout: document.getElementById('frame-readout'),
  gridReadout: document.getElementById('grid-readout'),
  gridZoom: document.getElementById('grid-zoom'),
  gridZoomValue: document.getElementById('grid-zoom-value'),
  gridBaseBands: document.getElementById('grid-base-bands'),
  gridBaseColumns: document.getElementById('grid-base-columns'),
};

function project(latDeg, lonDeg) {
  return {
    x: ((lonDeg + 180) / 360) * W,
    y: ((90 - latDeg) / 180) * H,
  };
}

function unproject(x, y) {
  return {
    lat: 90 - (y / H) * 180,
    lon: (x / W) * 360 - 180,
  };
}

function drawGraticule() {
  ctx.strokeStyle = '#132a46';
  ctx.lineWidth = 1;
  for (let lon = -180; lon <= 180; lon += 30) {
    const { x } = project(0, lon);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let lat = -90; lat <= 90; lat += 30) {
    const { y } = project(lat, 0);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.strokeStyle = '#2a4a73';
  const eq = project(0, 0);
  ctx.beginPath();
  ctx.moveTo(0, eq.y);
  ctx.lineTo(W, eq.y);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(eq.x, 0);
  ctx.lineTo(eq.x, H);
  ctx.stroke();
}

function drawGrid() {
  const zoom = Number(els.gridZoom.value);
  const baseBandCount = Math.max(1, Math.round(Number(els.gridBaseBands.value)));
  const baseColumnsPerBand = Math.max(1, Math.round(Number(els.gridBaseColumns.value)));

  const metrics = getSphericalGridMetricsInternal({
    zoom,
    baseBandCount,
    baseColumnsPerBand,
    minColumnsPerBand: 1,
  });
  const { bandCount, equatorColumnCount } = metrics;

  ctx.strokeStyle = 'rgba(0, 242, 242, 0.35)';
  ctx.lineWidth = 1;
  for (let band = 0; band < bandCount; band += 1) {
    const { south, north } = getBandLatitudes(bandCount, band);
    const ySouth = project(radToDeg(south), 0).y;
    const yNorth = project(radToDeg(north), 0).y;
    ctx.beginPath();
    ctx.moveTo(0, ySouth);
    ctx.lineTo(W, ySouth);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, yNorth);
    ctx.lineTo(W, yNorth);
    ctx.stroke();
  }

  const step = FULL_TURN_RADIANS / equatorColumnCount;
  ctx.strokeStyle = 'rgba(0, 143, 255, 0.35)';
  for (let column = 0; column < equatorColumnCount; column += 1) {
    const center = getLongitudeRadians(equatorColumnCount, column, 0);
    const edge = center - step / 2;
    const x = project(0, radToDeg(edge)).x;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }

  return { bandCount, equatorColumnCount, baseBandCount, baseColumnsPerBand, zoom };
}

function cellIndexFor(latDeg, lonDeg, bandCount, columnCount) {
  const latRad = degToRad(latDeg);
  const lonRad = degToRad(lonDeg);
  const bandSize = Math.PI / bandCount;
  const band = Math.min(
    bandCount - 1,
    Math.max(0, Math.floor((latRad + Math.PI / 2) / bandSize))
  );
  const step = FULL_TURN_RADIANS / columnCount;
  const column = wrapColumn(Math.floor((lonRad + Math.PI) / step), columnCount);
  return { band, column };
}

function drawGreatCircle() {
  const vecA = createSurfaceNormal(degToRad(state.a.lat), degToRad(state.a.lon));
  const vecB = createSurfaceNormal(degToRad(state.b.lat), degToRad(state.b.lon));

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  let prev = null;
  const STEPS = 80;
  for (let i = 0; i <= STEPS; i += 1) {
    const t = i / STEPS;
    const blended = normalizeVector(
      addVectors(scaleVector(vecA, 1 - t), scaleVector(vecB, t))
    );
    const coord = getSphericalSurfaceCoordinate(blended);
    const latDeg = radToDeg(coord.latitudeRadians);
    const lonDeg = radToDeg(coord.longitudeRadians);
    const { x, y } = project(latDeg, lonDeg);
    if (prev && Math.abs(lonDeg - prev.lonDeg) > 180) {
      ctx.stroke();
      ctx.beginPath();
      prev = null;
    }
    if (!prev) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
    prev = { lonDeg };
  }
  ctx.stroke();
}

function drawMarker(latDeg, lonDeg, color, label) {
  const { x, y } = project(latDeg, lonDeg);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#010b19';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = '11px sans-serif';
  ctx.fillText(label, x + 9, y - 7);
}

function computeFrame() {
  const latRad = degToRad(state.a.lat);
  const lonRad = degToRad(state.a.lon);
  const normal = createSurfaceNormal(latRad, lonRad);
  const up = getPoleSafeUpVector(normal);
  const east = normalizeVector(crossProduct(up, normal));
  const north = normalizeVector(crossProduct(normal, east));
  return { normal, east, north };
}

function render() {
  ctx.clearRect(0, 0, W, H);
  drawGraticule();
  const gridInfo = drawGrid();
  drawGreatCircle();

  const frame = computeFrame();
  const eastOffset = Number(els.offsetEast.value) || 0;
  const northOffset = Number(els.offsetNorth.value) || 0;
  const pointC = projectOffsetToSphere(frame, eastOffset, northOffset, EARTH_RADIUS_M);
  const coordC = getSphericalSurfaceCoordinate(pointC);
  const cLat = radToDeg(coordC.latitudeRadians);
  const cLon = radToDeg(coordC.longitudeRadians);

  drawMarker(state.a.lat, state.a.lon, '#00f2f2', 'A');
  drawMarker(state.b.lat, state.b.lon, '#008fff', 'B');
  drawMarker(cLat, cLon, '#ffb000', 'C');

  // A -> C connecting line (approximate straight line on the flat map; fine
  // for the short offsets this control is meant for).
  const pA = project(state.a.lat, state.a.lon);
  const pC = project(cLat, cLon);
  ctx.strokeStyle = '#ffb000';
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(pA.x, pA.y);
  ctx.lineTo(pC.x, pC.y);
  ctx.stroke();
  ctx.setLineDash([]);

  // --- readouts ---
  const angular = getSphericalAngularDistance(
    { latitudeRadians: degToRad(state.a.lat), longitudeRadians: degToRad(state.a.lon) },
    { latitudeRadians: degToRad(state.b.lat), longitudeRadians: degToRad(state.b.lon) }
  );
  const km = (angular * EARTH_RADIUS_M) / 1000;
  const aLonPositive = radToDeg(normalizeLongitudeRadiansPositive(degToRad(state.a.lon)));

  els.distanceReadout.innerHTML = `
    <span class="dim">angular distance</span> ${angular.toFixed(6)} rad (${radToDeg(angular).toFixed(3)}&deg;)<br>
    <span class="dim">great-circle distance</span> <span class="cyan">${km.toFixed(1)} km</span>
    <span class="dim">(assumed Earth radius 6371 km, not part of the library)</span><br>
    <span class="dim">A longitude, 0&ndash;360 form</span> ${aLonPositive.toFixed(3)}&deg;
  `;

  const horizontalScale = getHorizontalRadiusScale(degToRad(state.a.lat));
  els.frameReadout.innerHTML = `
    <span class="dim">normal at A</span> (${frame.normal.x.toFixed(3)}, ${frame.normal.y.toFixed(3)}, ${frame.normal.z.toFixed(3)})<br>
    <span class="dim">east at A</span> (${frame.east.x.toFixed(3)}, ${frame.east.y.toFixed(3)}, ${frame.east.z.toFixed(3)})<br>
    <span class="dim">north at A</span> (${frame.north.x.toFixed(3)}, ${frame.north.y.toFixed(3)}, ${frame.north.z.toFixed(3)})<br>
    <span class="dim">horizontal radius scale at A</span> ${horizontalScale.toFixed(4)}
    <span class="dim">(|cos(lat)|, clamped near the poles)</span><br>
    <span class="dim">point C (offset result)</span> <span style="color:#ffb000">${cLat.toFixed(4)}&deg;, ${cLon.toFixed(4)}&deg;</span>
  `;

  const { band: bandA, column: columnA } = cellIndexFor(
    state.a.lat,
    state.a.lon,
    gridInfo.bandCount,
    gridInfo.equatorColumnCount
  );
  const { band: bandB, column: columnB } = cellIndexFor(
    state.b.lat,
    state.b.lon,
    gridInfo.bandCount,
    gridInfo.equatorColumnCount
  );
  els.gridReadout.innerHTML = `
    <span class="dim">zoom ${gridInfo.zoom} &rarr; bandCount</span> ${gridInfo.bandCount}
    <span class="dim">equatorColumnCount</span> ${gridInfo.equatorColumnCount}<br>
    <span class="dim">A falls in</span> <span class="cyan">band ${bandA}, column ${columnA}</span><br>
    <span class="dim">B falls in</span> <span class="blue">band ${bandB}, column ${columnB}</span>
  `;
  els.gridZoomValue.textContent = String(gridInfo.zoom);
}

function syncInputsFromState() {
  els.aLat.value = state.a.lat;
  els.aLon.value = state.a.lon;
  els.bLat.value = state.b.lat;
  els.bLon.value = state.b.lon;
}

canvas.addEventListener('click', (event) => {
  const rect = canvas.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * W;
  const y = ((event.clientY - rect.top) / rect.height) * H;
  const { lat, lon } = unproject(x, y);
  const point = state.active === 'a' ? state.a : state.b;
  point.lat = Number(Math.max(-90, Math.min(90, lat)).toFixed(2));
  point.lon = Number(Math.max(-180, Math.min(180, lon)).toFixed(2));
  syncInputsFromState();
  render();
});

els.btnA.addEventListener('click', () => {
  state.active = 'a';
  els.btnA.classList.add('active');
  els.btnB.classList.remove('active');
});
els.btnB.addEventListener('click', () => {
  state.active = 'b';
  els.btnB.classList.add('active');
  els.btnA.classList.remove('active');
});

[els.aLat, els.aLon, els.bLat, els.bLon, els.offsetEast, els.offsetNorth,
 els.gridZoom, els.gridBaseBands, els.gridBaseColumns].forEach((el) => {
  el.addEventListener('input', () => {
    state.a.lat = Number(els.aLat.value) || 0;
    state.a.lon = Number(els.aLon.value) || 0;
    state.b.lat = Number(els.bLat.value) || 0;
    state.b.lon = Number(els.bLon.value) || 0;
    render();
  });
});

syncInputsFromState();
render();
