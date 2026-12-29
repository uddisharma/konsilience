// The two bill screens of the design canvas "Konsilience portfolio screens", exactly as they are there
// (review.html, message.html). Only the font changes: Plus Jakarta Sans, as on the rest of the site.
// The `.iv` styles come from ../incident/incident.mjs.
import { readFileSync } from "node:fs";

const file = (f) => readFileSync(new URL(f, import.meta.url));
const chair = `data:image/jpeg;base64,${file("chair.jpg").toString("base64")}`;
const html = (f) => file(f).toString()
  .replaceAll("'Source Sans 3','Source Sans 3 Variable',sans-serif", "Jakarta,sans-serif")
  .replaceAll("'Source Serif 4','Source Serif 4 Variable',serif", "Jakarta,sans-serif")
  .replaceAll("Source Sans 3,Source Sans 3 Variable,sans-serif", "Jakarta,sans-serif")
  .replaceAll("/_blob/e070633a9eb6efd0286071a991902eb9", chair);
/** `w` is the canvas width at which every box keeps its place; the screen is then scaled to the 1200 x 900 picture. */
const screen = (body, w) => `<div class="iv" style="width:${w}px;height:${w * 0.75}px;zoom:${1200 / w}">${body}</div>`;

export const invoiceCover = screen(html("review.html"), 1240);
export const invoiceDetail = screen(html("message.html"), 1120);
