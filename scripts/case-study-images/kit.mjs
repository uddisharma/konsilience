// Building blocks for the case study pictures: a phone, a desktop window, a street map and small interface parts.
// Everything is HTML and SVG, drawn for these pictures. Colours come from each design's own variables:
// --p main colour, --pt its pale tint, --ink text, --mut quiet text, --ln lines, --sf card, --bg app background.

export const css = `
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Jakarta,sans-serif;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums}
.stage{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;gap:var(--gap,44px);color:var(--ink)}
.r{display:flex;align-items:center;justify-content:space-between;gap:12px}
.l{display:flex;align-items:center;gap:12px}
.c{display:flex;flex-direction:column}
.g{flex:1}
.m{color:var(--mut)}
b,h1,h2,h3{font-weight:700}
.chip{display:inline-flex;align-items:center;gap:6px;border-radius:99px;padding:4px 11px;font-weight:600;font-size:.82em;white-space:nowrap;background:var(--pt);color:var(--p)}
.chip.ok{background:#dcf3e4;color:#14673a}.chip.warn{background:#fdebc8;color:#7a4a00}.chip.bad{background:#fde0dc;color:#a32015}.chip.q{background:rgba(125,125,125,.16);color:inherit}
.btn{display:flex;align-items:center;justify-content:center;border-radius:var(--br,14px);font-weight:700;padding:.85em 1.2em;background:var(--p);color:var(--pi,#fff);white-space:nowrap}
.btn.o{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--ln)}
svg{display:block;flex:none}
/* phone: 340 x 736 screen */
.ph{flex:none;width:calc(364px*var(--z,1));height:calc(760px*var(--z,1))}
.ph>div{width:364px;height:760px;padding:12px;border-radius:58px;background:#0b0b0d;box-shadow:0 0 0 1.5px #6b6d74,0 34px 60px -18px rgba(0,0,0,.42);transform:scale(var(--z,1));transform-origin:0 0}
.pro>div{position:relative;background:#050506;box-shadow:0 0 0 2.5px #83868f,0 0 0 5px #35373d,0 34px 60px -18px rgba(0,0,0,.5)}
.pro>div::before,.pro>div::after{content:"";position:absolute;width:5px;border-radius:3px;background:#55585f}
.pro>div::before{left:-9px;top:175px;height:53px;box-shadow:0 72px 0 #55585f}.pro>div::after{right:-9px;top:200px;height:87px}
.sc{position:relative;width:340px;height:736px;border-radius:46px;overflow:hidden;background:var(--bg);font-size:15px;line-height:1.35;color:var(--ink)}
.sc>img{width:100%;height:100%;object-fit:cover;display:block}
.sb{position:absolute;z-index:5;inset:0 0 auto;height:50px;padding:16px 26px 0 32px;display:flex;justify-content:space-between;font-weight:700;font-size:14px}
.sb i{position:absolute;left:50%;top:11px;width:92px;height:27px;margin-left:-46px;border-radius:20px;background:#000}
.hm{position:absolute;z-index:6;left:50%;bottom:8px;width:118px;height:4.5px;margin-left:-59px;border-radius:9px;background:currentColor;opacity:.85}
.pg{position:absolute;inset:0;padding:64px 18px 30px;display:flex;flex-direction:column;gap:12px}
.pg h1{font-size:27px;line-height:1.14;letter-spacing:-.025em}
.card{background:var(--sf);border-radius:var(--r,18px);padding:15px 16px;box-shadow:0 0 0 1px var(--ln)}
.tabs{margin-top:auto;display:flex;justify-content:space-between;padding:12px 8px 4px;font-size:12px;font-weight:600;color:var(--mut)}
.tabs b{color:var(--p)}
.tabs span,.tabs b{display:flex;flex-direction:column;align-items:center;gap:4px}
.sheet{position:absolute;inset:auto 0 0;background:var(--sf);border-radius:28px 28px 0 0;padding:20px 18px 32px;display:flex;flex-direction:column;gap:12px;box-shadow:0 -10px 30px rgba(0,0,0,.12)}
/* desktop window */
.win{flex:none;display:flex;flex-direction:column;overflow:hidden;border-radius:20px;background:var(--bg);box-shadow:0 0 0 1px rgba(0,0,0,.12),0 40px 80px -24px rgba(0,0,0,.45);font-size:20px;line-height:1.38}
.bar{flex:none;height:60px;padding:0 24px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--ln);font-weight:700;background:var(--sf)}
.av{display:grid;place-items:center;flex:none;width:2.1em;height:2.1em;border-radius:50%;background:var(--pt);color:var(--p);font-weight:700;font-size:.86em}
`;

