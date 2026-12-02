import React from 'react';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import caps from './captions.json';

const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const BG = '#F5F2EC';
const INK = '#141414';
const ACC = '#FF4D2E';
const FONT = 'Poppins, sans-serif';

const CARD = {x: 30, y: 36, w: 1020, h: 900};
const AR = {x: 30, y: 994, w: 1020, h: 880};

type Seg = {s: number; e: number; src?: string; gfx?: string};
const SEGS: Seg[] = [
  {s: 0, e: 1.3, src: 's01'},
  {s: 1.3, e: 2.4, src: 's02'},
  {s: 2.4, e: 5.4, src: 's03'},
  {s: 5.4, e: 8.42, gfx: 'cost825'},
  {s: 8.42, e: 12.0, src: 's05'},
  {s: 12.0, e: 15.2, src: 's06'},
  {s: 15.2, e: 19.18, src: 's07'},
  {s: 19.18, e: 25.26, src: 's08'},
  {s: 25.26, e: 28.32, src: 's09'},
  {s: 28.32, e: 31.56, src: 's10'},
  {s: 31.56, e: 35.08, gfx: 'celebs'},
  {s: 35.08, e: 39.32, src: 's13'},
  {s: 39.32, e: 46.82, src: 's14'},
  {s: 46.82, e: 52.34, src: 's15'},
  {s: 52.34, e: 57.04, src: 's16'},
  {s: 57.04, e: 60.14, gfx: 'daily'},
  {s: 60.14, e: 64.27, gfx: 'question'},
];

// ladder: index 0 = X (bottom) ... 5 = SPG
const LEVELS = ['X', 'Y', 'Y+', 'Z', 'Z+', 'SPG'];
const LADDER: {s: number; e: number; lvl: number; note?: string}[] = [
  {s: 2.4, e: 5.4, lvl: 2, note: 'नीचे से तीसरा'},
  {s: 8.42, e: 12.0, lvl: 5, note: '?'},
  {s: 12.0, e: 19.18, lvl: 0},
  {s: 19.18, e: 25.26, lvl: 1},
  {s: 25.26, e: 31.56, lvl: 2},
  {s: 35.08, e: 39.32, lvl: 3},
  {s: 39.32, e: 46.82, lvl: 4},
  {s: 46.82, e: 57.04, lvl: 5},
];

type Stat = {s: number; e: number; jawan?: number; jawanAt?: number; cost?: number; costAt?: number; costLabel?: string; unit?: string; jawanPrefix?: string};
const STATS: Stat[] = [
  {s: 12.0, e: 19.18, jawan: 2, jawanAt: 14.96, cost: 1.5, costAt: 17.3, unit: 'लाख / महीना'},
  {s: 19.18, e: 25.26, jawan: 8, jawanAt: 21.6, cost: 6, costAt: 23.2, unit: 'लाख / महीना'},
  {s: 25.26, e: 31.56, jawan: 11, jawanAt: 27.82, cost: 8.25, costAt: 29.5, unit: 'लाख / महीना'},
  {s: 35.08, e: 39.32, jawan: 22, jawanAt: 36.56, cost: 16.5, costAt: 37.6, unit: 'लाख / महीना'},
  {s: 39.32, e: 46.82, jawan: 55, jawanAt: 42.2, jawanPrefix: 'तक ', cost: 41, costAt: 44.3, unit: 'लाख / महीना'},
  {s: 52.34, e: 57.04, cost: 500, costAt: 55.6, unit: 'करोड़ / साल'},
];

const CHIPS: {s: number; e: number; text: string; x: number; y: number; img?: string}[] = [
  {s: 0.76, e: 1.3, text: 'सलमान खान', x: 40, y: 40, img: 'salman'},
  {s: 1.54, e: 2.4, text: 'शाहरुख खान', x: 40, y: 40, img: 'srk'},
  {s: 50.4, e: 52.34, text: 'देश के प्रधानमंत्री', x: 40, y: 40},
];

const pop = (frame: number, fps: number, start: number, damping = 14) =>
  spring({frame: frame - start, fps, config: {damping, stiffness: 180, mass: 0.7}});

const Shield: React.FC<{size?: number; color?: string}> = ({size = 34, color = ACC}) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5l-8-3z" fill={color} /><path d="m8.5 12 2.5 2.5 4.5-5" stroke="#fff" strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const People: React.FC<{size?: number}> = ({size = 34}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={INK}><circle cx="9" cy="7.5" r="3.5" /><path d="M2 20c0-3.9 3.1-7 7-7s7 3.1 7 7z" /><circle cx="17" cy="8.5" r="2.8" opacity={0.55} /><path d="M17 13c3 0 5 2.6 5 6h-4.5c0-2.2-.6-4.2-1.8-5.8z" opacity={0.55} /></svg>
);

