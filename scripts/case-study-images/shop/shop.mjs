// The multi-vendor store: four phone screens and the two web portals. "Design" and "parcels" follow the design canvas
// "Konsilience portfolio screens"; "address", "cart" and the portals are drawn to match. Phones are drawn at 390 x 844 and
// shown the way /delivery shows Kitcho: Plus Jakarta Sans, 17 px text, 52 px buttons in equal pairs.
// Theme: white and black, with burnt orange for progress and choices. Black buttons keep it apart from the clay goods.
// Photos are CC0 (no rights reserved): pots rawpixel.com/image/5922287, citrus rawpixel.com/image/5970102,
// lamp wordpress.org/photos/photo/4566a2421d, cup wordpress.org/photos/photo/5836a0b368.
// The canvas map showed real street names, so the map is a drawn one.
import { readFileSync } from "node:fs";
import { icon, map, pin, ring, tick, win } from "../kit.mjs";

const photo = (f) => `data:image/jpeg;base64,${readFileSync(new URL(`${f}.jpg`, import.meta.url)).toString("base64")}`;
const ORANGE = "#bd3f0a", CLAY = "#a8431f", INK = "#1c1512";
export const shop = { p: ORANGE, pt: "#ffe8db", ink: INK, mut: "#6a5c55", ln: "#ebdfd8", sf: "#fff", bg: "#fff" };

export const shopCss = `
.sh .chip.warn{background:#1c1512;color:#fff}
.sh .btn{background:#1c1512}
.cv.sh{display:flex;flex-direction:column;background:var(--bg);font-size:17px;line-height:1.35}
.cv.sh h1{font-size:29px;line-height:1.15;letter-spacing:-.035em}.cv.sh h2{font-size:21px;letter-spacing:-.03em}
.sh .s{font-size:16px;color:var(--mut)}
.sh .two{display:flex;gap:10px}.sh .two .btn{flex:1 1 50%;height:52px;padding:0;gap:9px;border-radius:16px;font-size:17px}.sh .btn.o{background:#fff}
.sh .in{padding:0 18px}
.sh .top{display:flex;align-items:center;gap:12px;padding:62px 18px 14px}.sh .top .s{margin-left:auto}
.sh .steps{display:flex;gap:6px;padding:0 18px 16px}.sh .steps i{flex:1;height:5px;border-radius:9px;background:var(--ln)}.sh .steps i.d{background:var(--p)}
.sh .pic{object-fit:cover;display:block;flex:none;border-radius:16px}
.sh .phase{display:flex;gap:4px;margin-top:9px}.sh .phase i{flex:1;height:5px;border-radius:9px}`;

const two = (a, b) => `<div class="two"><span class="btn o">${a}</span><span class="btn">${b}</span></div>`;
const top = (t, s = "") => `<div class="top">${icon("back", 25)}<b>${t}</b><span class="s">${s}</span></div>`;
const steps = (n) => `<div class="steps">${Array.from({ length: 6 }, (_, i) => `<i${i < n ? ' class="d"' : ""}></i>`).join("")}</div>`;
const pic = (f, s, r = 16) => `<img class="pic" src="${photo(f)}" style="width:${s}px;height:${s}px;border-radius:${r}px">`;
const screen = (html) => `<div class="cv sh">${html}</div>`;

