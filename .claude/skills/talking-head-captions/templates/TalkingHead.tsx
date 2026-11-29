// Remotion composition template for the Talking-Head Caption FX style.
// 1080x1920 @ 30fps. Props: words (tagged), shots, src video, matte video (alpha).
import React from 'react';
import {
  AbsoluteFill, OffthreadVideo, Sequence, interpolate, spring,
  useCurrentFrame, useVideoConfig, Easing, staticFile,
} from 'remotion';

export type Role = 'body' | 'hero' | 'pill' | 'ui' | 'broll' | 'icon';
export type Word = {
  text: string; start: number; end: number; role: Role;
  leadIn?: string;            // small word above hero ("Most", "When I")
  kicker?: string;            // small word under hero ("of care")
  heroStyle?: 'blurSlide' | 'pop' | 'fadeGlow';
  color?: string;             // CSS colour or gradient
  font?: 'sans' | 'serif' | 'rounded';
  holdUntil?: number;         // seconds; default start+2
};
export type Shot = { start: number; end: number; punch?: number; flash?: boolean; whip?: boolean };
export type Props = { src: string; matte?: string; words: Word[]; shots: Shot[] };

const FONTS = {
  sans: '"Poppins", "Montserrat", sans-serif',
  serif: '"Playfair Display", "DM Serif Display", serif',
  rounded: '"Fredoka", "Nunito", sans-serif',
};
const easeOutExpo = Easing.bezier(0.16, 1, 0.3, 1);

/* ---------- camera: slow push-in per shot + punch-in ---------- */
const useCamera = (shots: Shot[]) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const s = shots.find((x) => t >= x.start && t < x.end) ?? shots[shots.length - 1];
  const p = (t - s.start) / Math.max(0.01, s.end - s.start);
  const push = interpolate(p, [0, 1], [1, 1.08], { easing: Easing.inOut(Easing.sin) });
  const scale = (s.punch ?? 1) * push;
  // whip: zoom-blur on last 2 frames of outgoing + first 3 of incoming
  const fIn = f - Math.round(s.start * fps); const fOut = Math.round(s.end * fps) - f;
  let blur = 0, extra = 1;
  if (s.whip && fIn < 4) { blur = interpolate(fIn, [0, 3], [30, 0]); extra = interpolate(fIn, [0, 3], [1.3, 1]); }
  const next = shots[shots.indexOf(s) + 1];
  if (next?.whip && fOut <= 2) { blur = interpolate(fOut, [2, 0], [0, 30]); extra = interpolate(fOut, [2, 0], [1, 1.3]); }
  const flash = s.flash ? interpolate(fIn, [0, 1, 4], [0.75, 0.6, 0], { extrapolateRight: 'clamp' }) : 0;
  const shakeX = Math.sin(f * 0.11) * 2; const shakeY = Math.cos(f * 0.07) * 2;
  return { transform: `translate(${shakeX}px,${shakeY}px) scale(${scale * extra})`, blur, flash };
};

const CameraLayer: React.FC<{ cam: ReturnType<typeof useCamera>; children: React.ReactNode }> = ({ cam, children }) => (
  <AbsoluteFill style={{ transform: cam.transform, transformOrigin: '50% 32%', filter: cam.blur ? `blur(${cam.blur}px)` : undefined }}>
    {children}
  </AbsoluteFill>
);

/* ---------- hero word (behind head) ---------- */
const Hero: React.FC<{ w: Word }> = ({ w }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const dur = Math.round(((w.holdUntil ?? w.start + 2) - w.start) * fps);
  const style = w.heroStyle ?? 'blurSlide';
  let o = 1, blur = 0, x = 0, y = 0, sc = 1, glow = 0;
  if (style === 'blurSlide') {
    const p = interpolate(f, [0, 9], [0, 1], { extrapolateRight: 'clamp', easing: easeOutExpo });
    o = p; blur = (1 - p) * 18; x = (1 - p) * 60;
  } else if (style === 'pop') {
    const s = spring({ frame: f, fps, config: { damping: 14, stiffness: 220 } });
    o = Math.min(1, f / 3); sc = interpolate(s, [0, 1], [1.15, 1]); blur = (1 - s) * 10;
  } else {
    const p = interpolate(f, [0, 7], [0, 1], { extrapolateRight: 'clamp' });
    o = p; y = (1 - p) * 20; glow = interpolate(f, [0, 10, 30], [0, 1, 0.7], { extrapolateRight: 'clamp' });
  }
  const outP = interpolate(f, [dur - 6, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  o *= outP; blur += (1 - outP) * 12; y -= (1 - outP) * 15;
  sc *= interpolate(f, [0, dur], [1, 1.04]);
  const fill = w.color ?? 'linear-gradient(180deg,#FFFFFF,#F5B6D8)';
  return (
    <AbsoluteFill style={{ alignItems: 'center', top: '14%' }}>
      {glow > 0 && <div style={{ position: 'absolute', width: 700, height: 220, borderRadius: '50%', background: 'radial-gradient(#fff8 0%,#fff0 70%)', filter: 'blur(30px)', opacity: glow }} />}
      <div style={{
        fontFamily: FONTS[w.font ?? 'sans'], fontWeight: 800, fontSize: 200, letterSpacing: '-0.02em', lineHeight: 1,
        background: fill, WebkitBackgroundClip: 'text', color: 'transparent',
        opacity: o, filter: `blur(${blur}px)`, transform: `translate(${x}px,${y}px) scale(${sc})`,
        fontStyle: w.font === 'serif' ? 'italic' : 'normal',
      }}>{w.text}</div>
    </AbsoluteFill>
  );
};

/* small lead-in / kicker words: in front of the matte */
const Small: React.FC<{ text: string; top: string; left?: string; italic?: boolean; size?: number }> = ({ text, top, left = '22%', italic, size = 52 }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 5], [0, 1], { extrapolateRight: 'clamp' });
  return <div style={{ position: 'absolute', top, left, fontFamily: FONTS.sans, fontWeight: 400, fontStyle: italic ? 'italic' : 'normal', fontSize: size, color: '#fff', opacity: o * 0.9, textShadow: '0 2px 8px #0005' }}>{text}</div>;
};

