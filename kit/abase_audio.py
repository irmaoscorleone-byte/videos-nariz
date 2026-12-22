import numpy as np, json
from scipy.io import wavfile
from scipy.signal import resample_poly,butter,lfilter
from math import gcd
SR=44100;TOT=74.20;N=int(TOT*SR)+SR
rng=np.random.default_rng(99)
S=np.zeros((2,N));M=np.zeros((2,N))
def T(d):return np.arange(int(d*SR))/SR
def noise(d):return rng.standard_normal(int(d*SR))*.5
def lp(x,f):b,a=butter(2,f/(SR/2),'low');return lfilter(b,a,x)
def hp(x,f):b,a=butter(2,f/(SR/2),'high');return lfilter(b,a,x)
def fade(x,a,b):
    n=len(x);i=int(a*SR);j=int(b*SR);e=np.ones(n)
    if i>0:e[:i]=np.linspace(0,1,min(i,n))[:n]
    if j>0:e[-j:]=np.minimum(e[-j:],np.linspace(1,0,min(j,n))[:len(e[-j:])])
    return x*e
def put(buf,x,t0,pan=0,g=1.0):
    i=int(t0*SR)
    if i<0 or i>=N:return
    x=np.asarray(x,float);x=x[:N-i]
    l=g*(1-max(0,pan));r=g*(1+min(0,pan))
    buf[0,i:i+len(x)]+=x*l;buf[1,i:i+len(x)]+=x*r
def mid(m):return 440*2**((m-69)/12)
C4,E4,G4,C5=261.6,329.6,392.0,523.3
def drone(t0,t1,notes,g=.1,lfo=.3):
    d=t1-t0;t=T(d);x=np.zeros(len(t))
    for m in notes:
        f=mid(m);x+=np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2*t+1)
    x*=(1+.25*np.sin(2*np.pi*lfo*t))*g*.5;put(M,fade(x,2,2),t0,0,1)
def box(t0,f,g=.1,d=1.0):
    t=T(d);x=(np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*3.01*t)+.15*np.sin(2*np.pi*f*5.02*t))*np.exp(-t*5.5)
    put(M,x,t0,rng.uniform(-.4,.4),g)
def ost(t0,t1,bpm,g=.05,mode=1):
    # music-box lullaby: Am-F-C-G arpeggios in pentatonic
    ch=[[57,60,64,69],[53,57,60,65],[48,52,55,60],[55,59,62,67]]
    mel=[76,79,81,79,76,72,74,76, 77,76,74,72,74,76,72,69, 72,76,79,76,74,72,71,72, 74,71,74,76,74,71,67,0]
    d=60/bpm/2;t=t0;k=0
    while t<t1-.3:
        c=ch[(k//8)%4];box(t,mid(c[(k%8)%4]+12 if k%2==0 else c[(k%8)%4]),g*.7,.9)
        m=mel[k%len(mel)]
        if m and k%2==0:box(t,mid(m),g*1.3,1.2)
        t+=d;k+=1
def hit(t0,g=.5):
    t=T(.5);x=np.sin(2*np.pi*(60+120*np.exp(-t*30))*t)*np.exp(-t*8)+lp(noise(.5),600)*np.exp(-t*25)*.5;put(S,x,t0,0,g)
def boom(t0,d=1,g=.5):
    t=T(d);x=np.sin(2*np.pi*(45+60*np.exp(-t*8))*t)*np.exp(-t*3)+lp(noise(d),300)*np.exp(-t*4)*.5;put(S,x,t0,0,g)
def riser(t0,t1,g=.25):
    d=t1-t0;t=T(d);f=300+2200*(t/d)**2;x=np.sin(2*np.pi*np.cumsum(f)/SR)*.4+hp(noise(d),1500)*.4*(t/d);put(S,x*(t/d)**1.5,t0,0,g)
def heart(t0,t1,bpm=60,f=90,g=.07):
    t=t0
    while t<t1:
        for k in(0,.22):
            tt=T(.15);put(S,np.sin(2*np.pi*f*tt)*np.exp(-tt*25),t+k,0,g*3)
        t+=60/bpm
def whisper(t0,d,g=.06):put(S,hp(lp(noise(d),4000),1500)*(.5+.5*np.sin(2*np.pi*3*T(d)))*fade(np.ones(int(d*SR)),.3,.3),t0,0,g)
def thudfall(t0,g=.3):
    t=T(.12);put(S,np.sin(2*np.pi*90*t)*np.exp(-t*35),t0,0,g)
def snarem(t0,g=.2):
    t=T(.15);put(S,hp(noise(.15),1500)*np.exp(-t*25),t0,0,g)
def strn(t0,f,d=1.0,g=.1):
    t=T(d);x=(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2*t))*np.exp(-t*3);put(M,x,t0,0,g)
# voice
sr,v=wavfile.read('/home/claude/p99/voz.wav');v=v.astype(float)/32768
if v.ndim>1:v=v.mean(1)
g_=gcd(44100,sr);v=resample_poly(v,44100//g_,sr//g_)
v*=0.14/np.sqrt(np.mean(v**2));v=np.tanh(v*1.6)/1.6
V=np.zeros(N);V[:min(N,len(v))]=v[:N]