/** A ready-made store design, as a tiny page: a header, a picture and two products. */
const mini = (name, bg, main, on) => `<div class="g" style="text-align:center;font-weight:${on ? 700 : 600};font-size:16px"><div style="height:62px;border-radius:14px;background:${bg};padding:8px;display:grid;grid-template:1fr 15px/1fr 1fr;gap:5px;margin-bottom:6px;box-shadow:${on ? "0 0 0 2px #fff,0 0 0 5px var(--p)" : "none"}"><i style="grid-column:1/3;border-radius:6px;background:${main}"></i><i style="border-radius:5px;background:${main};opacity:.35"></i><i style="border-radius:5px;background:${main};opacity:.35"></i></div>${name}</div>`;
const good = (f, name, price) => `<div style="flex:1 1 50%"><img class="pic" src="${photo(f)}" style="width:100%;height:92px;border-radius:12px"><div class="r" style="margin-top:7px;font-size:16px;font-weight:600"><span>${name}</span><b style="color:${CLAY}">${price}</b></div></div>`;
export const shopDesign = screen(`${top("Create your store", "Step 2 of 6")}${steps(2)}
  <div class="in c" style="flex:1;padding-bottom:34px"><h1>Choose a design</h1>
    <div style="margin:15px 3px 0;border-radius:20px;overflow:hidden;background:#fbeae3;color:#4a1d0c;box-shadow:0 0 0 3px var(--p)">
      <div class="r" style="height:50px;padding:0 14px"><b style="font-size:19px;letter-spacing:-.025em">Riya's Clay</b><span class="l" style="gap:14px">${icon("search", 22)}${icon("bag", 22)}</span></div>
      <div style="position:relative;height:172px;background:url(${photo("pots")}) 50% 100%/cover"><div style="position:absolute;inset:0;padding:13px 14px;background:linear-gradient(#4a1d0ce0,#4a1d0c00 75%);color:#fff;font-weight:700;font-size:25px;line-height:1.12;letter-spacing:-.03em">Pots and lamps,<br>made by hand</div></div>
      <div class="l" style="gap:18px;padding:13px 14px">${good("lamp", "Lamp set", "₹640")}${good("cup", "Cup set", "₹780")}</div></div>
    <div class="l" style="gap:15px;margin:22px 5px 0">${mini("Warm", "#fbeae3", CLAY, 1)}${mini("Fresh", "#dcf0e3", "#1f7a4d")}${mini("Studio", "#e6e7e9", "#1c1d20")}${mini("Market", "#dfe6fb", "#2f4fb0")}</div>
    <div class="l" style="gap:11px;margin:18px 5px 0 0"><b style="margin-right:auto">Main colour</b>${[CLAY, "#1f7a4d", "#2f4fb0"].map((c, i) => `<i style="width:38px;height:38px;border-radius:12px;background:${c};${i ? "" : `box-shadow:0 0 0 2.5px var(--bg),0 0 0 5px ${INK}`}"></i>`).join("")}</div>
    <div style="margin-top:auto">${two("Preview", "Use this design")}</div></div>`);

export const shopAddress = screen(`${top("Create your store", "Step 3 of 6")}${steps(3)}
  <div class="in c" style="flex:1;padding-bottom:34px"><h1>Your web address</h1>
    <div class="card" style="margin-top:15px;padding:15px 16px"><div class="r"><b>Free address</b><span class="chip ok" style="font-size:15px">Ready</span></div><p class="s" style="margin-top:5px">riyas-clay.platform.example</p></div>
    <div class="card" style="margin-top:14px;padding:16px;box-shadow:0 0 0 2.5px var(--p)"><div class="r"><b>Your own address</b><span class="chip warn" style="font-size:15px">Checking</span></div>
      <div class="l" style="gap:11px;height:54px;margin:13px 0 8px;padding:0 14px;border-radius:14px;background:var(--pt);font-weight:700;font-size:19px;letter-spacing:-.02em"><span style="color:var(--p)">${icon("globe", 24)}</span>riyasclay.example</div>
      ${[["Address added", 1], ["You are the owner", 1], ["Connecting to your store", 0], ["Secure lock (HTTPS)", 0]].map(([t, d]) => `<div class="l" style="height:42px;font-weight:600;${d ? "" : "color:var(--mut)"}">${d ? tick(25) : ring(25)}${t}</div>`).join("")}</div>
    <h2 style="margin-top:22px">What to do now</h2><p class="s" style="margin-top:5px">Copy one setting to the company where you bought the address. Your free address works until then.</p>
    <div style="margin-top:auto">${two("Show steps", "Continue")}</div></div>`);

const buy = (store, when, f, name, sub, price) => `<div class="card" style="padding:14px 16px 16px"><div class="r"><b>${store}</b><span class="s">${when}</span></div><div class="l" style="gap:14px;margin-top:12px">${pic(f, 78)}<div class="g"><b>${name}</b><p class="s">${sub}</p></div><b style="font-size:19px">${price}</b></div></div>`;
export const shopCart = screen(`${top("Your cart", "2 stores")}
  <div class="in c" style="flex:1;padding-bottom:34px"><h1>One payment,<br>two stores</h1>
    <div class="c" style="gap:12px;margin-top:16px">${buy("Riya's Clay", "Tomorrow", "lamp", "Lamp set", "4 clay lamps", "₹640")}${buy("Green Basket", "Today", "citrus", "Fruit box", "3 kg", "₹450")}</div>
    <div class="card r" style="margin-top:12px;height:56px;padding:0 16px"><b>Pay by UPI</b><b style="color:var(--p)">Change</b></div>
    <div style="margin-top:16px">${[["Items", "₹1,090"], ["Delivery, 2 parcels", "Free"]].map(([k, x]) => `<div class="r" style="height:34px"><span class="s">${k}</span><b>${x}</b></div>`).join("")}<div class="r" style="margin-top:8px;padding-top:9px;border-top:1px solid var(--ln)"><h2>Total</h2><b style="font-size:29px;letter-spacing:-.035em">₹1,090</b></div></div>
    <div style="margin-top:auto">${two("Add more", "Pay ₹1,090")}</div></div>`);

