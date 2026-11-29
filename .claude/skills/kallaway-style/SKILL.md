---
name: kallaway-style
description: Edit or plan short-form talking-head reels (9:16) in "Kallaway style" — light canvas split screen with the speaker in a rounded real-background frame (head popping out above it), word-synced visuals every ~2 s (real B-roll, UI simulations, counters, checklists), karaoke/word-pop captions with one italic-serif emphasis word, bold-sans + italic-serif headlines, single red-orange accent, full-screen face breaths on claims and CTA, quiet whoosh/pop/tick SFX. Use when the user says "kallaway style", sends a raw talking-head video, script or voiceover to edit or plan "like Kallaway"/like the reference, or asks for an editing blueprint, Premiere/After Effects plan, or B-roll plan in this style.
---

# Kallaway Style

**Philosophy:** a human explains, the screen *shows*. Every concrete noun,
number, list or process gets a visual on the word; the speaker never leaves
(bottom frame), and the edit cuts to the face only for claims, feelings,
objections and the CTA. Premium-minimal look; energy from rate of change, not
loud effects.

Built from three references (details + timestamps in `assets/style-reference-notes.md`):
Ref A Kallaway reels · Ref B Hinglish AI-tools reel (karaoke captions, counters,
UI sims) · Ref C the user's approved edit (light theme, head pop-out frame,
stock B-roll, original full-screen footage).

## When to consult what
| Need | Read |
|---|---|
| Rules, layouts, pacing, B-roll, colour, transitions, caps on effects | `references/editing-style-guide.md` (always, first) |
| Caption/headline/number type specs | `references/typography-guide.md` |
| Animation recipes (Remotion + After Effects + Premiere) | `references/motion-graphics-guide.md` |
| The hook morph (full frame → bottom card), frame data + rebuild | `references/morph-transition.md` |
| Voice chain, music, SFX map | `references/sound-design-guide.md` |
| Story spine, script analysis, blueprint format, AI prompts | `references/storytelling-guide.md` |
| Evidence, shot-by-shot of the reference | `assets/style-reference-notes.md` |
| Working code | `template/` (Remotion) + `scripts/` |

## Locked user preferences (override references)
1. Light theme by default (dark only on request).
2. Layout B speaker = rounded frame with **original background**, **head pops out**
   above the frame top; frame placed high (`FRAME {x:135, top:1180, w:810, r:44}`,
   `SPK {k:0.75, top:894}` — tune per footage).
3. Layout A (full screen) = **original footage, no cutout**, punch-ins 100↔115%.
4. Real footage wherever a real-world thing is mentioned; credit stock creators.
5. **Always send labelled preview stills of the whole reel and wait for "go"**
   before the final render.
6. Hindi speech → Hinglish Roman captions (offer Devanagari).
7. Never commit/push files showing the user's face.

## Core rules (MUST)
- New visual every 1.5–2.5 s in layout B; nothing static > 2.5 s; hook shows ≥3
  states in ≤3 s.
- B ≈ 60–80% of runtime; A on hook line, pain, opinions, objections, CTA.
- Visual changes land within ±3 frames of the triggering word.
- One accent colour; one italic word per headline; ≤1 emphasis word per caption line.
- Open with the **full-frame → card morph** once (18 f, easeInOutCubic); after that,
  hard cuts between layouts; spring-in for new elements; fade-to-canvas between
  unrelated graphics. No whips/glitches/spins/light leaks.
- Trim dead air, repeats, retakes; −14 LUFS final.

## Workflow

### Mode 1 — Blueprint (script, voiceover or footage description; no render)
1. **Analyse** (storytelling-guide §3): timestamps → tag sentences
   (HOOK/MECH/PROOF/PAIN/TURN/STEP/LIST/RANGE/RESULT/OBJECTION/CTA/OPINION) →
   mark nouns, numbers, lists, processes, feelings, cut candidates.
