// Four screens of the patient app. "Home" and "time" follow the design canvas "Konsilience portfolio screens"; "pay" and
// "report" are drawn to match. Drawn at 390 x 844 and shown the way /delivery shows Kitcho: Plus Jakarta Sans, 17 px text,
// 52 px buttons in equal pairs. Theme: gentian violet, the old clinic antiseptic, on pale lilac.
// Coral marks only what needs a look: a new report, and a result outside its usual range.
import { readFileSync } from "node:fs";
import { icon, ring, tick } from "../kit.mjs";

const photo = (f) => `data:image/jpeg;base64,${readFileSync(new URL(f, import.meta.url)).toString("base64")}`;
const VIOLET = "#4a2d94", CORAL = "#e5603d";
export const health = { p: VIOLET, pt: "#e9e4f7", ink: "#1d1533", mut: "#625b78", ln: "#dfd9ed", sf: "#fff", bg: "#f7f5fc" };

export const healthCss = `
.hl{display:flex;flex-direction:column;background:var(--bg);font-size:17px;line-height:1.35}
.hl h1{font-size:29px;line-height:1.15;letter-spacing:-.035em}.hl h2{font-size:21px;letter-spacing:-.03em}
.hl .s{font-size:16px;color:var(--mut)}
.hl .two{display:flex;gap:10px}.hl .two .btn{flex:1 1 50%;height:52px;padding:0;gap:9px;border-radius:16px;font-size:17px}.hl .btn.o{background:#fff}
.hl .in{padding:0 18px}
.hl .tabs{margin:auto 0 0;height:84px;flex:none;padding:12px 26px 0;font-size:14px;background:#fff;border-top:1px solid var(--ln)}
.hl .top{display:flex;align-items:center;gap:12px;padding:62px 18px 14px}.hl .top .s{margin-left:auto}
.hl .kind{position:relative;height:138px;border-radius:18px;overflow:hidden;background-size:cover}
.hl .kind b{position:absolute;left:8px;bottom:8px;height:34px;padding:0 12px;border-radius:11px;background:#fff;display:flex;align-items:center}
.hl .face{border-radius:18px;object-fit:cover;flex:none;display:block}
.hl .slot{height:56px;border-radius:14px;display:grid;place-items:center;font-weight:700;background:#fff;box-shadow:inset 0 0 0 1.5px var(--ln)}
.hl .slot.no{background:#ebe7f3;color:#635c7a;box-shadow:none;text-decoration:line-through;font-weight:500}
.hl .slot.on,.hl .day.on{background:var(--p);color:#fff;box-shadow:none;--mut:#d9cff2}
.hl .day{flex:1;height:74px;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#fff;box-shadow:inset 0 0 0 1.5px var(--ln)}
.hl .low{padding:3px 11px;border-radius:9px;background:#ffe2d8;color:#8c2c12;font-weight:700;font-size:15px}`;

const two = (a, b) => `<div class="two"><span class="btn o">${a}</span><span class="btn">${b}</span></div>`;
const tabBar = `<div class="tabs">${[["home", "Home"], ["cal", "Visits"], ["doc", "Reports"], ["user", "Family"]].map(([i, t], n) => (n ? `<span>${icon(i, 23)}${t}</span>` : `<b>${icon(i, 23)}${t}</b>`)).join("")}</div>`;
const top = (t, s = "") => `<div class="top">${icon("back", 25)}<b>${t}</b><span class="s">${s}</span></div>`;
const row = (k, x) => `<div class="r" style="height:40px"><span class="s">${k}</span><b>${x}</b></div>`;
/** The five-minute hold: a ring that empties while the patient pays. */
const hold = (left, sec) => {
  const len = 2 * Math.PI * 31;
  return `<div style="position:relative;width:72px;height:72px;flex:none"><svg width="72" height="72" viewBox="0 0 72 72"><g fill="none" stroke-width="6" transform="rotate(-90 36 36)"><circle cx="36" cy="36" r="31" stroke="#d5cbee"/><circle cx="36" cy="36" r="31" stroke="${VIOLET}" stroke-linecap="round" stroke-dasharray="${(len * sec) / 300} ${len}"/></g></svg><b style="position:absolute;inset:0;display:grid;place-items:center;font-size:19px;letter-spacing:-.02em">${left}</b></div>`;
};
const held = (left, sec, line) => `<div class="l" style="gap:15px">${hold(left, sec)}<div><b style="font-size:18px">10:30 is held for you</b><p class="s">${line}</p></div></div>`;
const screen = (html) => `<div class="cv hl">${html}</div>`;

