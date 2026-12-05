import sys; sys.path.insert(0,'/home/claude/reel2'); sys.path.insert(0,'/home/claude/st3')
import numpy as np, wave as wv, sfx
from sfx import SR, Track
from sfx2 import scribble, ding, popu, clank, drum
def load(p):
    w=wv.open(p); n=w.getnchannels(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    return x.reshape(-1,n).mean(1) if n>1 else x
def mixdown(dur,vo_path,T,out,music_off=0.0,music_gain=0.2):
    n=int(SR*dur)
    vo=load(vo_path); v=np.zeros(n); v[:min(n,len(vo))]=vo[:n]
    mu=load('/home/claude/bf/music.wav')[int(music_off*SR):][:n]; m=np.zeros(n); m[:len(mu)]=mu
    # duck: envolvente de la voz
    env=np.abs(v); k=int(0.25*SR); env=np.convolve(env,np.ones(k)/k,'same'); env=env/max(env.max(),1e-6)
    duck=1-0.55*np.clip(env*4,0,1)
    fade=np.minimum(1,np.arange(n)/(0.4*SR))*np.minimum(1,(n-np.arange(n))/(1.2*SR))
    m=m/max(np.abs(m).max(),1e-6)*music_gain*duck*fade
    s=T.x[:n]*0.38
    x=v+m+s; x=np.tanh(x*1.1)/np.tanh(1.1); x=x/np.abs(x).max()*0.93
    y=(x*32767).astype('<i2'); y=np.repeat(y[:,None],2,1)
    o=wv.open(out,'wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes(y.tobytes()); o.close()
def promo_sfx(A,cue_veinte,cue_cod,cue_toca,cue_lunes,p0):
    A(sfx.whoosh(0.5),p0-0.3,0.7); A(sfx.impact(0.5),p0+0.2,0.5)
    A(sfx.riser(0.8),cue_veinte-0.8,0.4); A(sfx.impact(),cue_veinte,0.9); A(sfx.sub_drop(),cue_veinte,0.5)
    A(sfx.whoosh(0.3),cue_veinte+0.6,0.5); A(sfx.whoosh(0.3),cue_veinte+1.0,0.5); A(popu(),cue_veinte+0.85); A(popu(),cue_veinte+1.25)
    A(ding(1568),cue_cod,0.5); A(popu(),cue_cod)
    for k in range(4): A(sfx.tick(),cue_toca+k*0.25,0.5)
    A(popu(700),cue_toca); A(sfx.impact(0.4),cue_lunes,0.5); A(ding(1760),cue_lunes+0.1,0.4)
