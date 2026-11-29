# Storytelling guide + editing-blueprint templates

## 1. Story spine (Ref B, generalised; Ref A/C compatible)

| # | Beat | Typical length | Layout | Visual rule |
|---|---|---|---|---|
| 1 | **Hook** — promise + identity ("turn X into Y", "₹1 can save lakhs") | 0–4 s | A → B (shrink) | 3 states in ≤ 3 s; hero logo/number + headline build |
| 2 | **Mechanism** — what it is | 3–5 s | B | real thing: repo/app/product/footage |
| 3 | **Proof** — number or range | 3–5 s | B | count-up + montage |
| 4 | **Pain** — the old way hurts | 2–5 s | A then B | face, then UI simulation of struggle (chat bubbles, timer, fog footage) |
| 5 | **Solution / turn** | 2–4 s | B | named concept title; music lift |
| 6 | **How-to** | 4–15 s | B (+A punch between steps) | prompt box typing / step cards with footage |
| 7 | **Payoff list** | 3–5 s | B | checklist ticks per item |
| 8 | **Range / examples** | 3–8 s | B | rapid montage, pills, phone grid |
| 9 | **Scale fantasy / result** | 3–5 s | B | counter to big number, orbit of outputs, before/after |
| 10 | **Objection removal** ("free", "easy", "2 lines") | 3–6 s | A + B | text behind head; code/steps card with red outline |
| 11 | **CTA** | 3–5 s | A | comment-box overlay or "Comment KEYWORD" / share pill |

Skip beats the script doesn't have; never invent claims to fill a beat.

## 2. Retention devices
- Curiosity gap in the hook ("…complete AI video creator" — how?).
- New concrete visual every ~2 s; layout change every 8–15 s (pattern interrupt).
- Numbers early (proof) and late (scale).
- Pain before solution; objection removal right before CTA.
- Emphasis word on the payoff of each sentence.

## 3. Analysing a new script / voiceover / footage description
1. Get text with timestamps (transcribe if audio/video).
2. Tag every sentence: `HOOK / MECH / PROOF / PAIN / TURN / STEP / LIST /
   RANGE / RESULT / OBJECTION / CTA / OPINION`.
3. Inside each sentence mark: concrete nouns (→ visual), numbers (→ counter),
   lists (→ per-item swaps), processes (→ UI sim), feelings/opinions (→ A).
4. Mark cut candidates: repeats, retakes, fillers, pauses > 0.35 s.
5. Decide layout per sentence (B for showable, A for claim/feeling/CTA), then
   check the A/B ratio (target 60–80% B).

## 4. Editing blueprint format (deliver this before editing)

```
SEQ | TIME (out) | VO / LINE | LAYOUT | VISUAL (what/where) | TEXT | MOTION | SFX/MUSIC | WHY
01  | 0.0–0.6    | "If you want…" | A 100% | speaker MCU | karaoke caption | — | voice in, bed starts | face-first trust
02  | 0.6–1.0    | (cont.)        | A→B    | shrink into frame | — | shrink 12f | whoosh | signals "demo mode"
03  | 1.0–4.5    | "…complete AI video creator" | B | hero logo centre, blurred collage top | "Complete AI / *video creator*" word build | logo spring, words +6f each | pop | names the promise
…
```
For each row also give, when asked or when non-obvious: **How** (Remotion
component / Premiere+AE steps from motion guide) and **Expected result**
(one sentence of what the viewer sees).

## 5. Worked mini example (generic)
Line: "It saves you 3 hours every week, and it's free."
- 0.0–1.2 B: headline "Save *3 hours*"; counter 0→3 "*hours*" landing red; tick SFX.
- 1.2–2.4 A 115%: "and it's free" — giant "FREE" behind head; bass impact.
Why: number → counter (proof), objection → full-screen + display word.

## 6. AI visual prompts (when no real footage/UI exists)
Only for illustration, never to fake proof (no fake screenshots of real products,
no fake reviews, no real people). Keep the style: clean, light, premium.

**Image (e.g. Firefly / Canva / vidIQ image generate):**
```
[subject], editorial product-style photo, soft natural window light, clean
off-white background with subtle warm peach glow, shallow depth of field,
minimal composition, centered subject, 9:16, high detail, no text, no logos
```
**Illustration card:**
```
flat minimal illustration of [concept], limited palette off-white #F5F3F4,
charcoal #111111 and one red-orange accent #E75F58, soft shadows, rounded
shapes, lots of negative space, no text
```
**Image-to-video (e.g. vidIQ generate_video / Firefly video):**
```
subtle slow push-in, gentle parallax, natural motion of [element], 3–5 s,
no camera shake, no cuts, keep composition, realistic lighting
```
Place generated visuals inside rounded cards like any B-roll; label them only
if they could be mistaken for real events.
