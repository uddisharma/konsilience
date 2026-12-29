// The three delivery rescue screens of the design canvas "Konsilience portfolio screens", exactly as they are there
// (dispatch.html, driver.html, customer.html). Only the font changes: Plus Jakarta Sans, as on the rest of the site.
// The map is © OpenStreetMap contributors; the credit on the screens must stay.
// The `.iv` styles come from ../incident/incident.mjs.
import { readFileSync } from "node:fs";

const file = (f) => readFileSync(new URL(f, import.meta.url));
const photo = (f) => `data:image/jpeg;base64,${file(f).toString("base64")}`;
const screen = (f) => file(f).toString()
  .replaceAll("Archivo,'Archivo Variable',sans-serif", "Jakarta,sans-serif")
  .replaceAll("Archivo,Archivo Variable,sans-serif", "Jakarta,sans-serif")
  .replace(/(<img [^>]*style=")/g, "$1object-fit:cover;")
  .replaceAll("/_blob/00ef242cb1406debf6babef7d5c2e787", photo("map.jpg"))
  .replaceAll("/_blob/0dac426547d04f5aaf80a28053c66d49", photo("van.jpg"))
  .replaceAll("/_blob/e594b067ae7e295b6ceccf55a29b2856", photo("parcel.jpg"));

/** The canvas width at which every box keeps its place; the screen is then scaled to the 1200 x 900 picture. */
const W = 1240;
/** The picture shows less of the map's width than the canvas does, so the van labels move in to stay whole. */
const dispatch = screen("dispatch.html").replace("translate(154 651)", "translate(200 651)").replace("translate(626 372)", "translate(584 372)").replace("translate(192 300)", "translate(200 300)");
export const rescueCover = `<div class="iv" style="width:${W}px;height:${W * 0.75}px;zoom:${1200 / W}">${dispatch}</div>`;
/** The phone screens have their own status bar, so the frame adds none. */
const phone = (f) => `<div class="ph pro" style="--z:1.08"><div><div class="sc"><div class="iv" style="width:390px;height:844px;zoom:${340 / 390}">${screen(f)}</div></div></div></div>`;
export const rescueDetail = `<div class="stage" style="width:1200px;height:900px;background:#c9d6da;--gap:70px">${phone("driver.html")}${phone("customer.html")}</div>`;
