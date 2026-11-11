// Build-time map for /un-secolo-denso-di-eventi: renders coastlines as static SVG paths,
// so the page ships no mapping code to the browser.
//
// Two projections share one SVG: Europe fills the main frame (0..LARGHEZZA), while the
// Caribbean and Venezuela are drawn in their own panel to the west (negative x). The
// Caracas step simply flies the camera across the "ocean" to that panel.
import { geoConicConformal, geoMercator, geoPath, geoGraticule } from 'd3-geo';
import type { GeoProjection } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { FeatureCollection, Geometry } from 'geojson';
import landTopo from 'world-atlas/land-50m.json';
import { luoghi } from '../data/un-secolo';

export const LARGHEZZA = 1000;
export const ALTEZZA = 760;

const topo = landTopo as unknown as Topology<{ land: GeometryCollection }>;
const land = feature(topo, topo.objects.land) as unknown as FeatureCollection<Geometry>;

const box = (x0: number, y0: number, x1: number, y1: number): [[number, number], [number, number]] => [
  [x0, y0],
  [x1, y1],
];

// Europe, Lisbon to Warsaw, Baltic to Naples.
const europa: GeoProjection = geoConicConformal()
  .rotate([-10, 0])
  .parallels([38, 56])
  .fitExtent(box(30, 30, LARGHEZZA - 30, ALTEZZA - 30), {
    type: 'MultiPoint',
    coordinates: [
      [-9.5, 36],
      [24, 36],
      [-9.5, 57.5],
      [26, 57.5],
    ],
  })
  .clipExtent(box(-60, -60, LARGHEZZA + 60, ALTEZZA + 60));

// The Caribbean and Venezuela, in a panel left of the main frame.
export const CARIBE = { x0: -1500, y0: 40, x1: -500, y1: 720 };
const caribe: GeoProjection = geoMercator()
  .fitExtent(box(CARIBE.x0, CARIBE.y0, CARIBE.x1, CARIBE.y1), {
    type: 'MultiPoint',
    coordinates: [
      [-86, 6],
      [-56, 24],
    ],
  })
  .clipExtent(box(CARIBE.x0 - 40, CARIBE.y0 - 40, CARIBE.x1 + 40, CARIBE.y1 + 40));

const pathEuropa = geoPath(europa).digits(1);
const pathCaribe = geoPath(caribe).digits(1);
const reticolo10 = geoGraticule().step([5, 5])();

export const terra = pathEuropa(land) ?? '';
export const reticolo = pathEuropa(reticolo10) ?? '';
export const terraCaribe = pathCaribe(land) ?? '';
export const reticoloCaribe = pathCaribe(reticolo10) ?? '';

const INOLTREMARE = new Set(['caracas']);

export const punti = luoghi.map((l) => {
  const proj = INOLTREMARE.has(l.id) ? caribe : europa;
  const [x, y] = proj(l.coord) ?? [0, 0];
  return { ...l, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
});

/** A viewBox framing the given pins, padded, with the map's aspect ratio. */
export function inquadra(ids: string[], margine = 70, minW = 300): string {
  const sel = punti.filter((p) => ids.includes(p.id));
  if (!sel.length) return `0 0 ${LARGHEZZA} ${ALTEZZA}`;
  let x0 = Math.min(...sel.map((p) => p.x)) - margine;
  const x1 = Math.max(...sel.map((p) => p.x)) + margine;
  let y0 = Math.min(...sel.map((p) => p.y)) - margine;
  const y1 = Math.max(...sel.map((p) => p.y)) + margine;
  const ratio = LARGHEZZA / ALTEZZA;
  let w = x1 - x0;
  let h = y1 - y0;
  if (w / h > ratio) {
    const nh = w / ratio;
    y0 -= (nh - h) / 2;
    h = nh;
  } else {
    const nw = h * ratio;
    x0 -= (nw - w) / 2;
    w = nw;
  }
  // keep a minimum frame so a single pin isn't blown up beyond the coastline detail
  if (w < minW) {
    const cx = x0 + w / 2;
    const cy = y0 + h / 2;
    w = minW;
    h = minW / ratio;
    x0 = cx - w / 2;
    y0 = cy - h / 2;
  }
  const r = (n: number) => Math.round(n);
  return `${r(x0)} ${r(y0)} ${r(w)} ${r(h)}`;
}
