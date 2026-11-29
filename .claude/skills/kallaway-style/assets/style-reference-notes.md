# Style reference notes — Phase 1 deconstruction

Two references feed this skill:

- **Ref A — @kallawaymarketing reels** (studied Nov 2026 via 4 reels: "Dopamine
  Addiction Loop", "Claude social media machine", "Comprehension Maxxing",
  "Application Content"). Origin of the split-screen framework-reel format.
- **Ref B — Hinglish AI-tools explainer** (user-supplied, 61.1 s, 720×1280,
  30 fps, AAC 44.1 kHz stereo). Kallaway-derived, light canvas, karaoke captions.
  This file is mostly Ref B, analysed frame by frame.

Plus **Ref C — the user's own approved edit** (Nov 2026, "₹1 shampoo fog hack"):
the house decisions the user locked in (see SKILL.md §Locked preferences).

**Method & confidence.** Ref B was inspected with 2 fps frame sheets for the
whole video, 10 fps strips around every transition, ffmpeg scene detection
(threshold 0.18 → 17 hard changes; 0.06 → 100 visual events), pixel sampling for
colours/geometry, Whisper transcription (it returned an English translation of
the Hinglish speech — the on-screen Hinglish wording below is read off frames),
and an RMS/spectrum pass on the audio. Tags used below:
`[obs]` directly observed · `[meas]` measured from pixels/audio ·
`[inf]` inferred / educated estimate. Fonts, plugins and settings are **never
verified** — only described.

---

## 1. Editing identity (Ref B)

- Category: **short-form educational/tool explainer reel**, creator-led,
  "show-don't-tell" product demo. `[obs]`
- Personality: **premium-minimal editorial + high information density**. Calm,
  airy off-white canvas; energy comes from constant graphic change, not from
  flashy transitions. `[obs]`
- Recognisable by: (1) light canvas with a soft warm-peach glow top-right;
  (2) speaker in a rounded card at the bottom ~40% of the frame;
  (3) **karaoke captions** (spoken word black, upcoming words light grey) with
  one *italic serif* emphasis word; (4) a keyword headline/visual above that
  changes every ~2 s; (5) red-orange number count-ups; (6) quiet
  fade-through-canvas transitions; (7) occasional full-screen "talk to camera"
  breaths. `[obs]`
- Philosophy: **every spoken noun gets a picture**, timed to the word; the
  speaker is always present (card) so the demo never loses the human. Graphics
  are UI-native (cards, chat bubbles, prompt boxes, checklists, phone grids) so
  the viewer feels they are watching the product, not an ad. `[inf]`

## 2. Timeline & pacing (Ref B)

| Metric | Value | Tag |
|---|---|---|
| Duration | 61.1 s | meas |
| Layout split | card layout ≈ 48.9 s (80%) · full-screen ≈ 12.2 s (20%) in 5 blocks | meas |
| Hard layout switches | 9 (all hard cuts except the opening shrink) | obs |
| Distinct graphic "beats" in card layout | ≈ 28 → one new visual every ≈ 1.75–2.2 s | meas/inf |
| Visual events (scene detect 0.06) | 100 in 61 s ≈ 1.6 events/s (includes in-graphic animation) | meas |
| Shortest beats | 0.5–0.7 s (sample-video flips at 10.2–12.6 s; style samples 32–35 s) | obs |
| Longest unchanged hold | ≈ 2.5 s (full-screen 13.0–15.5) — but captions animate throughout | obs |

Pacing pattern (not just labels):
- **Open fast** (0–1 s): talk-to-camera → animated shrink into card → hero
  graphic, three states in 1 s. `[obs]`
