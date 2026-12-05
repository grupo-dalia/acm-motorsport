import sys; sys.path.insert(0,'/home/claude/reel2')
import sfx, numpy as np, wave, subprocess
from sfx import SR, Track, noise, bp, lp
sys.argv=['x','none']
import main
from main import cue
def scribble(d=1.0):
    n=int(SR*d); t=np.arange(n)/SR
    x=bp(noise(n),1800,6000)*(0.5+0.5*np.abs(np.sin(2*np.pi*7*t)))*np.minimum(1,t*20)*np.minimum(1,(d-t)*10)
    return x/np.abs(x).max()*0.35
def ding(f=1320):
    n=int(SR*0.6); t=np.arange(n)/SR
    return (np.sin(2*np.pi*f*t)+0.4*np.sin(2*np.pi*f*2.01*t))*np.exp(-t*7)*0.4
def popu(f=500):
    n=int(SR*0.09); t=np.arange(n)/SR
    return np.sin(2*np.pi*np.cumsum(f+1400*t/0.09)/SR)*np.exp(-t*40)*0.6
def buzz():
    n=int(SR*0.35); t=np.arange(n)/SR
    return np.sign(np.sin(2*np.pi*140*t))*0.25*np.minimum(1,(0.35-t)*20)
T=Track(main.DUR); A=T.add
A(sfx.whoosh(0.35),0.05,0.7); A(sfx.impact(0.5),0.42,0.5); A(popu(),0.32)
A(sfx.tick(),1.6,0.8); A(sfx.impact(0.6),cue(0,'podía'),0.7)
A(sfx.whoosh(0.35),4.5,0.7); A(scribble(1.3),4.75); A(popu(700),cue(1,'gato')); A(scribble(0.5),cue(1,'gato')+0.2,0.6)
A(popu(600),8.83); A(scribble(0.4),cue(2,'pajeros')-0.2,0.6); A(ding(),10.9); A(scribble(0.5),11.1,0.6)
A(sfx.whoosh(0.35),12.5,0.7)
for i in range(6): A(popu(400+i*80),13.3+i*0.07,0.5)
A(popu(),cue(4,'España')); A(buzz(),cue(4,'significa'),0.8); A(sfx.impact(0.5),cue(4,'significa'),0.4); A(scribble(0.4),cue(4,'otra'),0.6)
A(sfx.whoosh(0.35),17.8,0.7)
for s,w in [(5,'Montero'),(6,'Shogun')]: A(sfx.impact(0.4),cue(s,w),0.45); A(popu(),cue(s,w))
A(sfx.impact(0.4),cue(7,'nombres')-0.4,0.45); A(scribble(0.6),18.2,0.4)
A(sfx.whoosh(0.5),25.0,0.7); A(sfx.riser(1.2),25.3,0.3); A(scribble(0.6),25.6,0.5)
A(sfx.engine(1.7,1500,3600),27.7,0.25)
for i in range(12): A(sfx.tick(),30.0+1.7*((i+1)/12)**0.5-0.12,0.6); A(popu(500+i*40),30.0+1.7*((i+1)/12)**0.5-0.12,0.35)
A(sfx.impact(),cue(10,'¡12!'),0.8); A(sfx.sub_drop(),cue(10,'¡12!'),0.5)
A(sfx.whoosh(0.35),32.9,0.6)
for i in range(7): A(ding(880*2**(i/12*2)),34.0+i*0.32,0.5)
A(sfx.whoosh(0.6),36.7,0.5)
A(sfx.whoosh(0.35),38.85,0.6)
for i in range(4): A(sfx.tick(),39.4+i*0.21,0.4)
A(sfx.whoosh(0.3),cue(13,'Jutta'),0.6); A(popu(),cue(13,'2001')); A(sfx.impact(0.6),cue(13,'primera'),0.6)
for i in range(8): A(popu(600+i*90),cue(13,'ganar')+i*0.05,0.35)
A(sfx.whoosh(0.35),45.6,0.6)
for i in range(3): A(sfx.shutter(),46.05+i*0.25,0.8)
A(scribble(0.5),46.4,0.6); A(popu(),cue(15,'nombre')-0.6); A(sfx.whoosh(0.3),cue(15,'nombre')-0.2,0.7)
A(sfx.whoosh(0.35),50.1,0.6); A(scribble(0.6),50.5,0.6); A(ding(1568),51.0,0.5)
sf=T.x[:int(SR*main.DUR)]*0.42
import wave as wv
w=wv.open('vo48.wav'); vo=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
import scipy.signal as ss
pass
mix=sf.copy(); mix[:len(vo)]+=vo[:len(mix)]*1.0
mix=mix/np.abs(mix).max()*0.92
y=(mix*32767).astype('<i2'); y=np.repeat(y[:,None],2,1)
o=wv.open('mix.wav','wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes(y.tobytes()); o.close()
# también solo efectos, para que el usuario mezcle con su música
z=(np.clip(sf/max(1e-6,np.abs(sf).max())*0.8,-1,1)*32767).astype('<i2'); z=np.repeat(z[:,None],2,1)
o=wv.open('sfx_only.wav','wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes(z.tobytes()); o.close()
