import React from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Marker, parseKey, progress } from "./anim";
import { PlanCtx, Track } from "./Footage";
import { Broll, Doodle, List, Talk, Title } from "./scenes";
import { FONT, fs, GLIDE, HERO, P, S } from "./style";

export type Shot = {
  beat: string;
  roll: "A" | "B";
  scene: "title" | "talk" | "list" | "doodle" | "broll";
  from?: number;
  frames: number;
  in?: "wipe";
  props: any;
  reveal?: Record<string, number>;
};
export type Plan = {
  style: string;
  hero: string;
  video: string;
  shoot: { width: number; height: number; fps: number; track: string; eyeTarget: number; scale: number; audio: boolean };
  shots: Shot[];
  captions: { from: number; to: number; text: string }[];
  track?: Track;
};

export const calcReel: CalculateMetadataFunction<Plan> = async ({ props }) => {
  const track = props.track ?? (await (await fetch(staticFile(props.shoot.track))).json());
  return { durationInFrames: props.shots.reduce((a, s) => a + s.frames, 0), props: { ...props, track } };
};

const WIPE = S.transitions.wipe.frames;

const isGraphic = (s: Shot) => s.scene === "list" || s.scene === "broll";

export const Reel: React.FC<Plan> = (plan) => {
  const starts: number[] = [];
  plan.shots.reduce((a, s) => (starts.push(a), a + s.frames), 0);
  const from = plan.shots[0].from ?? 0;
  let g = 0;
  const bgs = plan.shots.map((s) => (s.scene === "talk" || s.scene === "doodle" ? "paper" : g++ % 2 === 0 ? "paper" : "halftone")) as ("paper" | "halftone")[];
  return (
    <PlanCtx.Provider value={{ video: plan.video, from, track: plan.track!, scale: plan.shoot.scale, eyeTarget: plan.shoot.eyeTarget, hero: plan.hero }}>
      <AbsoluteFill style={{ background: "#000" }}>
        {plan.shots.map((s, i) => {
          const next = plan.shots[i + 1];
          const extra = next?.in === "wipe" ? WIPE : 0;
          return (
            <Sequence key={i} from={starts[i]} durationInFrames={s.frames + extra} layout="none">
              <ShotView shot={s} start={starts[i]} idx={i} bg={bgs[i]} outWipe={extra > 0} />
            </Sequence>
          );
        })}
        <Captions plan={plan} starts={starts} />
        {plan.shoot.audio && <Audio src={staticFile(plan.video)} trimBefore={from} />}
      </AbsoluteFill>
    </PlanCtx.Provider>
  );
};

const ShotView: React.FC<{ shot: Shot; start: number; idx: number; bg: "paper" | "halftone"; outWipe: boolean }> = ({ shot, start, idx, bg, outWipe }) => {
  const f = useCurrentFrame();
  const common = { start, reveal: shot.reveal ?? {}, bg, idx };
  const p = shot.props;
  const body =
    shot.scene === "title" ? <Title {...common} {...p} /> :
    shot.scene === "talk" ? <Talk {...common} {...p} /> :
    shot.scene === "list" ? <List {...common} {...p} /> :
    shot.scene === "doodle" ? <Doodle {...common} {...p} /> :
    <Broll {...common} {...p} />;
  let style: React.CSSProperties = {};
  let bar: React.ReactNode = null;
  if (shot.in === "wipe" && f < WIPE) {
    const g = interpolate(f, [0, WIPE], [0, 1], { easing: GLIDE });
    const x = 1080 * (1 - g);
    style = { clipPath: `inset(0 0 0 ${x}px)` };
    bar = <div style={{ position: "absolute", left: x - 6, top: 0, width: 12, height: 1920, background: P.ink }} />;
  }
  if (outWipe && f >= shot.frames) {
    const g = interpolate(f - shot.frames, [0, WIPE], [0, 1], { easing: GLIDE, extrapolateRight: "clamp" });
    style = { transform: `translateX(${-160 * g}px)` };
  }
  return (
    <AbsoluteFill style={style}>
      {body}
      {bar}
    </AbsoluteFill>
  );
};

const Captions: React.FC<{ plan: Plan; starts: number[] }> = ({ plan, starts }) => {
  const f = useCurrentFrame();
  const c = plan.captions.find((c) => f >= c.from && f < c.to);
  if (!c) return null;
  let si = 0;
  starts.forEach((s, i) => { if (f >= s) si = i; });
  const shot = plan.shots[si];
  if (shot.scene === "title" && shot.props.layout !== "full") {
    // over the half band: on its top edge, dark backing so it reads over paper and footage alike
  }
  const onBand = shot.scene === "title";
  const light = isGraphic(shot);
  const hero = HERO[plan.hero];
  const lf = f - c.from;
  const p = progress(lf, -1, 12);
  const parts = parseKey(c.text);
  const size = fs("body", S.subtitles.size);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 96, right: 96, top: onBand ? 1000 : S.subtitles.laneY, display: "flex", justifyContent: "center", transform: `translateY(-50%) translateY(${(1 - p) * 16}px)`, opacity: p }}>
        <div
          style={{
            fontFamily: FONT.body,
            fontWeight: 700,
            fontSize: size,
            lineHeight: 1.3,
            padding: "14px 34px",
            borderRadius: 22,
            textAlign: "center",
            color: light ? S.subtitles.colour.light : S.subtitles.colour.dark,
            background: onBand ? "rgba(31,35,40,0.82)" : light ? S.subtitles.backing.light : "rgba(20,22,26,0.42)",
            backdropFilter: "blur(10px)",
            textShadow: light ? undefined : S.subtitles.shadow.dark,
            border: light ? `2px solid rgba(31,35,40,0.12)` : "1.5px solid rgba(255,255,255,0.22)",
          }}
        >
          {parts.map((pt, i) =>
            pt.key ? (
              light ? (
                <Marker key={i} p={1} color={hero}>{pt.t}</Marker>
              ) : (
                <span key={i} style={{ color: hero }}>{pt.t}</span>
              )
            ) : (
              <span key={i}>{pt.t}</span>
            ),
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
