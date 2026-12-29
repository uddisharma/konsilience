// Two screens of the field agent app, from the design canvas "Konsilience portfolio screens" (home.html, location.html).
// Shown the way /delivery shows Kitcho: Plus Jakarta Sans, status bar with the island, silver-edged phone (`pro` in kit.mjs).
// Text and buttons are larger than on the canvas, to match Kitcho and the two drawn screens: 17 px text, 52 px buttons.
// The street map is OpenStreetMap data and keeps its credit.
import { readFileSync } from "node:fs";

const read = (f) => readFileSync(new URL(f, import.meta.url));
const uri = (f) => `data:image/jpeg;base64,${read(f).toString("base64")}`;
const IMAGES = { e59a02a60f56a5a730efbadae8d9d7e2: uri("map.jpg"), d783e0f847a0b82087d3eb36f7b5caa9: uri("house.jpg") };
const CANVAS_BAR = /<div aria-hidden="true"[\s\S]*?<\/svg><\/span><\/div>/;

export const fieldCss = `
.cv{position:absolute;inset:0 auto auto 0;width:390px;height:844px;transform:scale(calc(340/390));transform-origin:0 0;letter-spacing:-.018em}
.cv button{font:inherit;letter-spacing:inherit;color:inherit;border:0;font-weight:700!important}.cv a{color:inherit;text-decoration:none}
.cv h1{font-size:29px!important;line-height:1.2;font-weight:700!important;letter-spacing:-.035em}`;

const load = (f) => read(f).toString("utf8").match(/<\/helmet>\s*([\s\S]*?)\s*<\/x-dc>/)[1]
  .replace(/\/_blob\/(\w+)/g, (_, id) => IMAGES[id])
  .replace("Lexend,'Lexend Variable',sans-serif", "Jakarta,sans-serif")
  // The phone draws the status bar; the screen only leaves room for it.
  .replace(CANVAS_BAR, '<div style="height:56px;flex:none"></div>');
export const fieldHome = load("home.html");
// The map runs under the status bar, and its buttons start below the island.
export const fieldLocation = load("location.html").replace("top:0;background:#ffffffeb", "top:0").replaceAll("top: 58px", "top: 64px");
/** No signal, then the battery: the app is used where the network is weak. */
export const noSignal = read("home.html").toString("utf8").match(CANVAS_BAR)[0].match(/<svg[\s\S]*<\/svg>/)[0];
/** A 390 x 844 canvas screen, scaled to the 340 x 736 phone. */
export const canvas = (html) => `<div class="cv">${html}</div>`;
