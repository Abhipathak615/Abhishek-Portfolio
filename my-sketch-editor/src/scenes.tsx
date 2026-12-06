import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { measureText } from "@remotion/layout-utils";
import { Backdrop, tornTop } from "./Backdrop";
import { Footage, lockFor, usePlan } from "./Footage";
import { cardIn, Drawn, Marker, parseKey, progress, roughEllipse, shapeIn, springIn, Tape, textIn } from "./anim";
import { FONT, fs, GAP, HERO, M, MEASURE, P, S, TOP } from "./style";

export type Reveal = Record<string, number>;
type Common = { start: number; reveal: Reveal; bg: "paper" | "halftone"; idx: number };

// Display size that fits the measure (shrinks only).
const fitDisplay = (text: string, ref: number, measure = MEASURE) => {
  const size = fs("display", ref);
  try {
    const w = measureText({ text: text.toUpperCase(), fontFamily: FONT.display, fontSize: size, fontWeight: "400" }).width;
    return w > measure ? (size * measure) / w : size;
  } catch {
    return size;
  }
};

const Label: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    style={{
      fontFamily: FONT.label,
      fontSize: fs("label", 30),
      letterSpacing: "0.06em",
      textTransform: "uppercase",
      color: P.inkSoft,
      lineHeight: 1.2,
      ...style,
    }}
  >
    {children}
  </div>
);

/* ---------- title: lead-in + headline over the half band ---------- */
export const Title: React.FC<
  Common & { lead: string; lines: { t: string; hero?: boolean }[][]; sizes: number[] }
> = ({ start, reveal, lead, lines, sizes, bg, idx }) => {
  const f = useCurrentFrame();
  const { hero } = usePlan();
  const heroC = HERO[hero];
  let y = TOP;
  const leadSize = fs("accent", 64);
  const leadEl = (
    <div style={{ position: "absolute", left: M, top: y, width: MEASURE, fontFamily: FONT.accent, fontSize: leadSize, lineHeight: 1.2, color: P.ink, ...textIn(f, reveal.lead) }}>
      {lead}
    </div>
  );
  y += leadSize * 1.2 + GAP.eyebrow;
  const lineEls = lines.map((words, li) => {
    const size = fitDisplay(words.map((w) => w.t).join(" "), sizes[li]);
    const top = y;
    y += sizes[li] * 0.77 * (size / fs("display", sizes[li]));
    return (
      <div key={li} style={{ position: "absolute", left: M, top, width: MEASURE, fontFamily: FONT.display, fontSize: size, lineHeight: 0.86, textTransform: "uppercase", color: P.ink, whiteSpace: "nowrap" }}>
        {words.map((w, wi) => {
          const at = reveal[`lines.${li}.w${wi}`];
          if (w.hero) {
            const sp = springIn(f, at);
            return (
              <span key={wi} style={{ display: "inline-block", opacity: Math.min(1, sp * 1.4), transform: `scale(${0.7 + 0.3 * sp})`, transformOrigin: "left bottom", marginRight: "0.18em" }}>
                <Marker p={progress(f, at + 4, 10)} color={heroC}>{w.t}</Marker>
              </span>
            );
          }
          return (
            <span key={wi} style={{ display: "inline-block", marginRight: "0.18em", ...textIn(f, at) }}>
              {w.t}
            </span>
          );
        })}
      </div>
    );
  });
  return (
    <AbsoluteFill>
      <Backdrop kind={bg} id={`t${idx}`} />
      {leadEl}
      {lineEls}
      <HalfBand start={start} />
    </AbsoluteFill>
  );
};

const HalfBand: React.FC<{ start: number }> = ({ start }) => (
  <div style={{ position: "absolute", left: 0, top: 1000, width: 1080, height: 920, clipPath: tornTop(1080, 920), overflow: "hidden" }}>
    <Footage start={start} w={1080} h={920} eyeY={307} />
  </div>
);

/* ---------- talk ---------- */
export const Talk: React.FC<Common & { layout: "full" | "halfBand"; punches?: number[] }> = ({ start, punches }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Footage start={start} w={1080} h={1920} eyeY={usePlan().eyeTarget} punches={punches} />
  </AbsoluteFill>
);

/* ---------- list: one sign, its real symbol, its name, what it means ---------- */
export type Img = { src: string; w: number; h: number; focus?: [number, number]; zoom?: number; circle?: [number, number, number, number] };
export const List: React.FC<
  Common & {
    index: number;
    of: number;
    kind: string;
    name: string;
    image: Img;
    facts: { k: string; v: string; win?: boolean }[];
  }
