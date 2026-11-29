import subprocess,sys,os
os.chdir(sys.argv[1])
T=[0.6,2.1,3.6,4.8,8.5,13.8,15.5,19.3,21.0,23.8,33.2,35.5,36.9,40.5,43.3,46.5,48.0,50.8,52.3,54.2,55.5,57.5,60.2,62.5,64.5,66.5,68.0,72.5,75.0]
o=lambda t: t if t<25.19 else t-7.29 if t<49.14 else t-7.77 if t<68.63 else t-10.52
L=["Hook: ₹1 + fog drive","Hook: sachet","Hook: lakhon log","Punch-in","Sardi: street + 8°C","Foggy window footage","Full-screen","Fog highway + visibility","Punch-in","Badge: khud azmaya","Title: ₹1 Shampoo Hack","Step 1: wipe footage","Punch-in","Step 2: pour footage","Full-screen","Step 3: wipe footage","Punch-in","Result: fog clears","48 Ghante slam","Fog-free","Full-screen","Punch-in","Share: phone footage","Accident footage","Punch-in","Full-screen","1 Share = 1 Jaan","CTA","CTA end"]
font="/usr/share/fonts/opentype/inter/Inter-Bold.otf"
for i,(t,l) in enumerate(zip(T,L)):
    ot=o(t); lab=f"{i+1:02d}  {int(ot//60)}:{ot%60:04.1f}  {l}".replace(":","\\:")
    subprocess.run(["ffmpeg","-v","error","-y","-i",f"s{i:02d}.png","-vf",f"scale=405:720,pad=405:770:0:50:0x111111,drawtext=fontfile={font}:text='{lab}':fontcolor=white:fontsize=20:x=12:y=15","-q:v","3",f"l{i:02d}.jpg"],check=True)
for g,rg in enumerate([range(0,10),range(10,20),range(20,29)]):
    files=[f"l{i:02d}.jpg" for i in rg]; n=len(files)
    inp=sum([["-i",x] for x in files],[])
    subprocess.run(["ffmpeg","-v","error","-y",*inp,"-filter_complex",''.join(f'[{k}:v]' for k in range(n))+f"xstack=inputs={n}:layout="+"|".join(f"{(k%5)*411}_{(k//5)*776}" for k in range(n))+":fill=0x0D0D0F","-q:v","2",sys.argv[2]+f"/final_preview_{g+1}.jpg"],check=True)
