import sys,os; sys.path[:0]=['/home/claude/v14','/home/claude/bf','/home/claude/reel2','/home/claude/st3']; sys.argv=['x','none']
import numpy as np, wave as wv, sfx
from sfx import SR, Track
from sfx2 import ding, popu
import scene as S
V=os.environ['V']; D='/home/claude/v14/'+V+'/'
T=Track(S.DUR); A=T.add
for t0,amp in S.SH:
    if amp>=12: A(sfx.impact(0.6),t0,0.7)
    else: A(popu(650+int(amp)*30),t0,0.45)
A(sfx.whoosh(0.4),S.DUR-0.4,0.5)
n=int(SR*S.DUR); sf=T.x[:n]; sf=sf/np.abs(sf).max()*0.16
w=wv.open(D+'vo48.wav'); vo=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
if w.getnchannels()==2: vo=vo[::2]
v=np.zeros(n); v[:min(n,len(vo))]=vo[:n]; v=v/np.abs(v).max()*0.85
mix=v+sf; mix=mix/max(1,np.abs(mix).max()/0.95)
y=(mix*32767).astype('<i2'); y=np.repeat(y[:,None],2,1)
o=wv.open(D+'mix.wav','wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes(y.tobytes()); o.close(); print(V,'ok')
