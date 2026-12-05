import numpy as np,wave,subprocess
sr=48000
def rd(f):
    w=wave.open(f); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
def comp(y,maxp=0.16,keep=0.08):
    e=np.array([np.sqrt((y[i:i+480]**2).mean()) for i in range(0,len(y)-480,480)]); sil=e<0.008
    pos=0;parts=[];i=0;n=len(e)
    while i<n:
        if sil[i]:
            j=i
            while j<n and sil[j]: j+=1
            if (j-i)*0.01>maxp: parts.append(y[pos:i*480+int(keep*sr/2)]); pos=j*480-int(keep*sr/2)
            i=j
        else: i+=1
    parts.append(y[pos:]); return np.concatenate(parts)
def fade(y,n=1200): y=y.copy(); y[-n:]*=np.linspace(1,0,n); y[:240]*=np.linspace(0,1,240); return y
def out(name,y):
    import os; os.makedirs(name,exist_ok=True)
    w=wave.open(name+'/pre.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(y,-1,1)*32767).astype('<i2').tobytes());w.close()
    subprocess.run(f'ffmpeg -y -loglevel error -i {name}/pre.wav -af atempo=1.08 -ar 48000 {name}/vo48.wav && ffmpeg -y -loglevel error -i {name}/vo48.wav -ar 16000 {name}/vo.wav',shell=True)
R=rd('raw48.wav'); s=lambda a,b: fade(R[int(a*sr):int(b*sr)])
gap=np.zeros(int(0.08*sr),np.float32)
out('sa',comp(s(1.75,47.62)))
out('sb',comp(np.concatenate([s(112.05,115.4),gap,s(9.15,47.62)])))
out('sc',comp(np.concatenate([s(108.6,111.55),gap,s(9.15,47.62)])))
out('fa',comp(s(51.42,104.55)))
out('fb',comp(np.concatenate([s(115.7,119.65),gap,s(56.08,104.55)])))
out('fc',comp(np.concatenate([s(120.0,123.95),gap,s(56.08,104.55)])))
