---
name: talking-head-captions
description: Turn a raw vertical talking-head clip (Reels/Shorts/TikTok, 9:16) into a premium "realtor-style" edit — word-by-word animated captions with hero keywords, text-behind-head cutouts, slow push-in / punch-in camera moves, flash + zoom-blur whip transitions, glass pill callouts, floating photo cards, UI pop-ups (iMessage/Instagram/incoming-call), icon line-art, and a blurred end card. Use when the user says "talking head captions", "reel captions", "animated captions like this reference", "text behind head", "realtor reel edit", or uploads a talking-head video and asks for captions / motion graphics.
---

# Talking-Head Caption FX

Style distilled from 3 reference reels (720×1280, 30 fps, 35–41 s each), analysed frame by frame at 30 fps.
Full frame-accurate breakdown: `references/style-analysis.md`. Ready-to-use Remotion components: `templates/`.

## Pipeline (do these in order)

1. **Probe** – `ffprobe` the source. Conform to **1080×1920, 30 fps CFR** (`ffmpeg -i in.mp4 -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30" -c:a aac conf.mp4`).
2. **Transcribe with word timestamps** – Whisper (`whisper-cpp`/`@remotion/install-whisper-cpp`, or `openai-whisper --word_timestamps True`). Output `words.json` = `[{text, start, end}]` in seconds. Use the `remotion:remotion-captions` skill if available.
3. **Tag words** (LLM pass over transcript) – every word gets one role:
   - `body` – normal word (≈80 %)
   - `hero` – 1 per sentence max: the emotional/semantic keyword (luxury, secret, clients, weight, effort, knock, agent, SOLD, thousands). Hero rate ≈ one every 1.5–3 s.
   - `pill` – a concept noun that becomes a glass pill callout (Neighborhood, Worth, Pricing, Presentation).
   - `ui` – trigger for a UI pop-up (text/DM → iMessage/IG notification; call → incoming-call bar; contact → phone card).
   - `broll` – trigger for floating photo cards (homes, listings, before/after).
   - `icon` – noun that gets a white line-art icon (houses, appliances, renters, globe/"world").
4. **Plan the shot list** – detect cuts (`ffmpeg -vf "select='gt(scene,0.3)',showinfo"`). Each cut = new camera move. Keep shots 1.5–6 s; if a single long take, *fake* cuts with punch-ins (see Camera).
5. **Subject matte for text-behind-head** – generate a per-frame alpha of the person (RobustVideoMatting, `rembg` per frame, or MediaPipe Selfie Segmentation) → `matte.webm` (VP9 alpha) or PNG sequence. Required for every `hero` word.
6. **Build in Remotion** using `templates/` (see layer stack below). Render `npx remotion render Main out.mp4 --codec h264 --crf 18`.
7. **QC at 30 fps** – export contact sheets (`fps=30,scale=144:-1,tile=10x3`) for the first second of every hero word and every transition; check timing, overlap with face, and safe zones.

## Layer stack (bottom → top)

```
1  Video (with camera transform: push-in / punch-in / shake)
2  Glow / light-leak behind hero word (optional, additive)
3  HERO WORD  (large)            ← sits BEHIND the person
4  Person matte (same transform as layer 1)  → creates "text behind head"
5  Body caption (small, white)   ← always IN FRONT, on torso/chest
6  Pills, UI pop-ups, photo cards, icons (in front)
7  Transition FX (white flash, zoom blur), grade, grain
```

## Caption system (the core look)

