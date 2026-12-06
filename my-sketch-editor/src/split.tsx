import React from "react";
import { AbsoluteFill, Audio, Img, CalculateMetadataFunction, continueRender, delayRender, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadSerif } from "@remotion/google-fonts/NotoSerif";
import { Backdrop, tornTop } from "./Backdrop";
import { Footage, PlanCtx, Track } from "./Footage";
import { cardIn, Drawn, Marker, parseKey, progress, shapeIn, springIn, Tape, textIn } from "./anim";
import { FONT, fs, HERO, M, MEASURE, P } from "./style";
import { TopSketch } from "./sketchArt";

// 50-50 split: B-roll and graphics in the top half, the speaker in the bottom half.
const SEAM = 960;
const TOP_SAFE = 230;

const serif = loadSerif("normal", { weights: ["700"], subsets: ["latin"] });
const NEWS = `${serif.fontFamily}, Georgia, serif`;
const serifHandle = delayRender("serif");
serif.waitUntilDone().then(() => document.fonts.load(`700 50px "${serif.fontFamily}"`, "Aa")).then(() => continueRender(serifHandle), () => continueRender(serifHandle));

type R = Record<string, number>;
export type TopShot = { kind: string; frames: number; reveal?: R; props: any; beat?: string };
export type SplitPlan = {
  hero: string;
  aroll: { src: string; srcW: number; srcH: number; track: string; scale: number; eyeY: number; punches: number[] };
  shots: TopShot[];
  captions: { from: number; to: number; text: string }[];
  trackData?: Track;
};

export const calcSplit: CalculateMetadataFunction<SplitPlan> = async ({ props }) => {
  const trackData = props.trackData ?? (await (await fetch(staticFile(props.aroll.track))).json());
  return { durationInFrames: props.shots.reduce((a, s) => a + s.frames, 0), props: { ...props, trackData } };
};

export const SplitReel: React.FC<SplitPlan> = (plan) => {
  const starts: number[] = [];
  plan.shots.reduce((a, s) => (starts.push(a), a + s.frames), 0);
  let g = 0;
  return (
    <PlanCtx.Provider
      value={{ video: plan.aroll.src, from: 0, track: plan.trackData!, scale: plan.aroll.scale, eyeTarget: plan.aroll.eyeY, hero: plan.hero, srcW: plan.aroll.srcW, srcH: plan.aroll.srcH }}
    >
      <AbsoluteFill style={{ background: "#FBF7EE" }}>
        {/* top half */}
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: SEAM + 30, overflow: "hidden" }}>
          {plan.shots.map((s, i) => {
            const bg = s.kind === "clip" ? "paper" : g++ % 2 === 0 ? "paper" : "halftone";
            return (
              <Sequence key={i} from={starts[i]} durationInFrames={s.frames} layout="none">
                <Top shot={s} idx={i} bg={bg as "paper" | "halftone"} />
              </Sequence>
            );
          })}
        </div>
        {/* bottom half: the speaker, one continuous take, torn edge on top */}
        <div style={{ position: "absolute", left: 0, top: SEAM - 8, width: 1080, height: 1920 - SEAM + 8, clipPath: tornTop(1080, 1920 - SEAM + 8, 7), filter: "drop-shadow(0 -6px 10px rgba(0,0,0,0.25))" }}>
          <Footage start={0} w={1080} h={1920 - SEAM + 8} eyeY={plan.aroll.eyeY} punches={plan.aroll.punches} />
        </div>
        <Tape x={150} y={SEAM} r={-8} w={150} />
        <Tape x={930} y={SEAM + 4} r={6} w={150} />
        <SplitCaptions plan={plan} />
        <Audio src={staticFile(plan.aroll.src)} />
      </AbsoluteFill>
    </PlanCtx.Provider>
  );
};

const Top: React.FC<{ shot: TopShot; idx: number; bg: "paper" | "halftone" }> = ({ shot, idx, bg }) => {
  const r = shot.reveal ?? {};
  const p = shot.props;
  switch (shot.kind) {
    case "clip":
      return <TopClip {...p} />;
    case "news":
      return <TopNews {...p} r={r} bg={bg} idx={idx} />;
    case "title":
      return <TopTitle {...p} r={r} bg={bg} idx={idx} />;
    case "sketch":
      return <TopSketch {...p} r={r} bg={bg} idx={idx} />;
    case "rows":
      return <TopRows {...p} r={r} bg={bg} idx={idx} />;
    default:
      return null;
  }
};

