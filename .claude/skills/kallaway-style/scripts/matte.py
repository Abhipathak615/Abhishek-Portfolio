import sys,os,subprocess,numpy as np
from rembg import new_session, remove
from PIL import Image
src,out=sys.argv[1],sys.argv[2]; os.makedirs(out,exist_ok=True)
W,H=540,960
p=subprocess.Popen(["ffmpeg","-v","error","-i",src,"-vf",f"scale={W}:{H}","-f","rawvideo","-pix_fmt","rgb24","-"],stdout=subprocess.PIPE)
s=new_session("u2net_human_seg"); i=0
while True:
    b=p.stdout.read(W*H*3)
    if len(b)<W*H*3: break
    im=Image.fromarray(np.frombuffer(b,np.uint8).reshape(H,W,3))
    remove(im,session=s,only_mask=True).save(f"{out}/m{i:05d}.png"); i+=1
    if i%200==0: print(i,flush=True)
print("frames",i)
