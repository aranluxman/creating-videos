/**
 * One continuous ElevenLabs take, WITH character timestamps, so captions are
 * timed from the voice itself instead of guessed from pauses.
 * Writes public/voiceover.mp3 (loudness normalised) and src/timing.json.
 * Reuses the last take when the script has not changed (saves credits).
 */
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import { LINES, VOICE, WORD_COUNT, spoken, shown } from "../src/episode.ts";

const OUT = "public/voiceover.mp3";
const TIMING = "src/timing.json";
const texts = LINES.map((l) => spoken(l.text));
const text = texts.join("\n\n");
const hash = crypto.createHash("sha1").update(text + JSON.stringify(VOICE)).digest("hex");
const RAW = `out/tts-${hash}.json`;
const die = (m) => { console.error(`tts: ${m}`); process.exit(1); };

fs.mkdirSync("out", { recursive: true });
if (!fs.existsSync(RAW)) {
  const key = process.env.ELEVENLABS_API_KEY ??
    (fs.existsSync(".env") ? fs.readFileSync(".env", "utf8").match(/^ELEVENLABS_API_KEY=(.+)$/m)?.[1].trim() : null);
  if (!key) die("no ELEVENLABS_API_KEY in the environment or .env");
  const h = { "xi-api-key": key, "content-type": "application/json" };
  const sub = await fetch("https://api.elevenlabs.io/v1/user/subscription", { headers: h });
  if (sub.status === 401) die("401 from ElevenLabs. The API key was rotated or is wrong.");
  if (sub.ok) {
    const s = await sub.json();
    const left = s.character_limit - s.character_count;
    console.log(`tts: ${left} characters left this month, this take needs ${text.length}`);
    if (left < text.length) die("not enough ElevenLabs characters left this month");
  }
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE.voice_id}/with-timestamps?output_format=${VOICE.output_format}`,
    { method: "POST", headers: h, body: JSON.stringify({ text, model_id: VOICE.model_id,
      voice_settings: { stability: 0.4, similarity_boost: 0.75, style: 0.15, speed: 1.06 } }) });
  if (!res.ok) die(`ElevenLabs returned ${res.status}: ${await res.text()}`);
  fs.writeFileSync(RAW, await res.text());
}
const { audio_base64, alignment: a } = JSON.parse(fs.readFileSync(RAW, "utf8"));
if (a.characters.join("") !== text) die("timestamps do not match the script text");
fs.writeFileSync("out/voice-raw.mp3", Buffer.from(audio_base64, "base64"));
execFileSync("ffmpeg", ["-y", "-v", "error", "-i", "out/voice-raw.mp3",
  "-af", "loudnorm=I=-15:TP=-1.5:LRA=11", "-ar", "44100", "-b:a", "160k", OUT]);
const duration = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", OUT]).toString());

let pos = 0;
const lines = texts.map((t, i) => {
  const show = shown(LINES[i].text).split(/\s+/);
  const words = [...t.matchAll(/\S+/g)].map((m, k) => ({
    text: show[k],
    start: a.character_start_times_seconds[pos + m.index],
    end: a.character_end_times_seconds[pos + m.index + m[0].length - 1],
  }));
  pos += t.length + 2;
  return { start: words[0].start, end: words.at(-1).end, words };
});
// A scene starts just before its first word and lasts until the next begins.
lines.forEach((l, i) => { l.start = i === 0 ? 0 : Math.max(lines[i - 1].end, l.words[0].start - 0.12); });
lines.forEach((l, i) => { l.end = lines[i + 1]?.start ?? duration; });
fs.writeFileSync(TIMING, JSON.stringify({ duration, lines }, null, 1) + "\n");
console.log(`tts: ${WORD_COUNT} words, ${duration.toFixed(2)}s, scenes ${lines.map((l) => (l.end - l.start).toFixed(1)).join(" / ")}`);
