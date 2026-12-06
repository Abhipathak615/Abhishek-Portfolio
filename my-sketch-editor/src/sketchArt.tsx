import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { INOUT, P } from "./style";
import { cardIn, Tape, textIn } from "./anim";
import { Backdrop } from "./Backdrop";
import { FONT, fs, M } from "./style";

// Hand-drawn illustrations, each in a 300 x 300 box. A stroke draws on like a pen;
// its fill (if any) washes in after the outline, like marker colouring.
type Stroke = { d: string; fill?: string; c?: string; w?: number; dash?: boolean };

const INK = P.ink;
const SKIN = "#F2C9A0";
const RED = P.friction;
const LG = "#CDEFD6"; // light green wash
const GR = "#2E9E57";

const coin = (cx: number, cy: number, r: number): Stroke[] => [
  { d: `M${cx} ${cy - r} A${r} ${r} 0 1 0 ${cx + 0.1} ${cy - r}`, fill: P.win },
  { d: `M${cx - r * 0.42} ${cy - r * 0.42} L${cx + r * 0.42} ${cy - r * 0.42} M${cx - r * 0.42} ${cy - r * 0.12} L${cx + r * 0.42} ${cy - r * 0.12} M${cx - r * 0.25} ${cy - r * 0.42} C ${cx + r * 0.45} ${cy - r * 0.42} ${cx + r * 0.45} ${cy + r * 0.2} ${cx - r * 0.25} ${cy + r * 0.2} L${cx + r * 0.35} ${cy + r * 0.6}`, w: 5 },
];

