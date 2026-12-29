// Four development studies (lib/devStudies.ts): a cover and an app-screen board each, plus the two web portals of the
// e-commerce study. The ride-hailing and food delivery studies keep their Gliden and Kitcho pictures.
import { FULL_SIGNAL, back, icon, phone, tick } from "./kit.mjs";
import { canvas, fieldHome, fieldLocation, noSignal } from "./field/field.mjs";
import { health, healthHome, healthPay, healthReport, healthTime } from "./health/health.mjs";
import { job, jobShift, jobTask, jobToday, jobWeek } from "./job/job.mjs";
import { shop, shopAddress, shopAdmin, shopCart, shopDesign, shopParcels, shopVendor } from "./shop/shop.mjs";

const v = (o) => Object.entries(o).map(([k, x]) => `--${k}:${x}`).join(";");
const cover = (bg, t, a, b) => `<div class="stage" style="width:1200px;height:900px;background:${bg};${v(t)};--gap:70px">${phone(a[0], { z: 1.08, ...a[1] })}${phone(b[0], { z: 1.08, ...b[1] })}</div>`;
/** Four panels, each with a two-line headline over one phone. `s` is [line 1, line 2, screen, phone options]. */
const board = (tint, t, screens) => `<div class="stage" style="width:1800px;height:1012px;background:#f5f3ef;${v(t)};--gap:20px">${screens.map(([a, b, s, o]) => `<div class="c" style="width:425px;height:972px;border-radius:34px;background:${tint};align-items:center;padding-top:36px;gap:28px"><h2 style="font-size:38px;line-height:1.12;letter-spacing:-.035em;text-align:center">${a}<br><span style="color:var(--p)">${b}</span></h2>${phone(s, { z: 0.99, ...o })}</div>`).join("")}</div>`;
/** Two larger panels instead of four, so the text on the screens can be read on the page. */
const pair = (tint, t, screens) => `<div class="stage" style="width:1800px;height:1350px;background:${tint};${v(t)};--gap:20px">${screens.map(([a, b, s, o]) => `<div class="c" style="width:870px;height:1310px;border-radius:40px;background:${tint};align-items:center;padding-top:40px;gap:34px"><h2 style="font-size:56px;line-height:1.1;letter-spacing:-.035em;text-align:center">${a}<br><span style="color:var(--p)">${b}</span></h2>${phone(s, { z: 1.4, ...o })}</div>`).join("")}</div>`;
const kv = (k, x) => `<div class="r"><span class="m">${k}</span><b>${x}</b></div>`;
const input = (k, x, on) => `<div><div class="m" style="font-size:13px;font-weight:600;margin-bottom:5px">${k}</div><div style="background:var(--sf);border-radius:13px;padding:13px 14px;font-weight:600;box-shadow:inset 0 0 0 ${on ? "2px var(--p)" : "1.500px var(--ln)"}">${x}</div></div>`;
const steps = (n, of = 4) => `<div class="l" style="gap:6px">${Array.from({ length: of }, (_, i) => `<i style="flex:1;height:5px;border-radius:9px;background:${i < n ? "var(--p)" : "var(--ln)"}"></i>`).join("")}</div>`;

/* ---------- Field registration: navy on pale blue ---------- */
const fld = { p: "#17275c", pt: "#e3e7f4", ink: "#141c38", mut: "#59617c", ln: "#e2e5ee", sf: "#fff", bg: "#f5f6fa" };
const fldPhone = { pro: true, signal: noSignal };
/** Two buttons of one size, the same as in the canvas screens (172 x 52 at 390 wide). */
const fldPair = (a, b) => `<div class="l" style="gap:8.7px;margin-top:auto">${[[a, " o"], [b, ""]].map(([t, c]) => `<span class="btn${c}" style="flex:1 1 50%;height:45.3px;padding:0${c && ";background:#fff"}">${t}</span>`).join("")}</div>`;
const fldForm = `<div class="pg" style="padding-inline:15.7px">${back("New registration", "1 of 4")}${steps(1)}<h1>Who are you registering?</h1><div class="l" style="gap:10px"><div class="g">${input("First name", "Alex")}</div><div class="g">${input("Last name", "Sample")}</div></div>${input("Phone", "555 0100", 1)}
  <div class="l" style="align-items:flex-start;background:var(--pt);border-radius:14px;padding:12px 14px;font-size:14px"><span style="color:var(--p)">${icon("user", 21)}</span><span>This number is already used. It may be the same family. A coordinator will check.</span></div>${input("People in this home", "4")}
  <div class="l" style="align-items:flex-start;margin-top:4px">${tick(25)}<div><b>Permission given</b><div class="m" style="font-size:14px">They agree that we save these details.</div></div></div>${fldPair("Back", "Next")}</div>`;
