---
name: kallaway-style
description: Edit a raw talking-head reel (9:16) in the "Kallaway style" — fast-paced educational creator edit with a dark dot-grid canvas, speaker in a rounded bottom card, animated framework diagrams up top, word-by-word white Inter captions, bold-sans + italic-serif headlines, red accents, whoosh/pop/bass-hit SFX and a "Comment KEYWORD" CTA. Use whenever the user says "kallaway style", hands over a raw talking-head video to edit "like Kallaway", or asks for this split-screen framework-reel look.
---

# Kallaway Style — talking-head reel edit

Reverse-engineered from @kallawaymarketing reels (Nov 2026 study of 4 reels:
"Dopamine Addiction Loop" 1.3M plays, "Claude social media machine" 941K,
"Comprehension Maxxing", "Application Content"). This file is the spec; follow
it as the house style when editing the user's raw footage. Recreate the *style*
with original graphics — never copy his logo, name, footage or exact assets.

---

## 1. Format at a glance

| Item | Spec |
|---|---|
| Canvas | 1080×1920, 30 fps (keep source fps if 25/60) |
| Length | 45–120 s; sweet spot 60–95 s |
| Pace | 4–7 visual changes per 10 s. Nothing static for > 2.5 s |
| Two layouts | **A. Full-screen talking head** · **B. Split: graphic top / speaker card bottom** |
| Ratio of time | ~40% layout A, ~60% layout B |
| Mood | Dark, high-contrast, premium, "tech-studio" |

---

## 2. Colour palette (dark theme — default)

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#0D0D0F` | Canvas behind everything in layout B |
| `--grid-dot` | `#FFFFFF` @ 6–8% opacity | 24–32 px dot grid on the canvas (subtle vignette to black at edges) |
| `--card` | `#1A1A1A` | Matte charcoal cards, badges, timelines |
| `--card-stroke` | `#FFFFFF` @ 12% | 1 px card borders |
| `--text` | `#FFFFFF` | Captions, headlines |
| `--text-muted` | `#E5E5E5` / `#A3A3A3` | Italic serif accents, labels |
| `--accent` | `#E53935` (range `#D32F2F`–`#FF3B30`) | THE accent: dots, underlines, highlight pills, glows |
| `--good` | `#22C55E` | Positive state (green → red gradients for "losing X") |
| `--warn` | `#F5A623` | Gold/amber, sparingly (chips, coins, money) |

**Light variant** (use for tool/product/AI tutorials, like the Claude reel):
canvas `#F4F4F4` with light-grey grid-paper lines, black text `#000000`,
white cards with soft drop shadow + grey border, accent stays red-orange
`#D9381E`, hand-drawn black curved arrows as annotations.

Rule: one accent colour per reel. Red glow (`box-shadow: 0 0 40px #E5393566`)
behind hero graphics.

---

## 3. Typography

| Role | Font | Weight / case | Size @1080w |
|---|---|---|---|
| Captions | **Inter** (alt: SF Pro Display, Neue Montreal) | Bold 700–800, lowercase/sentence case | 64–76 px |
| Headline (top) | Inter Bold **+ one word in italic serif** | Title Case | 72–88 px |
| Italic serif accent | **Instrument Serif Italic** (alt: Playfair Display Italic, Georgia Italic) | Regular italic | same size as headline, +5% |
| Labels/badges | Inter SemiBold | Title Case | 28–36 px |
| Big numbers/years | Inter ExtraBold | — | 140–200 px |

Signature headline pattern: `How to make your` (Inter Bold) newline
`*Storytelling* addictive` — the key noun in italic serif, often with a thin
red underline (`#D9381E`, 4–6 px) under the sans part. Examples:
"Best *Storytelling Hack*", "Claude Just *Changed* Social Media Forever".

Fonts are installed here (`/usr/share/fonts/opentype/inter`). Fetch Instrument
Serif from Google Fonts in the render project.

---

## 4. Captions

