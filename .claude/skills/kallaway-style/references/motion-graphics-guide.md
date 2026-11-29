# Motion graphics guide

Feel: crisp, light, springy; nothing floats aimlessly; motion starts on the
word. 30 fps. Motion blur off (not observed). No 3D camera.

## Core animation recipes

| # | Element | Spec (frames @30fps) | Remotion (`template/src/Graphics.tsx`) | After Effects |
|---|---|---|---|---|
| 1 | **Spring-in** (cards, pills, words) | scale 0.8→1, y +40→0, opacity 0→1 in 4; spring damping≈13, stiffness≈180 | `Pop` | Scale/Position keys 0→10f, Easy Ease Out 80% influence, slight overshoot (Ease and Wizz "back" or 2-key overshoot 104%) |
| 2 | **Fade-out to canvas** | opacity 1→0 + scale 1→0.97 in 4–6 | wrap scene end with interpolate | Opacity keys, Easy Ease In |
| 3 | **Morph full frame → bottom card** (hook A→B) — see `morph-transition.md` | 18 frames easeInOutCubic (bezier .65,0,.35,1): footage scale 1→0.718 + slide down 983 px, rounded mask top crops 218 px, radius 0→24, canvas revealed underneath | interpolate `left/top/width/height/borderRadius` between A and B geometry over the transition | Precomp footage; animate Scale+Position, rounded-rect mask with Roundness keyed; Easy Ease |
| 4 | **Headline word build** | each word fade+rise 12 px over 6 at its spoken time | split headline into timed segments | Text Animator Opacity+Position, Range Selector by Words, keyed to word markers |
| 5 | **Karaoke caption** | word colour grey→black at word start (hard switch, no fade) | per-word span colour by frame | Fill Color animator, Range Start by word markers |
| 6 | **Count-up** | ease-out over 0.6–1.5 s, integer steps; land on accent colour + 1-frame scale 1.06 | `Math.round(interpolate(...))` (see `Temp`, `FortyEight`) | Slider Control + Source Text expression `Math.round(effect("Slider")(1))` |
| 7 | **Typing** | 1 char / 1–2 frames, caret blink 15f | slice string by frame | Text Animator Opacity 0 by Characters, Range Start 0→100 |
| 8 | **Checklist tick** | box→filled + check stroke draw 6 frames, per spoken item | stroke-dashoffset | Trim Paths on check shape |
| 9 | **Staggered pills/tiles** | spring-in with 2–4 frame stagger | `Pop delay={i*3}` | offset layers by 3f (Sequence Layers) |
| 10 | **Outline callout** | red rounded-rect stroke draws on over 8 frames around the line being read | SVG rect dash | Trim Paths 0→100 on rect stroke 3px `#E75F58` |
| 11 | **Orbit/scatter** | mini cards spawn around centre logo at random radii, spring-in, slow drift 2–4 px/s | Pop + position random seeded | Repeater or individual layers + wiggle(0.5,4) |
| 12 | **Screenshot push** | scale 1→1.05 or vertical scroll over hold | `scale(1+lf*0.0006)` | Scale keys linear |
| 13 | **Text behind head** | giant serif word layered between background and speaker matte; fade+scale 1.05→1 in 8 | render word under `Cutout` layer in layout A | Roto Brush 3 / Rotobrush matte of speaker, word layer below the matte copy |
| 14 | **Comment box CTA** | white rounded input slides up 30 px + fades in 8; types text; "+ Follow" pill pops | Pop + typing | Shape layer + text typing preset |
| 15 | **Head pop-out frame** (user) | frame video + cutout copy aligned; cutout clipped to above frame top | `Speaker` in `Reel.tsx` (`FRAME`, `SPK`) | Duplicate footage layer above; apply Roto matte; mask it to the area above the frame |

## Layering order (layout B, bottom → top)
canvas (bg + grid + glow) → blurred collage (optional, ≤ 25% opacity, hook only)
→ headline → graphic/footage cards → speaker frame (original bg) → speaker head
cut-out (above frame only) → caption → CTA overlays.

## Premiere Pro implementation
- Sequence 1080×1920, 30 fps. V1: canvas (Color Matte `#F5F3F4` + grid PNG +
  glow PNG). V2: graphics/B-roll (nested AE comps or clips in rounded-corner
  Crop + Drop Shadow). V3: speaker frame (footage, Transform scale 75%, Crop to
  frame, Rounded corners via Essential Graphics mask or AE). V4: head cut-out
  (footage with Roto from AE / Ultra Key not suitable — use AE Roto Brush
  dynamic link). V5: captions. Layout A: footage on V3 full-frame, Scale 100/115
  alternating on cuts.
- Use **Dynamic Link** AE comps for counters, typing, checklists, karaoke.

## After Effects build notes
- Master comp 1080×1920; precomps per graphic beat named `B_03_counter`, etc.
- Use markers on the voiceover layer per word (import transcript) and drive
  reveals with `marker.key(n).time` so retiming the voice re-syncs graphics.
- Global controls: accent colour, canvas colour, font sizes in a Controls null.

## Consistency rules
- Same spring settings everywhere; same exit; same card radius/shadow.
- One "hero" motion per beat (e.g. counter OR typing, not both on one card).
- Animation must begin within ±3 frames of the triggering word.
