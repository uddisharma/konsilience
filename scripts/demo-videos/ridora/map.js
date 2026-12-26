// A pale street map of real Manhattan, drawn on a canvas. Data © OpenStreetMap contributors (ODbL), tiles by OpenFreeMap: keep the credit.
import { VectorTile } from "@mapbox/vector-tile";
import Pbf from "pbf";
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
const O = [-73.998091, 40.724387], MX = 111320 * Math.cos((40.735 * Math.PI) / 180), MY = 110950, TILT = 0.507; // turned so the avenues run up the screen
const C = Math.cos(TILT), N = Math.sin(TILT);
/** Metres from Prince Street: x right, y down the screen. */
const local = ([lng, lat]) => { const x = (lng - O[0]) * MX, y = (lat - O[1]) * MY; return [x * C - y * N, -(x * N + y * C)]; };
export class Path {
  constructor(points, round = 5) {
    const p = points.map(local), at = [0]; p.forEach((q, i) => i && at.push(at[i - 1] + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]))); this.length = at.at(-1);
    const raw = (m) => { const i = Math.max(1, at.findIndex((d) => d >= m)), k = (m - at[i - 1]) / (at[i] - at[i - 1] || 1); return [0, 1].map((n) => lerp(p[i - 1][n], p[i][n], k)); };
    const n = Math.floor(this.length / 2), pts = Array.from({ length: n + 1 }, (_, i) => raw(Math.min(i * 2, this.length)));
    this.pts = pts.map((_, i) => { let x = 0, y = 0, w = 0; for (let k = -round; k <= round; k++) { const q = pts[clamp(i + k, 0, n)], g = Math.exp((-k * k) / (round * 2)); x += q[0] * g; y += q[1] * g; w += g; } return [x / w, y / w]; });
  }
  point(m) { const f = clamp(m / 2, 0, this.pts.length - 1.001), i = Math.floor(f); return [0, 1].map((n) => lerp(this.pts[i][n], this.pts[i + 1][n], f - i)); }
  angle(m) { const a = this.point(clamp(m - 9, 0, this.length - 18)), b = this.point(clamp(m + 9, 18, this.length)); return Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2; }
  slice(a, b) { const out = [this.point(a)]; for (let i = Math.floor(a / 2) + 1; i * 2 < b && i < this.pts.length; i++) out.push(this.pts[i]); out.push(this.point(b)); return out; }
}
const WIDTH = { motorway: 20, trunk: 20, primary: 19, secondary: 18, tertiary: 14, minor: 11, service: 4 };
export async function loadMap() {
  const { tiles } = await (await fetch("https://tiles.openfreemap.org/planet")).json(), Z = 14, T = 2 ** Z, jobs = [];
  const tx = (g) => ((g + 180) / 360) * T, ty = (l) => ((1 - Math.asinh(Math.tan((l * Math.PI) / 180)) / Math.PI) / 2) * T;
  for (let x = Math.floor(tx(-74.021)); x <= Math.floor(tx(-73.95)); x++) for (let y = Math.floor(ty(40.772)); y <= Math.floor(ty(40.699)); y++) jobs.push([x, y]);
  const out = { park: [], water: [], building: [], roads: [], names: [] }, box = (pts) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of pts) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return [a, b, c, d]; };
  await Promise.all(jobs.map(async ([x, y]) => {
    const { layers } = new VectorTile(new Pbf(new Uint8Array(await (await fetch(tiles[0].replace("{z}", Z).replace("{x}", x).replace("{y}", y))).arrayBuffer())));
    const to = (q) => { const X = (x + q.x / 4096) / T, Y = (y + q.y / 4096) / T; return local([X * 360 - 180, (Math.atan(Math.sinh(Math.PI * (1 - 2 * Y))) * 180) / Math.PI]); };
    const each = (n, f) => { const l = layers[n]; for (let i = 0; l && i < l.length; i++) f(l.feature(i)); };
    for (const k of ["park", "water", "building"]) each(k, (f) => { if (f.type === 3) { const r = f.loadGeometry().map((r) => r.map(to)); out[k].push({ rings: r, box: box(r.flat()) }); } });
    each("transportation", (f) => { const w = WIDTH[f.properties.class]; if (w && f.type === 2 && f.properties.brunnel !== "tunnel") for (const l of f.loadGeometry()) { const pts = l.map(to); out.roads.push({ w, pts, box: box(pts) }); } });
    each("transportation_name", (f) => { if (f.type !== 2 || !f.properties.name) return; for (const l of f.loadGeometry()) { const pts = l.map(to), a = pts[0], b = pts.at(-1), len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (len > 60) out.names.push({ name: f.properties.name, len, at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], turn: Math.atan2(b[1] - a[1], b[0] - a[0]) }); } });
  }));
  out.roads.sort((a, b) => a.w - b.w); out.names.sort((a, b) => b.len - a.len); return out;
}
/** view: { c: [x, y] metres, k: pixels per metre, at: [x, y] where c sits on the canvas } */
export function drawMap(g, W, H, map, v) {
  const to = ([x, y]) => [(x - v.c[0]) * v.k + v.at[0], (y - v.c[1]) * v.k + v.at[1]], pad = 40 / v.k, see = [v.c[0] - v.at[0] / v.k - pad, v.c[1] - v.at[1] / v.k - pad, v.c[0] + (W - v.at[0]) / v.k + pad, v.c[1] + (H - v.at[1]) / v.k + pad];
  const inside = (o) => o.box[0] < see[2] && o.box[2] > see[0] && o.box[1] < see[3] && o.box[3] > see[1], trace = (pts) => pts.forEach((p, i) => g[i ? "lineTo" : "moveTo"](...to(p)));
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#ebedf0"; g.fillRect(0, 0, W, H); g.lineCap = g.lineJoin = "round";
  for (const [k, c] of [["park", "#d6e8d3"], ["water", "#c5dcec"]]) { g.fillStyle = c; for (const o of map[k]) if (inside(o)) { g.beginPath(); o.rings.forEach(trace); g.fill("evenodd"); } }
  const near = clamp((v.k - 0.55) / 0.7); if (near > 0) { g.globalAlpha = near; g.fillStyle = "#e1e4e8"; g.beginPath(); for (const o of map.building) if (inside(o)) o.rings.forEach(trace); g.fill(); g.globalAlpha = 1; }
  let w = 0; const flush = () => { if (w) { g.lineWidth = Math.max(w * v.k, w > 12 ? 2.6 : w > 5 ? 1.1 : 0.4); g.stroke(); } }; g.strokeStyle = "#fff";
  for (const r of map.roads) { if (!inside(r)) continue; if (r.w !== w) { flush(); g.beginPath(); w = r.w; } trace(r.pts); } flush();
  if (v.k > 0.8) { g.fillStyle = "#8b929c"; g.font = `600 ${clamp(v.k * 9, 15, 24)}px "Plus Jakarta Sans"`; g.textAlign = "center"; g.textBaseline = "middle"; const used = []; for (const n of map.names) { const [x, y] = to(n.at); if (x < -60 || y < -60 || x > W + 60 || y > H + 60 || n.len * v.k < g.measureText(n.name).width * 1.15 || used.some((u) => Math.hypot(u[0] - x, u[1] - y) < 130 || (u[2] === n.name && Math.hypot(u[0] - x, u[1] - y) < 560))) continue; used.push([x, y, n.name]); let a = n.turn; if (a > Math.PI / 2) a -= Math.PI; if (a <= -Math.PI / 2 + 0.01) a += Math.PI; g.save(); g.translate(x, y); g.rotate(a); g.fillText(n.name, 0, 1); g.restore(); } }
  return {
    to,
    route(path, a, b, color = "#1a69fd", width = 13) { if (b - a < 1) return; const pts = path.slice(a, b); for (const [c, w2] of [["#fff", width + 8], [color, width]]) { g.beginPath(); trace(pts); g.strokeStyle = c; g.lineWidth = w2; g.stroke(); } },
    car(img, at, turn, h = 118, alpha = 1) { const [x, y] = to(at), w2 = (h * img.width) / img.height; g.save(); g.globalAlpha = alpha; g.translate(x, y); g.rotate(turn); g.shadowColor = "rgba(10,16,30,.38)"; g.shadowBlur = 20; g.shadowOffsetY = 7; g.drawImage(img, -w2 / 2, -h / 2, w2, h); g.restore(); },
    start(at, s = 1) { const [x, y] = to(at); g.fillStyle = "#0a0a0a"; g.beginPath(); g.arc(x, y, 19 * s, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(x, y, 7 * s, 0, 7); g.fill(); },
    stop(at, s = 1) { const [x, y] = to(at), a = 18 * s, b = 6.5 * s; g.fillStyle = "#0a0a0a"; g.fillRect(x - a, y - a, a * 2, a * 2); g.fillStyle = "#fff"; g.fillRect(x - b, y - b, b * 2, b * 2); },
    tag(at, text, side = 1) { const [x, y] = to(at); g.font = '600 32px "Plus Jakarta Sans"'; const w2 = g.measureText(text).width + 44, X = side > 0 ? x + 34 : x - 34 - w2; g.save(); g.shadowColor = "rgba(10,16,30,.18)"; g.shadowBlur = 16; g.shadowOffsetY = 4; g.fillStyle = "#fff"; g.beginPath(); g.roundRect(X, y - 32, w2, 64, 12); g.fill(); g.restore(); g.fillStyle = "#0a0a0a"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(text, X + 22, y + 1); },
  };
}
