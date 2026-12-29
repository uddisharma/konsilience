// Four screens of the job-site worker app. "Shift" and "task" follow the design canvas "Konsilience portfolio screens";
// "today" and "week" are drawn to match. Drawn at 390 x 844 and shown the way /delivery shows Kitcho: Plus Jakarta Sans,
// 17 px text, 52 px buttons in equal pairs. Theme: hoarding green on pale stone.
// Red is kept for real bricks only: the photos, and the wall that counts the hours of the week.
// The canvas map showed real streets and house numbers, so the map is a drawn one.
import { readFileSync } from "node:fs";
import { icon, map, pin, tick } from "../kit.mjs";

const photo = (f) => `data:image/jpeg;base64,${readFileSync(new URL(f, import.meta.url)).toString("base64")}`;
const GREEN = "#1b5a3c", BRICK = "#b2492a";
export const job = { p: GREEN, pt: "#e0ebe3", ink: "#14201a", mut: "#5a665f", ln: "#dce2de", sf: "#fff", bg: "#f2f4f2" };

export const jobCss = `
.jb{display:flex;flex-direction:column;background:var(--bg);font-size:17px;line-height:1.35}
.jb h1{font-size:29px;line-height:1.15;letter-spacing:-.035em}.jb h2{font-size:21px;letter-spacing:-.03em}
.jb .s{font-size:16px;color:var(--mut)}
.jb .two{display:flex;gap:10px}.jb .two .btn{flex:1 1 50%;height:52px;padding:0;gap:9px;border-radius:16px;font-size:17px}.jb .btn.o{background:#fff}
.jb .in{padding:0 18px}
.jb .tabs{margin:auto 0 0;height:84px;flex:none;padding:12px 22px 0;font-size:14px;background:#fff;border-top:1px solid var(--ln)}
.jb .row{display:flex;align-items:center;gap:13px;height:50px;border-bottom:1px solid var(--ln);font-weight:600}
.jb .row:last-child{border:0}.jb .row .s{margin-left:auto;font-weight:500}
.jb .box{width:26px;height:26px;border-radius:50%;border:2.5px solid var(--p);flex:none}`;