export const healthHome = screen(`<div class="in" style="padding-top:60px;padding-bottom:58px;background:var(--p);color:#fff">
    <h1>Hello, Asha</h1><p style="font-size:16px;color:#d9cff2;margin:3px 0 15px">Green Park, New Delhi</p>
    <div class="l" style="height:54px;padding:0 16px;border-radius:16px;background:#fff;color:var(--mut)">${icon("search", 23)}Doctor, test or hospital</div></div>
  <div class="in" style="margin-top:-40px;display:grid;grid-template-columns:1fr 1fr;gap:10px">${[["Doctor visits", "doctor", "50% 4%", "100%"], ["Lab tests", "lab", "62% 62%", "150%"], ["Scans", "scan", "88% 62%", "185%"], ["Surgery", "clinic", "40% 72%", "135%"]].map(([t, f, at, size]) => `<div class="kind" style="background-image:url(${photo(`${f}.jpg`)});background-position:${at};background-size:${size} auto"><b>${t}</b></div>`).join("")}</div>
  <div class="in"><div class="l" style="margin-top:12px;height:54px;padding:0 15px;border-radius:16px;background:#ffe2d8;color:#7a260f;font-weight:700">${icon("doc", 23)}Papa's blood report is ready</div>
    <h2 style="margin:16px 0 10px">Next visit</h2>
    <div class="l" style="gap:14px;margin-bottom:14px"><div class="day on" style="flex:none;width:62px;height:62px"><span style="font-size:15px;line-height:1.2">Thu</span><b style="font-size:22px;line-height:1.15">14</b></div><div><b>Eye check for Meena</b><p class="s">17:00, Green Leaf Clinic</p></div></div>
    ${two("Change time", `${icon("map", 21)}Directions`)}</div>${tabBar}`);

export const healthTime = screen(`${top("Doctor visit", "2.1 km away")}
  <div class="in"><div class="l" style="gap:15px"><img class="face" src="${photo("mehta.jpg")}" style="width:80px;height:80px"><div><h2>Dr Arjun Mehta</h2><p class="s" style="margin-top:2px">Skin specialist, ₹700</p><p class="s">Green Leaf Clinic</p></div></div>
    <div class="l" style="gap:8px;margin-top:18px">${[["Mon", 11], ["Tue", 12, 1], ["Wed", 13], ["Thu", 14], ["Fri", 15]].map(([d, n, on]) => `<div class="day${on ? " on" : ""}"><span class="s" style="font-size:15px;line-height:1.2">${d}</span><b style="font-size:23px;line-height:1.2">${n}</b></div>`).join("")}</div>
    <h2 style="margin:18px 0 11px">Tuesday morning</h2>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px">${[["9:30", "no"], ["9:45"], ["10:00"], ["10:15"], ["10:30", "on"], ["10:45", "no"], ["11:00"], ["11:15"], ["11:30", "no"]].map(([t, k = ""]) => `<span class="slot ${k}">${t}</span>`).join("")}</div></div>
  <div class="in c" style="margin-top:22px;flex:1;padding-top:22px;padding-bottom:34px;background:#fff;border-radius:26px 26px 0 0;box-shadow:0 -1px 0 var(--ln)">${held("4:32", 272, "Nobody else can book it")}
    <div class="l" style="gap:9px;margin-top:18px"><b style="margin-right:auto">Visit for</b>${["Asha", "Papa", "Meena"].map((n, i) => `<span style="height:40px;padding:0 15px;border-radius:13px;display:grid;place-items:center;font-weight:600;font-size:16px;${i ? "box-shadow:inset 0 0 0 1.5px var(--ln)" : "background:var(--pt);color:var(--p);box-shadow:inset 0 0 0 2px var(--p)"}">${n}</span>`).join("")}</div>
    <div style="margin-top:auto">${two("Cancel", "Check and pay")}</div></div>`);

