// Shared by the Delivora film and its card images. Dishes, prices and orders are sample data.
// Photos in dishes/ are from Unsplash (Unsplash License, no credit needed). Scooter: Material Symbols (Apache 2.0).
import { Path, drawMap } from "../ridora/map.js";
export const FONTS = ["500 40px Figtree", "600 40px Figtree"];
export const SHARES = [["Restaurant", "$27.20"], ["Courier", "$4.00"], ["Your commission", "$4.80"]]; // of a $36.00 order
export const AROUND = ["ramen", "pizza", "grain", "noodles", "feta", "salad"]; // the plates around the bowl, clockwise from the right
export const dish = (name, size) => `<div class="dish" style="width:${size}px;height:${size}px"><img src="dishes/${name}.jpg" alt=""></div>`;
export const truck = (size) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="display:block"><path d="M1 4h13v12H1V4Zm13 5h4l4 4v3h-8V9ZM5.5 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm13 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/></svg>`; // the product's icon, as on the site
export const scooter = (size) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="#fff" style="display:block"><path d="M19 7c0-1.100-.900-2-2-2h-3v2h3v2.650L13.520 14H10V9H6c-2.210 0-4 1.790-4 4v3h2c0 1.660 1.340 3 3 3s3-1.340 3-3h4.480L19 10.350V7ZM7 17c-.550 0-1-.450-1-1h2c0 .550-.450 1-1 1Z"/><path d="M5 6h5v2H5zM19 13c-1.660 0-3 1.340-3 3s1.340 3 3 3 3-1.340 3-3-1.340-3-3-3Zm0 4c-.550 0-1-.450-1-1s.450-1 1-1 1 .450 1 1-.450 1-1 1Z"/></svg>`;
export const ring = (r) => `<svg width="${2 * r + 20}" height="${2 * r + 20}" style="display:block;transform:rotate(-90deg)" fill="none" stroke-width="8" stroke-linecap="round"><circle cx="${r + 10}" cy="${r + 10}" r="${r}" stroke="#e5e2dd"/><circle class="full" cx="${r + 10}" cy="${r + 10}" r="${r}" stroke="#c2410c" pathLength="1" stroke-dasharray="1 1"/></svg>`;
/** A pale street map with the courier's route. Gives back a function that says where the courier is, from 0 to 1. */
export function street(root, map, w, h, pad, dense = 1.5) {
  root.innerHTML = `<canvas width="${w * dense}" height="${h * dense}" style="position:absolute;width:${w}px;height:${h}px"></canvas><svg style="position:absolute;width:${w}px;height:${h}px"></svg>`;
  const way = new Path(ROUTES.daniel), xs = way.pts.map((p) => p[0]), ys = way.pts.map((p) => p[1]), a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...ys), d = Math.max(...ys);
  const m = drawMap(root.querySelector("canvas").getContext("2d"), w * dense, h * dense, map, { c: [(a + b) / 2, (c + d) / 2], k: dense * Math.min((w - 2 * pad) / (b - a), (h - 2 * pad) / (d - c)), at: [(w * dense) / 2, (h * dense) / 2] }), to = (p) => m.to(p).map((v) => v / dense);
  const line = `d="${way.pts.map((p, i) => `${i ? "L" : "M"}${to(p).map((v) => v.toFixed(1)).join(" ")}`).join("")}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="10"`, [x, y] = to(way.point(way.length));
  root.querySelector("svg").innerHTML = `<path ${line} stroke="#c9c4bd"/><path class="r" ${line} stroke="#c2410c"/><circle cx="${x}" cy="${y}" r="20" fill="#161412"/><circle cx="${x}" cy="${y}" r="7" fill="#fff"/>`;
  const r = root.querySelector(".r"), length = r.getTotalLength(); r.style.strokeDasharray = `${length} ${length}`;
  return (k) => { r.style.strokeDashoffset = length * (1 - k); r.style.visibility = k > 0.001 ? "inherit" : "hidden"; const p = r.getPointAtLength(length * k); return [p.x, p.y]; };
}