- **1–3 words per beat**, word-by-word, synced to the transcript.
- Pure white, no stroke, no box, no emoji; optional soft shadow `0 2px 12px #0008`.
- **Animation:** hard snap in — scale 0.85→1.0 over 3 frames, no motion blur. Out = cut.
- **Position:**
  - Layout B: centred, just **above the speaker card** (y ≈ 1170–1230 px).
  - Layout A: centred, lower third (y ≈ 1350–1450 px), clear of the chin.
- Keyword emphasis: same white, slightly larger (+10%) or italic serif word. Don't
  rainbow-colour captions. At most 1 red word per sentence, and only for the
  payoff word.

---

## 5. Layouts

### A. Full-screen talking head
- Medium close-up, chest up, eyes at upper third.
- Used for: hook delivery line, opinions, transitions, "here's the thing" beats, CTA ask.
- **Punch-ins:** alternate 100% ↔ 115–120% scale every 1.5–3 s on emphasis
  phrases (hard cut, no animated zoom). Never two consecutive cuts at the same scale.

### B. Split screen (the signature)
- Canvas `--bg` + dot grid full-frame.
- **Speaker card:** bottom ~35–40% of frame, ~94% width (x margin 32 px),
  height ≈ 680–760 px, `border-radius: 28px`, 1 px `--card-stroke`, crop the
  speaker chest-up inside it (face in upper half of the card).
- **Headline** pinned at top (y ≈ 120–260 px), stays for the whole section.
- **Graphic zone** between headline and caption (y ≈ 300–1120 px).
- Switch A↔B with a hard cut + whoosh, or the speaker card springs from full
  frame down into its slot (scale+translate, 10–12 frames, ease-out-back).

---

## 6. Graphics library (build these as reusable components)

All enter with **spring scale 0.8→1.0 + 40 px slide-up, 8–12 frames**, many
staggered 3–4 frames apart. Exits: fade+scale-down 6 frames, or push-slide.

1. **Framework steps** — numbered cards "Step 1 / Step 2 / Step 3" (`--card`,
   radius 20, serif-italic step name, Inter label). Reveal one per spoken step.
2. **Timeline** — horizontal line with year nodes (2021 → 2024 → 2026), dark
   pill badges with 1 px border, red tracking dot that slides between nodes,
   vertical stems to category badges. Pan the timeline as the story moves.
3. **Retention / analytics card** — dark UI card with a line chart (retention
   curve dropping), green→red gradient bar.
4. **Phone / reel mockups** — 9:16 tiles, radius 16, drop shadow, playing real
   example clips. Floating constellation or 3×3 grid popping in sequentially.
5. **16:9 monitor card** — rounded frame showing a YouTube example with an
   animated progress bar under it.
6. **Diagram hero** — one central glowing shape per concept (loop/infinity,
   funnel/cone, brain, A-vs-B diverging paths). Red neon stroke drawn on
   (stroke-dashoffset), soft pulse glow.
7. **Highlight pill** — red `#E53935` rounded rect with white italic-serif text
   (e.g. "*Storytelling Hack*") dropped into the middle of a collage.
8. **Document / analysis cards** — white or charcoal cards with bullet rows
   that type/stagger in, connected by curved arrows to labels.
9. **Big text slam** — single huge word/number (e.g. "2024") centre screen
   with a bass hit.
10. **CTA card** — grid of doc/PDF pages or the video thumbnail floating, plus
    a red/white pill: `Comment "KEYWORD" To Get The Doc`.

B-roll: real creator examples, screen recordings and 1–2 s pop-culture
cutaways — always *inside* a rounded card, rarely full-bleed. Use only footage
the user owns or supplies (or clearly licensed stock).

---

## 7. Sound design

| Event | SFX | Level |
|---|---|---|
| Every layout switch / card entrance / slide | Short air whoosh | −18 dB |
| Icon, caption-keyword, badge, timeline stop | Soft UI pop / click | −22 dB |
| Big reveal, title lock, number slam, chart drop | Sub-bass impact / boom | −14 dB |
| Grid/snapshot reveal | Camera shutter / snap | −20 dB |
| Thematic | Literal foley (slot machine, cards…) | −20 dB |