export const healthPay = screen(`${top("Check and pay")}
  <div class="in c" style="flex:1;padding-bottom:34px"><div style="padding:14px 16px;border-radius:20px;background:var(--pt)">${held("4:05", 245, "Pay before the time ends")}</div>
    <div style="margin-top:14px">${row("Patient", "Asha")}${row("Doctor", "Dr Arjun Mehta")}${row("Time", "Tue 12 Jan, 10:30")}${row("Place", "Green Leaf Clinic")}</div>
    <div style="margin-top:14px;padding-top:14px;border-top:1px solid var(--ln)">${row("Doctor's fee", "₹700")}${row("Booking fee", "₹30")}<div class="r" style="height:46px"><h2>Total</h2><b style="font-size:29px;letter-spacing:-.035em">₹730</b></div></div>
    <div class="card" style="margin-top:12px;padding:0 16px">${["UPI", "Card or net banking"].map((t, i) => `<div class="r" style="height:58px;font-weight:600;${i ? "border-top:1px solid var(--ln)" : ""}">${t}${i ? ring(26) : tick(26)}</div>`).join("")}</div>
    <p class="s" style="margin-top:14px">Free to cancel until 8:30 on Tuesday.</p>
    <div style="margin-top:auto">${two("Pay at clinic", "Pay ₹730")}</div></div>`);

/** One result: the pale bar is the whole scale, the darker part the usual range, the dot this patient. */
const result = (name, value, unit, from, to, at, low) => `<div style="padding:16px 0 19px;border-bottom:1px solid var(--ln)"><div class="r"><b>${name}</b><span class="l" style="gap:9px">${low ? `<span class="low">Low</span>` : ""}<span><b>${value}</b> <span class="s">${unit}</span></span></span></div>
  <div style="position:relative;height:10px;margin-top:13px;border-radius:9px;background:#e6e1f1"><i style="position:absolute;top:0;bottom:0;left:${from}%;width:${to - from}%;border-radius:9px;background:#b3a2de"></i><i style="position:absolute;top:-5px;left:calc(${at}% - 10px);width:20px;height:20px;border-radius:50%;background:${low ? CORAL : VIOLET};border:3px solid #fff;box-shadow:0 1px 4px rgba(29,21,51,.35)"></i></div></div>`;
export const healthReport = screen(`${top("Reports", "Mon 11 Jan")}
  <div class="in c" style="flex:1;padding-bottom:34px"><h1>Papa's blood test</h1><p class="s" style="margin:5px 0 14px">Sample taken at home, Fri 8 Jan</p>
    <div class="l" style="height:56px;margin-bottom:12px;padding:0 16px;border-radius:16px;background:var(--pt);font-weight:700">${tick(26)}3 of 4 are in the usual range</div>
    <div class="card" style="padding:4px 16px 0">${result("Haemoglobin", "14.2", "g/dL", 40, 80, 52)}${result("Fasting sugar", "92", "mg/dL", 28, 60, 52)}${result("Cholesterol", "176", "mg/dL", 0, 62, 54)}${result("Vitamin D", "18", "ng/mL", 30, 90, 17, 1)}
      <div class="l s" style="gap:9px;height:48px"><i style="width:26px;height:10px;border-radius:9px;background:#b3a2de"></i>Usual range</div></div>
    <div class="l" style="gap:11px;margin-top:16px;color:var(--mut);font-size:16px;align-items:flex-start">${icon("lock", 23)}<span>Only you and approved lab staff can open this report.</span></div>
    <div style="margin-top:auto">${two("Download", "Book a doctor")}</div></div>`);