2. **Sequence** into editing blocks following the story spine (§1).
3. **Assign** layout, visual (B-roll priority order in editing-style-guide §6),
   text, motion recipe, SFX/music cue for every block.
4. **Write the blueprint table** (storytelling-guide §4): for each row — what,
   where (timestamp + screen position), why, how (Remotion component or
   Premiere/AE steps from motion-graphics-guide), expected result.
5. Add B-roll search terms (and `vidiq_find_broll` picks if available) and AI
   image/image-to-video prompts (storytelling-guide §6) for gaps.
6. **Self-check** against the QC list and the anti-overuse caps; remove effects
   that don't serve a line.

### Mode 2 — Render (raw talking-head video → finished MP4)
1. Ingest: `ffprobe`, copy to scratchpad, contact sheet.
2. Transcribe: `scripts/transcribe.py` (faster-whisper medium; set language and
   an `initial_prompt` of domain words; English source may come back
   translated — read on-screen wording yourself).
3. Rough cut: drop repeats/retakes/pauses; snap cuts to RMS minima; build
   `cut.mp4` (1080×1920, CRF 16, GOP 15); keep the cut map for `o(t)`.
4. Blueprint (Mode 1) → fill `template/src/data.ts` (SHOTS, HEADLINES, SCENES,
   STEPS, BADGES, CAPTIONS). Scene `end` just *before* a cut point.
5. B-roll: `vidiq_find_broll` → check thumbnails → trim to ≤6 s, H.264 GOP 10 →
   `public/broll/`; record credits.
6. Matte: `scripts/matte.py` (rembg u2net_human_seg) → VP9 alpha
   `speaker_alpha.webm` (background job). Used for the head pop-out and any
   text-behind-head moment.
7. Preview: `scripts/still_cutouts.py` + `stills.mjs` (`inputProps {preview:true}`)
   + `scripts/sheets.py` → 3 labelled sheets → QC → send → **wait for "go"**.
8. Final: `npx remotion render … --muted --crf=18 --timeout=120000` (background);
   `scripts/sfx.py` + voice chain → `mix.wav`; mux AAC 192k `+faststart`.
9. QC frames + `ebur128`; send MP4; give credit line; note the container is
   temporary. The timing lists inside `sfx.py`, `still_cutouts.py`, `sheets.py`
   and `data.ts` are per-reel — rewrite them every time.

## Adapting to other content
Tool/app → UI sims + screenshots + counters. How-to/hack → stock footage per
step + step cards + before/after. Framework/opinion → diagrams + named-framework
title + more full-screen. Story/news → archival cards + timeline. Voiceover-only
→ layout B without the speaker frame, captions in the bottom third.
(Details: editing-style-guide "Applying to different content".)

## Avoiding inconsistent or excessive effects
- Per 60 s cap: 1 shrink transition, 1 text-behind-head, ≤2 counters,
  1 checklist, 1 CTA overlay; one hero motion per beat.
- Reuse the same spring, exit, card radius, shadow and caption mode for the
  whole video; pick karaoke *or* word-pop, not both.
- If a line is emotional or an opinion, cut to the face instead of adding a graphic.
- If no honest visual exists for a line, keep the previous visual or go to A —
  never decorate.

## QC checklist
- [ ] Hook: ≥3 states in ≤3 s; promise readable in the headline
- [ ] Every noun/number/list has a synced visual; no static > 2.5 s
- [ ] A/B ratio 20–40% / 60–80%; A only on claims/pain/objections/CTA
- [ ] Captions never cover the face or the frame edge; contrast ok; ≤1 emphasis/line
- [ ] Headline pairs sans + one italic serif; one accent colour only
- [ ] Head pop-out aligned (no seam), frame high enough, shoulders visible
- [ ] Transitions: hard cuts + spring-in + fade-through only
- [ ] SFX on visual events only; music lift at the turn; −14 LUFS, ≤ −1 dBTP
- [ ] Stock credits collected; no unlicensed/graphic footage; no faked proof
- [ ] Preview sheets approved before the final render
