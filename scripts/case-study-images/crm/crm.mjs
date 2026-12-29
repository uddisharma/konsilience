// The two Call-to-CRM screens of the design canvas "Konsilience portfolio screens", exactly as they are there
// (call.html, slack.html). Only the font changes: Plus Jakarta Sans, as on the rest of the site.
// The `.iv` styles come from ../incident/incident.mjs.
import { readFileSync } from "node:fs";

const file = (f) => readFileSync(new URL(f, import.meta.url));
const face = (f) => `data:image/jpeg;base64,${file(f).toString("base64")}`;
const screen = (f) => file(f).toString()
  .replaceAll("'Albert Sans','Albert Sans Variable',sans-serif", "Jakarta,sans-serif")
  .replaceAll("/_blob/101b4b20213521f20e96bc20ec271f0d", face("meera.jpg"))
  .replaceAll("/_blob/aab45fd99f4a0efd823c94d8c3df95b1", face("vikram.jpg"));

/** The canvas width at which every box keeps its place; the screen is then scaled to the 1200 x 900 picture. */
const W = 1440;
/** Plus Jakarta Sans is wider than the canvas font: the deal column gets the room its table needs, with closer cells. */
const callScreen = screen("call.html").replace("flex: 2.9 1 580px", "flex: 0 0 712px").replaceAll("padding: 0 14px", "padding: 0 9px").replaceAll('scope="row" style="', 'scope="row" style="white-space: nowrap;');
export const crmCover = `<div class="iv" style="width:${W}px;height:${W * 0.75}px;zoom:${1200 / W}">${callScreen}</div>`;
/** The phone screen has its own status bar, so the frame adds none. */
export const crmDetail = `<div class="stage" style="width:1200px;height:900px;background:#dbe9ee"><div class="ph pro" style="--z:1.12"><div><div class="sc"><div class="iv" style="width:390px;height:844px;zoom:${340 / 390}">${screen("slack.html")}</div></div></div></div></div>`;