const fmt = (v: number, target: number) => (Number.isInteger(target) ? Math.round(v).toString() : v.toFixed(target === 8.25 ? 2 : 1));

const Counter: React.FC<{target: number; startF: number}> = ({target, startF}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startF, startF + 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return <>{fmt(target * p, target)}</>;
};

const BrollCard: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, borderRadius: 40, overflow: 'hidden', background: '#fff', boxShadow: '0 18px 50px rgba(20,20,20,0.13)'}}>
      {SEGS.map((sg, i) => {
        const from = f(sg.s);
        const dur = f(sg.e) - from;
        return (
          <Sequence key={i} from={from} durationInFrames={dur} layout="none">
            <SegView sg={sg} dur={dur} />
          </Sequence>
        );
      })}
      <Ladder />
      <Stats />
      <Chips />
      <div style={{position: 'absolute', inset: 0, borderRadius: 40, boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.6)', pointerEvents: 'none'}} />
      {frame < 0 ? null : null}
    </div>
  );
};

const SegView: React.FC<{sg: Seg; dur: number}> = ({sg, dur}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ent = pop(frame, fps, 0, 18);
  const scaleIn = interpolate(ent, [0, 1], [1.12, 1]);
  const push = interpolate(frame, [0, dur], [1, 1.07]);
  if (sg.gfx) return <Gfx kind={sg.gfx} dur={dur} />;
  return (
    <AbsoluteFill style={{transform: `scale(${scaleIn * push})`, opacity: interpolate(frame, [0, 4], [0.4, 1], {extrapolateRight: 'clamp'})}}>
      <OffthreadVideo src={staticFile(`b/${sg.src}.mp4`)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 62%, rgba(0,0,0,0.28) 100%)'}} />
    </AbsoluteFill>
  );
};

const Ladder: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const cur = LADDER.find((l) => t >= l.s && t < l.e);
  // visibility: from first entry to last exit, hide in gaps of > 0.1s
  if (!cur) return null;
  const blockStart = LADDER.filter((l) => l.s <= t).reduce((acc, l, i, arr) => (i > 0 && Math.abs(arr[i - 1].e - l.s) > 0.05 ? l.s : acc), LADDER[0].s);
  const inP = pop(frame, fps, f(blockStart), 16);
  const lvlStartF = f(cur.s);
  return (
    <div style={{position: 'absolute', right: 22, top: 140, display: 'flex', flexDirection: 'column', gap: 10, transform: `translateX(${interpolate(inP, [0, 1], [220, 0])}px)`}}>
      {[...LEVELS].reverse().map((name) => {
        const idx = LEVELS.indexOf(name);
        const active = idx === cur.lvl;
        const below = idx < cur.lvl;
        const a = active ? pop(frame, fps, lvlStartF, 12) : 0;
        const w = 150 - (5 - idx) * 0 ;
        return (
          <div key={name} style={{position: 'relative', width: w, height: 54, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 26, letterSpacing: 0.5,
            background: active ? ACC : below ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.62)', color: active ? '#fff' : below ? INK : 'rgba(20,20,20,0.5)',
            transform: `scale(${1 + 0.12 * a})`, boxShadow: active ? '0 10px 24px rgba(255,77,46,0.45)' : '0 4px 12px rgba(0,0,0,0.12)'}}>
            {name}
            {active && cur.note ? (
              <div style={{position: 'absolute', right: 166, whiteSpace: 'nowrap', background: INK, color: '#fff', fontSize: 24, fontWeight: 700, padding: '8px 16px', borderRadius: 14, opacity: pop(frame, fps, lvlStartF + 8), transform: `translateX(${interpolate(pop(frame, fps, lvlStartF + 8), [0, 1], [20, 0])}px)`}}>
                {cur.note} →
              </div>
            ) : null}
          </div>
        );
      })}
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 18, color: '#fff', textAlign: 'center', marginTop: 2, textShadow: '0 2px 6px rgba(0,0,0,0.5)', letterSpacing: 2}}>SECURITY</div>
    </div>
  );
};

