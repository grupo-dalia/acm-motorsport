import numpy as np, wave
SR=48000
rng=np.random.default_rng(7)
def env(n,a,d,curve=3):
    t=np.arange(n)/SR; e=np.minimum(t/max(a,1e-4),1)*np.exp(-np.maximum(t-a,0)/max(d,1e-4)*curve/3); return e
def lp(x,c):  # one-pole lowpass, c array or float in Hz
    c=np.broadcast_to(np.asarray(c,float),x.shape); a=np.exp(-2*np.pi*c/SR); y=np.empty_like(x); s=0.
    for i in range(len(x)): s=a[i]*s+(1-a[i])*x[i]; y[i]=s
    return y
def bp(x,lo,hi): return lp(x,hi)-lp(x,lo)
def noise(n): return rng.standard_normal(n)
def whoosh(dur=0.45, up=True):
    n=int(SR*dur); t=np.linspace(0,1,n)
    c=200+3800*(t if up else 1-t)**2 if up else 3500*(1-t)+200
    c=200+3500*np.sin(np.pi*t)**2
    x=bp(noise(n),c*0.4,c)*np.sin(np.pi*t)**1.5
    return x/np.abs(x).max()*0.7
def impact(dur=0.9):
    n=int(SR*dur); t=np.arange(n)/SR
    f=45+70*np.exp(-t*18); ph=2*np.pi*np.cumsum(f)/SR
    sub=np.sin(ph)*np.exp(-t*4.5)
    click=lp(noise(n),3000)*np.exp(-t*60)*1.5
    body=bp(noise(n),80,900)*np.exp(-t*9)*1.2
    x=np.tanh((sub+click+body)*1.6); return x/np.abs(x).max()*0.9
def riser(dur=1.2):
    n=int(SR*dur); t=np.linspace(0,1,n)
    x=bp(noise(n),300+2000*t,800+7000*t**2)*t**2
    tone=np.sin(2*np.pi*np.cumsum(200+900*t**2)/SR)*t**3*0.25
    x=x/np.abs(x).max()*0.6+tone; return x*0.8
def clunk():  # palanca de cambios
    n=int(SR*0.35); t=np.arange(n)/SR
    m=sum(np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,k in [(310,35),(740,50),(1630,70),(2400,90)])
    x=m*0.5+bp(noise(n),200,4000)*np.exp(-t*80)*2+np.sin(2*np.pi*70*t)*np.exp(-t*25)
    x=np.tanh(x); return x/np.abs(x).max()*0.85
def engine(dur, f0, f1, shape=None):
    n=int(SR*dur); t=np.linspace(0,1,n)
    s=t if shape is None else shape(t)
    f=f0+(f1-f0)*s; ph=2*np.pi*np.cumsum(f)/SR
    x=sum(np.sin(k*ph+0.3*k)/k**0.8 for k in range(1,14))
    x+=0.35*np.sign(np.sin(ph*0.5))  # rasposo de 4 cilindros
    x=lp(x*(1+0.25*np.sin(ph*0.25)),2500)+bp(noise(n),300,2000)*0.15
    x=np.tanh(x*2.2); fade=np.minimum(np.minimum(t*20,1),np.minimum((1-t)*12,1))
    return x/np.abs(x).max()*0.55*fade
def pop():  # petardeo de escape
    n=int(SR*0.25); t=np.arange(n)/SR
    x=lp(noise(n),2500)*np.exp(-t*30)*2+np.sin(2*np.pi*(60+120*np.exp(-t*40))*t)*np.exp(-t*20)
    return np.tanh(x*2)*0.8
def splash(dur=0.9):
    n=int(SR*dur); t=np.arange(n)/SR
    x=bp(noise(n),500,6000)*(np.exp(-t*5)*(1+0.6*np.sin(2*np.pi*13*t)))
    x+=lp(noise(n),300)*np.exp(-t*10)*2
    return x/np.abs(x).max()*0.7
def tick():
    n=int(SR*0.05); t=np.arange(n)/SR
    return (np.sin(2*np.pi*2600*t)*np.exp(-t*120)*0.5)
def shutter():
    n=int(SR*0.12); t=np.arange(n)/SR
    return (bp(noise(n),1500,8000)*(np.exp(-t*90)+0.6*np.exp(-np.maximum(t-0.06,0)*120)*(t>0.06)))*0.6
def sub_drop(dur=1.2):
    n=int(SR*dur); t=np.arange(n)/SR
    return np.sin(2*np.pi*np.cumsum(90*np.exp(-t*2.5)+30)/SR)*np.exp(-t*2)*0.8
class Track:
    def __init__(s,secs): s.x=np.zeros(int(SR*secs)+SR)
    def add(s,sig,at,g=1.0):
        i=int(at*SR); j=min(len(s.x),i+len(sig)); s.x[i:j]+=sig[:j-i]*g
    def save(s,p,secs):
        x=s.x[:int(SR*secs)]; x=np.tanh(x*0.9)/np.tanh(0.9)
        x=x/max(1,np.abs(x).max())*0.89
        y=(np.clip(x,-1,1)*32767).astype('<i2'); y=np.repeat(y[:,None],2,1)
        w=wave.open(p,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes()); w.close()
