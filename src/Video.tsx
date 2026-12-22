import React from "react";
import {
  AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence,
  interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import { THEME, VIDEO } from "./theme";
import { HOOK_MEDIA, HOOK_TITLE, LINES, Shot, TOOLS } from "./episode";
import timing from "./timing.json";

/** One accent per tool, so each section reads as its own chapter. */
const ACCENTS = ["#35C2FF", "#B58CFF", "#FFD23F"];
const W = 960; // content width; 60px side margins
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const f = (s: number) => Math.round(s * VIDEO.fps);

const Media: React.FC<{ name: string; style: React.CSSProperties }> = ({ name, style }) =>
  name.endsWith(".mp4")
    ? <OffthreadVideo muted src={staticFile(`media/${name}`)} style={style} />
    : <Img src={staticFile(`media/${name}`)} style={style} />;

const Backdrop: React.FC<{ accent: string }> = ({ accent }) => {
  const t = useCurrentFrame() / 60;
  return (
    <AbsoluteFill style={{ background: THEME.navyDeep, overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 1300, height: 1300, left: -110 + Math.sin(t) * 160, top: 200 + Math.cos(t) * 120, background: `radial-gradient(circle, ${accent}40 0%, transparent 62%)` }} />
    </AbsoluteFill>
  );
};

/** A single picture: snaps in, then drifts so nothing on screen is static. */
const ShotView: React.FC<{ shot: Shot; accent: string; odd: boolean; length: number }> = ({ shot, accent, odd, length }) => {
  const frame = useCurrentFrame();
  const inn = interpolate(frame, [0, 7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const zoom = interpolate(frame, [0, length], odd ? [1.1, 1.02] : [1.02, 1.1]);
  const wide = shot.fit === "wide";
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 480, height: 860, justifyContent: "center", display: "flex" }}>
      <div style={{ position: "relative", width: W, height: 860, borderRadius: 44, overflow: "hidden", border: `4px solid ${accent}`, boxShadow: `0 30px 90px ${accent}44`, transform: `translateX(${(1 - inn) * (odd ? -140 : 140)}px) scale(${0.94 + inn * 0.06})`, opacity: 0.25 + inn * 0.75 }}>
        {/* wide: the whole frame, over a blurred copy so there is no dead space */}
        {wide ? <Media name={shot.media} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.3)", filter: "blur(36px) brightness(.55)" }} /> : null}
        <Media name={shot.media} style={{ position: "absolute", left: 0, top: wide ? 158 : 0, width: "100%", height: wide ? 536 : "100%", objectFit: "cover", objectPosition: shot.focus ?? "50% 50%", transform: wide ? undefined : `scale(${zoom})`, transformOrigin: shot.focus ?? "50% 50%" }} />
      </div>
    </AbsoluteFill>
  );
};

