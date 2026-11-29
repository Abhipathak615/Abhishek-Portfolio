import sys,subprocess,numpy as np
from rembg import new_session, remove
from PIL import Image, ImageFilter
src,out=sys.argv[1],sys.argv[2]
T=[0.6,2.1,3.6,4.8,8.5,13.8,15.5,19.3,21.0,23.8,33.2,35.5,36.9,40.5,43.3,46.5,48.0,50.8,52.3,54.2,55.5,57.5,60.2,62.5,64.5,66.5,68.0,72.5,75.0]
o=lambda t: t if t<25.19 else t-7.29 if t<49.14 else t-7.77 if t<68.63 else t-10.52
s=new_session("u2net_human_seg")
for t in T:
    fr=min(round(o(t)*30),1960)
    raw=subprocess.run(["ffmpeg","-v","error","-ss",f"{fr/30:.4f}","-i",src,"-frames:v","1","-f","rawvideo","-pix_fmt","rgb24","-"],capture_output=True).stdout
    im=Image.fromarray(np.frombuffer(raw,np.uint8).reshape(1920,1080,3))
    m=remove(im.resize((540,960)),session=s,only_mask=True).resize((1080,1920),Image.BICUBIC).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
    im.putalpha(m); im.save(f"{out}/sp_{fr}.png"); print(fr,end=' ',flush=True)
