import React from "react";
import { AbsoluteFill } from "remotion";
import { P, S } from "./style";

const ground = (theme: "light" | "dark") => (theme === "light" ? S.grounds.light.colour : S.grounds.dark.colour);
const ink = (theme: "light" | "dark") => (theme === "light" ? P.ink : P.text);

export const Backdrop: React.FC<{ kind: "paper" | "halftone"; theme?: "light" | "dark"; id: string }> = ({
  kind,
  theme = "light",
  id,
}) => {
  const paper = S.backdrops[0];
  const half = S.backdrops[1];
  return (
    <AbsoluteFill style={{ background: ground(theme) }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern id={`g${id}`} width={paper.size} height={paper.size} patternUnits="userSpaceOnUse">
            <path d={`M ${paper.size} 0 L 0 0 0 ${paper.size}`} fill="none" stroke={ink(theme)} strokeWidth={1.5} />
          </pattern>
          <pattern id={`d${id}`} width={half.size} height={half.size} patternUnits="userSpaceOnUse">
            <circle cx={half.size / 2} cy={half.size / 2} r={half.size * 0.22} fill={ink(theme)} />
          </pattern>
          <radialGradient id={`r${id}`} cx="100%" cy="0%" r="75%">
            <stop offset="0" stopColor="#fff" stopOpacity={1} />
            <stop offset="1" stopColor="#fff" stopOpacity={0} />
          </radialGradient>
          <mask id={`m${id}`}>
            <rect width={1080} height={1920} fill={`url(#r${id})`} />
          </mask>
          <filter id={`n${id}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={4} />
            <feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.09  0 0 0 0 0.07  0 0 0 0.16 0" />
          </filter>
        </defs>
        {kind === "paper" ? (
          <>
            <rect width={1080} height={1920} fill={`url(#g${id})`} opacity={paper.alpha} />
            <rect width={1080} height={1920} filter={`url(#n${id})`} opacity={paper.grain} />
          </>
        ) : (
          <rect width={1080} height={1920} fill={`url(#d${id})`} opacity={half.alpha} mask={`url(#m${id})`} />
        )}
      </svg>
    </AbsoluteFill>
  );
};

// Jagged torn-paper top edge, as a clip-path polygon for a band starting at y=0 of its box.
export const tornTop = (w: number, h: number, seed = 3) => {
  const pts: string[] = [];
  for (let x = 0; x <= w; x += 22) {
    const r = Math.sin((x + seed * 13) * 12.9898) * 43758.5453;
    const j = (r - Math.floor(r)) * 16;
    pts.push(`${x}px ${j.toFixed(1)}px`);
  }
  pts.push(`${w}px ${h}px`, `0px ${h}px`);
  return `polygon(${pts.join(",")})`;
};
