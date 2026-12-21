/**
 * THIS WEEK'S SCRIPT.
 *
 * Editing rules (the weekly routine depends on them):
 *  - Blank lines separate LINES. Each line becomes one scene.
 *  - Exactly 6 lines, in this order:
 *      1. HOOK: a concrete two-thing contrast, a specific story, never a
 *         statistic. 22 words or fewer. It is the first thing people hear.
 *      2. DEFINE: what the service is, in plain words.
 *      3. GOOD: what a good setup does.
 *      4. COST: what it costs to skip it. Start with "Without <the service
 *         name>," never "Without it," because this line is reused alone in
 *         the TikTok caption.
 *      5. BRAND: the client line (see CLIENT_WORK below).
 *      6. CTA: keep CTA_LINE exactly. The QR code is on screen for it.
 *  - 80 to 100 words total (about 35 seconds). No emojis, hashtags, em dashes.
 *  - TOPIC must be one of SERVICES.
 *  - CLIENT_NAME must be one of CLIENTS. Never invent a client.
 */

export const CLIENTS = {
  pronto: "Pronto Automotive",
  lyfestyle: "Lyfestyle Athletics",
  motive: "Motive Care",
} as const;

/** The ONLY specific claims allowed about a client. For any other topic,
 *  the BRAND line must stay generic:
 *  "Intelligent Automations builds AI tools for local businesses like <client>." */
export const CLIENT_WORK: Record<string, string[]> = {
  "Pronto Automotive": ["websites", "custom business software"],
  "Motive Care": ["AI chatbots"],
  "Lyfestyle Athletics": [],
};

/** Everything Intelligent Automations sells. One is picked each week, at
 *  random, from those not used in the last 4 weeks. `visual` names the mock
 *  in src/components/Mocks.tsx built for that service. */
export const SERVICES = [
  { topic: "AI chatbots", visual: "ChatPhone" },
  { topic: "voice AI receptionist", visual: "CallPhone" },
  { topic: "secure member portals", visual: "PortalLogin" },
  { topic: "websites", visual: "BrowserSite + MobileSite" },
  { topic: "custom business software", visual: "Dashboard" },
  { topic: "local SEO", visual: "SearchRank" },
  { topic: "automated quote follow-up", visual: "QuoteTimeline" },
  { topic: "review collection", visual: "ReviewStars" },
  { topic: "missed-call text-back", visual: "ChatPhone with banner" },
  { topic: "abandoned enquiry follow-up", visual: "ChatPhone" },
] as const;

export const CLIENT_NAME: string = CLIENTS.motive;

export const TOPIC = "AI chatbots";

/** Used by scripts/captions.mjs for the YouTube title. */
export const TOPIC_TITLE = "AI Chatbots For Local Businesses";

/** Used by scripts/captions.mjs. Topic-specific so last week's angle and
 *  tags never leak into this week's post. */
export const YT_TITLE = "AI Chatbot For Small Business: Why One Clinic Books At Midnight And The Other Waits Till Monday";

export const YT_TAGS = [
  "ai chatbot for small business", "ai chatbots", "website chatbot",
  "chatbot for clinics", "24/7 customer service", "online booking",
  "healthcare marketing", "ai for small business", "business automation",
  "intelligent automations", "motive care",
];

export const CTA_LINE =
  "Scan the code or visit intelligentautomations.ca to book your free twenty minute review.";

export const SCRIPT = `
Two clinics get the same website question at midnight. One chatbot answers and books a visit. The other waits until Monday.

An AI chatbot lives on your website and answers customer questions in seconds, day or night, using your hours and prices.

A good setup answers clearly, books appointments into your calendar, and hands tricky questions to your team.

Without an AI chatbot, late night visitors leave with no answer, and book with whoever replied first.

Intelligent Automations built the AI chatbot for ${CLIENT_NAME}.

${CTA_LINE}
`.trim();

/** One entry per spoken line, in order. Blank-line separated above. */
export const LINES: string[] = SCRIPT.split(/\n\s*\n/).map((l) =>
  l.replace(/\s+/g, " ").trim()
);

export const WORD_COUNT = SCRIPT.split(/\s+/).filter(Boolean).length;

/** ElevenLabs Matilda, locked. */
export const VOICE = {
  voice_id: "XrExE9yKIg1WjnnlVkGX",
  model_id: "eleven_multilingual_v2",
  output_format: "mp3_44100_128",
} as const;
