import React from 'react';
import {AbsoluteFill, Freeze, getInputProps, Img, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
const PREVIEW = !!(getInputProps() as any).preview;
import {C, SANS} from './theme';
import {BADGES, CAPTIONS, f, HEADLINES, SCENES, SHOTS} from './data';
import * as G from './Graphics';

const pick = <T extends {t: number}>(arr: T[], frame: number) => {
  let cur: T | undefined;
  for (const a of arr) if (frame >= f(a.t)) cur = a;
  return cur;
};

const GridPaper: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    <AbsoluteFill style={{backgroundImage: `linear-gradient(${C.grid} 1.5px, transparent 1.5px), linear-gradient(90deg, ${C.grid} 1.5px, transparent 1.5px)`,
      backgroundSize: '54px 54px', backgroundPosition: '-1px -1px'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0) 60%)'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(0,0,0,0.07) 100%)'}} />
  </AbsoluteFill>
);

// Rotoscoped speaker (VP9 with alpha)
const LAST_ALPHA = 1958;
const Cutout: React.FC = () => {
  const frame = useCurrentFrame();
  if (PREVIEW) return <Img src={staticFile(`preview/sp_${frame}.png`)} style={{width: '100%', height: '100%'}} />;
  const v = <OffthreadVideo src={staticFile('speaker_alpha.webm')} transparent muted style={{width: '100%', height: '100%'}} />;
  return frame > LAST_ALPHA ? <Freeze frame={LAST_ALPHA}>{v}</Freeze> : v;
};

// Split layout: real-background speaker in a rounded frame, head popping out above its top edge
const FRAME = {x: 135, top: 1180, w: 810, r: 44};
const SPK = {k: 0.75, top: 894}; // speaker video scale + y (head top ~100px above the frame)

const Speaker: React.FC<{layout: 'A' | 'B'; scale: number}> = ({layout, scale}) => {
  if (layout === 'A') {
    return (
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <AbsoluteFill style={{transform: `scale(${scale})`, transformOrigin: '540px 560px'}}>
          <OffthreadVideo src={staticFile('cut.mp4')} muted style={{width: '100%', height: '100%'}} />
        </AbsoluteFill>
        <AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.5) 100%)'}} />
      </AbsoluteFill>
    );
  }
  const w = 1080 * SPK.k, h = 1920 * SPK.k;
  const left = (1080 - w) / 2;
  return (
    <>
      {/* frame with the real background */}
      <div style={{position: 'absolute', left: FRAME.x, top: FRAME.top, width: FRAME.w, height: 1920 - FRAME.top + 60,
        borderRadius: FRAME.r, overflow: 'hidden', boxShadow: '0 -6px 40px rgba(0,0,0,0.18)'}}>
        <div style={{position: 'absolute', left: left - FRAME.x, top: SPK.top - FRAME.top, width: w, height: h}}>
          <OffthreadVideo src={staticFile('cut.mp4')} muted style={{width: '100%', height: '100%'}} />
        </div>
      </div>
      {/* head pop-out: cutout clipped to the area above the frame */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: FRAME.top + 1, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left, top: SPK.top, width: w, height: h, filter: 'drop-shadow(0 -4px 14px rgba(0,0,0,0.15))'}}>
          <Cutout />
        </div>
      </div>
    </>
  );
};

const Headline: React.FC<{lines: any[][]}> = ({lines}) => (
  <div style={{position: 'absolute', top: 96, left: 40, right: 40, textAlign: 'center', lineHeight: 1.02}}>
    {lines.map((l, i) => <div key={i}><G.Mixed segs={l} size={84} /></div>)}
    <div style={{width: 120, height: 6, background: C.accent, borderRadius: 3, margin: '18px auto 0'}} />
  </div>
);

const Caption: React.FC<{layout: 'A' | 'B'}> = ({layout}) => {
  const frame = useCurrentFrame();
  let idx = -1;
  CAPTIONS.forEach(([t], i) => { if (frame >= f(t)) idx = i; });
  if (idx < 0) return null;
  const [t, text] = CAPTIONS[idx];
  const lf = frame - f(t);
  if (lf > 60) return null;
  const s = lf < 3 ? 0.85 + 0.05 * lf : 1;
  const y = layout === 'B' ? 985 : 1400;
  return (
    <div style={{position: 'absolute', top: y, left: 0, right: 0, textAlign: 'center', transform: `scale(${s})`,
      fontFamily: SANS, fontWeight: 800, fontSize: layout === 'B' ? 66 : 78, color: layout === 'B' ? C.text : '#fff', letterSpacing: -1.5,
      textShadow: layout === 'B' ? 'none' : '0 2px 14px rgba(0,0,0,0.65)'}}>{text}</div>
  );
};

const Scene: React.FC<{s: (typeof SCENES)[number]}> = ({s}) => {
  const p = s.p || {};
  switch (s.kind) {
    case 'hook': return <G.HookCard t={s.t} />;
    case 'sachet': return <G.Sachet t={s.t} />;
    case 'people': return <G.People t={s.t} />;
    case 'video': return <G.VideoScene t={s.t} {...p} />;
    case 'shield': return <G.Shield t={s.t} mode={p.mode} pillAt={p.pillAt} />;
    case 'title': return <G.Title t={s.t} />;
    case 'steps': return <G.StepMedia />;
    case 'fortyeight': return <G.FortyEight t={s.t} />;
    case 'oneshare': return <G.OneShare t={s.t} />;
    case 'cta': return <G.Cta t={s.t} />;
  }
  return null;
};

export const Reel: React.FC = () => {
  const frame = useCurrentFrame();
  const shot = pick(SHOTS, frame)!;
  const layout = shot.layout;
  const head = HEADLINES.find((h) => frame >= f(h.t) && frame < f(h.end));
  const scene = SCENES.find((s) => frame >= f(s.t) && frame < f(s.end));
  const badge = BADGES.find((b) => frame >= f(b.t) && frame < f(b.end));
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <GridPaper />
      {layout === 'B' && head && <Headline lines={head.lines} />}
      {layout === 'B' && scene && (
        <AbsoluteFill style={{transform: 'translateY(-14px) scale(0.88)', transformOrigin: '540px 300px'}}><Scene s={scene} /></AbsoluteFill>
      )}
      <Speaker layout={layout} scale={shot.scale ?? 1} />
      {layout === 'A' && badge && (
        <div style={{position: 'absolute', top: 150, left: 0, right: 0, textAlign: 'center'}}>
          <G.Pop t={badge.t}><G.Pill size={76}>{badge.text}</G.Pill></G.Pop>
        </div>
      )}
      <Caption layout={layout} />
    </AbsoluteFill>
  );
};
