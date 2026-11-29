import React from 'react';
import {interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SANS, SERIF} from './theme';
import {f, Seg, STEPS} from './data';

// frame relative to a source-time start
export const useLocal = (t: number) => useCurrentFrame() - f(t);

export const Pop: React.FC<{t: number; delay?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({t, delay = 0, children, style}) => {
  const lf = useLocal(t) - delay;
  const {fps} = useVideoConfig();
  const s = spring({frame: lf, fps, config: {damping: 13, stiffness: 180, mass: 0.7}});
  return (
    <div style={{opacity: interpolate(lf, [0, 4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
      transform: `translateY(${(1 - s) * 40}px) scale(${0.8 + 0.2 * s})`, ...style}}>{children}</div>
  );
};

export const Mixed: React.FC<{segs: Seg[]; size: number; color?: string}> = ({segs, size, color = C.text}) => (
  <span>
    {segs.map(([txt, serif], i) => (
      <span key={i} style={serif
        ? {fontFamily: SERIF, fontStyle: 'italic', fontWeight: 400, fontSize: size * 1.12, letterSpacing: 0, color}
        : {fontFamily: SANS, fontWeight: 800, fontSize: size, letterSpacing: -size * 0.03, color}}>{txt}</span>
    ))}
  </span>
);

export const Pill: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = C.accent, size = 64}) => (
  <div style={{display: 'inline-block', background: color, borderRadius: 18, padding: `${size * 0.12}px ${size * 0.45}px`,
    boxShadow: `0 12px 30px ${color}55`, fontFamily: SERIF, fontStyle: 'italic', fontSize: size, color: '#fff', lineHeight: 1.15}}>{children}</div>
);

const center: React.CSSProperties = {position: 'absolute', left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'};
const ZONE: React.CSSProperties = {...center, top: 330, height: 700};
const glow = (c = C.accent, a = '55') => ({position: 'absolute' as const, width: 620, height: 620, borderRadius: '50%', background: `radial-gradient(circle, ${c}22 0%, transparent 65%)`});

// ---------- scenes ----------
export const Slam: React.FC<{t: number; text: string}> = ({t, text}) => {
  const lf = useLocal(t);
  const sc = interpolate(lf, [0, 5], [1.5, 1], {extrapolateRight: 'clamp'});
  return (
    <div style={ZONE}>
      <div style={glow()} />
      <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 380, color: C.accent, transform: `scale(${sc})`, letterSpacing: -14,
        textShadow: '0 18px 40px rgba(217,56,30,0.25)'}}>{text}</div>
    </div>
  );
};

export const SachetSvg: React.FC<{w?: number}> = ({w = 340}) => {
  const zig = (y: number) => Array.from({length: 13}, (_, i) => `${i * 25},${y + (i % 2 ? 10 : 0)}`).join(' ');
  return (
    <svg width={w} height={w * 1.35} viewBox="0 0 300 405">
      <defs>
        <linearGradient id="sg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#FF5A4E" /><stop offset="1" stopColor="#9E1B17" /></linearGradient>
        <linearGradient id="sh" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".25" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <polygon points={`${zig(0)} 300,10 300,395 ${zig(395).split(' ').reverse().join(' ')} 0,395`} fill="url(#sg)" />
      <rect x="0" y="30" width="300" height="2" fill="#fff" opacity=".25" />
      <rect x="0" y="365" width="300" height="2" fill="#fff" opacity=".25" />
      <rect x="40" y="10" width="60" height="385" fill="url(#sh)" />
      <text x="150" y="150" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="46" fill="#fff" letterSpacing="4">SHAMPOO</text>
      <circle cx="150" cy="255" r="70" fill="#fff" />
      <text x="150" y="282" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="78" fill={C.accent}>₹1</text>
    </svg>
  );
};

export const Sachet: React.FC<{t: number}> = ({t}) => {
  const lf = useLocal(t);
  return (
    <div style={ZONE}>
      <div style={glow()} />
      <Pop t={t}><div style={{transform: `rotate(${-8 + Math.sin(lf / 8) * 2}deg) translateY(${Math.sin(lf / 6) * 8}px)`}}><SachetSvg /></div></Pop>
    </div>
  );
};

