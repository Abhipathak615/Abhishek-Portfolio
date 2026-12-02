import subprocess
# (name, src, parts[(in,out,speed)], crop "w:h:x:y")
L3="crop=720:640:0:280"
SRK="crop=720:640:0:260"
SAL="crop=576:512:0:200"
segs=[
 ("s01","salman.mp4",[(5.0,6.3,1)],SAL),
 ("s02","srk.mp4",[(3.4,4.5,1)],SRK),
 ("s03","levels3d.mp4",[(5.0,8.0,1)],L3),
 ("s05","levels3d.mp4",[(13.0,16.58,1)],L3),
 ("s06","levels3d.mp4",[(16.8,20.0,1)],L3),
 ("s07","levels3d.mp4",[(17.9,19.9,0.5)],L3),
 ("s08","levels3d.mp4",[(26.6,30.0,0.56)],L3),
 ("s09","levels3d.mp4",[(33.6,35.94,0.77)],L3),
 ("s10","levels3d.mp4",[(2.0,5.26,1)],L3),
 ("s11","salman.mp4",[(7.2,8.94,1)],SAL),
 ("s12","srk.mp4",[(0.6,2.38,1)],SRK),
 ("s13","levels3d.mp4",[(41.0,41.9,1),(43.3,45.9,0.78)],L3),
 ("s14","levels3d.mp4",[(48.0,54.0,0.8)],L3),
 ("s15","levels3d.mp4",[(61.0,62.6,1),(63.0,66.92,1)],L3),
 ("s16","levels3d.mp4",[(66.9,70.0,0.66)],L3),
]
for name,src,parts,crop in segs:
    fc=[];ins=[]
    for i,(a,b,sp) in enumerate(parts):
        fc.append(f"[0:v]trim={a}:{b},setpts=(PTS-STARTPTS)/{sp},{crop},scale=1020:900:flags=lanczos,setsar=1,fps=30[v{i}]")
    fc.append("".join(f"[v{i}]" for i in range(len(parts)))+f"concat=n={len(parts)}:v=1:a=0[o]")
    subprocess.run(["ffmpeg","-v","error","-y","-i",src,"-filter_complex",";".join(fc),"-map","[o]","-an","-c:v","libx264","-crf","16","-preset","fast","-pix_fmt","yuv420p",f"rm/public/b/{name}.mp4"],check=True)
    d=subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f"rm/public/b/{name}.mp4"],capture_output=True,text=True).stdout.strip()
    print(name,d)
