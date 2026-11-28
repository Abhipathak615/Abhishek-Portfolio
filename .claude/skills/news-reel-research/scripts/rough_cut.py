#!/usr/bin/env python3
"""Rough-cut a talking-head clip from a list of keep ranges.

Usage: python3 rough_cut.py <video> <keeps.json> <out.mp4> [--punch 1.08] [--size 1080x1920]
keeps.json: [[start, end], ...] in seconds (source time), in playback order.

- Snaps every cut point to the quietest 10 ms frame within +-80 ms, so cuts land
  between words rather than inside them.
- 12 ms audio fades at each joint to avoid clicks.
- Alternates a subtle punch-in (default 8%) on every other segment, which hides
  jump cuts the way news reels do.
- Writes <out>.cutmap.json mapping source time -> output time, so transcript
  word timestamps can be re-timed for the edit sheet.
"""
import argparse, json, subprocess
import numpy as np


def load_audio(path, sr=16000):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-f", "s16le", "-ac", "1",
                          "-ar", str(sr), "-"], check=True, capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768.0


def snap(t, audio, sr=16000, win=0.08, frame=0.01):
    best, best_e = t, 1e9
    for k in range(int(-win / frame), int(win / frame) + 1):
        c = t + k * frame
        i = int(c * sr)
        if i < 0 or i + int(frame * sr) > len(audio):
            continue
        e = float(np.mean(audio[i:i + int(frame * sr)] ** 2))
        if e < best_e:
            best, best_e = c, e
    return round(max(0.0, best), 3)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("video"); p.add_argument("keeps"); p.add_argument("out")
    p.add_argument("--punch", type=float, default=1.08)
    p.add_argument("--size", default="1080x1920")
    a = p.parse_args()
    W, H = map(int, a.size.split("x"))
    audio = load_audio(a.video)
    keeps = [(snap(s, audio), snap(e, audio)) for s, e in json.load(open(a.keeps))]

    parts, cutmap, t_out = [], [], 0.0
    for i, (s, e) in enumerate(keeps):
        z = a.punch if i % 2 else 1.0
        d = e - s
        parts.append(
            f"[0:v]trim={s}:{e},setpts=PTS-STARTPTS,scale={W}*{z}:{H}*{z}:force_original_aspect_ratio=increase,"
            f"crop={W}:{H},setsar=1,fps=30[v{i}];"
            f"[0:a]atrim={s}:{e},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,"
            f"afade=t=out:st={max(0, d - 0.012):.3f}:d=0.012[a{i}];")
        cutmap.append({"src_start": s, "src_end": e, "out_start": round(t_out, 3)})
        t_out += d
    n = len(keeps)
    fc = "".join(parts) + "".join(f"[v{i}][a{i}]" for i in range(n)) + f"concat=n={n}:v=1:a=1[v][a]"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", a.video, "-filter_complex", fc,
                    "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
                    "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", a.out],
                   check=True)
    json.dump(cutmap, open(a.out + ".cutmap.json", "w"), indent=1)
    print(f"segments={n} duration={t_out:.2f}s -> {a.out}")
    for c in cutmap:
        print(f"  src {c['src_start']:7.3f}-{c['src_end']:7.3f}  ->  out {c['out_start']:6.2f}")


if __name__ == "__main__":
    main()
