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

export const DATE = "2026-12-23";

export const TOOLS: Tool[] = [
  { name: "Gemini agent", maker: "Google", what: "Runs everyday errands", source: "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/" },
  { name: "Claude widgets", maker: "Anthropic", what: "Builds phone widgets", source: "https://claude.com/resources/articles/make-widgets" },
  { name: "Anime Studio", maker: "Higgsfield", what: "Turns ideas into anime", source: "https://higgsfield.ai/blog/meet-higgsfield-anime-studio" },
];

const GOOG = "https://storage.googleapis.com/gweb-uniblog-publish-prod";
const CLAUDE = "https://assets.claude.com";
const HIGGS = "https://cdn.sanity.io/images/s479xw3z/production";

/** file name in public/media -> official URL */
export const MEDIA: Record<string, string> = {
  "gem-logo.png": `${GOOG}/images/video_6450_wagtailvideo-gynqhcgb.width-1400.format-webp.webp`,
  "gem-live.mp4": `${GOOG}/original_videos/vega_blog_inline3_261213a_blog.mp4`,
  "gem-tasks.mp4": `${GOOG}/original_videos/vega_blog_inline2_261212d_blog.mp4`,
  "claude-phone.png": `${CLAUDE}/93434662a47d12f8b6b07c07d7fc98f1f927b103.png?w=1920`,
  "claude-launch.png": `${CLAUDE}/d59303d32b068d976bb3d9bd6a467a9c04f0181f.png?w=1920`,
  "claude-score.png": `${CLAUDE}/e798cfda6d2a71ef111718b7ba58912e3f03323a.png?w=1920`,
  "anime-yoyo.png": `${HIGGS}/6183ee2a1d4c987704ca1d12a94e2708184f7396-5760x3240.jpg?w=1920`,
  "anime-sword.png": `${HIGGS}/2b44a4ba7031a8ccb089e54e4c823060be95227b-5760x3240.jpg?w=1920`,
  "anime-game.mp4": "https://static.higgsfield.ai/anime-studio-intro/mcp/mcp-episode-v3.mp4",
};

export const LINES: Line[] = [
  {
    text: "Three|3 new AI tools just launched, and one can even phone a store for you.",
    shots: [],
  },
  {
    text: "One. The new Gemini agent, from Google. It checks your inbox, drafts replies, and can call local businesses for you.",
    tool: 0,
    shots: [
      { media: "gem-logo.png", fit: "tall", focus: "50% 50%" },
      { media: "gem-live.mp4", fit: "tall", focus: "50% 50%" },
      { media: "gem-tasks.mp4", fit: "tall", focus: "50% 50%" },
    ],
  },
  {
    text: "It's free for adults in four|4 countries, including Canada, and it asks before sending any message.",
    tool: 0,
    tag: "Free",
    shots: [
      { media: "gem-tasks.mp4", fit: "wide" },
      { media: "gem-logo.png", fit: "wide" },
    ],
  },
  {
    text: "Two. Claude widgets, from Anthropic. Describe a widget for your phone, and Claude builds it. It's in beta on paid plans.",
    tool: 1,
    tag: "Paid beta",
    shots: [
      { media: "claude-phone.png", fit: "wide" },
      { media: "claude-score.png", fit: "tall", focus: "50% 50%" },
      { media: "claude-launch.png", fit: "wide" },
    ],
  },
  {
    text: "Three. Anime Studio, from Higgsfield. Turn a script or an idea into anime scenes up to forty-five|45 seconds long, on any paid plan.",
    tool: 2,
    tag: "Paid plans",
    shots: [
      { media: "anime-yoyo.png", fit: "tall", focus: "60% 40%" },
      { media: "anime-game.mp4", fit: "wide" },
      { media: "anime-sword.png", fit: "tall", focus: "70% 50%" },
    ],
  },
  {
    text: "Which one would you try first? Follow for new AI tools every week.",
    shots: [],
  },
];

export const HOOK_TITLE = "3 new\nAI tools";
export const HOOK_MEDIA = ["gem-logo.png", "claude-phone.png", "anime-yoyo.png"];

export const YT_TITLE = "3 New AI Tools You Can Try Now: Gemini Agent, Claude Widgets, Anime Studio";

/** One sentence per tool, used in all captions. Same sourcing rule. */
export const BLURBS = [
  "Gemini agent (Google): checks your inbox and calendar, drafts replies, compares prices and can call local businesses for you. Free for adults in Canada, the U.S., Australia and South Korea. Usage limits apply, and features vary by country.",
  "Claude widgets (Anthropic): describe a phone widget and Claude builds it for your home screen. In beta on Pro, Max and Ultra plans, on iOS 26.4 or later and Android 12 or later.",
  "Anime Studio (Higgsfield): turn a script, manga or idea into anime scenes up to 45 seconds long. Included on all paid Higgsfield plans, and each video uses credits.",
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
