# Sound design guide

Observed: voice-dominant, continuous bed, low-end lift at the solution turn
(Ref B ≈ 20 s), transients at hook and at the first full-screen interrupt.
Individual SFX in Ref B could not be isolated — the SFX map below comes from
Ref A/C practice, kept subtle to match Ref B's calm feel.

## Voice (MUST)
- Chain: high-pass 80 Hz → light de-ess → compressor 3:1, attack 5 ms, release
  80 ms → loudness −15 LUFS pre-mix. ffmpeg: `highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-15:TP=-1.5:LRA=9`.
- Final mix **−14 LUFS integrated, −1 dBTP**.
- Cut breaths/fillers; keep natural mouth timing (no robotic tight cuts).

## Music (REC)
- Continuous low-key electronic/lo-fi bed, under voice at −28 to −32 dB.
- **Lift at the solution turn** (where "here's how/but now…" begins): add
  bass/kick layer or switch to the fuller section of the track; hold to the end.
- Duck a further 3 dB under full-screen claim lines; let it breathe 0.5 s at
  the end.
- Only user-supplied or properly licensed tracks. If none: render without music
  and say so.

## SFX map (REC, quiet)

| Event | Sound | Level vs voice |
|---|---|---|
| Layout switch A↔B, shrink transition, scene swap | short air whoosh, starts 3–4 frames *before* the cut | −18 dB |
| Card/pill/tile spring-in | soft pop / UI click | −22 dB |
| Count-up | rapid soft ticks, final value "ding" or bass tap | −24 dB / −16 dB |
| Typing | keyboard clicks synced to characters | −24 dB |
| Checkbox tick | click | −22 dB |
| Big word / number slam / text behind head | sub-bass impact | −14 dB |
| Grid/collage reveal | shutter or soft riser 0.5 s | −20 dB |
| Comment-box CTA | notification pop | −18 dB |

`scripts/sfx.py` synthesizes whoosh, pop, bass and shutter (no licensing). Add
tick/typing variants the same way (short filtered noise bursts).

## Rules
- **MUST** Every SFX sits on a visual event; no ambient SFX without picture.
- **MUST** Max ~1 SFX per 0.5 s; skip pops for tiles in a fast stagger (one
  pop for the group).
- **OPT** 0.3 s strategic silence (music dip) before the payoff word/number.