/* ---------- body word (one at a time, chest) ---------- */
const Body: React.FC<{ text: string }> = ({ text }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 3], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ alignItems: 'center', top: '57%' }}>
      <div style={{ fontFamily: FONTS.sans, fontWeight: 500, fontSize: 50, color: '#fff', opacity: p, transform: `translateY(${(1 - p) * 8}px)`, textShadow: '0 2px 8px rgba(0,0,0,.35)' }}>{text}</div>
    </AbsoluteFill>
  );
};

/* ---------- glass pill ---------- */
export const Pill: React.FC<{ text: string; dur: number }> = ({ text, dur }) => {
  const f = useCurrentFrame();
  const open = interpolate(f, [0, 6], [0, 1], { extrapolateRight: 'clamp', easing: easeOutExpo });
  const out = interpolate(f, [dur - 3, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sc = interpolate(f, [dur - 3, dur], [1, 1.12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ alignItems: 'center', top: '12%' }}>
      <div style={{
        clipPath: `inset(0 ${50 - open * 50}% 0 ${50 - open * 50}% round 999px)`, opacity: out, transform: `scale(${sc})`,
        padding: '22px 56px', borderRadius: 999, background: 'rgba(120,90,160,.45)', backdropFilter: 'blur(12px)',
        boxShadow: 'inset 0 0 0 2px rgba(255,255,255,.35), inset 0 0 24px rgba(255,255,255,.15), 0 8px 30px rgba(0,0,0,.25)',
        fontFamily: FONTS.sans, fontWeight: 500, fontSize: 54, color: '#fff',
      }}>{text}</div>
    </AbsoluteFill>
  );
};

/* ---------- main ---------- */
export const TalkingHead: React.FC<Props> = ({ src, matte, words, shots }) => {
  const { fps } = useVideoConfig(); const cam = useCamera(shots);
  const sec = (s: number) => Math.round(s * fps);
  const heroes = words.filter((w) => w.role === 'hero');
  const bodies = words.filter((w) => w.role === 'body');
  const pills = words.filter((w) => w.role === 'pill');
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <CameraLayer cam={cam}><OffthreadVideo src={staticFile(src)} /></CameraLayer>
      {/* hero words: parented to camera, BEHIND matte */}
      <CameraLayer cam={cam}>
        {heroes.map((w, i) => (
          <Sequence key={i} from={sec(w.start)} durationInFrames={sec((w.holdUntil ?? w.start + 2) - w.start)}>
            <Hero w={w} />
          </Sequence>
        ))}
      </CameraLayer>
      {/* person matte on top => text-behind-head */}
      {matte && <CameraLayer cam={cam}><OffthreadVideo src={staticFile(matte)} transparent /></CameraLayer>}
      {heroes.map((w, i) => (
        <Sequence key={'l' + i} from={sec(w.start) - 4} durationInFrames={sec((w.holdUntil ?? w.start + 2) - w.start)}>
          {w.leadIn && <Small text={w.leadIn} top="11%" />}
          {w.kicker && <Small text={w.kicker} top="25%" left="48%" italic size={64} />}
        </Sequence>
      ))}
      {bodies.map((w, i) => {
        const next = bodies[i + 1]; const end = next ? Math.min(next.start, w.end + 0.6) : w.end + 0.6;
        return <Sequence key={'b' + i} from={sec(w.start)} durationInFrames={Math.max(2, sec(end - w.start))}><Body text={w.text} /></Sequence>;
      })}
      {pills.map((w, i) => {
        const d = sec(Math.max(0.9, (w.holdUntil ?? w.end + 0.8) - w.start));
        return <Sequence key={'p' + i} from={sec(w.start)} durationInFrames={d}><Pill text={w.text} dur={d} /></Sequence>;
      })}
      {cam.flash > 0 && <AbsoluteFill style={{ background: '#fff', opacity: cam.flash, mixBlendMode: 'screen' }} />}
    </AbsoluteFill>
  );
};