const Person: React.FC<{red?: boolean}> = ({red}) => (
  <svg width="110" height="130" viewBox="0 0 110 130">
    <circle cx="55" cy="36" r="26" fill={red ? C.accent : '#1F1F1F'} />
    <path d="M10 128 Q10 72 55 72 Q100 72 100 128 Z" fill={red ? C.accent : '#1F1F1F'} />
  </svg>
);
export const People: React.FC<{t: number}> = ({t}) => (
  <div style={ZONE}>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 130px)', gap: 22}}>
      {Array.from({length: 15}, (_, i) => <Pop key={i} t={t} delay={i * 1.5}><Person red={i === 7} /></Pop>)}
    </div>
    <Pop t={t} delay={14} style={{marginTop: 48}}><Pill size={70}>Lakhon Logon Ki Jaan</Pill></Pop>
  </div>
);

const Snowflake: React.FC<{size: number; rot: number}> = ({size, rot}) => (
  <svg width={size} height={size} viewBox="-100 -100 200 200" style={{transform: `rotate(${rot}deg)`}}>
    {Array.from({length: 6}, (_, i) => (
      <g key={i} transform={`rotate(${i * 60})`} stroke="#3B9BD6" strokeWidth="9" strokeLinecap="round">
        <line x1="0" y1="0" x2="0" y2="-88" /><line x1="0" y1="-50" x2="-22" y2="-70" /><line x1="0" y1="-50" x2="22" y2="-70" />
      </g>
    ))}
  </svg>
);
export const Temp: React.FC<{t: number}> = ({t}) => {
  const lf = useLocal(t);
  const temp = Math.round(interpolate(lf, [6, 50], [24, 8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  return (
    <div style={ZONE}>
      <Pop t={t}>
        <div style={{width: 820, height: 560, background: C.card, border: `1px solid ${C.stroke}`, borderRadius: 32, display: 'flex',
          alignItems: 'center', justifyContent: 'space-around', boxShadow: C.shadow}}>
          <Snowflake size={260} rot={lf * 0.8} />
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 36, color: C.muted}}>Temperature</div>
            <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 210, color: C.text, letterSpacing: -8, lineHeight: 1}}>{temp}°</div>
            <div style={{height: 10, width: 300, borderRadius: 5, background: 'linear-gradient(90deg,#4FC3F7,#fff)', opacity: 0.8}} />
          </div>
        </div>
      </Pop>
      <Pop t={t} delay={30} style={{marginTop: 40}}><Pill size={66}>Sardiyan Shuru</Pill></Pop>
    </div>
  );
};

// Windshield with road scene and fog
export const ShieldSvg: React.FC<{fog: number; w?: number}> = ({fog, w = 900}) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 900 560">
    <defs>
      <clipPath id="ws"><path d="M150 50 Q450 10 750 50 L860 470 Q450 505 40 470 Z" /></clipPath>
      <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2A3140" /><stop offset="1" stopColor="#5A6372" /></linearGradient>
      <filter id="fogf"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="4" /><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.1 -0.1" /><feGaussianBlur stdDeviation="6" /></filter>
      <filter id="blur"><feGaussianBlur stdDeviation={fog * 14} /></filter>
    </defs>
    <g clipPath="url(#ws)">
      <g filter="url(#blur)">
        <rect width="900" height="560" fill="url(#sky)" />
        <polygon points="420,250 480,250 900,560 0,560" fill="#2B2B2E" />
        <rect y="250" width="900" height="4" fill="#6B7380" />
        {[0, 1, 2, 3].map((i) => <polygon key={i} points={`${448 - i * 4},${275 + i * 70} ${452 + i * 4},${275 + i * 70} ${455 + i * 6},${315 + i * 80} ${445 - i * 6},${315 + i * 80}`} fill="#E8E8E8" />)}
        <rect x="405" y="262" width="90" height="46" rx="8" fill="#15161A" />
        <circle cx="418" cy="292" r="8" fill={C.accent} /><circle cx="482" cy="292" r="8" fill={C.accent} />
        <circle cx="418" cy="292" r="22" fill={C.accent} opacity=".3" /><circle cx="482" cy="292" r="22" fill={C.accent} opacity=".3" />
      </g>
      <rect width="900" height="560" fill="#DDE3EA" opacity={fog * 0.82} />
      <rect width="900" height="560" filter="url(#fogf)" opacity={fog * 0.9} />
    </g>
    <path d="M150 50 Q450 10 750 50 L860 470 Q450 505 40 470 Z" fill="none" stroke="#0A0A0B" strokeWidth="26" />
    <path d="M150 50 Q450 10 750 50 L860 470 Q450 505 40 470 Z" fill="none" stroke="#3A3A3E" strokeWidth="3" />
    <line x1="230" y1="478" x2="520" y2="300" stroke="#0A0A0B" strokeWidth="9" strokeLinecap="round" />
  </svg>
);

