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

export const DATE = "2026-12-24";

export const TOOLS: Tool[] = [
  { name: "GPT-Live-1.2", maker: "OpenAI", what: "Lets ChatGPT see live", source: "https://openai.com/index/introducing-gpt-live-1-2/" },
  { name: "Notetaker", maker: "Willow", what: "Writes meeting notes", source: "https://willowvoice.com/features/notetaker" },
  { name: "Kling 4.5", maker: "Kling AI", what: "Makes video with sound", source: "https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access" },
];

const OAI = "https://images.ctfassets.net/kftzwdyauwt9";
const WILLOW = "https://framerusercontent.com/images";

/** file name in public/media -> official URL */
export const MEDIA: Record<string, string> = {
  "live-pancake.png": `${OAI}/4osVKegR4nNkF1FddAabQr/168a49dd286d8ea36f1b4c1c82117901/chatgpt-live-video-pancake-mix-poster.png?w=1920&q=80`,
  "live-menu.png": `${OAI}/7gcpDWPl04xCXLSilyB2qD/83c4f73701f6114731d7d64e1d8af470/chatgpt-live-video-menu-translation-poster.png?w=1920&q=80`,
  "live-share.png": `${OAI}/61CA0V3ADvoQf4I4AAfsbs/ec73e2daac47d1b7a392acea548fca82/chatgpt-voice-screen-sharing.png?w=1920&q=80`,
  "willow-detect.png": `${WILLOW}/WBm7XnWpfwUfHEHjbN15AIZo.png`,
  "willow-transcript.png": `${WILLOW}/WU2JxKoIgHtW8aV7saTEVIilw.png`,
  "willow-ask.png": `${WILLOW}/OogRunMxPBxGo0iBoJ09iROxvI.png`,
  "willow-summary.png": `${WILLOW}/Z0u7wTbzFJSuzR7yp0q9ac75Gk.png`,
  "kling-cat.mp4": "https://static--17.klingai-cdn-aws.com/kling-blog/presigned_url/b44903b9-cde5-4ef4-93ad-e4b4e696ae36_kling_20261212_%E8%A7%86%E9%A2%91__MASTER__3_4689_0.mp4",
  "kling-dragons.mp4": "https://static--67.klingai-cdn-aws.com/kling-blog/presigned_url/836811c0-01c3-4c53-89ef-7d933f0463d8_%E5%8F%8C%E9%BE%99%E6%96%97%E4%BA%89.mp4",
  "kling-domino.mp4": "https://static-64.klingai-cdn-aws.com/kling-blog/presigned_url/3ca6be0e-e6ee-4b91-ae53-23c2eca67f1d_%E5%A4%9A%E7%B1%B3%E8%AF%BA%E9%AA%A8%E7%89%8C1080p.mp4",
};

export const LINES: Line[] = [
  {
    text: "Three|3 new AI tools just launched, and one lets ChatGPT see what you see.",
    shots: [],
  },
  {
    text: "One. GPT-Live one-point-two,|1.2, from OpenAI. Point your camera at something, and ChatGPT talks you through it live.",
    tool: 0,
    shots: [
      { media: "live-pancake.png", fit: "tall", focus: "50% 50%" },
      { media: "live-share.png", fit: "wide" },
      { media: "live-menu.png", fit: "tall", focus: "50% 50%" },
    ],
  },
  {
    text: "It can guide a recipe or translate a menu. Live video needs a Plus plan or higher.",
    tool: 0,
    tag: "Paid plans",
    shots: [
      { media: "live-pancake.png", fit: "tall", focus: "50% 85%" },
      { media: "live-menu.png", fit: "tall", focus: "50% 85%" },
      { media: "live-share.png", fit: "wide" },
    ],
  },
  {
    text: "Two. Notetaker, from Willow. It writes up your meetings without a bot joining the call. It's on Mac, with a limited free plan.",
    tool: 1,
    tag: "Free plan",
    shots: [
      { media: "willow-detect.png", fit: "tall", focus: "50% 100%" },
      { media: "willow-transcript.png", fit: "tall", focus: "50% 50%" },
      { media: "willow-ask.png", fit: "tall", focus: "50% 100%" },
      { media: "willow-summary.png", fit: "wide" },
    ],
  },
  {
    text: "Three. Kling four-point-five,|4.5, from Kling AI. Describe a scene and get up to forty-five|45 seconds of video with sound. It's a preview for subscribers.",
    tool: 2,
    tag: "Paid preview",
    shots: [
      { media: "kling-cat.mp4", fit: "wide" },
      { media: "kling-dragons.mp4", fit: "wide" },
      { media: "kling-domino.mp4", fit: "tall", focus: "60% 50%" },
      { media: "kling-cat.mp4", fit: "tall", focus: "60% 50%" },
    ],
  },
  {
    text: "Which one would you try first? Follow for new AI tools every week.",
    shots: [],
  },
];

export const HOOK_TITLE = "3 new\nAI tools";
export const HOOK_MEDIA = ["live-share.png", "willow-summary.png", "kling-cat.mp4"];

export const YT_TITLE = "3 New AI Tools You Can Try Now: GPT-Live-1.2, Willow Notetaker, Kling 4.5 Preview";

/** One sentence per tool, used in all captions. Same sourcing rule. */
export const BLURBS = [
  "GPT-Live-1.2 (OpenAI): point your phone camera at something or share your screen, and ChatGPT talks you through it live. Live video is on iOS and Android for Plus, Pro, Business and Enterprise plans.",
  "Notetaker (Willow): transcribes and summarizes your meetings from your Mac, without a bot joining the call. The free plan has limited meeting notes. Get permission before you record.",
  "Kling 4.5 Preview (Kling AI): describe a scene and get up to 45 seconds of video with sound. It is an early preview for Kling subscribers, ahead of the full release.",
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