const Stats: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const st = STATS.find((s) => t >= s.s && t < s.e);
  if (!st) return null;
  const items: React.ReactNode[] = [];
  const outP = interpolate(frame, [f(st.e) - 6, f(st.e)], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (st.jawan !== undefined && st.jawanAt !== undefined && t >= st.jawanAt - 0.05) {
    const p = pop(frame, fps, f(st.jawanAt));
    items.push(
      <div key="j" style={{display: 'flex', alignItems: 'center', gap: 14, transform: `scale(${p})`, opacity: p}}>
        <People size={44} />
        <div style={{fontFamily: FONT, color: INK, lineHeight: 1}}>
          <div style={{fontSize: 56, fontWeight: 800}}>{st.jawanPrefix ? <span style={{fontSize: 26, fontWeight: 600}}>{st.jawanPrefix}</span> : null}<Counter target={st.jawan} startF={f(st.jawanAt)} /></div>
          <div style={{fontSize: 22, fontWeight: 600, color: 'rgba(20,20,20,0.55)', marginTop: 4}}>जवान</div>
        </div>
      </div>,
    );
  }
  if (st.cost !== undefined && st.costAt !== undefined && t >= st.costAt - 0.05) {
    const p = pop(frame, fps, f(st.costAt));
    items.push(
      <div key="c" style={{display: 'flex', alignItems: 'center', gap: 12, transform: `scale(${p})`, opacity: p}}>
        <div style={{width: 52, height: 52, borderRadius: 26, background: ACC, color: '#fff', fontFamily: FONT, fontWeight: 800, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>₹</div>
        <div style={{fontFamily: FONT, color: INK, lineHeight: 1}}>
          <div style={{fontSize: 56, fontWeight: 800}}><Counter target={st.cost} startF={f(st.costAt)} /></div>
          <div style={{fontSize: 22, fontWeight: 600, color: 'rgba(20,20,20,0.55)', marginTop: 4}}>{st.unit}</div>
        </div>
      </div>,
    );
  }
  if (!items.length) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 86, display: 'flex', justifyContent: 'center', opacity: outP}}>
      <div style={{display: 'flex', gap: 44, alignItems: 'center', background: 'rgba(255,255,255,0.96)', padding: '22px 36px', borderRadius: 30, boxShadow: '0 14px 40px rgba(0,0,0,0.25)'}}>
        {items.flatMap((it, i) => (i ? [<div key={'d' + i} style={{width: 2, height: 64, background: 'rgba(20,20,20,0.12)'}} />, it] : [it]))}
      </div>
    </div>
  );
};

const Chips: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return (
    <>
      {CHIPS.filter((c) => t >= c.s && t < c.e).map((c, i) => {
        const p = pop(frame, fps, f(c.s));
        return (
          <div key={c.text + c.s} style={{position: 'absolute', left: c.x, top: c.y, display: 'flex', alignItems: 'center', gap: 10, background: '#fff', padding: '10px 26px 10px 10px', borderRadius: 999, fontFamily: FONT, fontWeight: 700, fontSize: 36, color: INK,
            boxShadow: '0 10px 26px rgba(0,0,0,0.22)', transform: `translateX(${interpolate(p, [0, 1], [-60, 0])}px) scale(${interpolate(p, [0, 1], [0.8, 1])})`, opacity: p}}>
            {c.img ? <Img src={staticFile(`img/${c.img}.jpg`)} style={{width: 64, height: 64, borderRadius: 32, objectFit: 'cover', objectPosition: '50% 15%', border: '3px solid ' + ACC}} /> : <Shield size={34} />}{c.text}
          </div>
        );
      })}
    </>
  );
};

const GfxBG: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: '#FFFDF9', backgroundImage: 'radial-gradient(rgba(20,20,20,0.09) 2px, transparent 2px)', backgroundSize: '36px 36px', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, color: INK}}>
    {children}
  </AbsoluteFill>
);