> = ({ reveal, index, of, kind, name, image, facts, bg, idx }) => {
  const f = useCurrentFrame();
  const { hero } = usePlan();
  const heroC = HERO[hero];
  const imgTop = 300;
  const imgH = 430;
  const nameTop = imgTop + imgH + 44;
  const nameSize = fitDisplay(name, 170);
  const factsTop = nameTop + 170 * 0.77 + 56;
  const imgAt = reveal.image ?? 0;
  const [cx, cy, rx, ry] = image.circle ?? [MEASURE / 2, imgH / 2, 250, 170];
  const firstFact = Math.min(...facts.map((_, i) => reveal[`facts.${i}`] ?? 999));
  return (
    <AbsoluteFill>
      <Backdrop kind={bg} id={`l${idx}`} />
      <Label style={{ position: "absolute", left: M, top: TOP }}>
        {kind} {index} of {of}
      </Label>
      {/* the real symbol, taped to the page */}
      <div style={{ position: "absolute", left: M, top: imgTop, width: MEASURE, height: imgH, ...shapeIn(f, imgAt) }}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: 14, borderRadius: 18, boxShadow: "0 10px 20px rgba(0,0,0,0.10)", transform: "rotate(-0.8deg)" }}>
          <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 8, background: "#111" }}>
            <SymbolImg img={image} w={MEASURE - 28} h={imgH - 28} />
          </div>
        </div>
        <Drawn d={roughEllipse(cx, cy, rx, ry, idx + 3)} p={progress(f, imgAt + 10, 16)} color={heroC} width={9} w={MEASURE} h={imgH} />
        <Tape x={40} y={6} r={-32} />
        <Tape x={MEASURE - 40} y={6} r={30} />
      </div>
      <div style={{ position: "absolute", left: M, top: nameTop, width: MEASURE, fontFamily: FONT.display, fontSize: nameSize, lineHeight: 0.9, textTransform: "uppercase", color: P.ink, whiteSpace: "nowrap", ...textIn(f, reveal.name) }}>
        {name}
      </div>
      {facts.length > 0 && (
        <div style={{ position: "absolute", left: M, top: factsTop, width: MEASURE, padding: "0 36px", background: S.cards.light.fill, borderRadius: S.cards.light.radius, boxShadow: "0 10px 20px rgba(0,0,0,0.08)", border: `3px solid ${P.ink}`, ...cardIn(f, firstFact) }}>
          {facts.map((fa, i) => {
            const at = reveal[`facts.${i}`];
            return (
              <div key={i} style={{ height: 140, display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: i ? `2px solid ${P.line}` : undefined }}>
                <div style={{ fontFamily: FONT.label, fontSize: fs("label", 48), color: P.ink, ...textIn(f, at) }}>{fa.k}</div>
                <div style={{ fontFamily: FONT.display, fontSize: fs("display", 80), textTransform: "uppercase", color: P.ink, ...textIn(f, at === undefined ? undefined : at + 3) }}>
                  {fa.win ? <Marker p={progress(f, (at ?? 0) + 8, 10)} color={heroC}>{fa.v}</Marker> : fa.v}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </AbsoluteFill>
  );
};

const SymbolImg: React.FC<{ img: Img; w: number; h: number }> = ({ img, w, h }) => {
  // focus: the point in source px to centre; zoom: on top of cover.
  const k = Math.max(w / img.w, h / img.h) * (img.zoom ?? 1);
  const [fx, fy] = img.focus ?? [img.w / 2, img.h / 2];
  return (
    <Img
      src={staticFile(img.src)}
      style={{ position: "absolute", width: img.w * k, height: img.h * k, left: w / 2 - fx * k, top: h / 2 - fy * k, maxWidth: "none" }}
    />
  );
};

/* ---------- doodle: presenter + a note taped above the head ---------- */
export const Doodle: React.FC<Common & { note: string; side?: "left" | "right"; from?: number; punches?: number[] }> = ({
  start,
  note,
  side = "right",
  from = 4,
}) => {
  const f = useCurrentFrame();
  const c = usePlan();
  const heroC = HERO[c.hero];
  const L = lockFor(c, start + f, 1080, 1920, c.eyeTarget);
  const headTop = L.fy - L.fh * 0.75;
  const noteW = Math.min(600, 120 + note.replace(/\*/g, "").length * 34);
  const noteX = side === "right" ? 1080 - M - noteW : M;
  const noteY = Math.max(TOP, headTop - 300);
  const pNote = progress(f, from - 2, 12);
  const parts = parseKey(note);
  // arrow from the note to the side of the head
  const ax0 = side === "right" ? noteX + 90 : noteX + noteW - 90;
  const ay0 = noteY + 150;
  const ax1 = L.fx + (side === "right" ? 1 : -1) * L.fh * 0.6;
  const ay1 = L.fy + L.fh * 0.05;
  const mx = (ax0 + ax1) / 2 + (side === "right" ? 60 : -60);
  const arrow = `M${ax0},${ay0} Q${mx},${(ay0 + ay1) / 2 - 20} ${ax1},${ay1}`;
  const ang = Math.atan2(ay1 - (ay0 + ay1) / 2 + 20, ax1 - mx);
  const head = `M${ax1 - 34 * Math.cos(ang - 0.5)},${ay1 - 34 * Math.sin(ang - 0.5)} L${ax1},${ay1} L${ax1 - 34 * Math.cos(ang + 0.5)},${ay1 - 34 * Math.sin(ang + 0.5)}`;
  const pArrow = progress(f, from + 12, 12);
  // three strokes by the other ear
  const ex = L.fx + (side === "right" ? -1 : 1) * L.fh * 0.6;
  const ey = L.fy - L.fh * 0.1;
  const dir = side === "right" ? -1 : 1;
  const strokes = [-0.5, 0, 0.5].map((a, i) => {
    const r0 = 30;
    const r1 = 78;
    const t = a + (dir < 0 ? Math.PI : 0);
    return `M${ex + Math.cos(t) * r0},${ey + Math.sin(t) * r0 * 1.2 - i} L${ex + Math.cos(t) * r1},${ey + Math.sin(t) * r1 * 1.2}`;
  });
  const pStrokes = progress(f, from + 20, 10);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Footage start={start} w={1080} h={1920} eyeY={c.eyeTarget} />
      <div style={{ position: "absolute", left: noteX, top: noteY, width: noteW, ...shapeIn(f, from), transform: `${shapeIn(f, from).transform} rotate(${side === "right" ? 2.5 : -2.5}deg)` }}>
        <div style={{ background: "#FFFDF6", borderRadius: 10, padding: "30px 34px 34px", boxShadow: "0 12px 26px rgba(0,0,0,0.28)" }}>
          <div style={{ fontFamily: FONT.body, fontWeight: 700, fontSize: fs("body", 56), lineHeight: 1.25, color: P.ink, whiteSpace: "nowrap" }}>
            {parts.map((p, i) =>
              p.key ? (
                <Marker key={i} p={progress(f, from + 6, 10) * pNote} color={heroC}>{p.t}</Marker>
              ) : (
                <span key={i}>{p.t}</span>
              ),
            )}
          </div>
        </div>
        <Tape x={noteW / 2} y={0} r={-4} w={150} />
      </div>
      <Drawn d={arrow} p={pArrow} color="#FFFFFF" width={9} w={1080} h={1920} style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.45))" }} />
      <Drawn d={head} p={progress(f, from + 22, 6)} color="#FFFFFF" width={9} w={1080} h={1920} style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.45))" }} />
      {strokes.map((d, i) => (
        <Drawn key={i} d={d} p={pStrokes} color={heroC} width={9} w={1080} h={1920} style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.4))" }} />
      ))}
    </AbsoluteFill>
  );
};

