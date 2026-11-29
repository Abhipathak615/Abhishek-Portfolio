"""Create a person alpha-matte video for the text-behind-head effect.

Usage:  python make_matte.py conf.mp4 public/matte.webm
Needs:  pip install mediapipe opencv-python numpy ; ffmpeg on PATH
Output: VP9 WebM with alpha = original pixels where the person is, transparent elsewhere.
Better quality (hair detail): use RobustVideoMatting instead and keep the same output format.
"""
import subprocess, sys, os, tempfile
import cv2, numpy as np
import mediapipe as mp

src, out = sys.argv[1], sys.argv[2]
tmp = tempfile.mkdtemp()
cap = cv2.VideoCapture(src)
fps = cap.get(cv2.CAP_PROP_FPS) or 30
seg = mp.solutions.selfie_segmentation.SelfieSegmentation(model_selection=1)
prev = None; i = 0
while True:
    ok, frame = cap.read()
    if not ok:
        break
    m = seg.process(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)).segmentation_mask
    m = cv2.GaussianBlur(m, (7, 7), 0)
    if prev is not None:            # temporal smoothing to stop edge flicker
        m = 0.6 * m + 0.4 * prev
    prev = m
    a = np.clip((m - 0.35) / 0.3, 0, 1)  # soft threshold
    rgba = np.dstack([frame, (a * 255).astype(np.uint8)])
    cv2.imwrite(os.path.join(tmp, f"{i:06d}.png"), rgba); i += 1
subprocess.run(["ffmpeg", "-y", "-framerate", str(fps), "-i", os.path.join(tmp, "%06d.png"),
                "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "4M", out], check=True)
print("matte frames:", i, "->", out)