const Header: React.FC<{ tool: number; tag?: string; enter: boolean }> = ({ tool, tag, enter }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = enter ? spring({ frame, fps, config: { damping: 13, stiffness: 180, mass: 0.6 } }) : 1;
  const tagIn = spring({ frame: frame - 12, fps, config: { damping: 200 } });
  const t = TOOLS[tool];
  return (
    <div style={{ position: "absolute", top: 250, left: 60, width: W, display: "flex", alignItems: "center", gap: 30 }}>
      <div style={{ width: 170, height: 170, flex: "0 0 auto", borderRadius: 44, background: ACCENTS[tool], color: THEME.navyDeep, fontFamily: THEME.display, fontSize: 116, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${s}) rotate(${(1 - s) * -25}deg)` }}>{tool + 1}</div>
      <div style={{ transform: `translateX(${(1 - s) * 60}px)`, opacity: Math.min(1, s) }}>
        <div style={{ fontFamily: THEME.display, fontSize: t.name.length > 9 ? 78 : 104, lineHeight: 1.1, color: THEME.white, whiteSpace: "nowrap" }}>{t.name}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 10, fontFamily: THEME.body, fontWeight: 700, fontSize: 38, color: THEME.muted }}>
          by {t.maker}
          {tag ? <span style={{ opacity: tagIn, color: ACCENTS[tool], border: `3px solid ${ACCENTS[tool]}`, borderRadius: 99, padding: "4px 24px" }}>{tag}</span> : null}
        </div>
      </div>
    </div>
  );
};

type Word = { text: string; start: number; end: number };

/** Break a line into short on-screen groups: at most 5 words or 28 letters,
 *  always breaking after punctuation. */
export const chunk = (words: Word[]): Word[][] => {
  const out: Word[][] = [];
  let cur: Word[] = [];
  for (const w of words) {
    if (cur.length && (cur.length === 5 || [...cur, w].map((x) => x.text).join(" ").length > 28)) { out.push(cur); cur = []; }
    cur.push(w);
    if (/[.,!?]$/.test(w.text)) { out.push(cur); cur = []; }
  }
  if (cur.length) out.push(cur);
  return out;
};

const Captions: React.FC<{ words: Word[]; offset: number; accent: string; top: number }> = ({ words, offset, accent, top }) => {
  const frame = useCurrentFrame();
  const now = frame / VIDEO.fps + offset;
  const groups = chunk(words);
  let gi = 0;
  groups.forEach((g, i) => { if (now >= g[0].start - 0.05) gi = i; });
  const g = groups[gi];
  let active = 0;
  g.forEach((w, i) => { if (now >= w.start - 0.03) active = i; });
  const age = frame - f(g[0].start - 0.05 - offset);
  return (
    <div style={{ position: "absolute", top, left: 60, width: W, height: 210, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: THEME.display, fontSize: 82, lineHeight: 1.15, transform: `scale(${interpolate(age, [0, 5], [0.9, 1], clamp)})`, textShadow: "0 6px 24px rgba(0,0,0,.8)" }}>
      <div style={{ textAlign: "center", textWrap: "balance" }}>
        {g.map((w, i) => (
          <React.Fragment key={i}><span style={{ color: i === active ? accent : THEME.white }}>{w.text.replace(/[.,]$/, "")}</span>{" "}</React.Fragment>
        ))}
      </div>
    </div>
  );
};

/** Story-style progress: one bar per tool. */
const Progress: React.FC = () => {
  const now = useCurrentFrame() / VIDEO.fps;
  return (
    <div style={{ position: "absolute", top: 190, left: 60, width: W, display: "flex", gap: 14 }}>
      {TOOLS.map((_, t) => {
        const own = timing.lines.filter((_l, i) => LINES[i].tool === t);
        const p = interpolate(now, [own[0].start, own[own.length - 1].end], [0, 1], clamp);
        return <div key={t} style={{ flex: 1, height: 12, borderRadius: 6, background: "rgba(255,255,255,.18)", overflow: "hidden" }}><div style={{ width: `${p * 100}%`, height: "100%", background: ACCENTS[t] }} /></div>;
      })}
    </div>
  );
};

/** Fully composed on frame 0: that frame is the thumbnail. */
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, 12], [0.92, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  return (
    <>
      <div style={{ position: "absolute", top: 240, left: 60, width: W, fontFamily: THEME.display, fontSize: 172, lineHeight: 1, color: THEME.white, whiteSpace: "pre-line", textTransform: "uppercase", transform: `scale(${s})`, transformOrigin: "0 50%" }}>{HOOK_TITLE}</div>
      {HOOK_MEDIA.map((m, i) => (
        <div key={m} style={{ position: "absolute", left: 60 + [0, 290, 60][i], top: 630 + i * 195, width: 660, height: 350, borderRadius: 36, overflow: "hidden", border: `5px solid ${ACCENTS[i]}`, boxShadow: "0 30px 70px rgba(0,0,0,.6)", transform: `rotate(${[-4, 3, -2][i] + Math.sin(frame / 22 + i) * 0.8}deg) translateY(${Math.sin(frame / 18 + i * 2) * 8}px)` }}>
          <Media name={m} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      ))}
    </>
  );
};

const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (d: number) => spring({ frame: frame - d, fps, config: { damping: 14, stiffness: 170, mass: 0.6 } });
  return (
    <div style={{ position: "absolute", top: 260, left: 60, width: W, display: "flex", flexDirection: "column", gap: 30 }}>
      {TOOLS.map((t, i) => (
        <div key={t.name} style={{ display: "flex", alignItems: "center", gap: 32, padding: "30px 34px", borderRadius: 40, background: THEME.navyCard, border: `4px solid ${ACCENTS[i]}`, transform: `translateX(${(1 - pop(i * 4)) * 200}px)`, opacity: Math.min(1, pop(i * 4)) }}>
          <div style={{ width: 110, height: 110, borderRadius: 30, background: ACCENTS[i], color: THEME.navyDeep, fontFamily: THEME.display, fontSize: 74, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
          <div>
            <div style={{ fontFamily: THEME.display, fontSize: 60, color: THEME.white }}>{t.name}</div>
            <div style={{ fontFamily: THEME.body, fontWeight: 600, fontSize: 38, color: THEME.muted, marginTop: 6 }}>{t.what}</div>
          </div>
        </div>
      ))}
      <div style={{ alignSelf: "center", marginTop: 30, background: THEME.white, color: THEME.navyDeep, borderRadius: 99, padding: "26px 70px", fontFamily: THEME.display, fontSize: 60, transform: `scale(${pop(16) * (1 + Math.sin(frame / 7) * 0.025)})` }}>+ Follow</div>
      <div style={{ alignSelf: "center", display: "flex", alignItems: "center", gap: 18, fontFamily: THEME.body, fontWeight: 600, fontSize: 32, color: THEME.muted }}>
        <span style={{ width: 64, height: 64, borderRadius: 32, border: `4px solid ${THEME.cyan}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: THEME.display, fontSize: 26, color: THEME.white }}>IA</span>
        @intelligentautomation_s
      </div>
    </div>
  );
};