const two = (a, b) => `<div class="two"><span class="btn o">${a}</span><span class="btn">${b}</span></div>`;
const tabBar = (on) => `<div class="tabs">${[["home", "Today"], ["cal", "Schedule"], ["list", "Tasks"], ["clock", "Hours"]].map(([i, t]) => (t === on ? `<b>${icon(i, 23)}${t}</b>` : `<span>${icon(i, 23)}${t}</span>`)).join("")}</div>`;
const siteMap = (h, y, step) => map(390, h, { step, turn: -9, river: false, parkAt: [0.05, 0.1, 0.28, 0.4], extra: `<circle cx="205" cy="${y}" r="62" fill="${GREEN}" fill-opacity=".14" stroke="${GREEN}" stroke-width="2.500" stroke-dasharray="8 6"/>${pin(205, y + 8, GREEN, 1.35)}` });
/** One day as a piece of wall: a brick for each of its 8 hours, laid from the bottom up. */
const bricks = (hours) => `<div style="width:100%;display:flex;flex-direction:column-reverse;gap:3px">${[0, 1, 2, 3].map((row) => `<div style="display:flex;gap:3px;height:15px">${[0, 1].map((n) => { const laid = Math.min(1, Math.max(0, hours - row * 2 - n)) * 100; return `<i style="flex:${(row + n) % 2 ? 2 : 3};border-radius:3px;background:${laid ? `linear-gradient(90deg,${BRICK} ${laid}%,#dde2de ${laid}%)` : "#dde2de"}"></i>`; }).join("")}</div>`).join("")}</div>`;
const TASKS = ["Rake out the old mortar", "Replace 6 broken bricks", "Fill the joints"];
const screen = (html) => `<div class="cv jb">${html}</div>`;

export const jobToday = screen(`${siteMap(366, 214, 64)}
  <div class="in c" style="position:relative;margin-top:-26px;padding-top:20px;border-radius:26px 26px 0 0;background:#fff;flex:1">
    <div class="r"><span class="s" style="font-weight:600">Monday 11 January</span><span class="chip ok" style="font-size:15px;padding:6px 12px">At the site</span></div>
    <h1 style="margin-top:12px">Garden wall repair</h1><p class="s" style="margin:4px 0 16px">Site A, 7:30 to 16:00</p>
    ${two(`${icon("map", 21)}Directions`, `${icon("clock", 21)}Clock in`)}
    <div style="margin-top:10px">${TASKS.map((t) => `<div class="row"><i class="box" style="border-color:#c3ccc6"></i>${t}</div>`).join("")}</div></div>${tabBar("Today")}`);

export const jobShift = screen(`<div class="in" style="padding-top:58px;padding-bottom:18px;background:var(--p);color:#fff">
    <div class="r"><b>Monday 11 January</b><span class="l" style="gap:0;height:40px;padding:4px;border-radius:13px;background:#12432c;font-weight:700;font-size:16px"><span style="height:32px;padding:0 11px;border-radius:10px;background:#fff;color:var(--p);display:grid;place-items:center">EN</span><span style="padding:0 11px">FR</span></span></div>
    <div style="margin-top:14px;font-weight:600">Shift running since 7:30</div>
    <div style="font-size:78px;font-weight:700;letter-spacing:-.055em;line-height:1.05">3:42<span style="font-size:42px;letter-spacing:-.04em">:18</span></div></div>
  <div style="position:relative">${siteMap(214, 96, 58)}<span class="l" style="position:absolute;left:18px;bottom:14px;height:42px;padding:0 15px 0 11px;gap:9px;border-radius:14px;background:#fff;font-weight:600;font-size:16px;box-shadow:0 2px 8px rgba(20,32,26,.2)">${tick(23, "#23794c")}GPS check passed, on site</span></div>
  <div class="in c" style="flex:1;padding-top:18px;padding-bottom:34px">
    <div class="l" style="gap:14px"><img src="${photo("mason.jpg")}" style="width:84px;height:84px;border-radius:16px;object-fit:cover;object-position:50% 45%;flex:none"><div><h2>Garden wall repair</h2><p class="s" style="margin-top:3px">Site A, until 16:00</p><p class="s">With Luc and Amir</p></div></div>
    <div class="r" style="margin-top:18px"><b>This week</b><span class="s">3 h 42 of 40 h</span></div>
    <div class="l" style="gap:9px;margin-top:11px">${["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => `<div class="g c" style="align-items:center;gap:7px;font-size:15px;${i ? "color:var(--mut)" : "font-weight:700"}">${bricks(i ? 0 : 3.7)}${d}</div>`).join("")}</div>
    <div style="margin-top:auto">${two("Break", "Clock out")}</div></div>`);

export const jobWeek = screen(`<div class="in" style="padding-top:64px"><h1>My week</h1><p class="s" style="margin:3px 0 16px">11 to 17 January</p>
  <div class="c" style="gap:11px">${[["Mon", 11, "Garden wall repair", "Site A, 7:30 to 16:00", "on"], ["Tue", 12, "Garden wall repair", "Site A, 7:30 to 16:00"], ["Wed", 13, "Chimney rebuild", "Site B, 7:30 to 16:00"], ["Thu", 14, "Chimney rebuild", "Site B, 7:30 to 16:00"], ["Fri", 15, "Day off", "Approved by the office", "off"]].map(([d, n, t, s, k]) => `<div class="card l" style="gap:17px;height:82px;padding:0 17px;${k === "on" ? "background:var(--p);color:#fff;--mut:#d3e6da;box-shadow:none" : k === "off" ? "background:#e3e7e4;box-shadow:none" : ""}"><div style="text-align:center;width:40px"><div class="s" style="font-size:15px;font-weight:600;line-height:1.2">${d}</div><b style="font-size:25px;line-height:1.15">${n}</b></div><div><b>${t}</b><div class="s">${s}</div></div></div>`).join("")}</div>
  <div style="margin-top:18px">${two("Ask for leave", "Add hours")}</div></div>${tabBar("Schedule")}`);

export const jobTask = screen(`<div class="in l" style="gap:12px;padding-top:62px;padding-bottom:14px">${icon("back", 25)}<b>Tasks</b><span class="s" style="margin-left:auto">Due today, 16:00</span></div>
  <div class="in c" style="flex:1;padding-bottom:34px"><h1 style="font-size:28px">Repair the garden wall</h1>
    <div class="l" style="gap:10px;margin-top:14px;align-items:stretch;height:204px"><div style="position:relative;flex:1 1 50%"><img src="${photo("wall.jpg")}" style="width:100%;height:100%;object-fit:cover;border-radius:16px;display:block"><span style="position:absolute;left:9px;top:9px;padding:4px 11px;border-radius:9px;background:#fff;font-weight:700;font-size:15px">Before</span></div>
      <div class="c" style="position:relative;flex:1 1 50%;border:2px dashed #7ba48c;border-radius:16px;background:var(--pt);color:var(--p);align-items:center;justify-content:center;gap:8px"><span style="position:absolute;left:7px;top:7px;padding:4px 11px;border-radius:9px;background:#fff;font-weight:700;font-size:15px;color:var(--ink)">After</span>${icon("cam", 38)}<b style="font-size:16px">Photo needed</b></div></div>
    <div class="r" style="margin:18px 0 4px"><h2>Checklist</h2><b>4 of 5</b></div>
    <div>${[[TASKS[0], "8:10"], [TASKS[1], "10:25"], [TASKS[2], "13:40"], ["Clean the site", "14:30"]].map(([t, h]) => `<div class="row">${tick(26, "#23794c")}${t}<span class="s">${h}</span></div>`).join("")}<div class="row"><i class="box"></i>Add the after photo</div></div>
    <div style="margin-top:auto">${two("Add a note", `${icon("cam", 21)}Take photo`)}</div></div>`);
