/** Download the official press media listed in src/episode.ts into public/media.
 *  Everything is normalised by ffmpeg (webp to png, 4K video to 1920 wide). */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { MEDIA, LINES, HOOK_MEDIA } from "../src/episode.ts";

const used = new Set([...HOOK_MEDIA, ...LINES.flatMap((l) => l.shots.map((s) => s.media))]);
for (const f of used) if (!MEDIA[f]) { console.error(`media: ${f} is used but has no URL`); process.exit(1); }

fs.mkdirSync("public/media", { recursive: true });
fs.mkdirSync("out/raw", { recursive: true });
for (const [name, url] of Object.entries(MEDIA)) {
  const out = `public/media/${name}`;
  const stamp = `${out}.url`;
  if (fs.existsSync(out) && fs.existsSync(stamp) && fs.readFileSync(stamp, "utf8") === url) continue;
  const raw = `out/raw/${name}`;
  execFileSync("curl", ["-fsSL", "-m", "180", "--retry", "2", "-o", raw, url], { stdio: "inherit" });
  const args = name.endsWith(".mp4")
    ? ["-vf", "scale=1920:-2,fps=30", "-an", "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p"]
    : ["-frames:v", "1"];
  execFileSync("ffmpeg", ["-y", "-v", "error", "-i", raw, ...args, out], { stdio: "inherit" });
  fs.writeFileSync(stamp, url);
  console.log(`media: ${name}`);
}