export const Shield: React.FC<{t: number; mode: 'fogIn' | 'clear' | 'clean'; pillAt?: number}> = ({t, mode, pillAt}) => {
  const lf = useLocal(t);
  const fog = mode === 'fogIn' ? interpolate(lf, [f(12.2) - f(t), f(13.6) - f(t)], [0.05, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
    : mode === 'clear' ? interpolate(lf, [6, 40], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  const showPill = pillAt !== undefined && lf >= f(pillAt) - f(t);
  return (
    <div style={ZONE}>
      <Pop t={t}><div style={{transform: `scale(${1 + lf * 0.0008})`}}><ShieldSvg fog={fog} /></div></Pop>
      <div style={{height: 110, marginTop: 30}}>
        {showPill && <Pop t={pillAt!}>{mode === 'clean' ? <Pill size={70} color={C.good}>Fog-Free Sheesha</Pill> : <Pill size={70}>Fog = Khatra</Pill>}</Pop>}
      </div>
    </div>
  );
};

export const Visibility: React.FC<{t: number}> = ({t}) => {
  const lf = useLocal(t);
  const p = interpolate(lf, [8, 60], [100, 10], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const len = 900;
  const draw = interpolate(lf, [8, 60], [len, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={ZONE}>
      <Pop t={t}>
        <div style={{width: 880, height: 600, background: C.card, border: `1px solid ${C.stroke}`, borderRadius: 32, padding: 50, boxSizing: 'border-box', boxShadow: C.shadow}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: C.muted}}>Visibility</div>
            <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 120, color: p < 40 ? C.accent : C.text, letterSpacing: -4}}>{Math.round(p)}%</div>
          </div>
          <svg width="780" height="250" viewBox="0 0 780 250" style={{marginTop: 10}}>
            {[0, 1, 2, 3].map((i) => <line key={i} x1="0" x2="780" y1={20 + i * 70} y2={20 + i * 70} stroke="#00000012" />)}
            <path d="M0 25 C 200 30, 260 60, 360 120 S 600 225, 780 232" fill="none" stroke={C.accent} strokeWidth="9" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={draw} style={{filter: `drop-shadow(0 0 12px ${C.accent})`}} />
          </svg>
          <div style={{height: 22, borderRadius: 11, background: '#EAEAEA', overflow: 'hidden', marginTop: 20}}>
            <div style={{height: '100%', width: `${p}%`, borderRadius: 11, background: `linear-gradient(90deg, ${C.accent}, ${C.warn}, ${C.good})`, backgroundSize: '780px 100%'}} />
          </div>
        </div>
      </Pop>
    </div>
  );
};

export const Title: React.FC<{t: number}> = ({t}) => (
  <div style={{...center, top: 300, height: 760}}>
    <div style={glow()} />
    <Pop t={t}><div style={{fontFamily: SANS, fontWeight: 600, fontSize: 44, color: C.muted, marginBottom: 10}}>Ise kehte hain</div></Pop>
    <Pop t={t} delay={3}><div style={{fontFamily: SANS, fontWeight: 900, fontSize: 190, color: C.text, letterSpacing: -8, lineHeight: 1}}>The ₹1</div></Pop>
    <Pop t={t} delay={7} style={{marginTop: 26, transform: 'rotate(-3deg)'}}><Pill size={120}>Shampoo Hack</Pill></Pop>
  </div>
);

export const Steps: React.FC<{t: number}> = () => {
  const frame = useCurrentFrame();
  const active = STEPS.filter((s) => frame >= f(s.t)).length;
  return (
    <div style={{...center, top: 330, height: 700, gap: 26}}>
      {STEPS.map((s) => {
        if (frame < f(s.t)) return <div key={s.n} style={{height: 196}} />;
        const on = s.n === active;
        return (
          <Pop key={s.n} t={s.t}>
            <div style={{width: 940, height: 196, background: C.card, borderRadius: 28, border: `2px solid ${on ? C.accent : C.stroke}`,
              display: 'flex', alignItems: 'center', gap: 34, padding: '0 40px', boxSizing: 'border-box', opacity: on ? 1 : 0.45,
              boxShadow: on ? `0 0 50px ${C.accent}44` : 'none'}}>
              <div style={{width: 104, height: 104, borderRadius: 52, background: on ? C.accent : '#ECECEC', display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 56, color: on ? '#fff' : C.muted, flexShrink: 0}}>{s.n}</div>
              <div>
                <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 28, color: C.muted, letterSpacing: 2}}>STEP {s.n}</div>
                <Mixed segs={s.title} size={64} />
                <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 32, color: C.soft, marginTop: 2}}>{s.sub}</div>
              </div>
            </div>
          </Pop>
        );
      })}
    </div>
  );
};

