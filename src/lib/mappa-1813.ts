// Build-time map for /un-secolo-denso-di-eventi: renders the coastlines of Europe and the
// Atlantic as static SVG paths, so the page ships no mapping code to the browser.
import { geoMercator, geoPath, geoGraticule } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { FeatureCollection, Geometry } from 'geojson';
import landTopo from 'world-atlas/land-50m.json';
import { luoghi } from '../data/un-secolo';

export const LARGHEZZA = 1000;
export const ALTEZZA = 760;

const projection = geoMercator()
  .fitExtent(
    [
      [0, 0],
      [LARGHEZZA, ALTEZZA],
    ],
    {
      type: 'MultiPoint',
      coordinates: [
        [-76, 4],
        [34, 61],
      ],
    },
  )
  // draw land well beyond the frame, so zoomed views near the edges never show a cut coastline
  .clipExtent([
    [-500, -300],
    [LARGHEZZA + 500, ALTEZZA + 300],
  ]);

const path = geoPath(projection).digits(1);

const topo = landTopo as unknown as Topology<{ land: GeometryCollection }>;
const land = feature(topo, topo.objects.land) as unknown as FeatureCollection<Geometry>;

export const terra = path(land) ?? '';
export const reticolo = path(geoGraticule().step([10, 10])()) ?? '';

export const punti = luoghi.map((l) => {
  const [x, y] = projection(l.coord) ?? [0, 0];
  return { ...l, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
});

/** A viewBox framing the given pins, padded, with the map's aspect ratio. */
export function inquadra(ids: string[], margine = 70): string {
  const sel = punti.filter((p) => ids.includes(p.id));
  if (!sel.length) return `0 0 ${LARGHEZZA} ${ALTEZZA}`;
  let x0 = Math.min(...sel.map((p) => p.x)) - margine;
  let x1 = Math.max(...sel.map((p) => p.x)) + margine;
  let y0 = Math.min(...sel.map((p) => p.y)) - margine;
  let y1 = Math.max(...sel.map((p) => p.y)) + margine;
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
  // keep a minimum zoom so a single pin isn't blown up to street level
  const minW = 170;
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
