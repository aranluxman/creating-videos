/**
 * THIS WEEK'S EPISODE. The only file that changes from week to week.
 *
 * Format: 3 NEW AI tools in about 40 seconds. 6 LINES, fixed order:
 *   1 hook, 2-5 the three tools (one tool gets two lines), 6 outro.
 *
 * Rules
 *  - Every fact must be on the maker's OWN page (put it in `source`). News
 *    sites and roundups are for finding tools, never for the claim itself.
 *  - Tools must have launched in the last ~3 weeks and be usable today by
 *    ordinary people. Three different makers. Never repeat a past tool.
 *  - 95 to 108 words. No emojis, hashtags, em dashes, hype numbers.
 *  - "spoken|shown" lets the voice say one thing while the caption shows
 *    another, for example "Three,|3,".
 *  - `media` points at official press images or video. They are downloaded at
 *    build time (scripts/media.mjs) and never committed.
 *  - Every line needs 2 to 4 `shots`, so the picture changes every 2 seconds
 *    or so. `wide` shows the whole 16:9 frame. `tall` crops to a big square;
 *    `focus` is the CSS object-position to keep in frame.
 */
export type Shot = { media: string; fit: "wide" | "tall"; focus?: string };
export type Tool = { name: string; maker: string; what: string; source: string };
export type Line = { text: string; tool?: number; tag?: string; shots: Shot[] };

export const DATE = "2026-12-25";

export const TOOLS: Tool[] = [
  { name: "Muse Video 2", maker: "Meta", what: "Makes and edits video", source: "https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/" },
  { name: "Dubbing v2.5", maker: "ElevenLabs", what: "Translates your videos", source: "https://elevenlabs.io/blog/eleven-dubbing-v2-5" },
  { name: "Spin", maker: "Suno", what: "Shapes songs live", source: "https://suno.com/blog/start-a-spin-a-new-way-to-create-on-suno" },
];

const META = "https://about.fb.com/wp-content/uploads/2026/12";
const ELEVEN = "https://eleven-public-cdn.elevenlabs.io/payloadcms";
const SUNO = "https://cdn.sanity.io/images/cl7b1q1i/production";

/** file name in public/media -> official URL */
export const MEDIA: Record<string, string> = {
  "muse-make.mp4": `${META}/01_Carousel-01.mp4`,
  "muse-edit.mp4": `${META}/01_Carousel-02.mp4`,
  "muse-presets.mp4": `${META}/02_Carousel-03.mp4`,
  "muse-story.mp4": `${META}/03_Carousel-02.mp4`,
  "dub-title.png": `${ELEVEN}/z7j25syff0s-Blog-cover.webp`,
  "dub-cover.png": `${ELEVEN}/jnquqtgfu4g-Triptych.webp`,
  "dub-song.mp4": `${ELEVEN}/4xaaqydc39m-aloe-blacc-we-will-meet-again-silent.mp4`,
  "spin-cover.png": `${SUNO}/b0988c97434c49a019b6e8c889add04617a09570-1920x1080.png`,
  "spin-ingredients.png": `${SUNO}/b9175782400ed4c927545b4ba616a32c1bf1c65c-3200x1768.jpg`,
};

export const LINES: Line[] = [
  {
    text: "Three|3 new AI tools just launched, and one can dub songs into other languages.",
    shots: [],
  },
  {
    text: "One. Muse Video Two,|2, from Meta. Describe a video and get clips with sound, up to thirty|30 seconds each.",
    tool: 0,
    shots: [
      { media: "muse-make.mp4", fit: "tall" },
      { media: "muse-story.mp4", fit: "tall" },
      { media: "muse-edit.mp4", fit: "tall" },
    ],
  },
  {
    text: "Pick a moment and tell it what to change. It's free to start.",
    tool: 0,
    tag: "Free to start",
    shots: [
      { media: "muse-edit.mp4", fit: "tall" },
      { media: "muse-presets.mp4", fit: "tall" },
      { media: "muse-make.mp4", fit: "tall" },
    ],
  },
  {
    text: "Two. Dubbing two-point-five,|v2.5, from ElevenLabs. It dubs your videos into over ninety|90 languages and keeps your voice recognizable. Free dubs are watermarked.",
    tool: 1,
    tag: "Free plan",
    shots: [
      { media: "dub-cover.png", fit: "wide" },
      { media: "dub-song.mp4", fit: "tall", focus: "50% 50%" },
      { media: "dub-title.png", fit: "wide" },
      { media: "dub-song.mp4", fit: "wide" },
    ],
  },
  {
    text: "Three. Spin, from Suno. Start with a mood, then swap the vocals or tempo in real time. It's on phones, on every plan.",
    tool: 2,
    tag: "Free plan",
    shots: [
      { media: "spin-cover.png", fit: "wide" },
      { media: "spin-ingredients.png", fit: "tall", focus: "50% 50%" },
      { media: "spin-cover.png", fit: "tall", focus: "50% 50%" },
      { media: "spin-ingredients.png", fit: "wide" },
    ],
  },
  {
    text: "Which one would you try first? Follow for new AI tools every week.",
    shots: [],
  },
];

export const HOOK_TITLE = "3 new\nAI tools";
export const HOOK_MEDIA = ["muse-story.mp4", "dub-cover.png", "spin-cover.png"];

export const YT_TITLE = "3 New AI Tools You Can Try Now: Muse Video 2, ElevenLabs Dubbing v2.5, Suno Spin";

/** One sentence per tool, used in all captions. Same sourcing rule. */
export const BLURBS = [
  "Muse Video 2 (Meta): ask Muse for a video and it makes clips with sound, up to 30 seconds each. Pick a moment to change and tell it what you want. Muse is free to start, with paid plans for heavier use. Features vary by country.",
  "Dubbing v2.5 (ElevenLabs): translates your video into more than 90 languages while keeping the speaker recognizable, and it can dub songs too. Dubs on the free plan are watermarked. You need the rights to anything you upload.",
  "Spin (Suno): start with a mood, genre or your own song, then swap the vocals, tempo or lyrics in real time. It is in the Suno app on iOS and Android, and every plan includes a monthly allowance.",
];

export const spoken = (t: string) => t.replace(/(\S+)\|(\S+)/g, "$1");
export const shown = (t: string) => t.replace(/(\S+)\|(\S+)/g, "$2");
export const WORD_COUNT = LINES.reduce((n, l) => n + l.text.split(/\s+/).length, 0);

/** ElevenLabs Matilda. */
export const VOICE = {
  voice_id: "XrExE9yKIg1WjnnlVkGX",
  model_id: "eleven_multilingual_v2",
  output_format: "mp3_44100_128",
} as const;
