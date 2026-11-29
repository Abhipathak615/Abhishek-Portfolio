# Signature morph: full frame → bottom speaker card (Ref B, 0.53–1.17 s)

Measured frame-by-frame at the source's native 30 fps (720×1280; values below
also scaled to 1080×1920). `[meas]` = pixel-measured, `[inf]` = inferred.

## What happens (one move, four layers)
1. **Footage scales down** uniformly from 100% → **71.8%**, anchored on the
   horizontal centre (card centre stays at x = 50% on every frame) `[meas]`.
2. **Footage slides down**: content offset 0 → **+655 px** (720h) / **+983 px**
   (1920h), on the *same* curve as the scale `[meas]`.
3. **Rounded mask (the card) rides on top of the footage**, cropping its top:
   crop grows 0 → ≈145 px (720h) / ≈218 px (1920h), so the card's top edge lands
   just above the hair. Card bottom bleeds off-frame; corner radius 0 → 16 px
   (720w) / **24 px** (1080w) `[meas]`. Final card: left 14%, width 71.8%,
   top **62.5%** of frame height `[meas]`.
4. **Canvas is already underneath** (revealed, not faded): off-white with the
   peach glow visible by frame 18 `[meas]`. The blurred thumbnail collage fades
   in frames 24→31; the hero logo springs in frames 31→35 with a red glow `[obs]`.

Captions: the white full-frame caption shrinks *with* the footage and fades
(frames 24–27); a black caption appears above the card on frame 28 (a hard
swap, no motion) `[obs]`.

## Timing & easing
- Keyed **frame 15 → frame 33 (0.500 s → 1.100 s) = 18 frames / 0.6 s**;
  visible motion starts frame 17, 50% at frame 24, 95% at frame 29 `[meas]`.
- Scale, slide and crop share **one** progress curve, and it is **easeInOutCubic**:
  fitted to all 17 measured frames with RMSE 0.008 — every frame within 0.001
  of `p = x<.5 ? 4x³ : 1 − (−2x+2)³/2`, `x = (frame − 15)/18` `[meas]`.
  (Sine/quad fits were 2× worse.) Equivalent bezier: **cubic-bezier(0.65, 0, 0.35, 1)**.
- After Effects: Easy Ease, then Graph Editor speed **influence ≈ 65% on both
  keys** (≈ the cubic in-out shape) `[inf]`.
- No overshoot, no motion blur visible `[obs]`.

## Per-frame data (720×1280 source)

| frame | t (s) | progress | card width | card left | card top | footage scale | footage offset y |
|---|---|---|---|---|---|---|---|
| 16 | 0.533 | 0.00 | 720 | 0 | 0 | 1.000 | 0 |
| 17 | 0.567 | 0.005 | 720 | 0 | 4 | 1.000 | 3 |
| 18 | 0.600 | 0.02 | 716 | 2 | 15 | 0.994 | 10 |
| 19 | 0.633 | 0.04 | 712 | 4 | 35 | 0.989 | 24 |
| 20 | 0.667 | 0.08 | 704 | 8 | 68 | 0.978 | 50 |
| 21 | 0.700 | 0.15 | 690 | 15 | 118 | 0.958 | 89 |
| 22 | 0.733 | 0.23 | 673 | 24 | 188 | 0.935 | 143 |
| 23 | 0.767 | 0.35 | 650 | 35 | 281 | 0.903 | 215 |
| 24 | 0.800 | 0.50 | 620 | 50 | 400 | 0.861 | 307 |
| 25 | 0.833 | 0.65 | 590 | 65 | 518 | 0.819 | 399 |
| 26 | 0.867 | 0.76 | 568 | 76 | 611 | 0.789 | 471 |
| 27 | 0.900 | 0.85 | 550 | 85 | 681 | 0.764 | 526 |
| 28 | 0.933 | 0.91 | 536 | 92 | 731 | 0.744 | 580 |
| 29 | 0.967 | 0.95 | 528 | 96 | 764 | 0.733 | 616 |
| 30 | 1.000 | 0.98 | 523 | 98 | 784 | 0.726 | 637 |
| 31 | 1.033 | 0.99 | 520 | 100 | 795 | 0.722 | 649 |
| 32 | 1.067 | 1.00 | 517 | 101 | 800 | 0.718 | 655 |

