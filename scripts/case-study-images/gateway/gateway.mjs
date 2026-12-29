// The two Safe AI Gateway screens of the design canvas "Konsilience portfolio screens", exactly as they are there
// (assistant.html, approve.html). Only the font changes: Plus Jakarta Sans, as on the rest of the site.
// The `.iv` styles come from ../incident/incident.mjs.
import { readFileSync } from "node:fs";

const file = (f) => readFileSync(new URL(f, import.meta.url));
const photo = (f) => `data:image/jpeg;base64,${file(f).toString("base64")}`;
const screen = (f) => file(f).toString()
  .replaceAll("'Hanken Grotesk','Hanken Grotesk Variable',sans-serif", "Jakarta,sans-serif")
  .replaceAll("/_blob/4605ddaf72232d0e579742a2795b3397", photo("neha.jpg"))
  .replaceAll("/_blob/aab45fd99f4a0efd823c94d8c3df95b1", photo("arvind.jpg"))
  .replaceAll("/_blob/eb2347f48127f08ca8908b3662616ee1", photo("headphones.jpg"));

/** The canvas width at which every box keeps its place; the screen is then scaled to the 1200 x 900 picture. */
const W = 1200;
export const gatewayCover = `<div class="iv" style="width:${W}px;height:${W * 0.75}px;zoom:${1200 / W}">${screen("assistant.html")}</div>`;
/** The phone screen has its own status bar, so the frame adds none. */
export const gatewayDetail = `<div class="stage" style="width:1200px;height:900px;background:#eedfe2"><div class="ph pro" style="--z:1.12"><div><div class="sc"><div class="iv" style="width:390px;height:844px;zoom:${340 / 390}">${screen("approve.html")}</div></div></div></div></div>`;
