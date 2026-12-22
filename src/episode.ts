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

export const DATE = "2026-12-22";

export const TOOLS: Tool[] = [
  { name: "Skydive", maker: "OpenAI", what: "Runs your computer", source: "https://openai.com/index/meet-skydive/" },
  { name: "Cora", maker: "Canva", what: "Builds whole designs", source: "https://www.canva.com/newsroom/news/cora-ai-creative-partner/" },
  { name: "Nano Banana 3", maker: "Google", what: "Edits one part of a photo", source: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/" },
];

const OAI = "https://images.ctfassets.net/kftzwdyauwt9";
const CANVA = "https://content-management-files.canva.com";
const GOOG = "https://storage.googleapis.com/gweb-uniblog-publish-prod";
const DEEP = "https://storage.googleapis.com/deepmind-media/DeepMind.com/Models/nano-banana";

/** file name in public/media -> official URL */
export const MEDIA: Record<string, string> = {
  "sky-title.png": `${OAI}/3nO9UUgF4wZS0OWi3bj9fo/201299a2a5acfc8df6137929aa2bcef3/Skydive_Thumbnail_16x9__1_.png?w=1920&fm=png`,
  "sky-open.png": `${OAI}/2LaaQFnFdEFT1Zd8U65sKK/8fed9d66c4e8fb2bf42c392b73e89992/skydive-chatgpt-entry-point.png?w=1920&fm=png`,
  "sky-dock.png": `${OAI}/5ON8TpNvUDmxxaoyZikbxL/83fc5ad49b8283ebe1a28876ed9550f6/skydive-macos-dock-hover.png?w=1920&fm=png`,
  "cora-hello.png": `${CANVA}/89405065-248b-4c9c-ba97-747cc08d3bfb/Newsroom_Thumnail.png?resize-width=1680`,
  "cora-deck.png": `${CANVA}/0dfa3e24-0065-41f5-b852-7efeb51ac366/04BrandfromURL.png?resize-width=1680`,
  "cora-templates.png": `${CANVA}/2c30fcd4-f904-4eda-b097-a927d83923b7/03CreatorMadeTemplates.png?resize-width=1680`,
  "nano-frog.png": `${DEEP}/drag/assets/poster-ede8eacb.webp`,
  "nano-edit.mp4": `${GOOG}/original_videos/nano-banana____precision-editing__fashion-shoot-image-comparison-3840x21_L3H1Cr5.mp4`,
  "nano-can.mp4": `${GOOG}/original_videos/nano-banana____live-text-editing__silver-soda-can-text-3840x2160_1.mp4`,
};

export const LINES: Line[] = [
  {
    text: "Three|3 new AI tools just launched, and one can use your computer for you.",
    shots: [],
  },
  {
    text: "One. Skydive, from OpenAI. Tell ChatGPT what you want, and it clicks and types for you, live.",
    tool: 0,
    shots: [
      { media: "sky-title.png", fit: "wide" },
      { media: "sky-open.png", fit: "tall", focus: "62% 50%" },
      { media: "sky-dock.png", fit: "tall", focus: "46% 50%" },
    ],
  },
  {
    text: "It's on Mac and Windows, and Plus users get one free hour a week until January second.|2.",
    tool: 0,
    tag: "Mac + Windows",
    shots: [
      { media: "sky-dock.png", fit: "wide" },
      { media: "sky-open.png", fit: "wide" },
    ],
  },
  {
    text: "Two. Cora, from Canva. Describe an idea, and it builds a whole editable project, even on the free plan.",
    tool: 1,
    tag: "Free plan",
    shots: [
      { media: "cora-hello.png", fit: "tall", focus: "50% 50%" },
      { media: "cora-templates.png", fit: "tall", focus: "45% 50%" },
      { media: "cora-deck.png", fit: "wide" },
    ],
  },
  {
    text: "Three. Nano Banana Three,|3, from Google. Change one thing in a photo, and the rest stays put. Try it in the Gemini app.",
    tool: 2,
    tag: "Gemini app",
    shots: [
      { media: "nano-frog.png", fit: "tall", focus: "40% 50%" },
      { media: "nano-edit.mp4", fit: "tall", focus: "100% 45%" },
      { media: "nano-can.mp4", fit: "tall", focus: "50% 50%" },
    ],
  },
  {
    text: "Which one would you try first? Follow for new AI tools every week.",
    shots: [],
  },
];

export const HOOK_TITLE = "3 new\nAI tools";
export const HOOK_MEDIA = ["sky-title.png", "cora-hello.png", "nano-frog.png"];

export const YT_TITLE = "3 New AI Tools You Can Try Now: Skydive, Canva Cora, Nano Banana 3";

/** One sentence per tool, used in all captions. Same sourcing rule. */
export const BLURBS = [
  "Skydive (OpenAI): tell ChatGPT what you want by voice or text and it works your computer for you. On Mac and Windows. Plus users get a free hour a week until January 2, and availability varies by region.",
  "Cora (Canva): describe an idea and it builds the whole project inside Canva, fully editable. Available on Free, Pro and Business.",
  "Nano Banana 3 (Google): change one object in a photo while the rest stays the same. Try it in the Gemini app.",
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
