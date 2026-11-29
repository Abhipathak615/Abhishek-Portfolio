import sys, json
from faster_whisper import WhisperModel
m = WhisperModel("medium", device="cpu", compute_type="int8")
import wave,numpy as np
wf=wave.open(sys.argv[1]); a=np.frombuffer(wf.readframes(wf.getnframes()),np.int16).astype(np.float32)/32768
segs, info = m.transcribe(a, word_timestamps=True, language="hi", initial_prompt="सर्दियों में गाड़ी के शीशे पर फॉग, एक रुपये का शैम्पू, नमस्कार", vad_filter=False)
out=[]
for s in segs:
    print(f"[{s.start:6.2f}-{s.end:6.2f}] {s.text}")
    for w in s.words: out.append({"w":w.word.strip(),"s":round(w.start,2),"e":round(w.end,2)})
print("LANG", info.language)
json.dump(out, open(sys.argv[2],"w"))