(Footage offset from tracking the hair line; frames ≥ 27 the hair meets the
card edge, so the last rows are bounded estimates.)

## Sound under the morph `[meas → inf]`
Energy below 150 Hz rises ≈ +30 dB from frame 17 to frame 35 (low whoosh/swell
building through the move); a bright transient at frames 32–33 coincides with
the logo landing (pop/sparkle). Speech overlaps, so exact SFX are inferred.
Recipe: low whoosh starting on frame 0 of the morph, peaking at settle; soft
pop on the hero element landing.

## Rebuild — Remotion (1080×1920)
```tsx
// progress over 18 frames starting at frame M, easeInOutCubic (measured)
const x = Math.min(Math.max((frame - M) / 18, 0), 1);
const p = x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
// or: interpolate(frame, [M, M + 18], [0, 1], {easing: Easing.bezier(0.65, 0, 0.35, 1), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
const s = 1 - 0.282 * p;                 // footage scale 1 → 0.718
const ty = 983 * p;                      // footage slide (px)
const W = 1080 * s, left = (1080 - W) / 2;
const cardTop = ty + 218 * p;            // mask top = footage top + crop
const r = 24 * p;                        // corner radius
// <div style={{position:'absolute', left, top: cardTop, width: W, height: 1920 - cardTop + 80,
//   borderRadius: r, overflow:'hidden', boxShadow:`0 -6px 40px rgba(0,0,0,${0.18*p})`}}>
//   <div style={{position:'absolute', left:0, top: ty - cardTop, width: W, height: 1920*s}}>
//     <OffthreadVideo src={cut.mp4} .../></div></div>
// collage: opacity interpolate(frame,[M+9,M+16],[0,0.35]); hero: Pop at M+16
```
With the user's head pop-out frame, morph into `FRAME/SPK` instead: interpolate
footage scale 1→`SPK.k`, offset 0→`SPK.top`, mask to `FRAME` (x, top, w, r)
with the same `p`, and fade the head cut-out layer in over the last 4 frames.

## Rebuild — After Effects
1. Precomp the speaker footage (`SPK`, 1080×1920). In the main comp add a shape
   layer "Card" (rectangle 1080×1920, roundness 0) and set SPK's Track Matte =
   Alpha → Card.
2. Keyframe at morph start (0 f) and +18 f:
   - SPK: Scale 100 → 71.8%, Position y 960 → 960 + 983·… (anchor at top-centre:
     set Anchor Point to (540,0), Position (540,0) → (540,983)).
   - Card: Size 1080×1920 → 776×(to bottom), Position so top = 0 → 1201, Roundness 0 → 24.
3. Select all keys → **Easy Ease (F9)**; Graph Editor → Keyframe Velocity:
   influence **≈ 65%** in and out (easeInOutCubic); no overshoot.
4. Canvas layers sit under everything from frame 0 (they're revealed, not faded).
   Collage opacity 0 → 35% from +9 f to +16 f; hero logo scale 0 → 100% spring
   at +16 f (Ease and Wizz back, or overshoot 105% → 100%).
5. Caption: full-frame caption layer parented to SPK and faded 100 → 0 over
   +9…+12 f; canvas caption (black) appears hard at +13 f above the card.
6. Low whoosh from +2 f peaking at +17 f; pop at +17 f (hero lands).

## Premiere Pro
Footage clip: Motion → Scale 100 → 71.8, Position y 960 → 1943 (anchor 540,0
→ set Anchor Point 540,0 first), add **Crop** Top 0 → 15% and Mask with feather
0 / rounded rectangle (or use AE dynamic link for true rounded corners).
Right-click keys → Ease In + Ease Out, then drag the velocity handles to ≈65% influence (18-frame move). Place canvas graphics on V1 under it.

## Use rules
- **Once per video**, at the hook (≈0.5–1.5 s), to announce "demo mode". All
  later A↔B switches are hard cuts `[obs]`.
- Start it on a word boundary; the hero graphic should land with the next key noun.