export const ART: Record<string, Stroke[]> = {
  // a father in a turban, his hut behind him
  father: [
    { d: "M10 292 C 100 286 200 296 290 290", w: 5 },
    { d: "M190 196 L240 150 L290 196 Z", fill: "#C98B4A" },
    { d: "M198 196 L198 286 L282 286 L282 196", fill: "#F3E3C3" },
    { d: "M230 286 L230 248 L252 248 L252 286" },
    { d: "M206 186 L226 168 M222 190 L246 166 M246 190 L268 170", w: 4 },
    { d: "M56 292 L60 196 C 64 168 84 152 112 148 C 140 152 160 168 164 196 L168 292 Z", fill: "#FFFFFF" },
    { d: "M100 150 L112 172 L124 150", w: 5 },
    { d: "M60 200 L44 266 M164 200 L180 266" },
    { d: "M112 64 A40 40 0 1 0 112.1 64", fill: SKIN },
    { d: "M70 96 C 66 52 158 50 154 96 C 140 82 84 82 70 96 Z", fill: P.extended.orange },
    { d: "M76 76 C 100 64 128 64 150 78", w: 4 },
    { d: "M98 102 L98 105 M126 102 L126 105", w: 7 },
    { d: "M92 124 C 102 116 108 120 112 124 C 116 120 122 116 132 124", w: 6 },
  ],
  // a field with crops, the sun and a coin: what the farm earns
  field: [
    { d: "M248 30 A30 30 0 1 0 248.1 30", fill: P.win },
    { d: "M248 14 L248 2 M280 60 L292 60 M272 36 L282 26 M272 84 L282 94 M206 36 L196 26", w: 5 },
    { d: "M8 200 C 80 176 200 180 292 200 L292 292 L8 292 Z", fill: LG },
    { d: "M30 292 L118 204 M100 292 L140 204 M170 292 L164 204 M240 292 L190 204", w: 4, c: GR },
    ...[50, 104, 158, 212].map((x) => ({ d: `M${x} 214 L${x} 126 M${x} 176 L${x - 16} 160 M${x} 176 L${x + 16} 160 M${x} 152 L${x - 14} 136 M${x} 152 L${x + 14} 136 M${x} 128 L${x} 112`, c: GR, w: 6 })),
    ...coin(100, 60, 30),
  ],
  // a rented room in the city, and the rent money
  room: [
    { d: "M40 292 L40 120 L260 120 L260 292", fill: "#E8EEF6" },
    { d: "M28 120 L272 120 L272 98 L28 98 Z", fill: "#9AA8B8" },
    { d: "M70 146 h50 v42 h-50 Z M180 146 h50 v42 h-50 Z M70 214 h50 v42 h-50 Z", fill: "#FFFFFF", w: 5 },
    { d: "M95 146 L95 188 M205 146 L205 188 M95 214 L95 256", w: 4 },
    { d: "M178 292 L178 218 L232 218 L232 292", fill: "#C98B4A" },
    { d: "M220 256 L220 258", w: 8 },
    { d: "M84 14 L208 6 L214 72 L90 80 Z", fill: LG },
    { d: "M150 26 A16 16 0 1 0 150.1 26 M142 34 L158 34 M142 40 L158 40 M146 34 C 158 34 158 48 146 48 L156 56", w: 4, c: GR },
  ],
  // a mother in a saree, bindi and bun
  mother: [
    { d: "M150 30 A20 20 0 1 0 150.1 30", fill: INK },
    { d: "M150 60 A40 40 0 1 0 150.1 60", fill: SKIN },
    { d: "M110 98 C 104 52 196 52 190 98 C 178 74 122 74 110 98 Z", fill: INK },
    { d: "M150 82 A4 4 0 1 0 150.1 82", fill: RED, c: RED },
    { d: "M136 100 L136 103 M164 100 L164 103", w: 7 },
    { d: "M138 118 C 145 125 155 125 162 118", w: 5 },
    { d: "M96 292 C 98 214 112 160 150 142 C 188 160 202 214 204 292 Z", fill: "#FFD3E6" },
    { d: "M114 154 C 140 196 176 236 204 252 L204 226 C 180 210 150 180 132 148 Z", fill: P.extended.pink },
    { d: "M96 292 L204 292", w: 5 },
  ],
  // a rupee note being cut with scissors, and a red arrow down: spending cut
  cut: [
    { d: "M24 128 L276 128 L276 240 L24 240 Z", fill: LG },
    { d: "M200 166 A20 20 0 1 0 200.1 166 M190 176 L210 176 M190 184 L210 184 M196 176 C 212 176 212 194 196 194 L208 204", w: 4, c: GR },
    { d: "M50 150 L100 150 M50 218 L100 218", w: 4, c: GR },
    { d: "M150 112 L150 256", c: RED, w: 5, dash: true },
    { d: "M130 40 A16 16 0 1 0 130.1 40 M170 40 A16 16 0 1 0 170.1 40", fill: "#FFFFFF" },
    { d: "M140 70 L168 122 M160 70 L132 122", w: 7 },
    { d: "M60 262 L60 292 M44 278 L60 294 L76 278", c: RED, w: 6 },
    { d: "M240 262 L240 292 M224 278 L240 294 L256 278", c: RED, w: 6 },
  ],
  // a stack of books with an open one on top
  books: [
    { d: "M48 292 h208 v-38 h-208 Z", fill: P.extended.blue },
    { d: "M62 254 h188 v-38 h-188 Z", fill: P.extended.orange },
    { d: "M42 216 h200 v-38 h-200 Z", fill: P.extended.green },
    { d: "M66 254 L66 292 M80 216 L80 254 M220 178 L220 216", w: 4 },
    { d: "M150 160 C 120 142 90 142 64 152 L64 96 C 90 86 120 88 150 108 C 180 88 210 86 236 96 L236 152 C 210 142 180 142 150 160 Z", fill: "#FFFFFF" },
    { d: "M150 108 L150 160 M84 108 C 100 104 116 106 132 114 M84 124 C 100 120 116 122 132 130 M168 114 C 184 106 200 104 216 108 M168 130 C 184 122 200 120 216 124", w: 4 },
    { d: "M150 64 L150 44 M112 74 L100 58 M188 74 L200 58", c: P.win, w: 6 },
  ],
};

