// The three driver onboarding screens of the design canvas "Konsilience portfolio screens", exactly as they are there
// (review.html, ask.html, ready.html). Only the font changes: Plus Jakarta Sans, as on the rest of the site.
// The `.iv` styles come from ../incident/incident.mjs.
import { readFileSync } from "node:fs";

const file = (f) => readFileSync(new URL(f, import.meta.url));
const photo = (f) => `data:image/jpeg;base64,${file(f).toString("base64")}`;
const screen = (f) => file(f).toString()
  .replaceAll("Urbanist,'Urbanist Variable',sans-serif", "Jakarta,sans-serif")
  .replaceAll("/_blob/dea1d11c795bf39cbcf4c729d4632b13", photo("ravi.jpg"))
  .replaceAll("/_blob/780bacfb698771f3253ae8d701778e62", photo("sameer.jpg"))
  .replaceAll("/_blob/f584a9d533360caecc16bc352a4661db", photo("jacob.jpg"))
  .replaceAll("/_blob/38e643aeb4955cd213eb0518989acb72", photo("car.jpg"));

/** The canvas width at which every box keeps its place; the screen is then scaled to the 1200 x 900 picture. */
const W = 1290;
/** Plus Jakarta Sans is wider than the canvas font: the log column gives some of its room to the checks table. */
const review = screen("review.html").replace("flex: 1 1 300px", "flex: 0 0 308px");
export const driverCover = `<div class="iv" style="width:${W}px;height:${W * 0.75}px;zoom:${1200 / W}">${review}</div>`;
/** The phone screens have their own status bar, so the frame adds none. */
const phone = (f) => `<div class="ph pro" style="--z:1.08"><div><div class="sc"><div class="iv" style="width:390px;height:844px;zoom:${340 / 390}">${screen(f)}</div></div></div></div>`;
export const driverDetail = `<div class="stage" style="width:1200px;height:900px;background:#e4e8da;--gap:70px">${phone("ask.html")}${phone("ready.html")}</div>`;