const Gfx: React.FC<{kind: string; dur: number}> = ({kind}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p0 = pop(frame, fps, 0);
  const p1 = pop(frame, fps, 6);
  const p2 = pop(frame, fps, 14);
  if (kind === 'cost825' || kind === 'daily') {
    const daily = kind === 'daily';
    const target = daily ? 1.37 : 8.25;
    const startF = daily ? 16 : 22;
    const prog = interpolate(frame, [startF, startF + 24], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
    return (
      <GfxBG>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, background: daily ? INK : ACC, color: '#fff', padding: '12px 28px', borderRadius: 999, fontSize: 34, fontWeight: 700, transform: `scale(${p0})`}}>
          <Shield size={36} color="#fff" />{daily ? 'SPG · हर दिन का खर्च' : 'Y+ सिक्योरिटी · खर्च'}
        </div>
        <div style={{marginTop: 40, fontSize: daily ? 150 : 170, fontWeight: 800, letterSpacing: -4, lineHeight: 1, transform: `scale(${p1})`, display: 'flex', alignItems: 'baseline'}}>
          <span style={{color: ACC, marginRight: 10}}>₹</span>{(target * prog).toFixed(2)}
        </div>
        <div style={{marginTop: 18, fontSize: 52, fontWeight: 700, transform: `translateY(${interpolate(p2, [0, 1], [30, 0])}px)`, opacity: p2}}>
          {daily ? 'करोड़ रुपये / रोज़' : 'लाख रुपये / हर महीने'}
        </div>
        <div style={{marginTop: 34, width: 560, height: 16, borderRadius: 8, background: 'rgba(20,20,20,0.08)', overflow: 'hidden', opacity: p2}}>
          <div style={{width: `${prog * 100}%`, height: '100%', background: ACC, borderRadius: 8}} />
        </div>
        {daily ? <div style={{marginTop: 26, fontSize: 30, fontWeight: 600, color: 'rgba(20,20,20,0.55)', opacity: p2}}>₹500 करोड़ ÷ 365 दिन</div> : null}
      </GfxBG>
    );
  }
  if (kind === 'celebs') {
    const base = 31.56;
    const people = [
      {img: 'salman', name: 'सलमान खान', at: 32.44, rot: -6, x: -300},
      {img: 'srk', name: 'शाहरुख खान', at: 33.0, rot: 2, x: 0},
      {img: 'kangana', name: 'कंगना रनौत', at: 33.68, rot: 7, x: 300},
    ];
    return (
      <GfxBG>
        <div style={{position: 'absolute', top: 70, display: 'flex', alignItems: 'center', gap: 12, background: ACC, color: '#fff', padding: '12px 30px', borderRadius: 999, fontSize: 38, fontWeight: 800, transform: `scale(${p0})`}}>
          <Shield size={40} color="#fff" />Y+ सिक्योरिटी मिली
        </div>
        {people.map((pp, i) => {
          const st = f(pp.at - base);
          const pc = pop(frame, fps, st, 13);
          const drift = interpolate(frame, [st, st + 90], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <div key={i} style={{position: 'absolute', top: 200, left: '50%', marginLeft: -150 + pp.x, width: 300, background: '#fff', padding: '14px 14px 18px', borderRadius: 18, boxShadow: '0 18px 40px rgba(20,20,20,0.22)',
              opacity: pc, transform: `translateY(${interpolate(pc, [0, 1], [120, 0]) - drift * 10}px) rotate(${pp.rot * pc}deg) scale(${interpolate(pc, [0, 1], [0.6, 1])})`}}>
              <Img src={staticFile(`img/${pp.img}.jpg`)} style={{width: 272, height: 430, objectFit: 'cover', objectPosition: '50% 18%', borderRadius: 10, display: 'block'}} />
              <div style={{marginTop: 12, textAlign: 'center', fontSize: 34, fontWeight: 800, color: INK}}>{pp.name}</div>
              <div style={{position: 'absolute', top: -14, right: -14, background: INK, color: '#fff', fontSize: 24, fontWeight: 800, padding: '6px 14px', borderRadius: 12}}>Y+</div>
            </div>
          );
        })}
        <div style={{position: 'absolute', bottom: 60, fontSize: 32, fontWeight: 700, color: 'rgba(20,20,20,0.6)', opacity: pop(frame, fps, f(33.9 - base))}}>11 जवान · ₹8.25 लाख / महीना</div>
      </GfxBG>
    );
  }
  // question + CTA
  const ctaAt = f(62.56 - 60.14);
  const pc = pop(frame, fps, ctaAt);
  return (
    <GfxBG>
      <div style={{fontSize: 40, fontWeight: 700, color: 'rgba(20,20,20,0.6)', transform: `scale(${p0})`}}>आपकी राय?</div>
      <div style={{marginTop: 14, fontSize: 70, fontWeight: 800, textAlign: 'center', lineHeight: 1.25, maxWidth: 860, transform: `scale(${p1})`}}>
        क्या सुरक्षा पर <span style={{color: ACC}}>इतना पैसा</span> खर्च करना ज़रूरी है?
      </div>
      <div style={{display: 'flex', gap: 30, marginTop: 50}}>
        {[{t: 'हाँ, ज़रूरी है', bg: INK}, {t: 'नहीं, ज़्यादा है', bg: ACC}].map((b, i) => {
          const pb = pop(frame, fps, 18 + i * 6);
          return <div key={i} style={{background: b.bg, color: '#fff', fontSize: 38, fontWeight: 700, padding: '20px 38px', borderRadius: 999, transform: `scale(${pb})`, boxShadow: '0 12px 28px rgba(0,0,0,0.18)'}}>{b.t}</div>;
        })}
      </div>
      <div style={{marginTop: 46, display: 'flex', alignItems: 'center', gap: 16, background: '#fff', border: '3px solid ' + INK, padding: '16px 32px', borderRadius: 26, fontSize: 36, fontWeight: 700, opacity: pc, transform: `translateY(${interpolate(pc, [0, 1], [40, 0])}px)`}}>
        <svg width="44" height="44" viewBox="0 0 24 24"><path d="M4 4h16v12H8l-4 4z" fill={ACC} /><circle cx="9" cy="10" r="1.4" fill="#fff" /><circle cx="12" cy="10" r="1.4" fill="#fff" /><circle cx="15" cy="10" r="1.4" fill="#fff" /></svg>
        कमेंट बॉक्स में बताएं
      </div>
    </GfxBG>
  );
};