const fldCheck = `<div class="pg" style="padding-inline:15.7px">${back("New registration", "4 of 4")}${steps(4)}<h1>Read it back before saving</h1><div class="card c" style="gap:11px"><div class="r"><b style="color:var(--p)">Person</b><span class="m" style="font-size:14px;font-weight:600">Edit</span></div>${kv("Name", "Alex Sample")}${kv("Phone", "555 0100")}${kv("People at home", "4")}</div>
  <div class="card c" style="gap:11px"><div class="r"><b style="color:var(--p)">Home</b><span class="m" style="font-size:14px;font-weight:600">Edit</span></div>${kv("Place", "Zone 7")}${kv("Landmark", "Pink tree")}</div><div class="card c" style="gap:11px">${kv("Permission", "Given")}${kv("Same phone", "To be checked")}</div>
  <div class="c" style="margin-top:auto;gap:12px"><div class="l m" style="font-size:14px;justify-content:center">${icon("wifi", 19)}Saved on this phone, sent later</div>${fldPair("Back", "Save")}</div></div>`;

/* ---------- Job site: hoarding green and stone, screens in job/job.mjs ---------- */
const jobPhone = { pro: true, signal: FULL_SIGNAL };

/* ---------- Healthcare: gentian violet on lilac, screens in health/health.mjs ---------- */
const careHome = { pro: true, signal: FULL_SIGNAL, dark: true }, carePhone = { pro: true, signal: FULL_SIGNAL };

/* ---------- Multi-vendor store: blue-pottery turquoise, screens in shop/shop.mjs ---------- */
const shopPhone = (time) => ({ pro: true, signal: FULL_SIGNAL, time });

const D = "portfolio/", CV = [1200, 900], BD = [1800, 1012], PAIR = [1800, 1350];
export const dev = [
  ["field-registration-platform-cover", CV, cover("#e4e9f3", fld, [canvas(fieldHome), { ...fldPhone, dark: true }], [canvas(fieldLocation), fldPhone])],
  ["field-registration-platform-screens", BD, board("#e4e9f3", fld, [["Start the day", "with a target.", canvas(fieldHome), { ...fldPhone, dark: true }], ["Register", "at the door.", fldForm, fldPhone], ["Mark the home", "on a map.", canvas(fieldLocation), fldPhone], ["Check it", "before saving.", fldCheck, fldPhone]])],
  ["job-site-and-office-system-cover", CV, cover("#dfe7e1", job, [jobShift, { ...jobPhone, dark: true, time: "11:12" }], [jobTask, { ...jobPhone, time: "14:36" }])],
  ["job-site-and-office-system-screens", BD, board("#dfe7e1", job, [["Arrive", "and clock in.", jobToday, { ...jobPhone, time: "7:28" }], ["Hours count", "on their own.", jobShift, { ...jobPhone, dark: true, time: "11:12" }], ["See the week", "in one list.", jobWeek, { ...jobPhone, time: "11:13" }], ["Prove the work", "with a photo.", jobTask, { ...jobPhone, time: "14:36" }]])],
  ["healthcare-booking-platform-cover", CV, cover("#e4ddf4", health, [healthHome, careHome], [healthTime, carePhone])],
  ["healthcare-booking-platform-screens", BD, board("#e4ddf4", health, [["Find care", "in one place.", healthHome, careHome], ["Pick a time", "that is free.", healthTime, carePhone], ["See the price", "before you pay.", healthPay, carePhone], ["Open the report", "securely.", healthReport, carePhone]])],
  ["multi-vendor-ecommerce-platform-cover", CV, cover("#ffffff", shop, [shopDesign, shopPhone("18:05")], [shopParcels, shopPhone("11:48")]), 2000],
  ["multi-vendor-ecommerce-platform-screens", PAIR, pair("#ffffff", shop, [["Pick a design", "for the store.", shopDesign, shopPhone("18:05")], ["Use your own", "web address.", shopAddress, shopPhone("18:12")]]), 2400],
  ["multi-vendor-ecommerce-platform-shopper", PAIR, pair("#ffffff", shop, [["Pay once", "for two stores.", shopCart, shopPhone("10:52")], ["Follow", "both parcels.", shopParcels, shopPhone("11:48")]]), 2400],
  ["multi-vendor-ecommerce-platform-portals", PAIR, shopVendor(v(shop), "#ffffff"), 2400],
  ["multi-vendor-ecommerce-platform-admin", PAIR, shopAdmin(v(shop), "#ffffff"), 2400],
].map(([f, size, html, width]) => ({ file: D + f, size, html, ...(width && { width }) }));