/* ---------- a B-roll clip filling the top half ---------- */
const TopClip: React.FC<{ src: string; at: number; srcW: number; srcH: number; focusY?: number; focusX?: number; zoom?: number }> = ({
  src,
  at,
  srcW,
  srcH,
  focusY = 0.5,
  focusX = 0.5,
  zoom = 1,
}) => {
  const w = 1080;
  const h = SEAM + 30;
  const k = Math.max(w / srcW, h / srcH) * zoom;
  const left = Math.min(0, Math.max(w - srcW * k, w / 2 - focusX * srcW * k));
  const top = Math.min(0, Math.max(h - srcH * k, h / 2 - focusY * srcH * k));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <OffthreadVideo src={staticFile(src)} muted trimBefore={Math.round(at * 30)} style={{ position: "absolute", left, top, width: srcW * k, height: srcH * k, maxWidth: "none" }} />
    </AbsoluteFill>
  );
};

/* ---------- headline words, with optional strike and hero ---------- */
type Word = { t: string; hero?: boolean };
type Line = { words: Word[]; size: number; strike?: boolean };
const TopTitle: React.FC<{ lead?: string; lines: Line[]; photo?: { src: string; w: number; h: number; focusY?: number }; r: R; bg: "paper" | "halftone"; idx: number }> = ({ lead, lines, photo, r, bg, idx }) => {
  const f = useCurrentFrame();
  const { hero } = { hero: HERO[(React.useContext(PlanCtx) as any).hero] };
  let y = TOP_SAFE + 20;
  const els: React.ReactNode[] = [];
  if (photo) {
    // a taped print of the person named, landed by the first word
    els.push(
      <div key="photo" style={{ position: "absolute", left: M + 6, top: y, width: photo.w, height: photo.h, padding: 12, background: "#fff", borderRadius: 18, boxShadow: "0 14px 26px rgba(0,0,0,0.16)", rotate: "-2deg", ...cardIn(f, r.photo ?? 0) }}>
        <Img src={staticFile(photo.src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `50% ${(photo.focusY ?? 0.3) * 100}%`, borderRadius: 10, display: "block" }} />
        <Tape x={photo.w / 2 - 70} y={-24} r={-4} w={140} />
      </div>,
    );
    y += photo.h + 40;
  }
  if (lead) {
    const ls = fs("accent", 64);
    els.push(
      <div key="lead" style={{ position: "absolute", left: M, top: y, width: MEASURE, fontFamily: FONT.accent, fontSize: ls, lineHeight: 1.1, color: P.ink, ...textIn(f, r.lead) }}>
        {lead}
      </div>,
    );
    y += ls * 1.1 + 28;
  }
  lines.forEach((ln, li) => {
    const size = fs("display", ln.size);
    const top = y;
    y += ln.size * 0.77 + 8;
    const strikeAt = r[`lines.${li}.strike`];
    els.push(
      <div key={li} style={{ position: "absolute", left: M, top, width: MEASURE, fontFamily: FONT.display, fontSize: size, lineHeight: 0.86, textTransform: "uppercase", color: ln.strike ? P.inkSoft : P.ink, whiteSpace: "nowrap" }}>
        <span style={{ position: "relative", display: "inline-block" }}>
          {ln.words.map((w, wi) => {
            const at = r[`lines.${li}.w${wi}`];
            if (w.hero) {
              const sp = springIn(f, at);
              return (
                <span key={wi} style={{ display: "inline-block", opacity: Math.min(1, sp * 1.4), transform: `scale(${0.7 + 0.3 * sp})`, transformOrigin: "left bottom", marginRight: "0.16em" }}>
                  <Marker p={progress(f, at + 4, 10)} color={hero}>{w.t}</Marker>
                </span>
              );
            }
            return (
              <span key={wi} style={{ display: "inline-block", marginRight: "0.16em", ...textIn(f, at) }}>
                {w.t}
              </span>
            );
          })}
          {ln.strike && strikeAt !== undefined && (
            <Drawn d={`M -6 ${size * 0.42} Q ${MEASURE * 0.3} ${size * 0.36} ${MEASURE * 0.62} ${size * 0.46}`} p={progress(f, strikeAt, 10)} color={P.friction} width={12} w={MEASURE} h={size} />
          )}
        </span>
      </div>,
    );
  });
  return (
    <AbsoluteFill>
      <Backdrop kind={bg} id={`tt${idx}`} />
      {els}
    </AbsoluteFill>
  );
};