export const FortyEight: React.FC<{t: number}> = ({t}) => {
  const lf = useLocal(t);
  const sc = interpolate(lf, [0, 5], [1.5, 1], {extrapolateRight: 'clamp'});
  return (
    <div style={ZONE}>
      <div style={glow(C.good, '33')} />
      <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 400, color: C.text, letterSpacing: -16, lineHeight: 0.9, transform: `scale(${sc})`}}>48</div>
      <Pop t={t} delay={4}><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 150, color: C.soft, lineHeight: 1}}>Ghante</div></Pop>
      <Pop t={t} delay={10} style={{marginTop: 30}}><Pill size={64} color={C.good}>No Fog</Pill></Pop>
    </div>
  );
};

export const Share: React.FC<{t: number}> = ({t}) => {
  const lf = useLocal(t);
  const nodes = [[60, 150], [220, 60], [220, 240]];
  return (
    <div style={ZONE}>
      <div style={glow()} />
      <Pop t={t}>
        <div style={{width: 400, height: 400, borderRadius: 200, background: C.card, border: `2px solid ${C.accent}`, display: 'flex', alignItems: 'center',
          justifyContent: 'center', boxShadow: `0 0 70px ${C.accent}55`, transform: `scale(${1 + Math.sin(lf / 5) * 0.02})`}}>
          <svg width="280" height="300" viewBox="0 0 280 300">
            <line x1="60" y1="150" x2="220" y2="60" stroke={C.text} strokeWidth="14" /><line x1="60" y1="150" x2="220" y2="240" stroke={C.text} strokeWidth="14" />
            {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="44" fill={C.text} />)}
          </svg>
        </div>
      </Pop>
      <Pop t={t} delay={8} style={{marginTop: 46}}><Pill size={70}>Zyada Se Zyada Logon Mein</Pill></Pop>
    </div>
  );
};

