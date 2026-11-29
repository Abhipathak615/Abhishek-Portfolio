# Editing style guide — the Kallaway-style DNA

Consolidated from Ref A (Kallaway), Ref B (Hinglish AI-tools reel) and Ref C
(the user's approved edit). Evidence lives in `assets/style-reference-notes.md`.
Each rule is tagged **MUST** (defines the style), **REC** (recommended) or
**OPT** (only when the content calls for it).

## 1. Editing identity
- **MUST** Creator-led educational reel: a human talking + a visual for every
  idea. The speaker never fully disappears — when graphics take over, the
  speaker stays in the bottom frame.
- **MUST** Premium-minimal look: airy canvas, few colours, one accent, clean
  type. Energy comes from *frequency of change*, not from loud effects.
- **MUST** Show, don't tell: prefer real UI, real output, real footage over
  abstract decoration.

## 2. Visual language
Two layouts only:

| Layout | Use for | Spec |
|---|---|---|
| **B — canvas split** (≈60–80% of runtime) | anything that can be shown: nouns, numbers, lists, steps, proof | light canvas; headline top; graphic zone; caption above speaker frame; speaker in rounded frame at bottom (top edge ≈ 60–62% of height, width ≈ 73–75%) |
| **A — full-screen speaker** (≈20–40%) | hook line, problem/pain line, opinions, "you can just…", objections ("free", "easy"), CTA | original footage, punch-ins 100↔115%, captions lower-middle in white |

- **MUST** Light canvas by default: off-white `#F4F4F4`–`#F5F3F4`, faint grid,
  soft warm glow (peach `#F7E2DE`, top-right) — the glow is Ref B's signature,
  the grid is Ref A/C's; use both at low intensity.
- **MUST (user)** Speaker frame shows the original background with the **head
  popping out above the frame edge** (Ref C). Ref B uses a plain card — fall back
  to plain card only if the matte is unusable (fast hands, busy hair).
- **REC** Cards: white or near-black, radius ≈ 3–4% of width, soft shadow, no
  heavy borders; slight tilt (±2–4°) for stock-footage cards (Ref C), none for
  UI screenshots (Ref B).
- **OPT** Dark canvas variant (Ref A) only on request.

## 3. Timeline & pacing rules
- **MUST** One new visual every **1.5–2.5 s** in layout B; nothing static for
  more than 2.5 s (a karaoke caption or counter counts as motion).
- **MUST** Hook: ≥3 visual states in the first 1–3 s (face → shrink-to-card or
  cut → hero graphic).
- **MUST** Trim all dead air; pauses ≤ 0.25–0.35 s; remove retakes/repeats.
- **MUST** Change layout on *meaning*, not on a timer: cut to A on claims,
  feelings, objections, CTA; cut back to B when the next showable noun arrives.
- **REC** Accelerate (0.5–0.8 s beats) on lists, quantities and "range" lines;
  decelerate (2–4 s A-shots) on the problem and the payoff.
- **REC** 4–6 A-blocks per 60 s, each 1.5–4 s.
- **OPT** A deliberate 0.1–0.2 s empty-canvas "breath" between unrelated graphics.

## 4. Typography system → `typography-guide.md`
Captions karaoke (Ref B) or word-pop (Ref A); headline bold sans + one italic
serif word; numbers huge; one red emphasis per line max.

## 5. Motion graphics system → `motion-graphics-guide.md`
Spring-in, fade-out, word-by-word builds, count-ups, typing, ticks, staggered
pills, outline callouts, orbit/scatter, slow push on screenshots.

## 6. B-roll selection rules
1. **MUST** Every concrete noun/claim gets a visual *on the word* (±3 frames).
2. **MUST** Priority order: (a) real product/UI/screen recording or the user's
   own footage → (b) the product's real output → (c) licensed stock footage
   (vidIQ `vidiq_find_broll` / Pexels, credited) → (d) built graphic (UI
   simulation, diagram, counter) → (e) AI-generated image/video (prompts in
   `storytelling-guide.md` §6). Never generic decoration.
3. **MUST** Simulate UI when the point is a *process* (chat bubbles for
   iterations, prompt box for "just type", checklist for "it does X, Y, Z",
   phone grid for "your channel", comment box for CTA).
4. **REC** Lists → one visual per item, swapped on each item word.
5. **REC** Quantities → counter (see motion guide) + montage of examples.
6. **REC** Contrast/pain → dark card or red element; solution → light/green.
7. **OPT** Pop-culture or archival cutaway ≤ 1.5 s, inside a card.
8. **MUST NOT** Use war, gore, real victims, other creators' faces/logos as
   decoration, or unlicensed clips.

## 7. Colour & image treatment
- **MUST** One accent: red-orange (`#D9381E` Ref C / `#E75F58`–`#FE583C` Ref B).
  Green `#16A34A` only for "good/after" states.
- **MUST** Speaker footage stays natural; light warm-contrast grade at most
  (+contrast, slight warmth) — do not stylise skin.
- **REC** Stock clips: match to canvas warmth (slight warm, −5% saturation if
  clashing); dark UI screenshots are fine as contrast blocks.
- **OPT** Subtle drop shadow on the popped-out head.

## 8. Sound design system → `sound-design-guide.md`
Voice first; continuous low bed; music lift at the solution turn; whoosh on
layout/scene change, pop/click on UI reveals, tick on counters/checkboxes,
typing clicks on typing, impact on big words; −14 LUFS.

## 9. Storytelling framework → `storytelling-guide.md`
Hook promise → mechanism → proof → pain → solution → how-to → payoff list →
range → scale → objection removal → CTA.

## 10. Transitions & effects
| Transition | When | Rule |
|---|---|---|
| Hard cut | A↔B layout switches, montage swaps | **MUST** default |
| Morph full frame → card | once, at the hook (A → B) | **MUST** 18 frames, easeInOutCubic; spec in `morph-transition.md` |
| Fade-through-canvas | between unrelated graphics in B | **REC** 4–6 frames out, next springs in |
| Spring-in | every new card/pill/word | **MUST** |
| Push-in/scroll | screenshots/screen recordings | **REC** 3–8% over the hold |
| Text behind head | ONE big word per video (e.g. FREE) | **OPT** needs matte |
| Whip, glitch, spin, zoom-blur, light leaks | — | **MUST NOT** (not in this style) |

## 11. Do's and Don'ts / anti-overuse caps
Do: sync visuals to words; keep the speaker visible; reuse the same 3–4 card
styles; let empty canvas breathe; keep captions readable (contrast ≥ 4.5:1).
Don't, per 60 s video:
- more than **1** text-behind-head moment, **1** shrink transition, **2** counters,
  **1** checklist, **1** comment/CTA overlay;
- more than **1** red emphasis word per caption line, **1** italic word per headline;
- stack two motion effects on one element (no spin+bounce+glow);
- add a graphic when the line is emotional/opinion — cut to A instead;
- use stock footage that contradicts the voice (mood or literal mismatch).

## 12. Signature techniques (in order of identity value)
1. Light canvas split + rounded speaker frame (head pop-out per user).
2. Word-synced visual changes every ~2 s.
3. Karaoke caption with one italic-serif (often red) emphasis word.
4. Bold-sans + italic-serif headline pairs built word by word.
5. Count-ups landing on a red-orange number.
6. UI simulations (prompt box typing, chat bubbles, checklists, phone grid,
   comment box).
7. Full-screen face breaths on claims, objections and CTA.
8. Fade-through-canvas between graphics; hard cuts between layouts.
9. One giant serif word behind the head.
10. Whoosh/pop/tick SFX on a quiet bed that lifts at the solution.

## Applying to different content
- **Tool/app explainer** (Ref B): heavy UI simulation + screenshots; counters
  for features/numbers.
- **Life hack / how-to** (Ref C): stock footage per step, step cards, before/after
  illustration, "48 hours"-type number slam.
- **Framework / opinion** (Ref A): diagrams (steps, timelines, loops), named
  framework title card, more A-time.
- **Story/news**: archival screenshots/headlines in cards, timeline graphic,
  fewer counters.
- **No speaker footage (voiceover only)**: keep layout B without the frame; give
  the caption the bottom third; use more B-roll.
