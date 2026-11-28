---
name: kallaway-style
description: Edit a raw talking-head reel (9:16) in "Kallaway style" — light grid-paper canvas, speaker in a rounded real-background frame with the head popping out above its top edge, real stock B-roll in tilted white cards, animated framework graphics, word-by-word Inter captions, bold-sans + italic-serif headlines, single red accent, whoosh/pop/bass SFX and a share/comment CTA. Full-screen shots keep the original footage. Always shows preview stills before the final render. Use when the user says "kallaway style", hands over a raw talking-head video to edit "like Kallaway", or asks for this split-screen framework-reel look.
---

# Kallaway Style — talking-head reel edit

House style built from a study of @kallawaymarketing reels, then tuned with the
user on a real edit (Nov 2026). Recreate the *style* with original graphics and
licensed footage — never copy his logo, name, footage or exact assets.

**Bundled here:** `template/` (working Remotion project: `src/Reel.tsx`,
`Graphics.tsx`, `theme.ts`, `data.ts`, `stills.mjs`) and `scripts/`
(`transcribe.py`, `matte.py`, `still_cutouts.py`, `sfx.py`, `sheets.py`).
Copy `template/` into the scratchpad per reel; `data.ts` and the timing lists
inside `sfx.py` / `still_cutouts.py` / `sheets.py` are per-reel and must be
rewritten for each new video (they hold the last reel's cut map and beats).

---

## 1. User's locked preferences (follow unless told otherwise)

1. **Light theme by default.** Dark theme only if asked.
2. **Split screen (layout B) = pop-out frame:** speaker inside a rounded-corner
   frame showing the *original background*, with the **head popping out above the
   frame's top edge** onto the grid canvas. Frame sits fairly high (see §4).
3. **Full screen (layout A) = original footage, no cutout**, with punch-ins.
4. **Use real footage** (stock B-roll) wherever a beat shows a real-world thing;
   drawn graphics only where no footage fits.
5. **Always show labelled preview stills of the whole reel and wait for "go"
   before the final render.**
6. Captions in **Hinglish (Roman script)** for Hindi speech (Inter has no Devanagari);
   offer Devanagari as an option.
7. Don't commit or push anything containing the user's face (stills, video) to git.

---

## 2. Format

| Item | Spec |
|---|---|
| Canvas | 1080×1920, 30 fps |
| Length | 45–120 s (tighten raw by cutting repeats/retakes; ~15% shorter is typical) |
| Pace | 4–7 visual changes / 10 s, nothing static > 2.5 s, hook changes 3× in 3 s |
| Time split | ~60% layout B (split), ~40% layout A (full-screen) |

---

## 3. Light theme tokens (`template/src/theme.ts`)

| Token | Value | Use |
|---|---|---|
| bg | `#F4F4F4` | canvas |
| grid | `rgba(0,0,0,0.055)` 1.5 px lines, 54 px squares | grid paper + soft white radial highlight + faint edge vignette |
| card | `#FFFFFF`, 1px `rgba(0,0,0,0.09)`, shadow `0 24px 60px rgba(0,0,0,.14)` | cards, chips |
| text | `#0A0A0A`; muted `#6B6B6B` | headlines, split-screen captions |
| accent | `#D9381E` | pills, underline, step numbers, ₹/key numbers — the only accent |
| good | `#16A34A` | positive pills ("Fog-Free") |

Dark variant (only on request): bg `#0D0D0F` + 8% white dot grid, cards `#1A1A1A`,
white text, accent `#E53935`, red glow behind hero graphics.

---

## 4. Layouts (`template/src/Reel.tsx`)

### B — split, pop-out frame (signature)
- Headline pinned top (y≈96), Inter 800 84px + one italic-serif word, 120×6 red underline.
- Graphics zone y≈300–950 (scene layer scaled 0.88 from top-centre).
- Caption (black Inter 800, 66px) at y≈985, just above the head.
- **Frame:** `FRAME = {x:135, top:1180, w:810, r:44}`, runs off the bottom edge,
  shadow `0 -6px 40px rgba(0,0,0,.18)`. Inside: original `cut.mp4`.
- **Speaker:** `SPK = {k:0.75, top:894}` — same transform for the frame video and
  the cutout so they align exactly. Cutout layer is clipped to `y < FRAME.top`,
  so only the head above the edge shows (seamless). Tune `k`/`top` per footage:
  head top ≈100 px above the frame, shoulders + chest visible inside. Narrow the
  frame if the footage is tightly framed (frame width must be ≤ video width).

### A — full screen
- Original footage, `scale` 1.0 ↔ 1.15 alternating on hard cuts (origin 540,560).
- Bottom gradient to 50% black; captions **white** 78px with shadow at y≈1400.
- Optional red pill badge at top (y≈150) for credibility beats ("Khud Azmaya Hua").

---

## 5. Typography

Inter (700/800/900) + **Instrument Serif Italic**. **Install fonts system-wide**
(Inter is in `/usr/share/fonts`; copy InstrumentSerif-Italic.ttf to `~/.fonts`
and `fc-cache -f`) and reference them by family name. Do **not** load fonts with
FontFace + `delayRender` — it hung 3 renders in a row in this environment.

Headline pattern: "₹1 Mein Bachao / *Lakhon* Ki Jaan", "Sardiyon Ki / *Asli* Problem".

---

## 6. Graphics + footage library (`template/src/Graphics.tsx`)

Entry: spring scale 0.8→1 + 40px slide-up, 8–12 frames, staggered 3–4 frames.

| Component | Use |
|---|---|
| `HookCard` | stock clip in tilted card + giant red "₹1"/number slam with white stroke |
| `VideoScene` | stock clip in tilted white-bordered card (portrait 500×700 / landscape 900×520) + optional stat chip with hand-drawn arrow, optional red pill |
| `StepMedia` | "STEP n OF 3" header card (red number, serif keyword) + that step's clip below; switches per step |
| `MediaCard`, `Arrow`, `Pill`, `Mixed` | building blocks (arrow = black stroke drawn on) |
| `Sachet`, `People`, `Title`, `Shield`, `FortyEight`, `OneShare`, `Cta` | drawn graphics for beats with no footage (product, "lakhon log", named-hack title, before/after illustration, big-number slam, share slam, CTA) |

Scene list lives in `data.ts` → `SCENES` (source-time based), plus `SHOTS`
(layout + scale per cut), `HEADLINES`, `STEPS`, `BADGES`, `CAPTIONS`.
`o(t)` maps source time → output time across the cuts; `f(t)` → frame.
Scene `end` times must be **just before** a cut point (e.g. 25.18 not 25.19) or
they map past the cut and vanish.

---

## 7. Sound

`scripts/sfx.py` synthesizes original SFX (no licensing): air whoosh on every
shot/scene change (−0.12 s lead), UI pop on pills/steps, sub-bass hit on slams
and the title/CTA, shutter on grid reveals. Voice: highpass 80 Hz → compressor
3:1 → loudnorm. Mix → `alimiter` → loudnorm **−14 LUFS, TP −1**. Music only if
the user supplies a cleared track (duck to −28…−32 dB under voice).

---

## 8. Workflow

1. **Ingest:** `ffprobe`; copy the upload to the scratchpad; contact sheet of frames.
2. **Transcribe:** `pip install faster-whisper`; `python3 -I scripts/transcribe.py audio16k.wav words.json`
   (medium model, `language="hi"` + domain `initial_prompt` for Hindi; reads WAV via
   numpy because faster-whisper's PyAV call breaks here).
3. **Rough cut:** remove repeated lines, retakes, dead pauses. Snap every cut to an
   RMS minimum within ±0.3 s. Build `cut.mp4` (1080×1920, CRF 16, GOP 15) with one
   ffmpeg trim/concat. Record the cut map for `o(t)`.
4. **Beat sheet:** fill `data.ts` (shots, headlines, scenes, steps, captions —
   1–3 words, Hinglish, corrected by hand from the transcript).
5. **B-roll:** `vidiq_find_broll` (free Pexels clips, 1 credit/query; Openverse and
   Wikimedia were rate-limited here). Pick clips, check a thumbnail sheet, trim +
   transcode each to ≤6 s, 720/1280-wide H.264 GOP 10 into `public/broll/`.
   Avoid war/graphic imagery. **Collect photographer credits** for the caption.
6. **Rotoscope:** `pip install "rembg[cpu]"`; `scripts/matte.py cut.mp4 masks`
   (u2net_human_seg at 540×960, ~0.3 s/frame), then ffmpeg: masks → `tmix 1 2 1`
   → upscale → erosion → gblur 1.2 → `alphamerge` → VP9 `yuva420p`
   `speaker_alpha.webm`. Run in background (~15 min/min of video). Known
   limit: wall leaks between motion-blurred fingers.
7. **Preview stills (mandatory):** while matting runs, `scripts/still_cutouts.py`
   makes cutout PNGs for just the preview frames; render stills with
   `inputProps {preview:true}` (`stills.mjs`, scale 0.5); `scripts/sheets.py`
   builds 3 labelled contact sheets (timestamp + beat). Send them, QC yourself
   (caption/face overlaps, empty scenes, crop), iterate, **wait for "go"**.
   Don't put `%` in drawtext labels.
8. **Final render:** `npx remotion render src/index.ts Reel out/video_noaudio.mp4 --muted --codec=h264 --crf=18 --pixel-format=yuv420p --timeout=120000`
   (background, ~12–15 min with the alpha layer). Freeze the cutout on its last
   frame if it's 1–2 frames short. Mux `mix.wav` (AAC 192k, `+faststart`).
9. **QC + deliver:** frame strip at hook/full-screen/step/CTA, `ebur128` ≈ −14 LUFS;
   send the MP4 with `SendUserFile`; give the Pexels credit line; remind that the
   container is temporary.

### Ask only if not given
CTA type (share vs "Comment KEYWORD"), music track, any own B-roll/screens,
caption script (Hinglish vs Devanagari), exact wording of unclear words.

---

## 9. Checklist
- [ ] Light grid canvas; red accent only; white cards with soft shadows
- [ ] Split screens: rounded real-background frame, head pops out above, caption above head
- [ ] Full screens: original footage, 100↔115% punch-ins, white captions low
- [ ] Real stock footage on real-world beats, credits collected
- [ ] Hook changes 3× in 3 s; "Ise kehte hain ___" naming beat; steps with footage; CTA
- [ ] Whoosh/pop/bass on events; −14 LUFS
- [ ] Preview sheets approved before final render