| Role | Font | Size @1080w | Colour | Position |
|---|---|---|---|---|
| Lead-in words ("Most", "When I", "but the", "it") | Poppins/Montserrat Light/Regular, sometimes italic | 40–55 px | white, 85 % | small, above-left of hero, tight leading |
| **Hero word** | 3 families rotate per video: **Poppins ExtraBold** (sans, v1/v2/v3), **Playfair Display / DM Serif Display Bold** (luxury serif, often italic), **Fredoka/Nunito Black** rounded (v3) | 150–230 px, kerning −2 % | Brand colour or gradient (pink `#F5B6D8→#E58FC4`, lilac `#C9A7F5→#9B6BEB`, magenta `#F08CF0`, steel `#E8EEF4→#5D7F9E`, glow-yellow `#FFE14D` + orange halo) | upper third, **overlaps the top of the head**, partly hidden by hair |
| Body word (one word at a time) | Poppins/Inter Medium | 42–55 px | white, soft drop shadow (0 2 8 rgba(0,0,0,.35)) | chest / torso centre, y ≈ 55–62 % |
| Kicker under hero ("of care", "problems", "for you") | Poppins Bold/Italic | 50–70 px | white | directly under hero, overlapping it by ~20 % |

Rules:
- **Body captions = 1 word on screen** (sometimes 2–3 short words), cut on each word's `start`. No box, no background.
- **Hero words stay longer** than spoken: hold until the next hero or ~1.5–3 s, while body words keep ticking underneath.
- Hero + lead-in form a **stacked lockup**: small word left/top, big word below offset right; mixed weights & styles (light italic + extra bold) in the same line.
- Never cover the eyes/mouth. Hero overlaps the *forehead/hair*, body sits on the *chest*.

### Caption animation timings (30 fps, measured)

- **Hero in – "blur-slide reveal"** (v1 "people", "Clients"): from x +60 px (or −60), blur 18 px → 0, opacity 0 → 1, letter-spacing +8 % → 0, **8–10 frames**, ease `cubic-bezier(.16,1,.3,1)` (easeOutExpo). Letters reveal left→right with ~1 frame stagger.
- **Hero in – "pop"** (v3 "knock", v2 "CLIENTS"): scale 1.15 → 1.0 + blur 10 → 0 + opacity, **3–4 frames**; spring `{damping: 14, stiffness: 220}`.
- **Hero in – "fade from depth"** (v1 "weight", "Doesn't"): opacity 0 → 1 over 6–8 frames while sliding y +20 → 0, with a bloom/glow layer that brightens over 10 frames.
- **Hero idle**: slow drift scale 1.00 → 1.04 over its life (follows camera push), optionally 1–2 px float.
- **Hero out**: opacity 1 → 0 + blur 0 → 12 px, **5–6 frames**, sometimes a drift up −15 px. Or hard cut on shot change.
- **Body word in**: opacity 0 → 1 + y +8 → 0, **2–3 frames**; out = hard cut when next word starts.
- **Typewriter variant** (v2 "It's no"): characters appear one per frame with 4-frame per-char fade.
- **Glow variant** (v2 "2 THINGS"): yellow fill, outer glow `0 0 20px #FFB000, 0 0 50px #FF7A00`, flicker 2 frames on entry.
- **Gradient-fill variant** (v2 "secret,", "SOLD,"): two-tone vertical gradient, light top → dark bottom, letterforms slightly 3D via 1 px darker bottom stroke.

## Camera movement & tracking

- **Constant slow push-in** on every shot: scale 1.00 → 1.06–1.12 across the shot (≈ 1–2 % per second), linear or easeInOutSine. Anchor at the face (transform-origin ≈ face centre, y ≈ 30–35 %).
- **Punch-in jump cuts** on emphasis words: hard cut from wide (scale 1.0) to 1.25–1.45× framed on face (v3 0:03.5, v2 0:08.5 "So,"). Use on every 2nd–3rd sentence to fake a second camera.
- **Text tracking**: hero words & icons are parented to the video transform (they scale/drift with the push-in) so they feel "in the scene"; body captions stay screen-fixed. For walking shots, keyframe the hero x/y to the head every ~5 frames (or use face-tracking data: MediaPipe Face Detection → smooth with 5-frame moving average).
- **Subtle handheld**: ±2–4 px, 0.3–0.5 Hz noise on walking shots (most footage is gimbal walk-toward-camera).

## Transitions (measured)