Music: continuous low dark-synth / lo-fi tech beat, ducked to **−28 to −32 dB
under voice** (voice normalised to −14 LUFS integrated, peaks −1 dBTP).
Light compression + de-ess on voice; high-pass 80 Hz.

---

## 8. Story & structure (edit the script to fit)

1. **Hook (0–3 s):** claim + named concept. Patterns used:
   - "The reason your videos ___ is because you're ___."
   - "Here's how to make your ___ so ___ it's impossible to ___."
   - "This is the best ___ hack for ___. It's called **{Named Framework}**."
   Visual changes **3 times in the first 3 s** (title card → collage → speaker).
2. **Name it:** "It's called ___" → italic-serif title card.
3. **Problem/context** with a diagram or chart.
4. **Steps 1–3/4**, one graphic per step, with a real example each.
5. **Twist / payoff** — big text slam or diagram completion.
6. **CTA (last 6–10 s):** layout A or CTA card → `Comment "WORD" to get the doc/video`.

Cut ruthlessly: remove all silences > 0.25 s, breaths, filler ("um", "so
basically"), and retakes (keep the last good take).

---

## 9. Workflow when the user hands over a raw reel

1. **Ingest** — `ffprobe` the file (res, fps, duration, rotation). Copy to the
   scratchpad; never modify the original.
2. **Transcribe with word timestamps** — `pip install faster-whisper` (model
   `small` or `medium`, `word_timestamps=True`) → `words.json`.
3. **Rough cut** — build an EDL from the transcript: drop silences > 0.25 s
   (`ffmpeg silencedetect=noise=-35dB:d=0.25`), fillers and retakes. Show the
   user the proposed cut list (kept vs. removed lines) before rendering if the
   cut is aggressive.
4. **Beat sheet** — map the cut transcript to the structure in §8. For each
   beat choose: layout A/B, punch-in scale, headline, graphic from §6, SFX.
   Write it to `beats.json` and summarise it to the user.
5. **Build** in **Remotion** (load `remotion:remotion-best-practices`, and
   `remotion:remotion-captions` for word captions): composition 1080×1920;
   components `DotGridBg`, `SpeakerCard`, `Headline`, `Caption`, `StepCard`,
   `Timeline`, `HighlightPill`, `BigText`, `CTA`. Tokens from §2–3 in one theme file.
6. **Audio** — voice chain + ducked music + SFX placed on beat events (§7).
   Mix in ffmpeg or Remotion `<Audio>`. Ask the user for a music track (or
   use a royalty-free one they approve).
7. **Render** H.264, CRF 18, `yuv420p`, AAC 192k, `+faststart`, 1080×1920.
8. **QC** — grab stills at hook, each step and CTA (Playwright/ffmpeg frames
   at deviceScaleFactor 1), check: captions never overlap the face or card
   edge; nothing static > 2.5 s; 3 changes in first 3 s; loudness −14 LUFS.
   Then deliver the MP4 + a short changelog of the edit decisions.

### Things to ask the user (only if not already given)
- The CTA keyword ("Comment ___") and what they're giving away.
- Dark (default) or light variant.
- Any B-roll/examples/screenshots they want shown; brand accent colour if not red.

---

## 10. Quick checklist
- [ ] Dark dot-grid canvas, speaker in rounded bottom card for ~60% of runtime
- [ ] Headline = Inter Bold + one italic-serif word, top of frame
- [ ] White Inter Bold captions, 1–3 words, snap-in, above the card
- [ ] Single red accent; glow behind hero graphic
- [ ] One graphic per idea/step, spring-in animations, staggered
- [ ] Punch-ins 100↔115% on full-screen shots
- [ ] Whoosh on every move, pop on every element, bass on reveals, ducked music
- [ ] Hook changes 3× in 3 s; "It's called ___" naming beat; Comment-keyword CTA