/* ---------- a card of rows: icon or tick + label, each on its word ---------- */
const ICONS: Record<string, string> = {
  home: "M10 46 L46 14 L82 46 M20 38 L20 82 L72 82 L72 38 M38 82 L38 58 L54 58 L54 82",
  leaf: "M46 84 L46 30 M46 50 C 24 46 16 30 20 14 C 38 16 48 30 46 50 M46 40 C 66 36 74 22 72 8 C 54 10 44 22 46 40",
  coin: "M46 10 A 36 36 0 1 0 46.1 10 M30 32 L62 32 M30 44 L62 44 M38 32 C 58 32 58 56 38 56 L58 78",
  user: "M46 14 A 16 16 0 1 0 46.1 14 M16 84 C 18 60 30 52 46 52 C 62 52 74 60 76 84",
  down: "M46 12 L46 76 M22 54 L46 80 L70 54",
  book: "M46 22 C 34 14 20 14 10 18 L10 78 C 20 74 34 74 46 82 C 58 74 72 74 82 78 L82 18 C 72 14 58 14 46 22 L46 82",
};
const TopRows: React.FC<{ title?: string; rows: { t: string; icon?: string; win?: boolean; k?: string }[]; r: R; bg: "paper" | "halftone"; idx: number }> = ({
  title,
  rows,
  r,
  bg,
  idx,
}) => {
  const f = useCurrentFrame();
  const hero = HERO[(React.useContext(PlanCtx) as any).hero];
  const titleH = title ? 120 : 0;
  const first = Math.min(...rows.map((_, i) => r[`rows.${i}`] ?? 999));
  const rowH = 140;
  const lastShown = rows.reduce((a, _, i) => (f >= (r[`rows.${i}`] ?? 1e9) - 2 ? i : a), -1);
  return (
    <AbsoluteFill>
      <Backdrop kind={bg} id={`tr${idx}`} />
      {title && (
        <div style={{ position: "absolute", left: M, top: TOP_SAFE + 10, fontFamily: FONT.display, fontSize: fs("display", 130), lineHeight: 0.9, textTransform: "uppercase", color: P.ink, ...textIn(f, r.title) }}>
          {title}
        </div>
      )}
      <div style={{ position: "absolute", left: M, top: TOP_SAFE + 20 + titleH, width: MEASURE, padding: "8px 36px", background: "#fff", borderRadius: 28, border: `3px solid ${P.ink}`, boxShadow: "0 10px 20px rgba(0,0,0,0.08)", ...cardIn(f, first) }}>
        {rows.map((row, i) => {
          const at = r[`rows.${i}`];
          const dim = lastShown > i ? 0.5 : 1;
          return (
            <div key={i} style={{ height: rowH, display: "flex", alignItems: "center", gap: 30, borderTop: i ? `2px solid ${P.line}` : undefined, opacity: dim, transition: "none" }}>
              <div style={{ width: 92, height: 92, flex: "none", position: "relative", ...shapeIn(f, at ?? 999) }}>
                {row.icon ? (
                  <Drawn d={ICONS[row.icon]} p={progress(f, (at ?? 999) + 2, 14)} color={P.ink} width={6} w={92} h={92} />
                ) : (
                  <Drawn d="M14 50 L38 74 L80 18" p={progress(f, (at ?? 999) + 2, 12)} color={row.win ? P.extended.green : P.ink} width={11} w={92} h={92} />
                )}
              </div>
              <div style={{ flex: 1, display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 20 }}>
                {row.k && <div style={{ fontFamily: FONT.label, fontSize: fs("label", 40), color: P.inkSoft, ...textIn(f, at) }}>{row.k}</div>}
                <div style={{ fontFamily: row.k ? FONT.display : FONT.body, fontWeight: row.k ? 400 : 700, fontSize: row.k ? fs("display", 74) : fs("body", 46), textTransform: row.k ? "uppercase" : "none", color: P.ink, lineHeight: 1.1, ...textIn(f, at) }}>
                  {row.win ? <Marker p={progress(f, (at ?? 0) + 8, 10)} color={hero}>{row.t}</Marker> : row.t}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- a news card: real outlet, real headline, the key phrase highlighted ---------- */
const TopNews: React.FC<{
  outlet: string;
  domain: string;
  date?: string;
  headline: string; // use [[...]] around the phrase to highlight
  extra?: { label: string; text: string };
  r: R;
  bg: "paper" | "halftone";
  idx: number;
}> = ({ outlet, domain, date, headline, extra, r, bg, idx }) => {
  const f = useCurrentFrame();
  const hero = HERO[(React.useContext(PlanCtx) as any).hero];
  const tokens: { t: string; hl: boolean }[] = [];
  headline.split(/(\[\[[^\]]+\]\])/).filter(Boolean).forEach((part) => {
    const hl = part.startsWith("[[");
    part.replace(/\[\[|\]\]/g, "").split(/(\s+)/).filter((s) => s.length).forEach((t) => tokens.push({ t, hl }));
  });
  const hlWords = tokens.filter((t) => t.hl && t.t.trim()).length;
  let hi = 0;
  const cardAt = r.card ?? 0;
  const headAt = r.headline ?? cardAt + 6;
  const hlAt = r.highlight ?? headAt + 20;
  return (
    <AbsoluteFill>
      <Backdrop kind={bg} id={`tn${idx}`} />
      <div style={{ position: "absolute", left: M - 6, top: TOP_SAFE + 10, width: MEASURE + 12, ...shapeIn(f, cardAt) }}>
        <div style={{ background: "#fff", borderRadius: 18, border: "2px solid rgba(31,35,40,0.14)", boxShadow: "0 16px 32px rgba(0,0,0,0.14)", padding: "30px 40px 34px", transform: "rotate(-0.8deg)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, borderBottom: `3px solid ${P.ink}`, paddingBottom: 16 }}>
            <div style={{ background: P.friction, color: "#fff", fontFamily: FONT.display, fontSize: 30, padding: "4px 14px", borderRadius: 6, letterSpacing: "0.04em" }}>NEWS</div>
            <div style={{ fontFamily: NEWS, fontWeight: 700, fontSize: 34, color: P.ink }}>{outlet}</div>
            {date && <div style={{ marginLeft: "auto", fontFamily: FONT.label, fontSize: 28, color: P.inkSoft }}>{date}</div>}
          </div>
          <div style={{ fontFamily: NEWS, fontWeight: 700, fontSize: 54, lineHeight: 1.22, color: P.ink, marginTop: 22, ...textIn(f, headAt) }}>
            {tokens.map((tk, i) => {
              if (!tk.hl || !tk.t.trim()) return <span key={i}>{tk.t}</span>;
              const k = hi++;
              const start = hlAt + (k * 14) / Math.max(1, hlWords);
              return (
                <span key={i} style={{ position: "relative", display: "inline" }}>
                  <span style={{ position: "absolute", left: -4, right: -4, top: "18%", bottom: "4%", background: hero, opacity: 0.85, borderRadius: 6, transform: `scaleX(${progress(f, start, 6)}) rotate(-0.6deg)`, transformOrigin: "left center" }} />
                  <span style={{ position: "relative" }}>{tk.t}</span>
                </span>
              );
            })}
          </div>
          <div style={{ marginTop: 22, fontFamily: FONT.label, fontSize: 30, color: P.inkSoft, ...textIn(f, headAt + 4) }}>Source: {domain}</div>
        </div>
        <Tape x={60} y={8} r={-30} />
        <Tape x={MEASURE - 50} y={8} r={28} />
      </div>
      {extra && (
        <div style={{ position: "absolute", left: M + 40, top: 700, width: MEASURE - 80, transform: "rotate(1.2deg)", ...shapeIn(f, r.extra ?? 999) }}>
          <div style={{ background: "#FFFDF6", border: `3px dashed ${P.ink}`, borderRadius: 14, padding: "16px 26px" }}>
            <div style={{ fontFamily: FONT.label, fontSize: 26, letterSpacing: "0.06em", textTransform: "uppercase", color: P.inkSoft }}>{extra.label}</div>
            <div style={{ fontFamily: NEWS, fontWeight: 700, fontSize: 34, lineHeight: 1.2, color: P.ink }}>{extra.text}</div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------- captions on the seam ---------- */
const SplitCaptions: React.FC<{ plan: SplitPlan }> = ({ plan }) => {
  const f = useCurrentFrame();
  const c = plan.captions.find((c) => f >= c.from && f < c.to);
  if (!c) return null;
  const p = progress(f - c.from, -1, 12);
  const hero = HERO[plan.hero];
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 60, right: 60, top: SEAM + 6, display: "flex", justifyContent: "center", transform: `translateY(-50%) translateY(${(1 - p) * 16}px)`, opacity: p }}>
        <div style={{ fontFamily: FONT.body, fontWeight: 700, fontSize: fs("body", 46), lineHeight: 1.25, padding: "12px 34px", borderRadius: 22, textAlign: "center", color: "#fff", background: "rgba(31,35,40,0.88)", boxShadow: "0 8px 20px rgba(0,0,0,0.25)" }}>
          {parseKey(c.text).map((pt, i) => (pt.key ? <span key={i} style={{ color: hero }}>{pt.t}</span> : <span key={i}>{pt.t}</span>))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
