// Renders a product's hero video and its poster from <product>/index.html into /public.
//
//   FFMPEG_PATH=/path/to/ffmpeg node scripts/demo-videos/render.mjs aiva            (the video)
//   node scripts/demo-videos/render.mjs aiva --stills <folder> 1.8 6.5 10.5         (check single frames)
//   node scripts/demo-videos/render.mjs ridora --cards                              (the feature-card images, from cards.html)
//
// Each frame is seeked and captured on its own in headless Chrome, so every render is identical.

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import puppeteer from "puppeteer-core";
import sharp from "sharp";

const FPS = 30;
const [product, flag, dir, ...times] = process.argv.slice(2);
const PUBLIC = join(import.meta.dirname, "..", "..", "public");
const SOURCE = join(import.meta.dirname, product ?? "", flag === "--cards" ? "cards.html" : "index.html");
if (!product || !existsSync(SOURCE)) throw new Error("Name a product folder, such as aiva or ridora.");
const PAGE = `file://${SOURCE}#render`;
const CHROME = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => p && existsSync(p));
if (!CHROME) throw new Error("Chrome not found. Set CHROME_PATH.");

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--allow-file-access-from-files", "--force-color-profile=srgb", "--hide-scrollbars", "--enable-gpu", "--ignore-gpu-blocklist", ...(process.platform === "darwin" ? ["--use-angle=metal"] : [])] });

// Fonts, libraries and map tiles are kept on disk, so frames never wait for the network twice.
const CACHE = join(tmpdir(), "demo-video-cache");
mkdirSync(CACHE, { recursive: true });
const waiting = new Map();
async function cached(url) {
  const file = join(CACHE, createHash("sha1").update(url).digest("hex"));
  if (!existsSync(file)) {
    if (!waiting.has(url)) {
      waiting.set(url, (async () => {
        const r = await fetch(url, { signal: AbortSignal.timeout(20_000), headers: { "user-agent": "Mozilla/5.0 Chrome/140" } });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const body = Buffer.from(await r.arrayBuffer());
        writeFileSync(`${file}.type`, r.headers.get("content-type") ?? "");
        writeFileSync(file, body);
      })().finally(() => waiting.delete(url)));
    }
    await waiting.get(url);
  }
  return { status: 200, contentType: readFileSync(`${file}.type`, "utf8"), headers: { "access-control-allow-origin": "*" }, body: readFileSync(file) };
}

async function open() {
  // One window per worker: Chrome pauses drawing in tabs that are not in front.
  const page = await (await browser.createBrowserContext()).newPage();
  page.on("console", (m) => m.type() === "error" && console.error(m.text().slice(0, 200)));
  page.on("pageerror", (e) => console.error(String(e).slice(0, 300)));
  await page.setRequestInterception(true);
  page.on("request", async (q) => {
    if (!q.url().startsWith("http")) return q.continue();
    try { await q.respond(await cached(q.url())); } catch (e) { console.error(`${q.url().slice(0, 100)}: ${e.message}`); await q.abort().catch(() => {}); }
  });
  await page.setViewport(flag === "--cards" ? { width: 1600, height: 900 } : { width: 1080, height: 1350 });
  await page.goto(PAGE, { waitUntil: "load" });
  const missing = await page.evaluate(async () => {
    const { fonts } = window.VIDEO;
    const loaded = await Promise.all(fonts.map((f) => document.fonts.load(f)));
    await document.fonts.ready;
    await window.VIDEO.ready;
    return fonts.filter((_, i) => !loaded[i].length);
  });
  if (missing.length) throw new Error(`Fonts not loaded: ${missing}`);
  return page;
}
async function shoot(page, t, options) {
  await page.evaluate(async (s) => { await window.seek(s); }, t);
  return page.screenshot({ optimizeForSpeed: true, ...options });
}

const tmp = mkdtempSync(join(tmpdir(), "aiva-video-"));
try {
  if (flag === "--cards") {
    const page = await open();
    const { cards, folder } = await page.evaluate(() => ({ cards: window.VIDEO.cards, folder: window.VIDEO.folder }));
    mkdirSync(join(PUBLIC, folder), { recursive: true });
    for (const id of cards) {
      const image = sharp(await shoot(page, id, { type: "png" })), file = join(PUBLIC, folder, id);
      await image.clone().webp({ quality: 78, effort: 6 }).toFile(`${file}.webp`);
      await image.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(`${file}.jpg`);
    }
    console.log(`${cards.length} card images → ${join(PUBLIC, folder)}`);
  } else if (flag === "--stills") {
    mkdirSync(dir, { recursive: true });
    const page = await open();
    for (const t of times) await shoot(page, Number(t), { path: join(dir, `${t}.png`) });
  } else {
    const first = await open();
    const video = await first.evaluate(() => ({ ...window.VIDEO, ready: null }));
    const fps = video.fps ?? FPS, total = Math.round(video.duration * fps), size = { width: 1080, height: 1350 };
    const pages = [first, ...(await Promise.all(Array.from({ length: (video.workers ?? 4) - 1 }, open)))];
    if (video.scale) for (const page of pages) await page.setViewport({ ...size, deviceScaleFactor: video.scale });
    // Motion blur: a frame can be the average of several moments, spread over the time a camera's shutter is open.
    const samples = await first.evaluate((n, f) => Array.from({ length: n }, (_, i) => window.VIDEO.samples?.(i / f) ?? 1), total, fps);
    const frame = async (page, n) => {
      const count = samples[n], sum = count > 1 ? new Uint16Array(size.width * size.height * 3) : null;
      for (let i = 0; i < count; i++) {
        const shot = await shoot(page, (n + (count > 1 ? (0.7 * (i + 0.5)) / count - 0.35 : 0)) / fps, { type: "jpeg", quality: 98 });
        if (!sum && !video.scale) return shot;
        const image = sharp(shot).resize(size.width, size.height);
        if (!sum) return image.jpeg({ quality: 98, chromaSubsampling: "4:4:4" }).toBuffer();
        const raw = await image.raw().toBuffer(); for (let k = 0; k < raw.length; k++) sum[k] += raw[k];
      }
      return sharp(Buffer.from(Uint8Array.from(sum, (v) => Math.round(v / count))), { raw: { ...size, channels: 3 } }).jpeg({ quality: 98, chromaSubsampling: "4:4:4" }).toBuffer();
    };
    let next = 0;
    await Promise.all(pages.map(async (page) => {
      while (next < total) {
        const n = next++;
        writeFileSync(join(tmp, `${String(n).padStart(4, "0")}.jpg`), await frame(page, n));
      }
    }));
    writeFileSync(join(PUBLIC, video.poster), await sharp(await shoot(first, video.posterAt, { type: "jpeg", quality: 98 })).resize(size.width, size.height).jpeg({ quality: 86, mozjpeg: true }).toBuffer());
    const out = join(PUBLIC, video.file);
    const r = spawnSync(process.env.FFMPEG_PATH ?? "ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(fps), "-i", join(tmp, "%04d.jpg"),
      "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", "libx264", "-crf", String(video.crf ?? 20), "-preset", "slow",
      "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", out], { stdio: "inherit" });
    if (r.error || r.status) throw r.error ?? new Error(`ffmpeg exited with ${r.status}`);
    console.log(`${total} frames → ${out}`);
  }
} finally {
  await browser.close();
  rmSync(tmp, { recursive: true, force: true });
}
