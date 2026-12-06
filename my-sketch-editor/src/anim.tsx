import React from "react";
import { interpolate, spring } from "remotion";
import { ARRIVE, INOUT, P, SPRING } from "./style";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Text: lands on its word (starts 2 frames early), rises 14 px, 5 px blur to sharp, 16 frames, eased in and out.
export const textIn = (f: number, at: number | undefined): React.CSSProperties => {
  if (at === undefined) return { opacity: 0 };
  const p = interpolate(f, [at - 2, at + 14], [0, 1], { ...clamp, easing: INOUT });
  return {
    opacity: p,
    transform: `translateY(${(1 - p) * 14}px)`,
    filter: p < 1 ? `blur(${(1 - p) * 5}px)` : undefined,
  };
};

// Containers: whole shape, rises 26 px, scale .94 -> 1, 22 frames, landed by `by`.
export const cardIn = (f: number, by: number): React.CSSProperties => {
  const p = interpolate(f, [by - 22, by], [0, 1], { ...clamp, easing: INOUT });
  return { opacity: p, transform: `translateY(${(1 - p) * 26}px) scale(${0.94 + 0.06 * p})` };
};

// Shapes / values that are the spoken thing: arrive on the pack curve over 14 frames, rising 28 px.
export const shapeIn = (f: number, at: number): React.CSSProperties => {
  const p = interpolate(f, [at - 2, at + 12], [0, 1], { ...clamp, easing: ARRIVE });
  return { opacity: p, transform: `translateY(${(1 - p) * 28}px) scale(${0.96 + 0.04 * p})` };
};

export const progress = (f: number, at: number, dur: number) =>
  interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: ARRIVE });

export const springIn = (f: number, at: number) =>
  f < at - 2 ? 0 : spring({ frame: f - at + 2, fps: 30, config: SPRING });

// Seeded noise for hand-drawn wobble.
export const rand = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// A rough ellipse that overshoots its start, like a pen loop.
export const roughEllipse = (cx: number, cy: number, rx: number, ry: number, seed = 1, wob = 1.6) => {
  const pts: string[] = [];
  const n = 48;
  const start = -Math.PI * 0.6;
  for (let i = 0; i <= n; i++) {
    const t = start + (i / n) * (Math.PI * 2 + 0.45);
    const k = 1 + (i / n) * 0.06; // second pass a little wider
    const j = (rand(seed + i) - 0.5) * 2 * wob * 2;
    pts.push(`${(cx + Math.cos(t) * (rx * k + j)).toFixed(1)},${(cy + Math.sin(t) * (ry * k + j)).toFixed(1)}`);
  }
  return "M" + pts.join(" L");
};

export const Drawn: React.FC<{
  d: string;
  p: number;
  color?: string;
  width?: number;
  w: number;
  h: number;
  style?: React.CSSProperties;
}> = ({ d, p, color = P.ink, width = 7, w, h, style }) => (
  <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...style }}>
    <path
      d={d}
      pathLength={1}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={1}
      strokeDashoffset={1 - p}
      opacity={p > 0 ? 1 : 0}
    />
  </svg>
);

// Marker highlight behind a word; sweeps left -> right.
export const Marker: React.FC<{ p: number; color: string; children: React.ReactNode }> = ({ p, color, children }) => (
  <span style={{ position: "relative", display: "inline-block", padding: "0 0.12em" }}>
    <span
      style={{
        position: "absolute",
        left: "-0.04em",
        right: "-0.04em",
        top: "28%",
        bottom: "2%",
        background: color,
        borderRadius: "0.18em 0.32em 0.22em 0.4em",
        transform: `rotate(-1.4deg) scaleX(${p})`,
        transformOrigin: "left center",
        opacity: 0.92,
      }}
    />
    <span style={{ position: "relative" }}>{children}</span>
  </span>
);

export const Tape: React.FC<{ x: number; y: number; r: number; w?: number }> = ({ x, y, r, w = 130 }) => (
  <div
    style={{
      position: "absolute",
      left: x - w / 2,
      top: y - 19,
      width: w,
      height: 38,
      background: "rgba(236,226,196,0.82)",
      transform: `rotate(${r}deg)`,
      boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
      borderLeft: "2px dashed rgba(255,255,255,0.5)",
      borderRight: "2px dashed rgba(255,255,255,0.5)",
    }}
  />
);

// "*word*" -> parts
export const parseKey = (t: string) =>
  t.split(/(\*[^*]+\*)/).filter(Boolean).map((s) => (s.startsWith("*") ? { t: s.slice(1, -1), key: true } : { t: s, key: false }));