/* Two routes that run along the streets map() draws, and meet at one door. */
const W = 390, H = 400, STEP = 58, TURN = -9, R = Math.hypot(W, H);
const at = ([x, y]) => [-R + STEP * x, (-R + STEP * y) * 0.8];
const line = (pts, c) => { const p = pts.map((q) => at(q).join(" ")).join(" "); return ["#fff", c].map((s, i) => `<polyline points="${p}" fill="none" stroke="${s}" stroke-width="${i ? 5.5 : 10}" stroke-linecap="round" stroke-linejoin="round"/>`).join(""); };
const BIKE = `<circle cx="18.500" cy="17.500" r="3.500"/><circle cx="5.500" cy="17.500" r="3.500"/><circle cx="15" cy="5" r="1"/><path d="M12 17.500V14l-3-3 4-3 2 3h2"/>`;
const TRUCK = `<path d="M14 18V6H2v12h2.500M9 18h6M14 9h4l4 5v4h-2.500"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>`;
const upright = (q, inner) => { const [x, y] = at(q); return `<g transform="translate(${x} ${y}) rotate(${-TURN})">${inner}</g>`; };
const badge = (q, c, d) => upright(q, `<circle r="22" fill="${c}" stroke="#fff" stroke-width="3.500"/><g transform="translate(-12.500 -12.500) scale(1.04)" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</g>`);
const routes = `<g transform="translate(${W / 2} ${H / 2}) rotate(${TURN})">${line([[13, 7.6], [12, 7.6], [12, 9], [11, 9], [11, 11], [10, 11], [10, 12]], INK)}${line([[7, 8], [7, 9], [8, 9], [8, 11], [9, 11], [9, 12], [10, 12]], ORANGE)}${badge([11.5, 9], INK, TRUCK)}${badge([8, 10], ORANGE, BIKE)}${upright([10, 12], pin(0, 0, INK, 1.35))}</g>`;
const parcel = (f, name, store, i, when, n, c, box) => `<div class="l" style="gap:14px;padding:14px;border-radius:20px;${box}">${pic(f, 82)}<div class="g"><b>${name}</b><p class="s">${store}</p><b class="l" style="gap:8px;color:${c}"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round">${i}</svg>${when}</b><div class="phase">${[0, 1, 2, 3].map((k) => `<i style="background:${k < n ? c : "#e6d5cb"}"></i>`).join("")}</div></div></div>`;
export const shopParcels = screen(`<div style="position:relative">${map(W, H, { step: STEP, turn: TURN, river: false, parkAt: [0.66, 0.52, 0.24, 0.2], extra: routes })}<div style="position:absolute;inset:0 0 auto;height:52px;background:rgba(255,255,255,.88)"></div>
    <span style="position:absolute;left:18px;top:66px;width:46px;height:46px;border-radius:15px;background:#fff;display:grid;place-items:center;box-shadow:0 3px 12px rgba(28,21,18,.2)">${icon("back", 23)}</span></div>
  <div class="in c" style="position:relative;flex:1;margin-top:-26px;padding-top:20px;padding-bottom:34px;border-radius:26px 26px 0 0;background:#fff"><h1 style="font-size:27px">2 parcels on the way</h1><p class="s" style="margin:3px 0 14px">Order 48210, paid once, ₹1,090</p>
    <div class="c" style="gap:11px">${parcel("citrus", "Fruit box, 3 kg", "Green Basket", BIKE, "Our rider, 12 min", 3, ORANGE, "background:var(--pt)")}${parcel("lamp", "Lamp set", "Riya's Clay", TRUCK, "Courier, tomorrow", 2, INK, "box-shadow:inset 0 0 0 1.5px var(--ln)")}</div>
    <div style="margin-top:auto">${two("Get help", "Message rider")}</div></div>`);