export const Road: React.FC<{t: number}> = ({t}) => {
  const lf = useLocal(t);
  const pulse = 0.6 + 0.4 * Math.abs(Math.sin(lf / 6));
  return (
    <div style={ZONE}>
      <div style={{...glow(), opacity: pulse}} />
      <Pop t={t}>
        <svg width="460" height="420" viewBox="0 0 460 420">
          <path d="M230 30 L430 380 L30 380 Z" fill="none" stroke={C.accent} strokeWidth="30" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 ${20 * pulse}px ${C.accent})`}} />
          <rect x="214" y="140" width="32" height="130" rx="16" fill={C.text} /><circle cx="230" cy="318" r="20" fill={C.text} />
        </svg>
      </Pop>
      <Pop t={t} delay={6} style={{marginTop: 30}}><Mixed segs={[['Road '], ['Durghatnayein', true]]} size={78} /></Pop>
      <Pop t={t} delay={12} style={{marginTop: 14}}><div style={{fontFamily: SANS, fontWeight: 600, fontSize: 38, color: C.muted}}>Kohre mein sabse zyada khatra</div></Pop>
    </div>
  );
};

export const OneShare: React.FC<{t: number}> = ({t}) => {
  const lf = useLocal(t);
  const sc = interpolate(lf, [0, 5], [1.5, 1], {extrapolateRight: 'clamp'});
  return (
    <div style={ZONE}>
      <div style={glow()} />
      <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 230, color: C.text, letterSpacing: -9, transform: `scale(${sc})`, lineHeight: 1}}>1 Share</div>
      <Pop t={t} delay={6} style={{marginTop: 20}}><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 120, color: C.soft}}>= Kisi Ki Jaan</div></Pop>
    </div>
  );
};

export const Cta: React.FC<{t: number}> = ({t}) => {
  const lf = useLocal(t);
  return (
    <div style={{...center, top: 330, height: 720}}>
      <div style={glow()} />
      <div style={{display: 'flex', alignItems: 'center', gap: 40}}>
        <Pop t={t}><div style={{transform: `rotate(-8deg) translateY(${Math.sin(lf / 7) * 8}px)`}}><SachetSvg w={230} /></div></Pop>
        <Pop t={t} delay={4}><div style={{fontFamily: SANS, fontWeight: 900, fontSize: 110, color: C.muted}}>+</div></Pop>
        <Pop t={t} delay={8}><div style={{borderRadius: 28, overflow: 'hidden'}}><ShieldSvg fog={0} w={460} /></div></Pop>
      </div>
      <Pop t={t} delay={14} style={{marginTop: 50}}><Pill size={84}>Share Karo, Jaan Bachao</Pill></Pop>
    </div>
  );
};

// ---------- light-theme media components ----------
export const MediaCard: React.FC<{src: string; t: number; w: number; h: number; rot?: number}> = ({src, t, w, h, rot = 0}) => {
  const lf = useLocal(t);
  return (
    <div style={{width: w, height: h, borderRadius: 30, overflow: 'hidden', border: '10px solid #fff', boxShadow: C.shadow,
      transform: `rotate(${rot}deg) scale(${1 + lf * 0.0006})`, background: '#ddd', boxSizing: 'border-box'}}>
      <Sequence from={f(t)} layout="none">
        <OffthreadVideo src={staticFile('broll/' + src)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </Sequence>
    </div>
  );
};

export const Arrow: React.FC<{t: number; d: string; w?: number; h?: number; style?: React.CSSProperties; delay?: number}> = ({t, d, w = 220, h = 160, style, delay = 6}) => {
  const lf = useLocal(t) - delay;
  const len = 420;
  const off = interpolate(lf, [0, 10], [len, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const head = lf > 9 ? 1 : 0;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{position: 'absolute', overflow: 'visible', ...style}}>
      <path d={d} fill="none" stroke={C.text} strokeWidth="6" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={off} markerEnd={head ? 'url(#ah)' : undefined} />
      <defs><marker id="ah" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0,0 L6,4 L0,8" fill="none" stroke={C.text} strokeWidth="1.6" strokeLinecap="round" /></marker></defs>
    </svg>
  );
};

const Chip: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{position: 'absolute', background: '#fff', borderRadius: 22, padding: '18px 28px', boxShadow: C.shadow, border: `1px solid ${C.stroke}`, ...style}}>{children}</div>
);

const ZONE2: React.CSSProperties = {position: 'absolute', left: 0, right: 0, top: 300, height: 760};

export const HookCard: React.FC<{t: number}> = ({t}) => {
  const lf = useLocal(t);
  const sc = interpolate(lf, [0, 5], [1.5, 1], {extrapolateRight: 'clamp'});
  return (
    <div style={ZONE2}>
      <Pop t={t} style={{position: 'absolute', left: 300, top: 10}}><MediaCard src="hook_fognight.mp4" t={t} w={480} h={690} rot={4} /></Pop>
      <div style={{position: 'absolute', left: 70, top: 260, fontFamily: SANS, fontWeight: 900, fontSize: 300, color: C.accent, letterSpacing: -12,
        transform: `scale(${sc}) rotate(-6deg)`, textShadow: '0 14px 30px rgba(0,0,0,0.18)', WebkitTextStroke: '10px #fff', paintOrder: 'stroke fill'}}>₹1</div>
    </div>
  );
};

export const VideoScene: React.FC<{t: number; src: string; pill?: string; pillAt?: number; chip?: string; chipSub?: string; portrait?: boolean; rot?: number; arrow?: boolean}> = ({t, src, pill, pillAt, chip, chipSub, portrait = true, rot = -2, arrow}) => {
  const frame = useCurrentFrame();
  const showPill = pill && frame >= f(pillAt ?? t);
  const w = portrait ? 500 : 900, h = portrait ? 700 : 520;
  return (
    <div style={ZONE2}>
      <Pop t={t} style={{position: 'absolute', left: (1080 - w) / 2 + (portrait ? 110 : 0), top: portrait ? 20 : 70}}><MediaCard src={src} t={t} w={w} h={h} rot={rot} /></Pop>
      {chip && <Pop t={t} delay={8} style={{position: 'absolute', left: 60, top: portrait ? 120 : 40}}>
        <Chip style={{position: 'relative'}}>
          <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 30, color: C.muted}}>{chipSub}</div>
          <div style={{fontFamily: SANS, fontWeight: 900, fontSize: 96, color: C.text, letterSpacing: -3, lineHeight: 1}}>{chip}</div>
        </Chip>
      </Pop>}
      {chip && arrow && <Arrow t={t} delay={10} d="M20 10 C 40 120, 120 150, 200 120" style={{left: 150, top: portrait ? 330 : 230}} />}
      {showPill && <Pop t={pillAt ?? t} style={{position: 'absolute', left: portrait ? 50 : 0, right: portrait ? undefined : 0, textAlign: 'center', top: portrait ? 560 : 625}}><Pill size={68}>{pill}</Pill></Pop>}
    </div>
  );
};

export const StepMedia: React.FC = () => {
  const frame = useCurrentFrame();
  const act = [...STEPS].reverse().find((s) => frame >= f(s.t))!;
  const media = ['wipe2.mp4', 'pour.mp4', 'wipe1.mp4'][act.n - 1];
  return (
    <div style={ZONE2}>
      <Pop t={act.t} key={'h' + act.n} style={{position: 'absolute', left: 50, right: 50, top: 0}}>
        <div style={{background: '#fff', borderRadius: 26, boxShadow: C.shadow, border: `2px solid ${C.accent}`, display: 'flex', alignItems: 'center', gap: 28, padding: '22px 34px'}}>
          <div style={{width: 92, height: 92, borderRadius: 46, background: C.accent, color: '#fff', fontFamily: SANS, fontWeight: 900, fontSize: 52,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{act.n}</div>
          <div>
            <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 26, color: C.muted, letterSpacing: 3}}>STEP {act.n} OF 3</div>
            <Mixed segs={act.title} size={62} />
            <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 30, color: C.muted}}>{act.sub}</div>
          </div>
        </div>
      </Pop>
      <Pop t={act.t} delay={4} key={'m' + act.n} style={{position: 'absolute', left: 90, top: 215}}>
        <MediaCard src={media} t={act.t} w={900} h={500} rot={act.n === 2 ? 1.5 : -1.5} />
      </Pop>
    </div>
  );
};