- **Accelerate on lists/quantities**: when the narration counts or lists
  ("66 different styles", "isometric, 3D, cartoon, paintings, crayon", "1→128
  videos") beats drop to 0.5–0.7 s and a counter runs. `[obs]`
- **Decelerate on claims/feelings**: problem statement (13–15.5 s), "you can
  just pick any style" (38.8–40.4), "free to use / easy" (50–53.3) and the CTA
  (56.9–61) cut to **full-screen face** — a pattern interrupt and a breath. `[obs]`
- **Breathing space** = the empty canvas: graphics fade out to bare canvas for
  ~0.1–0.2 s before the next one springs in (8.6, 30.0, 38.5, 55.5). `[obs]`
- No dead air: speech is continuous; pauses were trimmed (Whisper segments are
  contiguous; gaps ≤ 0.66 s). `[meas]`
- Attention keepers: something always moves — caption karaoke wipe, typing,
  counters, checkbox ticks, slow scroll/zoom on screenshots. `[obs]`

## 3. Shot-by-shot breakdown (Ref B)

Layout A = full-screen speaker · B = canvas + graphics + speaker card.

| Time | Visual | Editing technique | Motion | Text / graphics | Sound |
|---|---|---|---|---|---|
| 0.00–0.60 | A: MCU speaker, warm wood-slat wall, red sign top-right, holds a small lav mic | cold open on face | none | karaoke caption "Agar aap apne Claude ko" white/grey, lower-middle | voice starts on frame 1; transient at 0.0 `[meas]` |
| 0.567–1.067 | full frame **morphs into the bottom card**: footage scales 100→71.8% and slides down, rounded mask crops its top, canvas revealed underneath; collage fades in f24–31, logo springs f31–35 | single move keyed f15→f33 (18 frames), easeInOutCubic `[meas]` (full data: references/morph-transition.md) | scale+slide+crop on one curve; radius 0→16 px (720w) `[meas]` | white caption shrinks with footage and fades f24–27; black caption above card from f28 `[obs]` | low swell +30 dB <150 Hz f17→35, bright transient at f32–33 `[meas→inf]` |
| 1.0–4.5 | B: hero — black Claude-style asterisk logo centred, blurred/faded grid of video thumbnails across top | logo pop + bg collage | logo scale-in; collage at low opacity | headline builds word-by-word: "Complete AI" (sans) / "*video creator*" (italic serif); caption "genuinely ek complete AI video creator" | — |
| 4.5–5.5 | headline "GitHub" + GitHub mark, canvas empty | headline-first reveal | fade/scale-in | "toh aapko bas is GitHub repo" | — |
| 5.5–8.5 | dark rounded screen-recording card (repo README), slow scroll; white pill "+ plugin installed in Claude" appears | screenshot B-roll, synced to "plugin install" | slow vertical scroll ≈ push-in `[inf]` | headline "GitHub *repo*" | — |
| 8.5–8.8 | everything fades to bare canvas | **fade-through-canvas** | opacity 1→0 ~0.15 s | — | — |
| 8.8–10.2 | rounded card with a sample animated video (city skyline) | B-roll card | fade+scale in | "which lets the Claude create" | — |
| 10.2–12.9 | sample videos flip every ~0.5–0.7 s above a **counter 2 → 21 → 61 → 66** (black, final "66" turns red-orange) + "different *styles*" | rapid montage + count-up | number ticks; colour change on landing | caption "animated videos in 66 different *styles*." | — |
| 12.9–13.0 | elements fade | fade | — | — | — |
| 13.0–15.5 | A: full-screen face | **hard cut** to face on the problem line | none | white karaoke "Aise agar aap koi bhi style create karne jao from *scratch*," | transient ≈15.2 `[meas]` |
| 15.6–16.0 | hard cut back to B | hard cut | — | "toh bahut zyada prompting lagti hai" | — |
| 16.0–17.9 | right-aligned **chat bubbles stack** ("make it more cinematic", "no, change the font again", "redo the animation…", "still not right. try again" — last one dark) + **timer** "TIME SPENT PROMPTING 00:10:39 → 02:59:35" | UI simulation | bubbles pop in staggered; timer counts fast | caption "and kaafi *time* lag jata hai" (*time* red italic) | — |
| 18.0–20.9 | dark screenshot of a grid of style cards, slow zoom; red asterisk badge appears | screenshot B-roll | push-in | "But yaha pe har ek style ke liye ek *skill* create kar rakhi hai" | bass bed enters ≈20 s `[meas/inf]` |
| 21.0–25.4 | white **prompt box** (Claude UI-like): "/lemo-opuscar", then fields style / topic / context **typed** in; style value in red italic serif "Watercolor Brush" | typing animation synced to "style ka naam", "topic", "context" | per-character typing | caption "aapko bas us style ka naam batana hai… and just topic and *context* dedo" | — |
| 25.4–30.0 | logo + **checklist** Scripting / Voice over / Animation / Storyboarding — boxes tick one per spoken word | list reveal synced to narration | ticks with slight pop | "scripting, voice over, animation, storyboarding, *sab kuch*." (*sab kuch* red italic) | — |
| 30.0–32.2 | 3×3 grid of style thumbnails fills in; big text "Almost every *style*" overlaid on grid | grid montage + overlay text | tiles pop in sequence | "Literally almost saare styles aapko mil jayenge" | — |
| 32.2–35.2 | single large card cycling style samples ~1 s each (isometric town, 3D city, retro poster "1945", painting, woodcut) — each with a small pill label | rapid B-roll montage synced to each named style | hard swaps inside the card | "including isometric, 3D, cartoon, *paintings*, crayon colors." | — |
| 35.3–38.7 | two stacked cards: "Documentary" (3D shipping boxes) then "Kids content" (island) | B-roll pair synced to "documentary"/"kids" | second card slides in under first | "Toh aapko chahe *documentary* banani ho, chahe koi kids ke liye content" | — |
| 38.5–38.7 | cards fade to canvas | fade-through-canvas | — | — | — |
| 38.8–40.4 | A: full-screen face | hard cut | none | "you can just pick *any* style," (*any* red italic) | — |
| 40.4–42.7 | phone/profile mock "your.channel — 1 creator · many styles", grid fills with thumbnails | UI simulation | tiles fill progressively | "aap apne channel pe multiple styles try kar sakte ho," | — |
| 42.7–44.9 | three circles "AI channel 1/2/3" pop in | staggered reveal | pop | "create multiple AI automated channels" | — |
| 44.9–46.5 | white pills "*History*", "*Kids*", "*Science*", "Finance" (italic serif labels) | staggered pills | fade+rise | "and just aapko multiple *niches* pakadne hai" | — |
| 46.5–49.9 | logo centre; small video cards fly out and orbit/scatter around it; counter "1 → 2 → 8 → 25 → 56 → 94 → 106 → 128 *videos*" | count-up + particle-like scatter | cards scale in at random positions | "Claude to create more and *more* videos." | — |
| 49.9–53.3 | A: full-screen; giant white high-contrast serif **"FREE" behind the speaker's head** (head occludes letters) | text-behind-subject (rotoscope) | text appears ~51.0, fades ~53 | "And this is completely *free* to use", "and isko install karna bhi bahut zyada *easy* hai" | — |
| 53.4–55.6 | B: headline builds "Only" → "Only *2 lines*" → "Only *2 lines* of code"; dark code card with two install lines, each **outlined in red** in turn | callout highlight synced to "two lines" | outline draw-on | caption "you just need to write only two lines of code" | — |
| 55.6–56.8 | code card fades; light UI screenshot (Claude menu) with red asterisk badge | fade-through + B-roll | fade | "and Claude does the *rest*." | — |
| 56.9–59.0 | A: full-screen | hard cut | none | "Toh iss plugin ko main directly send karta hoon," | — |
| 59.0–61.1 | A + **comment-box UI** bottom ("COMMENT ANYTHING · I'LL DM YOU", typed "rep", then "🔥🔥") + white "+ Follow" pill | CTA overlay | box slides up, typing | "just follow and *comment* anything on this reel." (*comment* red italic) | — |

## 4. Typography (Ref B)

- Caption face: neo-grotesk sans, medium–semibold, sentence case, centred,
  ≤ 2 lines, ~2.9–3.2% of frame height `[obs/inf]` (resembles Inter / SF Pro —
  **unverified**).
- Karaoke colouring: spoken words `#111010`-ish on canvas, upcoming words light
  grey `#C5C3C4`-ish `[meas]`; on full-screen: spoken white, upcoming grey
  `[obs]`. Emphasis word: italic serif, same size, black or red `#E75F58`-ish
  `[meas]`, max one per caption line `[obs]`.
- Headlines: bold sans + italic serif pair ("GitHub *repo*", "Only *2 lines* of
  code", "Complete AI / *video creator*"), centred near top, built word by word
  `[obs]`.
- Numbers: very bold sans, huge (~10% of height), black while counting, landing
  value red-orange `#FE583C`-ish `[meas]`; unit word in italic serif ("*videos*",
  "*styles*") `[obs]`.
- Display word behind head: high-contrast Didone-style serif, white, ~15% of
  frame height ("FREE") `[obs]` (resembles Playfair Display / Bodoni — unverified).
- Small UI labels: tiny sans in pills/cards (≈1.2–1.5% height) `[obs]`.

## 5. Motion graphics (Ref B) — see references/motion-graphics-guide.md

Observed motion vocabulary: opening scale-down-into-card, fade+scale-in of
cards (spring feel), fade-to-canvas exits, word-by-word headline build, karaoke
caption wipe, typing, number count-up with colour landing, checkbox ticks,
staggered pill/tile pops, orbit/scatter of mini cards, slow push/scroll on
screenshots, red outline draw-on callouts, comment-box slide-up. Motion blur is
not noticeable `[obs]`; no 3D camera moves `[obs]`; no whip/glitch/zoom
transitions `[obs]`.

## 6. B-roll & visual storytelling (Ref B)

- Mostly **product output** (sample videos the tool made) and **UI** (repo
  README, prompt box, menus), plus **simulated UI** built as graphics (chat
  bubbles, phone grid, comment box). No generic stock footage. `[obs]`
- Placement: each B-roll appears **on the noun it illustrates** (GitHub → repo
  card; "66 styles" → montage; "documentary"/"kids" → matching cards). `[obs]`
- Function: illustrate (most), quantify (counters), prove (real screenshots),
  dramatise pain (chat bubbles + timer). `[inf]`

## 7. Colour & image treatment (Ref B)

- Canvas `#F5F3F4` with a soft warm glow top-right (`#F7E2DE`–`#F4E9E7`), very
  faint grid lines `[meas]`.
- Speaker footage: warm, contrasty, practical-lit (orange slat wall, red sign),
  natural warm skin; no visible grain/vignette in graphics layer `[obs]`.
- Cards: white or near-black, rounded (~3% of width radius), soft shadows, no
  borders `[obs]`.
- Single warm accent: red-orange `#FE583C` / `#E75F58` `[meas]`.

## 8. Sound (Ref B)

- Voice dominant, clean, close-mic (speaker holds a lav/handheld mic on camera)
  `[obs]`.
- A continuous bed under the voice: the quietest 5% of the track never drops
  below ≈ −28 dB `[meas]`.
- **Low-frequency energy rises ≈ +20 dB from ≈ 20 s to the end** — consistent
  with music whose bass/beat enters at the "skill for every style" turn `[meas → inf]`.
- Sharp transients at 0.0 s and ≈15.2 s (possible impact/whoosh) `[meas]`;
  individual UI SFX could not be verified by analysis `[limitation]`.

## 9. Storytelling (Ref B)

Hook (promise + identity: "convert your Claude into a complete AI video
creator") → mechanism (GitHub repo → plugin) → proof (66 styles, count-up) →
pain (prompting takes hours) → solution (a skill per style) → how-to (name +
topic + context) → payoff list (scripting…storyboarding) → range (styles,
niches) → scale fantasy (multiple channels, 128 videos) → objection removal
(free, easy, 2 lines) → CTA (follow + comment → DM). Curiosity is renewed every
~5 s by a new concrete visual. `[inf]`

## 10. Ref A essentials (Kallaway) — summary

Dark or light canvas, speaker in rounded bottom card (~35–40%), headline
bold-sans + italic-serif, white/black word-by-word captions 1–3 words, red
accent, framework diagrams (steps, timelines, retention charts, funnels),
named-framework beat ("It's called ___"), whoosh/pop/bass SFX, low dark-synth
bed, "Comment KEYWORD" CTA with doc/video preview card. 4–7 visual changes / 10 s.

## 11. Limitations

- Whisper translated Hinglish to English; spoken wording of Ref B is quoted from
  on-screen captions only.
- SFX layer could not be isolated; music genre is not identifiable from
  spectrum alone. Treat §8 music claims as inferred.
- Fonts identified by appearance only.

## 12. Phase 5 validation report

| Check | Result |
|---|---|
| Every major characteristic captured? | Layout, canvas, captions (karaoke), headline system, counters, UI-sim graphics, transitions, full-screen rhythm, text-behind-head, CTA box, colour, audio bed — yes. |
| Weakly supported | SFX specifics, music style, exact easing curves, fonts (marked inf/unverified). |
| Generic advice removed? | Guides keep only rules tied to observations above. |
| Followable without watching? | Shot table + guides give positions, sizes, colours, timings. |
| Works for other content? | Rules are keyed to narration types (noun, list, number, claim, pain, CTA), not to this topic. |
| Avoids forced repetition? | Effects are triggered by content type with per-video caps (see editing-style-guide §11). |
