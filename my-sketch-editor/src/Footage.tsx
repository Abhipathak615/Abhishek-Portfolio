import React, { createContext, useContext } from "react";
import { interpolate, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { ARRIVE, S } from "./style";

export type Track = { fps: number; x: number[]; y: number[]; h: number[] };
export type Ctx = {
  video: string;
  from: number; // edit frame the reel starts on
  track: Track;
  scale: number; // x cover
  eyeTarget: number;
  hero: string;
  srcW?: number;
  srcH?: number;
};
export const PlanCtx = createContext<Ctx | null>(null);
export const usePlan = () => useContext(PlanCtx)!;

const sample = (a: number[], i: number) => {
  const i0 = Math.max(0, Math.min(a.length - 1, Math.floor(i)));
  const i1 = Math.min(a.length - 1, i0 + 1);
  const t = i - Math.floor(i);
  return a[i0] + (a[i1] - a[i0]) * t;
};

// Where the face is at a reel frame, in source pixels.
export const faceAt = (c: Ctx, reelFrame: number) => {
  const i = ((reelFrame + c.from) / 30) * c.track.fps;
  return { x: sample(c.track.x, i), y: sample(c.track.y, i), h: sample(c.track.h, i) };
};

// Face-locked framing for a box (w x h) on screen.
export const lockFor = (c: Ctx, reelFrame: number, w: number, h: number, eyeY: number) => {
  const srcW = c.srcW ?? 1080;
  const srcH = c.srcH ?? 1920;
  const cover = Math.max(w / srcW, h / srcH);
  const s = cover * c.scale;
  const face = faceAt(c, reelFrame);
  const tx = Math.min(0, Math.max(w - srcW * s, w / 2 - face.x * s));
  const ty = Math.min(0, Math.max(h - srcH * s, eyeY - face.y * s));
  return { s, tx, ty, fx: face.x * s + tx, fy: face.y * s + ty, fh: face.h * s };
};

// Punch state from a toggle list: in at punches[0], out at [1], in at [2]...
export const punchAmount = (f: number, punches: number[] = []) => {
  const amt = S.motion.punch.amount;
  const n = S.motion.punch.frames;
  let level = 0;
  punches.forEach((p, i) => {
    const target = i % 2 === 0 ? 1 : 0;
    if (f >= p) level = interpolate(f, [p, p + n], [1 - target, target], { extrapolateRight: "clamp", easing: ARRIVE });
  });
  return 1 + amt * level;
};

export const Footage: React.FC<{
  start: number; // reel frame this sequence starts on
  w: number;
  h: number;
  eyeY: number;
  punches?: number[];
}> = ({ start, w, h, eyeY, punches }) => {
  const c = usePlan();
  const f = useCurrentFrame();
  const L = lockFor(c, start + f, w, h, eyeY);
  const k = punchAmount(f, punches);
  // punch about the point midway between eyes and chin
  const ox = L.fx;
  const oy = L.fy + L.fh * 0.3;
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${k})`, transformOrigin: `${ox}px ${oy}px` }}>
        <OffthreadVideo
          src={staticFile(c.video)}
          muted
          trimBefore={start + c.from}
          style={{ position: "absolute", left: L.tx, top: L.ty, width: (c.srcW ?? 1080) * L.s, height: (c.srcH ?? 1920) * L.s, maxWidth: "none" }}
        />
      </div>
    </div>
  );
};