export const IAVideo: React.FC = () => (
  <AbsoluteFill style={{ background: THEME.navyDeep }}>
    <Audio src={staticFile("voiceover.mp3")} />
    {LINES.map((line, i) => {
      const t = timing.lines[i];
      const from = f(t.start);
      const last = i === LINES.length - 1;
      const length = (last ? f(timing.duration + VIDEO.tail) : f(t.end)) - from;
      const accent = line.tool === undefined ? ACCENTS[0] : ACCENTS[line.tool];
      const cut = (k: number) => Math.round((k * length) / line.shots.length);
      return (
        <Sequence key={i} from={from} durationInFrames={length}>
          <Backdrop accent={accent} />
          {i === 0 ? <Hook /> : last ? <Outro /> : null}
          {line.shots.map((s, k) => (
            <Sequence key={k} from={cut(k)} durationInFrames={cut(k + 1) - cut(k)}>
              <ShotView shot={s} accent={accent} odd={k % 2 === 1} length={cut(k + 1) - cut(k)} />
            </Sequence>
          ))}
          {line.tool === undefined ? null : (
            <>
              <Header tool={line.tool} tag={line.tag} enter={LINES[i - 1].tool !== line.tool} />
              <div style={{ position: "absolute", top: 1352, left: 60, width: W, textAlign: "right", fontFamily: THEME.body, fontWeight: 600, fontSize: 24, color: THEME.muted }}>Images: {TOOLS[line.tool].maker}</div>
            </>
          )}
          <Captions words={t.words} offset={t.start} accent={accent} top={1400} />
        </Sequence>
      );
    })}
    <Progress />
  </AbsoluteFill>
);