const PUNCH = [0, 12.0, 25.26, 39.32, 46.82, 57.04, 60.14];
const ArollCard: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const k = PUNCH.filter((p) => p <= t).length - 1;
  const zoomed = k % 2 === 1;
  const last = PUNCH[Math.max(k, 0)];
  const e = interpolate(frame, [f(last), f(last) + 5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const prevScale = zoomed ? 1.0 : 1.12;
  const scale = zoomed ? interpolate(e, [0, 1], [prevScale, 1.12]) : interpolate(e, [0, 1], [k === 0 ? 1 : prevScale, 1.0]);
  return (
    <div style={{position: 'absolute', left: AR.x, top: AR.y, width: AR.w, height: AR.h, borderRadius: 40, overflow: 'hidden', background: '#222', boxShadow: '0 18px 50px rgba(20,20,20,0.16)'}}>
      <AbsoluteFill style={{transform: `scale(${scale})`, transformOrigin: '50% 40%'}}>
        <OffthreadVideo src={staticFile('aroll.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </AbsoluteFill>
    </div>
  );
};

type W = {w: string; s: number; e: number; hl: boolean};
type C = {s: number; e: number; words: W[]};
const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const c = (caps as C[]).find((c) => t >= c.s && t < c.e);
  if (!c) return null;
  const p = pop(frame, fps, f(c.s), 15);
  return (
    <div style={{position: 'absolute', left: 24, right: 24, top: 965, transform: `translateY(-50%) scale(${interpolate(p, [0, 1], [0.85, 1])})`, display: 'flex', justifyContent: 'center', opacity: p}}>
      <div style={{background: '#fff', borderRadius: 28, padding: '12px 18px', boxShadow: '0 12px 34px rgba(20,20,20,0.18)', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 4, rowGap: 2, maxWidth: 1010}}>
        {c.words.map((w, i) => {
          const active = t >= w.s && t < w.e + 0.02;
          return (
            <span key={i} style={{fontFamily: FONT, fontWeight: 700, fontSize: 48, lineHeight: 1.45, padding: '0 8px', borderRadius: 14,
              background: active ? ACC : 'transparent', color: active ? '#fff' : w.hl ? ACC : INK}}>{w.w}</span>
          );
        })}
      </div>
    </div>
  );
};

const SFX: React.FC = () => {
  const cuts = SEGS.slice(1).map((s) => s.s);
  const pops = [32.44, 33.0, 33.68, ...STATS.flatMap((s) => [s.jawanAt, s.costAt]), ...CHIPS.map((c) => c.s)].filter((x): x is number => x !== undefined);
  const dings = [5.4 + 22 / 30 + 0.8, 57.04 + 16 / 30 + 0.8];
  return (
    <>
      {cuts.map((s, i) => <Sequence key={'w' + i} from={Math.max(0, f(s) - 4)} durationInFrames={20} layout="none"><Audio src={staticFile('whoosh.wav')} volume={0.22} /></Sequence>)}
      {pops.map((s, i) => <Sequence key={'p' + i} from={f(s)} durationInFrames={8} layout="none"><Audio src={staticFile('pop.wav')} volume={0.35} /></Sequence>)}
      {dings.map((s, i) => <Sequence key={'d' + i} from={f(s)} durationInFrames={20} layout="none"><Audio src={staticFile('ding.wav')} volume={0.25} /></Sequence>)}
    </>
  );
};

export const Reel: React.FC = () => (
  <AbsoluteFill style={{background: BG}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(20,20,20,0.06) 2px, transparent 2px)', backgroundSize: '40px 40px'}} />
    <BrollCard />
    <ArollCard />
    <Captions />
    <Audio src={staticFile('voice.wav')} />
    <SFX />
  </AbsoluteFill>
);
