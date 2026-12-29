// The two incident investigator screens of the design canvas "Konsilience portfolio screens", exactly as they are there
// (main.html, proof.html). Only the font changes: Plus Jakarta Sans, as on the rest of the site. Code keeps a code font.
import { readFileSync } from "node:fs";

const file = (f) => readFileSync(new URL(f, import.meta.url));
const face = `data:image/jpeg;base64,${file("karan.jpg").toString("base64")}`;
const MONO = "'IBM Plex Mono',monospace", CODE = "ui-monospace,Menlo,monospace";
/** Figures and labels take the site font; blocks of code (diff, query plan, steps) stay in a code font. */
const siteFont = (html) => html
  .replaceAll("'IBM Plex Sans',sans-serif", "Jakarta,sans-serif")
  .replaceAll('font-family="IBM Plex Mono,monospace"', 'font-family="Jakarta,sans-serif"')
  .replace(/style="([^"]*)"/g, (all, s) => {
    if (!s.includes(MONO)) return all;
    if (/white-space: pre|line-height: 1\.[67]/.test(s)) return `style="${s.replace(MONO, CODE)}"`;
    return `style="${s.replace(MONO, "Jakarta,sans-serif").replace("font-size: 12px", "font-size: 13px")}"`; // level with the words beside it
  })
  .replaceAll("/_blob/780bacfb698771f3253ae8d701778e62", face);
/** `w` is the canvas width at which every box keeps its place; the screen is then scaled to the 1200 x 900 picture. */
const screen = (f, w) => `<div class="iv" style="width:${w}px;height:${w * 0.75}px;zoom:${1200 / w}">${siteFont(file(f).toString())}</div>`;

export const incidentCss = `
.iv{display:flex;flex-direction:column}.iv>div{flex:1}
.iv button,.iv input{font:inherit;color:inherit}.iv button{border:0}.iv a{color:inherit;text-decoration:none}
.iv b,.iv h1{letter-spacing:-.01em}`;
export const incidentCover = screen("main.html", 1200);
export const incidentDetail = screen("proof.html", 1304);