export const Art: React.FC<{ name: string; at: number; size: number }> = ({ name, at, size }) => {
  const f = useCurrentFrame();
  const strokes = ART[name] ?? [];
  const n = strokes.length;
  const span = 20; // the whole drawing takes ~20 + 12 frames
  return (
    <svg width={size} height={size} viewBox="0 0 300 300" style={{ overflow: "visible" }}>
      {strokes.map((s, j) => {
        const st = at - 2 + (j * span) / Math.max(1, n - 1);
        const p = interpolate(f, [st, st + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: INOUT });
        const fp = interpolate(f, [st + 8, st + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <g key={j}>
            {s.fill && <path d={s.d} fill={s.fill} opacity={fp} stroke="none" />}
            <path
              d={s.d}
              pathLength={1}
              fill="none"
              stroke={s.c ?? INK}
              strokeWidth={s.w ?? 6}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={s.dash ? (p >= 1 ? "0.03 0.025" : 1) : 1}
              strokeDashoffset={s.dash && p >= 1 ? 0 : 1 - p}
              opacity={p > 0 ? 1 : 0}
            />
          </g>
        );
      })}
    </svg>
  );
};

/* ---------- the top half: up to three taped sketch cards, each drawn on its word ---------- */
export const TopSketch: React.FC<{
  items: { art: string; label: string }[];
  arrows?: { from: number; to: number }[];
  r: Record<string, number>;
  bg: "paper" | "halftone";
  idx: number;
}> = ({ items, arrows = [], r, bg, idx }) => {
  const f = useCurrentFrame();
  const W = 280;
  const gap = (1080 - 2 * M - items.length * W) / Math.max(1, items.length - 1);
  const top = 350;
  const H = 400;
  const tilt = [-2.2, 1.6, -1.2];
  const xs = items.map((_, i) => M + i * (W + gap));
  const lastShown = items.reduce((a, _, i) => (f >= (r[`items.${i}`] ?? 1e9) - 2 ? i : a), -1);
  return (
    <>
      <Backdrop kind={bg} id={`ts${idx}`} />
      {items.map((it, i) => {
        const at = r[`items.${i}`] ?? 999;
        // earlier cards step back to 50% as the next one lands (18-frame crossfade)
        const nextAt = r[`items.${i + 1}`];
        const dim = nextAt !== undefined && i < lastShown ? interpolate(f, [nextAt - 2, nextAt + 16], [1, 0.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
        return (
          <div key={i} style={{ position: "absolute", left: xs[i], top, width: W, height: H, opacity: dim }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "#fff",
                borderRadius: 26,
                border: `3px solid ${P.ink}`,
                boxShadow: "0 12px 22px rgba(0,0,0,0.10)",
                rotate: `${tilt[i % 3]}deg`,
                ...cardIn(f, at),
              }}
            >
              <div style={{ position: "absolute", left: 10, top: 14 }}>
                <Art name={it.art} at={at} size={W - 20} />
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 12,
                  right: 12,
                  top: W - 2,
                  bottom: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  fontFamily: FONT.body,
                  fontWeight: 700,
                  fontSize: fs("body", 34),
                  lineHeight: 1.05,
                  color: P.ink,
                  ...textIn(f, at),
                }}
              >
                {it.label}
              </div>
              <Tape x={W / 2 - 60} y={-22} r={tilt[i % 3] * 2} w={120} />
            </div>
          </div>
        );
      })}
      {arrows.map((a, k) => {
        const at = r[`items.${a.to}`] ?? 999;
        const x1 = xs[a.from] + W * 0.62;
        const x2 = xs[a.to] + W * 0.38;
        const y = top - 18;
        const mx = (x1 + x2) / 2;
        const d = `M${x1} ${y} Q ${mx} ${y - 70} ${x2} ${y - 4}`;
        const head = `M${x2 - 26} ${y - 22} L${x2} ${y - 4} L${x2 - 30} ${y + 6}`;
        const p = interpolate(f, [at - 6, at + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: INOUT });
        const ph = interpolate(f, [at + 6, at + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <svg key={k} width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <path d={d} pathLength={1} fill="none" stroke={P.ink} strokeWidth={6} strokeLinecap="round" strokeDasharray={1} strokeDashoffset={1 - p} opacity={p > 0 ? 1 : 0} />
            <path d={head} pathLength={1} fill="none" stroke={P.ink} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} strokeDashoffset={1 - ph} opacity={ph > 0 ? 1 : 0} />
          </svg>
        );
      })}
    </>
  );
};
