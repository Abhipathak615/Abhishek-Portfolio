import React from "react";
import { AbsoluteFill, Composition, OffthreadVideo, staticFile } from "remotion";
import { calcReel, Plan, Reel } from "./Reel";
import plan from "../plans/dashboard-signs.json";
import upsc from "../plans/upsc-pcs.json";
import { calcSplit, SplitPlan, SplitReel } from "./split";

const Grid: React.FC<{ video: string; at: number }> = ({ video, at }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <OffthreadVideo src={staticFile(video)} muted trimBefore={at} style={{ width: 1080, height: 1920 }} />
    {Array.from({ length: 19 }, (_, i) => (
      <div key={i} style={{ position: "absolute", top: (i + 1) * 100, left: 0, right: 0, borderTop: "2px solid rgba(255,0,0,0.7)", color: "#f33", fontSize: 26, fontFamily: "monospace" }}>{(i + 1) * 100}</div>
    ))}
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Reel" component={Reel} width={1080} height={1920} fps={30} durationInFrames={30} defaultProps={plan as unknown as Plan} calculateMetadata={calcReel} />
    <Composition id="Split" component={SplitReel} width={1080} height={1920} fps={30} durationInFrames={30} defaultProps={upsc as unknown as SplitPlan} calculateMetadata={calcSplit} />
    <Composition id="Grid" component={Grid} width={1080} height={1920} fps={30} durationInFrames={1} defaultProps={{ video: "footage/main.mp4", at: 60 }} />
  </>
);
