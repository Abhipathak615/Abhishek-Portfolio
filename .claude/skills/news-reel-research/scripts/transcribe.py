#!/usr/bin/env python3
"""Transcribe a talking-head video with word timestamps.

Usage: python3 transcribe.py <video_or_audio> <out_prefix> [--model medium] [--lang hi]
Writes <out_prefix>.json (segments + words), .srt and .txt.
Requires: ffmpeg, faster-whisper (pip install faster-whisper).
"""
import argparse, json, os, subprocess, sys, tempfile


def ts(t):
    h, rem = divmod(t, 3600)
    m, s = divmod(rem, 60)
    return f"{int(h):02d}:{int(m):02d}:{int(s):02d},{int(round((s % 1) * 1000)):03d}"


def main():
    p = argparse.ArgumentParser()
    p.add_argument("media")
    p.add_argument("out_prefix")
    p.add_argument("--model", default="medium")
    p.add_argument("--lang", default=None, help="force language code, e.g. hi or en")
    a = p.parse_args()

    try:
        from faster_whisper import WhisperModel
    except ImportError:
        sys.exit("faster-whisper missing: pip install faster-whisper")

    os.makedirs(os.path.dirname(os.path.abspath(a.out_prefix)), exist_ok=True)
    with tempfile.TemporaryDirectory() as td:
        wav = os.path.join(td, "audio.wav")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", a.media,
                        "-vn", "-ac", "1", "-ar", "16000", wav], check=True)
        model = WhisperModel(a.model, device="auto", compute_type="int8")
        # Decode via ffmpeg ourselves (avoids PyAV version conflicts).
        import numpy as np
        raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", wav, "-f", "s16le", "-ac", "1",
                              "-ar", "16000", "-"], check=True, capture_output=True).stdout
        audio = np.frombuffer(raw, np.int16).astype(np.float32) / 32768.0
        segs, info = model.transcribe(audio, language=a.lang, word_timestamps=True,
                                      vad_filter=True, beam_size=5)
        segments = []
        for s in segs:
            segments.append({
                "start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip(),
                "words": [{"w": w.word.strip(), "start": round(w.start, 2), "end": round(w.end, 2)}
                          for w in (s.words or [])],
            })
            print(f"[{s.start:6.1f}] {s.text.strip()}", flush=True)

    out = {"language": info.language, "duration": round(info.duration, 2), "segments": segments}
    with open(a.out_prefix + ".json", "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    with open(a.out_prefix + ".srt", "w", encoding="utf-8") as f:
        for i, s in enumerate(segments, 1):
            f.write(f"{i}\n{ts(s['start'])} --> {ts(s['end'])}\n{s['text']}\n\n")
    with open(a.out_prefix + ".txt", "w", encoding="utf-8") as f:
        for s in segments:
            f.write(f"[{s['start']:.1f}-{s['end']:.1f}] {s['text']}\n")
    print(f"\nlanguage={info.language} duration={info.duration:.1f}s segments={len(segments)}")


if __name__ == "__main__":
    main()