const P = { fill: "none", stroke: "currentColor", "stroke-width": 1.9, "stroke-linecap": "round", "stroke-linejoin": "round" };
const attrs = Object.entries(P).map(([k, v]) => `${k}="${v}"`).join(" ");
const PATHS = {
  check: "M4 12.500l5 5L20 6.500", x: "M6 6l12 12M18 6L6 18", home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z", list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
  map: "M9 4L3 6.500v13.500l6-2.500 6 2.500 6-2.500V4l-6 2.500zM9 4v13.500M15 6.500V20", cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4", user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4.500 3.500-7 8-7s8 2.500 8 7",
  pin: "M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12zM12 11.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z", clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.500 2", cam: "M4 8h4l1.500-3h5L16 8h4v11H4zM12 16.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16.200 16.200L21 21", doc: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6", flask: "M9 3h6M10 3v6l-5 10c-.5 1.200.3 2 1.500 2h11c1.200 0 2-.8 1.500-2L14 9V3M7.500 15h9", scan: "M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 12h8",
  heart: "M12 20s-8-5-8-11a4.500 4.500 0 0 1 8-2.500A4.500 4.500 0 0 1 20 9c0 6-8 11-8 11z", lock: "M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3", box: "M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8", bag: "M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0", truck: "M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  back: "M15 5l-7 7 7 7", plus: "M12 5v14M5 12h14", wifi: "M3 9c5-5 13-5 18 0M6.500 13c3-3 8-3 11 0M12 17.500h.01", undo: "M9 7L4 12l5 5M4 12h10a5 5 0 0 1 0 10h-2", mail: "M4 6h16v12H4zM4 7l8 6 8-6", shield: "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z", up: "M12 19V5M6 11l6-6 6 6", globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18", chart: "M5 20V11M12 20V5M19 20v-6",
};
export const icon = (n, s = 20, extra = "") => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" ${attrs} ${extra}><path d="${PATHS[n]}"/></svg>`;
export const tick = (s = 22, bg = "var(--p)", fg = "#fff") => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${bg}"/><path d="M7 12.500l3.500 3.500L17 9" fill="none" stroke="${fg}" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const ring = (s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="var(--ln)" stroke-width="2.500"/></svg>`;

const BATTERY = `<svg width="25" height="13" viewBox="0 0 25 13"><rect x=".6" y=".6" width="21" height="11.800" rx="3.500" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.200"/><rect x="2.300" y="2.300" width="15" height="8.400" rx="2" fill="currentColor"/><path d="M23 4.500v4" stroke="currentColor" stroke-opacity=".5" stroke-width="1.500" stroke-linecap="round"/></svg>`;
/** Full signal, then the battery. */
export const FULL_SIGNAL = `<svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">${[3, 6, 9, 12].map((h, i) => `<rect x="${i * 5}" y="${12 - h}" width="3" height="${h}" rx="1"/>`).join("")}</svg>${BATTERY}`;
/** `pro` is the silver-edged phone of the app pages (.ap-phone in features.css); `signal` replaces the battery-only status icons. */
export const phone = (body, { z = 1, dark = false, y = 0, pro = false, signal = BATTERY, time = "9:41" } = {}) =>
  `<div class="ph${pro ? " pro" : ""}" style="--z:${z};transform:translateY(${y}px)"><div><div class="sc"><div class="sb" style="color:${dark ? "#fff" : "#111"}"><span>${time}</span><i></i><span class="l" style="gap:6px;height:19px">${signal}</span></div>${body}<div class="hm" style="color:${dark === "all" ? "#fff" : "#111"}"></div></div></div></div>`;
export const win = (w, h, title, right, body, style = "") => `<div class="win" style="width:${w}px;height:${h}px;${style}"><div class="bar"><span>${title}</span><span style="font-weight:600;font-size:.86em" class="m l">${right}</span></div>${body}</div>`;
export const tabs = (items, on) => `<div class="tabs">${items.map(([i, t]) => (t === on ? `<b>${icon(i, 23)}${t}</b>` : `<span>${icon(i, 23)}${t}</span>`)).join("")}</div>`;
export const back = (t, r = "") => `<div class="r" style="height:26px"><span class="l" style="gap:8px;font-weight:700">${icon("back", 20)}${t}</span><span class="m" style="font-size:13px;font-weight:600">${r}</span></div>`;

/** Street map. Streets sit on a turned grid; `extra` is SVG drawn on top, in the same w x h units. */
export function map(w, h, { land = "#eceae4", road = "#fff", park = "#cfe3c4", water = "#bcd8e8", turn = -14, step = 74, extra = "", parkAt = [0.62, 0.08, 0.3, 0.3], river = true } = {}) {
  const R = Math.hypot(w, h);
  let s = "";
  for (let i = -R; i < R; i += step) {
    const wide = Math.round(i / step) % 3 === 0;
    s += `<path d="M${i} ${-R}V${R}" stroke-width="${wide ? step * 0.2 : step * 0.1}"/><path d="M${-R} ${i * 0.8}H${R}" stroke-width="${wide ? step * 0.2 : step * 0.1}"/>`;
  }
  const [px, py, pw, ph] = parkAt;
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="background:${land}"><g transform="translate(${w / 2} ${h / 2}) rotate(${turn})"><rect x="${(px - 0.5) * w}" y="${(py - 0.5) * h}" width="${pw * w}" height="${ph * h}" rx="10" fill="${park}"/><g stroke="${road}">${s}</g></g>${river ? `<path d="M${-w * 0.05} ${h * 0.86}C${w * 0.25} ${h * 0.7} ${w * 0.4} ${h * 1.02} ${w * 0.7} ${h * 0.9}S${w} ${h * 0.8} ${w * 1.1} ${h * 0.84}V${h * 1.1}H${-w * 0.05}Z" fill="${water}"/>` : ""}${extra}</svg>`;
}
export const pin = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="1" rx="8" ry="3" fill="#000" opacity=".18"/><path d="M0 0C-4-8-15-14-15-26a15 15 0 0 1 30 0C15-14 4-8 0 0z" fill="${c}"/><circle cy="-26" r="6" fill="#fff"/></g>`;
