/**
 * node scripts/render.mjs stills   one still per shot + out/contact-sheet.png
 * node scripts/render.mjs video    out/FINAL.mp4 (audio included)
 * Bundles once, so stills take seconds.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { openBrowser, renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import { LINES } from "../src/episode.ts";

const mode = process.argv[2];
const timing = JSON.parse(fs.readFileSync("src/timing.json", "utf8"));
const chromiumOptions = { gl: "swangle" };
const sys = "/opt/pw-browsers/chromium";
const browserExecutable = process.env.CHROME_PATH ?? (fs.existsSync(sys) && fs.statSync(sys).isFile() ? sys : undefined);
const cores = Math.max(1, Math.min(4, os.availableParallelism() - 1));

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const puppeteerInstance = await openBrowser("chrome", { chromiumOptions, browserExecutable });
const common = { serveUrl, puppeteerInstance, chromiumOptions, browserExecutable };
const composition = await selectComposition({ ...common, id: "IAVideo" });

if (mode === "stills") {
  fs.rmSync("out/stills", { recursive: true, force: true });
  fs.mkdirSync("out/stills", { recursive: true });
  const frames = [0];
  timing.lines.forEach((l, i) => {
    const n = Math.max(1, LINES[i].shots.length);
    for (let k = 0; k < n; k++) frames.push(Math.round((l.start + ((k + 0.6) * (l.end - l.start)) / n) * composition.fps));
  });
  let next = 0;
  await Promise.all(Array.from({ length: cores }, async () => {
    while (next < frames.length) {
      const i = next++;
      await renderStill({ ...common, composition, frame: frames[i], output: `out/stills/${String(i).padStart(2, "0")}.png` });
    }
  }));
  const cols = 5;
  execFileSync("ffmpeg", ["-y", "-v", "error", "-i", "out/stills/%02d.png", "-vf",
    `scale=400:-1,tile=${cols}x${Math.ceil(frames.length / cols)}:padding=8:color=0x555555`, "-frames:v", "1", "out/contact-sheet.png"]);
  console.log(`stills: ${frames.length} -> out/contact-sheet.png`);
} else {
  let shown = 0;
  await renderMedia({ ...common, composition, codec: "h264", crf: 17, audioCodec: "aac", concurrency: cores,
    outputLocation: "out/FINAL.mp4",
    onProgress: ({ progress }) => { if (progress >= shown + 0.25) { shown = progress; console.log(`render: ${Math.round(progress * 100)}%`); } } });
  // Smaller copy for uploading.
  execFileSync("ffmpeg", ["-y", "-v", "error", "-i", "out/FINAL.mp4", "-c:v", "libx264", "-preset", "fast", "-crf", "22",
    "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-c:a", "copy", "out/upload.mp4"]);
}
await puppeteerInstance.close({ silent: true });
process.exit(0);
