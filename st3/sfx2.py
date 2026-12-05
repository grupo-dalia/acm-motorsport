import numpy as np
from sfx import SR, noise, bp
def scribble(d=1.0):
    n=int(SR*d); t=np.arange(n)/SR
    x=bp(noise(n),1800,6000)*(0.5+0.5*np.abs(np.sin(2*np.pi*7*t)))*np.minimum(1,t*20)*np.minimum(1,(d-t)*10); return x/np.abs(x).max()*0.35
def ding(f=1320):
    n=int(SR*0.6); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t)+0.4*np.sin(2*np.pi*f*2.01*t))*np.exp(-t*7)*0.4
def popu(f=500):
    n=int(SR*0.09); t=np.arange(n)/SR; return np.sin(2*np.pi*np.cumsum(f+1400*t/0.09)/SR)*np.exp(-t*40)*0.6
def clank():
    n=int(SR*0.4); t=np.arange(n)/SR
    return sum(np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,k in [(420,12),(1130,18),(2710,25)])*0.25
def drum(d=0.9):
    n=int(SR*d); t=np.arange(n)/SR; x=bp(noise(n),80,900)*(0.5+0.5*np.sign(np.sin(2*np.pi*14*t)))*np.minimum(1,t*3); return x/np.abs(x).max()*0.5