/* ---------- broll: the creator's own clip, taped to the page ---------- */
export const Broll: React.FC<Common & { src: string; clipFrom: number; crop: [number, number, number]; srcW: number; srcH: number }> = ({
  src,
  clipFrom,
  crop,
  srcW,
  srcH,
  bg,
  idx,
}) => {
  const f = useCurrentFrame();
  const tw = MEASURE;
  const th = 760;
  const [cx, cy, cw] = crop; // centre + width of the region to show, in source px
  const k = tw / cw;
  return (
    <AbsoluteFill>
      <Backdrop kind={bg} id={`b${idx}`} />
      <div style={{ position: "absolute", left: M, top: 330, width: tw, height: th, ...shapeIn(f, 0) }}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: 14, borderRadius: 18, boxShadow: "0 10px 20px rgba(0,0,0,0.10)", transform: "rotate(0.8deg)" }}>
          <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 8, background: "#000" }}>
            <OffthreadVideo
              src={staticFile(src)}
              muted
              trimBefore={clipFrom}
              style={{ position: "absolute", width: srcW * k, height: srcH * k, left: (tw - 28) / 2 - cx * k, top: (th - 28) / 2 - cy * k, maxWidth: "none" }}
            />
          </div>
        </div>
        <Tape x={tw / 2} y={4} r={-3} w={170} />
      </div>
    </AbsoluteFill>
  );
};
