# Typography guide

Fonts are chosen to *match the look* of the references; the references' actual
fonts are unverified. Defaults: **Inter** (sans) + **Instrument Serif Italic**
(accent) + optional **Playfair Display Black** (display word behind head).
In Remotion install fonts system-wide (`~/.fonts` + `fc-cache -f`); never load
via FontFace/delayRender (caused render hangs).

## Hierarchy (1080×1920)

| Role | Font | Size | Weight / case | Colour | Position |
|---|---|---|---|---|---|
| Headline | Inter + Instrument Serif Italic word | 78–88 px (serif +10%) | 800 / Title Case | `#0A0A0A` | centred, y 96–260 |
| Caption (layout B) | Inter | 56–66 px | 600–800 / sentence case | spoken `#111111`, upcoming `#C5C3C4` | centred, ≤ 2 lines, just above speaker head |
| Caption (layout A) | Inter | 64–78 px | 700–800 / sentence | spoken `#FFFFFF`, upcoming `rgba(255,255,255,.55)`, shadow `0 2px 14px rgba(0,0,0,.6)` | centred, y ≈ 1250–1400 |
| Emphasis word | Instrument Serif Italic | same as line ×1.1 | 400 italic | black, or accent red for the payoff word | inline |
| Big number | Inter | 180–400 px | 900, tracking −3% | black while counting, accent on landing | graphic zone centre |
| Unit after number | Instrument Serif Italic | 40–45% of number | italic | `#2A2A2A` | under/after number |
| Display word behind head | Playfair Display Black (Didone look) | 220–300 px | caps | white | top third, behind head (matte) |
| Labels / pills | Inter | 26–36 px | 600 | muted `#6B6B6B` or white on accent | in cards |

## Rules
- **MUST** Sentence case captions; Title Case headlines; caps only for the one
  display word.
- **MUST** One italic-serif word per headline; at most one emphasis word per
  caption line; red only for the payoff word (≈ 1 per 5–8 s).
- **MUST** Captions synced per word from the transcript (word timestamps).
- **Caption mode** — choose one per video:
  - **Karaoke (Ref B, default for multi-word lines):** show the whole phrase
    (≤ 2 lines, ≤ 7 words); each word switches grey→black (or grey→white on A)
    at its start time; next phrase replaces on phrase end.
  - **Word-pop (Ref A/C):** 1–3 words at a time, snap-scale 0.85→1 in 3 frames.
- **REC** Headline builds word-by-word with the speech ("Only" → "Only *2 lines*" →
  "Only *2 lines* of code"), each word fade+rise 6 frames.
- **REC** Line height 1.02–1.1 for headlines, 1.15 for captions; max width 900 px.
- **MUST** Hinglish speech → Roman-script captions (Inter has no Devanagari);
  offer Devanagari (Noto Sans Devanagari) if asked.
- **MUST NOT** stroke/outline captions, rainbow colours, emoji in captions,
  more than two font families + the one display word.

## Implementation
- **Remotion:** `G.Mixed` renders `[text, serif?]` segments; caption component in
  `template/src/Reel.tsx` (extend with a karaoke mode: render the phrase, colour
  each word by `frame >= f(word.start)`).
- **Premiere:** Essential Graphics text → caption track from transcript
  (Text panel → Transcribe → Create captions), style: Inter 600, upcoming words
  via a second caption track at 40% opacity under a word-highlight preset, or
  build karaoke in AE.
- **After Effects:** one text layer per phrase; Animator → Fill Color (black)
  with Range Selector Based on Words, Start keyed by word time (or expression
  driven from a marker per word); emphasis words as separate layers in serif.
