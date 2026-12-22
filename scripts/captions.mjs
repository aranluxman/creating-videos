/** Write the post text for each platform: out/youtube.txt, out/tiktok.txt,
 *  out/instagram.txt, out/linkedin.txt, out/yt_title.txt, plus out/captions.md to read. */
import fs from "node:fs";
import { BLURBS, DATE, TOOLS, YT_TITLE } from "../src/episode.ts";

const list = BLURBS.map((b, i) => `${i + 1}. ${b}`).join("\n\n");
const sources = TOOLS.map((t) => `${t.name}: ${t.source}`).join("\n");
const VOICE = "Voiceover made with elevenlabs.io";
const out = {
  yt_title: YT_TITLE,
  youtube: `Three AI tools that launched this month and what each one does.\n\n${list}\n\nOfficial announcements:\n${sources}\n\n${VOICE}. Details checked ${DATE} and may change. Not sponsored.\n\nFollow for new AI tools every week.`,
  tiktok: `3 new AI tools you can try now: ${TOOLS.map((t) => `${t.name} (${t.maker})`).join(", ")}. Which one would you try first? Follow for new AI tools every week. ${VOICE}`,
  instagram: `3 new AI tools you can try now.\n\n${list}\n\nWhich one would you try first? Follow for new AI tools every week.\n\n${VOICE}`,
  linkedin: `Three new AI tools launched this month. Here is what each one does.\n\n${list}\n\nWhich one would you try first?\n\n${VOICE}`,
};
if (out.yt_title.length > 100) { console.error("captions: YouTube title is over 100 characters"); process.exit(1); }
for (const [k, v] of Object.entries(out)) fs.writeFileSync(`out/${k}.txt`, v);
fs.writeFileSync("out/captions.md", Object.entries(out).map(([k, v]) => `## ${k}\n\n${v}\n`).join("\n"));
console.log("captions: wrote out/*.txt and out/captions.md");
