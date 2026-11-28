import numpy as np, wave, sys
SR=48000; DUR=65.37
o=lambda t: t if t<25.19 else t-7.29 if t<49.14 else t-7.77 if t<68.63 else t-10.52
fr=lambda n: n/30
rng=np.random.default_rng(7)
def env(n,a,d): 
    x=np.arange(n)/SR; return np.minimum(x/a,1)*np.exp(-np.maximum(x-a,0)/d)
def whoosh():
    n=int(.42*SR); x=rng.standard_normal(n)
    # sweep band via moving average of varying width -> crude lowpass, then highpass by diff
    out=np.zeros(n); k=np.linspace(40,6,n).astype(int); c=np.cumsum(np.r_[0,x])
    for i in range(n): j=max(0,i-k[i]); out[i]=(c[i+1]-c[j])/(i+1-j)
    out=np.diff(np.r_[0,out])*3+out*.5
    e=np.sin(np.pi*np.linspace(0,1,n))**2
    return out*e/np.abs(out*e).max()
def pop():
    n=int(.09*SR); t=np.arange(n)/SR; f=np.linspace(1400,700,n)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.002,.02)
def bass():
    n=int(1.1*SR); t=np.arange(n)/SR; f=55+70*np.exp(-t/.05)
    s=np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.004,.35)
    s+=.3*rng.standard_normal(n)*env(n,.001,.015)
    return s/np.abs(s).max()
def shutter():
    n=int(.12*SR); s=rng.standard_normal(n)*(env(n,.001,.01)+np.r_[np.zeros(int(.06*SR)),env(n-int(.06*SR),.001,.012)])
    return s/np.abs(s).max()
W,P,B,S=whoosh(),pop(),bass(),shutter()
track=np.zeros(int(DUR*SR)+SR)
def put(sig,t,amp):
    i=int(t*SR); track[i:i+len(sig)]+=sig[:len(track)-i]*amp
shots=[4.5,5.47,14.3,17.3,20.2,22.6,32.48,36.3,37.8,42.8,44.0,47.5,49.62,55.0,56.43,58.1,59.4,63.6,65.6,67.3,71.38]
scenes=[1.5,2.5,10.0,51.3,53.1,60.8]
for t in shots+scenes: put(W,max(o(t)-0.12,0),0.16)
pops=[(2.5,14),(5.47,30),(12.5,0),(22.6,0),(32.48,7),(33.7,0),(38.7,0),(44.0,0),(51.3,10),(53.3,0),(59.4,8),(60.8,6),(71.38,14),(1.5,0)]
for t,d in pops: put(P,o(t)+fr(d),0.13)
for i in range(15): put(P,o(2.5)+fr(i*1.5),0.035)
for t in [0.0,32.48,51.3,67.3,71.38]: put(B,o(t),0.42)
put(S,o(2.5),0.12)
track=np.clip(track,-1,1)
w=wave.open(sys.argv[1],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((track*32767).astype(np.int16).tobytes()); w.close(); print('sfx ok', len(track)/SR)