/* The two web portals */
const side = (items, dark) => `<div class="c" style="width:190px;padding:24px 14px;gap:5px;font-size:18px;font-weight:600;background:${dark ? INK : "var(--sf)"};color:${dark ? "#d2c4bc" : "var(--mut)"};border-right:1px solid var(--ln)">${items.map(([i, t], k) => `<span class="l" style="gap:11px;padding:12px;border-radius:12px;${k ? "" : dark ? "background:#46362e;color:#fff" : "background:var(--pt);color:var(--p)"}">${icon(i, 22)}${t}</span>`).join("")}</div>`;
const portal = (title, right, nav, dark, h, sub, rows, acts, foot) => win(1104, 822, title, right, `<div class="g" style="display:flex;min-height:0">${side(nav, dark)}<div class="c g" style="padding:26px 24px 24px;gap:18px;font-size:19px"><div class="r" style="align-items:flex-end"><h2 style="font-size:36px;letter-spacing:-.035em;line-height:1.1">${h}</h2><span class="m">${sub}</span></div><div class="card" style="padding:4px 18px">${rows}</div>${acts}${foot}</div></div>`, "zoom:1.55");
const row = (a, t, s, m, chip, i) => `<div class="l" style="gap:15px;padding:19px 0;${i ? "border-top:1px solid var(--ln)" : ""}">${a}<div class="g"><b>${t}</b><div class="m" style="font-size:17px">${s}</div></div><b>${m}</b>${chip}</div>`;
const ini = (t, c) => `<span style="display:grid;place-items:center;width:58px;height:58px;border-radius:13px;background:${c};color:#fff;font-weight:700">${t}</span>`;
const duo = (a, b) => `<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:auto">${a}${b}</div>`;
const box = (t, rows) => `<div class="card c" style="gap:11px;padding:18px"><b>${t}</b>${rows.map(([k, x]) => `<div class="r"><span class="m">${k}</span><b>${x}</b></div>`).join("")}</div>`;
const chip = (t, k = "") => `<span class="chip ${k}">${t}</span>`;
const single = (vars, tint, html) => `<div class="stage sh" style="width:1800px;height:1350px;background:${tint};${vars}">${html}</div>`;
export const shopVendor = (vars, tint) => single(vars, tint, portal("Riya's Clay", "Vendor portal", [["home", "Home"], ["bag", "Orders"], ["box", "Products"], ["truck", "Delivery"], ["chart", "Payouts"], ["user", "Staff"]], 0, "₹21,400 today", "18 orders, 5 to pack",
  row(pic("lamp", 58, 13), "Lamp set", "4 lamps, courier", "₹640", chip("Packed", "ok")) + row(pic("cup", 58, 13), "Cup set", "1 set, own rider", "₹780", chip("Picked up", "ok"), 1) + row(pic("pots", 58, 13), "Clay pot", "1 large, courier", "₹850", chip("To pack", "warn"), 1) + row(pic("lamp", 58, 13), "Lamp set", "2 sets, own rider", "₹1,280", chip("To pack", "warn"), 1),
  two("Print labels", "Pack orders"), duo(box("Next payout", [["Sales", "₹21,400"], ["Fee (8%)", "₹1,712"], ["You receive", "₹19,688"]]), box("Low stock", [["Cup set", "2 left"], ["Lamp set", "3 left"], ["Clay pot", "4 left"]]))));
export const shopAdmin = (vars, tint) => single(vars, tint, portal("Platform overview", "Admin panel", [["home", "Overview"], ["bag", "Vendors"], ["box", "Orders"], ["truck", "Delivery"], ["chart", "Payouts"], ["shield", "Disputes"]], 1, "4 vendors to check", "128 live stores",
  row(ini("HH", "#8a4b2a"), "Hill Honey", "Food, documents complete", "", chip("Review")) + row(ini("BL", "#3f5fa8"), "Blue Loom", "Clothing, no bank proof", "", chip("Waiting", "warn"), 1) + row(ini("TT", "#7a4a8c"), "Tiny Toys", "Toys, documents complete", "", chip("Review"), 1) + row(ini("PB", "#33735a"), "Paper Bird", "Paper, documents complete", "", chip("Review"), 1),
  two("See all vendors", "Review next"), duo(box("Delivery today", [["Couriers", "610"], ["Own riders", "330"], ["Total", "940"]]), box("Needs attention", [["Late parcels", "12"], ["Refunds", "7"], ["Payouts held", "2"]]))));
