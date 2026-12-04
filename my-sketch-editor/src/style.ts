import { continueRender, delayRender, Easing } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";
import { loadFont as loadKalam } from "@remotion/google-fonts/Kalam";
import pack from "./style.json";

export const S = pack;

// Faces. Virgil (the pack's body/label face) is not on Google Fonts and has no Devanagari,
// so Kalam (a handwritten Latin + Devanagari face) carries body, label and captions.
// Anton and Caveat have no Devanagari either: Kalam follows them in each stack, so Hindi
// words inside a display or accent line fall back to it glyph by glyph.
const anton = loadAnton("normal", { weights: ["400"], subsets: ["latin"] });
const caveat = loadCaveat("normal", { weights: ["400"], subsets: ["latin"] });
const kalam = loadKalam("normal", { weights: ["400", "700"], subsets: ["latin", "devanagari"] });

// Hold every frame until all faces, weights and scripts are really loaded (a lazily fetched
// weight or subset otherwise draws as invisible text on some frames of a parallel render).
const fontHandle = delayRender("fonts", { timeoutInMilliseconds: 60000 });
Promise.all([
  anton.waitUntilDone(),
  caveat.waitUntilDone(),
  kalam.waitUntilDone(),
  ...["400", "700"].flatMap((w) => [
    document.fonts.load(`${w} 60px "${kalam.fontFamily}"`, "Aa"),
    document.fonts.load(`${w} 60px "${kalam.fontFamily}"`, "अआ"),
  ]),
  document.fonts.load(`400 60px "${anton.fontFamily}"`, "Aa"),
  document.fonts.load(`400 60px "${caveat.fontFamily}"`, "Aa"),
])
  .then(() => document.fonts.ready)
  .then(() => continueRender(fontHandle))
  .catch((e) => {
    console.error(e);
    continueRender(fontHandle);
  });

export const FONT = {
  display: `${anton.fontFamily}, ${kalam.fontFamily}, sans-serif`,
  accent: `${caveat.fontFamily}, ${kalam.fontFamily}, cursive`,
  body: `${kalam.fontFamily}, cursive`,
  label: `${kalam.fontFamily}, cursive`,
};

// reference size -> CSS font-size
export const FACTOR = { display: 0.9, accent: 1.25, body: 1.25, label: 1.15 };
export const fs = (voice: keyof typeof FACTOR, ref: number) => ref * FACTOR[voice];

export const P = S.palette;
export const HERO: Record<string, string> = {
  win: P.win,
  pink: P.extended.pink,
  green: P.extended.green,
  orange: P.extended.orange,
};

export const W = 1080;
export const H = 1920;
export const M = S.composition.margin; // 96
export const MEASURE = W - 2 * M; // 888
export const TOP = S.composition.top; // 230
export const GAP = S.composition.gap;

const b = (a: number[]) => Easing.bezier(a[0], a[1], a[2], a[3]);
export const ARRIVE = b(S.motion.reveal.bezier);
export const LEAVE = b(S.motion.leave);
export const GLIDE = b(S.motion.glide);
export const INOUT = Easing.bezier(0.45, 0, 0.55, 1);
export const SPRING = { mass: 1, stiffness: 188.8, damping: 11.1 };