1. **White flash cut** (v1 0:03.0): 1 frame at +60 % exposure/white overlay 0.7, then decays over 3 frames. Used on the first beat after the hook.
2. **Zoom-blur whip** (v1 0:03.7, 0:27.7): 2–3 frames — outgoing shot scale 1 → 1.3 with radial/motion blur 40 px, incoming shot starts at scale 1.3 + blur and settles in 4 frames. Often mirrored-edge fill so no black borders.
3. **Hard jump cut** with punch-in (most common, ~70 % of cuts).
4. **Blur-to-end-card** (v3 0:32): footage gaussian blur 0 → 40 px over 10 frames + darken 30 %, profile card scales in (0.8 → 1, spring), name + title fade up; final 1 s fade to black.

## Motion-graphic elements

- **Glass pill callout** (v3 "Neighborhood", "Worth", "Trying to go"; v2 "Pricing.", "Presentation."): rounded-full rect, fill `rgba(120,90,160,.45)`, `backdrop-filter: blur(12px)`, 2 px inner stroke `rgba(255,255,255,.35)`, inner glow. **In:** width mask expands from centre over 5–6 frames while text scrolls in. **Out:** scale 1 → 1.12 + fade over 3 frames. Placed top-centre (y ≈ 12–15 %). Small black pill variant: black fill, white text, white 2 px outline, pops from a dot (circle → pill morph, 6 frames).
- **Pink glass price slider** (v1 "$$$ A HIGH PRICE TAG"): glassmorphism bar with gradient pink fill, knob slides left→right over 15 frames, label below.
- **Floating photo cards** (v1 houses, v2 "50 HOMES", v2 before/after): 3–6 rounded cards (radius 12, white 3 px border, drop shadow), pop in staggered 3 frames each with spring scale 0 → 1 + slight rotation ±6°, then float (sin y ±6 px). Card with corner brackets = "focus" frame.
- **Counter** (v2 "44 → 50 HOMES"): number rolls up over ~20 frames, bold condensed with metallic gradient.
- **Social-post mockup** (v2 0:06.5): screenshot card tilted in 3D (rotateY −15°) slides in from right with whip, white BG full-frame.
- **Stacked B-roll strips** (v1 "RESEARCH / NEGOTIATION"): 2–3 desaturated rounded video tiles stacked, each with a big outlined label, drop down with 4-frame stagger.
- **UI pop-ups**: iOS notification / Instagram DM pill (slides from top, 6 frames, spring), incoming-call bar with red/green buttons ("CLIENT – Mobile"), "slide to answer" bar, contact card "Name (phone)" with phone icon on glass gradient (lower-third CTA, stays to the end).
- **Line-art icons** (v3 houses/appliances/renters): white 3 px stroke SVG, drawn on with `stroke-dashoffset` over 8–10 frames, positioned next to the word, slight glow.
- **Rotating 3D globe** (v3 "the world for clients"): small globe asset with glow orb, rotates slowly.
- **Wave line** (v2 "I continue to deliver"): yellow-orange glowing sine path draws on left→right over 15 frames with a dot head.

## Grade & finishing

- Warm, bright, slightly lifted blacks, soft contrast; skin pushed peach. Gentle bloom on highlights.
- Shallow DoF look (most footage is f/1.8 already) — keep backgrounds soft so captions read.
- Optional 2 % film grain, vignette 10 %.
- Audio: music bed −22 LUFS under voice −14 LUFS; whoosh SFX on every whip/flash, soft "pop" on pill & hero pop-ins, notification ding on UI pop-ups.

## Pacing cheat-sheet (per 40 s reel)

- Cuts: 8–12 (avg shot 3–5 s)
- Hero words: 12–18
- Pills / UI / B-roll moments: 5–8 (one every ~5 s)
- Transitions with FX: 2–3 only (keep the rest hard cuts)
- End: CTA contact card or profile end-card for the last 3–5 s.

## Deliverables

`out.mp4` (1080×1920, 30 fps, H.264, CRF 18, AAC 192k) + `captions.srt` + project folder. Always show the user a 30 fps contact sheet of the hook (first 3 s) for approval before the full render.
