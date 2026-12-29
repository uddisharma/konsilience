// Draws the pictures of the 12 case studies from scripts/case-study-images/ (HTML and SVG, no AI image tool).
//
//   npm run build                                      (once: the fonts are read from .next/static)
//   node scripts/render-case-studies.mjs [filter]
//
// Output: public/images/<file>.webp, 1600 px wide for covers and 1800 px for the wide app-screen boards.
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import puppeteer from "puppeteer-core";
import sharp from "sharp";
import { ai } from "./case-study-images/ai.mjs";
import { dev } from "./case-study-images/dev.mjs";
import { fieldCss } from "./case-study-images/field/field.mjs";
import { healthCss } from "./case-study-images/health/health.mjs";
import { incidentCss } from "./case-study-images/incident/incident.mjs";
import { jobCss } from "./case-study-images/job/job.mjs";
import { shopCss } from "./case-study-images/shop/shop.mjs";
import { css } from "./case-study-images/kit.mjs";

const OUT = join(process.cwd(), "public", "images");
const STATIC = join(process.cwd(), ".next", "static");
const TILED_BELOW = 9; // mean grey difference, 0 to 255; real pictures measure well above this
const filter = process.argv[2] ?? "";
const CHROME = [process.env.CHROME_PATH, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "C:/Program Files/Google/Chrome/Application/chrome.exe", "/usr/bin/google-chrome"].find((p) => p && existsSync(p));
if (!CHROME) throw new Error("Chrome not found. Set CHROME_PATH.");

// Plus Jakarta Sans, as the site itself serves it: every subset, embedded so the page needs no server.
const faces = readdirSync(STATIC, { recursive: true }).filter((f) => f.endsWith(".css")).flatMap((f) => {
  const file = join(STATIC, f);
  return [...readFileSync(file, "utf8").matchAll(/@font-face\{font-family:Plus Jakarta Sans;[^}]*\}/g)].map(([rule]) =>
    rule.replace("Plus Jakarta Sans", "Jakarta").replace(/url\(([^)]+)\)/, (_, u) => `url(data:font/woff2;base64,${readFileSync(resolve(dirname(file), u)).toString("base64")})`));
});
if (!faces.length) throw new Error("Fonts not found in .next/static. Run `npm run build` first.");

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--hide-scrollbars", "--force-color-profile=srgb", "--disable-gpu"] });
const jobs = [...ai, ...dev].filter((j) => j.file.includes(filter));
/** Chrome sometimes returns a capture made of one repeated tile. Compares the picture with itself moved by every distance.
 *  Plain background and soft shadows say nothing, so they do not count as repeated. */
async function isTiled(image) {
  const { data, info: { width: w, height: h } } = await sharp(image).resize(450).greyscale().raw().toBuffer({ resolveWithObject: true });
  const moved = (dx, dy) => {
    let sum = 0, content = 0, n = 0;
    for (let y = 0; y < h - dy; y += 3) for (let x = 0; x < w - dx; x += 3) {
      const p = data[y * w + x], q = data[(y + dy) * w + x + dx];
      if (Math.abs(p - data[0]) < 3 && Math.abs(q - data[0]) < 3) continue;
      sum += Math.abs(p - q);
      content += Math.abs(p - data[0]);
      n++;
    }
    return content / n < TILED_BELOW * 2 ? Infinity : sum / n;
  };
  for (let d = 30; d < w * 0.7; d++) if (moved(d, 0) < TILED_BELOW) return true;
  for (let d = 30; d < h * 0.7; d++) if (moved(0, d) < TILED_BELOW) return true;
  return false;
}
async function draw(job, tries = 4) {
  const { file, html, size: [w, h], width = w === 1200 ? 1600 : 1800 } = job;
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
  await page.setContent(`<!doctype html><meta charset="utf-8"><style>${faces.join("")}${css}${fieldCss}${jobCss}${healthCss}${shopCss}${incidentCss}</style>${html}`, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  // Text that runs out of its box would be cut off in the picture, so say where.
  const cut = await page.evaluate(() => [...document.querySelectorAll(".cv,.iv,.iv section,.iv button,.pg,.win,.sheet,.card,.btn,.chip")].filter((e) => e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2).map((e) => `${e.className}: ${e.textContent.trim().slice(0, 40)}`));
  const png = await page.screenshot({ type: "png", captureBeyondViewport: false });
  await page.close();
  if (await isTiled(png)) {
    if (tries === 1) throw new Error(`${file}: Chrome keeps returning a repeated capture; the old picture is kept.`);
    return draw(job, tries - 1);
  }
  const out = join(OUT, `${file}.webp`);
  mkdirSync(dirname(out), { recursive: true });
  await sharp(png).resize(width).webp({ quality: 86, effort: 6 }).toFile(out);
  console.log(`${file}.webp ${(statSync(out).size / 1024).toFixed(0)} KB${cut.length ? `  CUT OFF: ${cut.join(" | ")}` : ""}`);
}
// One at a time: captures taken side by side are the ones that come back repeated.
for (const job of jobs) await draw(job);
await browser.close();
