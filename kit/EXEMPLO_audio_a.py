import numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly,butter,lfilter
src=open('/home/claude/noite/audio4.py').read()
a=src.index('# ---------- voice');b=src.index('# ---------- SCORE');c=src.index('# hook + B')
exec(src[:a].replace('TOT=108.3','TOT=73.60'))
exec(src[b:c])
# ---------- voice
sr,v=wavfile.read('/home/claude/p59/voz.wav');v=v.astype(float)/32768
if v.ndim>1:v=v.mean(1)
from math import gcd
g=gcd(44100,sr);v=resample_poly(v,44100//g,sr//g)
v*=0.14/np.sqrt(np.mean(v**2));v=np.tanh(v*1.6)/1.6;V[:min(N,len(v))]=v[:N]
for a_,b_,gm in((84.07,84.9,.25),(99.9,100.8,.2)):
    seg=V[int(a_*SR):int(b_*SR)].copy()
    for dl,gg in((.2,gm),(.42,gm*.5)):put(S,seg,a_+dl,0,gg)
# ---------- new SFX
def buzz(t0,n=3,g=.35):
    for k in range(n):
        d=.16;t=T(d);x=lp(np.sign(np.sin(2*np.pi*(95+8*k)*t))+.5*np.sin(2*np.pi*190*t),900)*np.sin(np.pi*t/d)**.5;put(S,x,t0+k*.24,0,g)
def ding(t0,f=880,g=.3,d=1.2):
    t=T(d);x=(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.0*t)+.2*np.sin(2*np.pi*f*3.02*t))*np.exp(-t*5);put(S,x,t0,0,g);put(S,x,t0+.16,0,g*.8) if False else None
def ding2(t0,g=.3):ding(t0,988,g);ding(t0+.14,1319,g)
def knock(t0,g=1.0):
    t=T(.35);x=np.sin(2*np.pi*(85+40*np.exp(-t*40))*t)*np.exp(-t*16)+lp(noise(.35),900)*np.exp(-t*30)*.9+hp(noise(.35),2500)*np.exp(-t*90)*.4;put(S,x,t0,0,g)
def tick(t0,g=.25,f=1700):t=T(.04);put(S,np.sin(2*np.pi*f*t)*np.exp(-t*90)+hp(noise(.04),3000)*np.exp(-t*120)*.3,t0,0,g)
def whoosh(t0,d=.5,g=.3,up=True):
    t=T(d);e=(t/d)**2 if up else (1-t/d)**2;x=lp(hp(noise(d),500),3500)*e*np.sin(np.pi*np.minimum(1,t/d*1.0)*.5+.0)**0.5;put(S,x,t0,0,g)
def glitch(t0,d=.3,g=.3):
    t=T(d);x=np.zeros(len(t))
    for k in range(int(d*30)):
        i=int(k/30*SR);l=int(rng.uniform(.01,.03)*SR);f=rng.uniform(300,3000);tt=np.arange(l)/SR;x[i:i+l]+=np.sign(np.sin(2*np.pi*f*tt))*.5*(rng.random()>.3)
    put(S,lp(x,6000),t0,rng.uniform(-.4,.4),g)
def rattle(t0,d=.8,g=.25):
    for k in range(int(d*14)):tick(t0+k*rng.uniform(.04,.1),g*rng.uniform(.5,1),rng.uniform(900,2400))
def typing(t0,t1,g=.18):
    t=t0
    while t<t1:tick(t,g,rng.uniform(1100,1500));t+=rng.uniform(.07,.16)
def ring(t0,t1,g=.28):
    t=t0
    while t<t1:
        for k in range(2):
            d=.4;tt=T(d);x=sum(np.sin(2*np.pi*f*tt)*(.5+.5*np.sign(np.sin(2*np.pi*20*tt))) for f in(440,480))*np.sin(np.pi*tt/d)**.3;put(S,x*.5,t+k*.5,0,g)
        buzz(t,2,.1);t+=1.7
def beep(t0,f=900,g=.25,d=.09):tt=T(d);put(S,np.sin(2*np.pi*f*tt)*np.sin(np.pi*tt/d)**.5,t0,0,g)
def woof(t0,g=.4):
    d=.25;t=T(d);f=260-150*t/d;x=lp(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))+hp(noise(d),600)*.3,1800)*np.exp(-t*9);put(S,x,t0,0,g)
def drip(t0,g=.2):
    d=.12;t=T(d);put(S,np.sin(2*np.pi*(1500+800*np.exp(-t*30))*t)*np.exp(-t*40),t0,0,g)
def rev(t0,t1,g=.3):riser(t0,t1,g);
def pluck(t0,f,g=.12,d=.4):t=T(d);put(M,(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2*t))*np.exp(-t*9),t0,rng.uniform(-.3,.3),g)

def whirr(t0,d=1.0,g=.2,rev=False):
    t=T(d);f=800+2200*(t/d if not rev else 1-t/d);x=np.sin(2*np.pi*np.cumsum(f)/SR)*.4+hp(noise(d),2000)*.25;put(S,x*np.sin(np.pi*t/d)**.5,t0,0,g)
def stepn(t0,t1,gap=.14,g=.5):
    t=t0
    while t<t1:thudfall(t);t+=gap
def pencil(t0,d=1.4,g=.2):
    t=T(d);x=hp(noise(d),2500)*(.5+.5*np.sign(np.sin(2*np.pi*9*t+rng.random())))*np.sin(np.pi*t/d)**.5;put(S,x,t0,0,g)
def zap(t0,g=.5):
    t=T(.35);x=hp(noise(.35),600)*np.exp(-t*12)+np.sin(2*np.pi*(1200-3000*t)*t)*np.exp(-t*8)*.6;put(S,x,t0,0,g)

def blips(t0,n,gap,f0,df,g=.25):
    for k in range(n):beep(t0+k*gap,f0+k*df,g,.07)
def steps(t0,t1,gap=.5,g=.3):
    t=t0
    while t<t1:thudfall(t);put(S,lp(noise(.15),500)*np.exp(-T(.15)*25),t,rng.uniform(-.3,.3),g);t+=gap+rng.uniform(-.04,.04)
def sparkle(t0,d=1.5,g=.15):
    for k in range(int(d*8)):ding(t0+k*rng.uniform(.08,.2),rng.choice([1047,1319,1568,2093]),g*rng.uniform(.4,1),.6)
def errbuzz(t0,g=.35):
    t=T(.3);put(S,lp(np.sign(np.sin(2*np.pi*110*t)),700)*np.sin(np.pi*t/.3)**.3,t0,0,g)
def murmur(t0,d,g=.1):put(S,lp(hp(noise(d),200),900)*(.6+.4*np.sin(2*np.pi*.7*T(d)))*fade(np.ones(int(d*SR)),.5,.8),t0,0,g)

def roll(t0,t1,g=.2):
    k=0;t=t0
    while t<t1:snarem(t,g*(.3+.7*(t-t0)/(t1-t0)));t+=.09-.04*(t-t0)/(t1-t0)
def thunder(t0,g=.9):
    boom(t0,3,g);t=T(2.5);put(S,lp(noise(2.5),900)*np.exp(-t*1.4)*.6,t0,0,g)
def wind(t0,d,g=.1):
    t=T(d);put(S,lp(noise(d),900)*(.5+.5*np.sin(2*np.pi*.3*t+1))*fade(np.ones(len(t)),.8,.8),t0,0,g)
def crackle(t0,d,g=.2):
    for k in range(int(d*18)):tick(t0+k*rng.uniform(.03,.1),g*rng.uniform(.3,1),rng.uniform(2500,5000))
def hah(t0,g=.25):
    d=.18;t=T(d);x=lp(np.sign(np.sin(2*np.pi*(300+80*rng.random())*t)),1500)*np.sin(np.pi*t/d);put(S,x,t0,rng.uniform(-.4,.4),g)
def wah(t0):
    for k,m in enumerate((67,66,65,64)):pluck(t0+k*.45,440*2**((m-69)/12),.3,.7)
def scratch(t0,g=.4):
    t=T(.35);put(S,hp(noise(.35),700)*np.sin(np.pi*t/.35)*(.5+.5*np.sign(np.sin(2*np.pi*14*t))),t0,0,g)
def crunch(t0,t1,g=.3):
    t=t0
    while t<t1:put(S,hp(noise(.1),1200)*np.exp(-T(.1)*30),t,rng.uniform(-.3,.3),g);t+=.32
def fanfare(t0,g=.1):
    for k,f in enumerate((C4,E4,G4,C5)):strn(t0+k*.14,f*(1 if k<3 else 1),1.6,g*(.7+.1*k))
    strn(t0,130.8,1.8,g);strn(t0,261.6,1.8,g*.8)


# ---- sfx
def dig(t0,g=.25):ding(t0,1319,g,.5);ding(t0+.08,1760,g,.5)
def siren(t0,d,g=.2):
    t=T(d);f_=800+300*np.sin(2*np.pi*3*t);put(S,np.sign(np.sin(2*np.pi*np.cumsum(f_)/SR))*.4*np.minimum(1,t/.1)*np.minimum(1,(d-t)/.2),t0,0,g)
def boing(t0,g=.3):
    d=.4;t=T(d);f_=200+300*np.sin(2*np.pi*8*t)*np.exp(-t*6)+100;put(S,np.sin(2*np.pi*np.cumsum(f_)/SR)*np.exp(-t*7),t0,0,g)
def slide(t0,up=False,g=.25):
    d=.5;t=T(d);f_=(300+900*t/d) if up else (1200-900*t/d);put(S,np.sin(2*np.pi*np.cumsum(f_)/SR)*np.sin(np.pi*t/d)**.5,t0,0,g)
def plim(t0,g=.15):ding(t0,rng.choice([1047,1319,1568,1760,2093]),g,.4)
def pops(t0,t1,gap,g=.12):
    t=t0
    while t<t1:plim(t,g);t+=gap*rng.uniform(.6,1.4)
def talk(t0,t1,g=.1):
    t=t0
    while t<t1:
        d=rng.uniform(.06,.14);tt=T(d);put(S,np.sin(2*np.pi*rng.uniform(120,300)*tt)*np.sin(np.pi*tt/d)*.6,t,0,g);t+=d+rng.uniform(.02,.08)

def splash(t0,g=.5):
    d=.8;t=T(d);put(S,lp(noise(d),3000)*np.exp(-t*5),t0,0,g);boom(t0,1,g*.5)
def cut(a_,b_):
    m=np.ones(N);i,j=int(a_*SR),int(b_*SR);m[i:j]=np.linspace(1,0.05,j-i);m[j:j+int(.4*SR)]=np.linspace(0.05,1,len(m[j:j+int(.4*SR)]));return m
def pizz(t0,t1,bpm,notes,g=.14):
    d=60/bpm/2;t=t0;k=0
    while t<t1:
        m=notes[k%len(notes)]
        if m:pluck(t,440*2**((m-69)/12),g,.25)
        t+=d;k+=1
def msg(t0,g=.35):ding2(t0,g);buzz(t0,2,.25)

def siren(t0,d,g=.2):
    t=T(d);f_=800+300*np.sin(2*np.pi*3*t);put(S,np.sign(np.sin(2*np.pi*np.cumsum(f_)/SR))*.4*np.minimum(1,t/.1)*np.minimum(1,(d-t)/.2),t0,0,g)
def engine(t0,t1,g=.12):
    d=t1-t0;t=T(d);f_=70+30*np.sin(2*np.pi*2*t);put(S,lp(np.sign(np.sin(2*np.pi*np.cumsum(f_)/SR)),500)*g*fade(np.ones(len(t)),.2,.2),t0,0,1)
def bipbip(t0,t1,rate,g=.2):
    t=t0
    while t<t1:beep(t,1000,g,.08);t+=rate
def crash(t0,g=.7):
    boom(t0,1.2,g);hit(t0,g);put(S,hp(noise(.5),800)*np.exp(-T(.5)*8),t0,0,g*.6)

def coinpop(t0,g=.12):
    ding(t0,rng.choice([1319,1568,1760,2093]),g,.5)
P=[p['t0'] for p in json.load(open('align.json'))['phr']]
drone(0,TOT,[41,48],.07,.18);ost(0,TOT-6,70,.03,1)
hit(.17,.5)
for i in range(0,15): whoosh(P[i],.18,.2,False)
murmur(0,P[2],.04)
steps(0,P[0]+3,.5,.1)
riser(P[0]+.2,P[0]+1.8,.25);sparkle(P[0]+1.8,3,.25);ding(P[1],1319,.3)
sparkle(P[1]+.3,2,.15)
for k in range(int((P[3]-P[2])/.6)): tick(P[2]+k*.6,.12,1700)
ding(P[4],988,.25);sparkle(P[4],3,.2)
for k in range(3): ding(P[5]+k*1.9,[784,988,1175][k],.2)
heart(P[6],P[8],60,95,.07)
whisper(P[7],3,.06)
ring(P[8]+3.2,P[8]+5.2,.2)
for k in range(int((P[9+1]-P[9])/.6)): tick(P[9]+k*.6,.12,1500)
riser(P[10]+1.2,P[10]+3.2,.25);sparkle(P[10]+3.2,3,.3)
ring(P[10]+4.8,P[11],.25)
for k in range(10): pluck(P[11]+k*.5,[330,392,494,659][k%4],.12,.6)
sparkle(P[11],4,.25)
for k in range(10): pluck(P[12]+k*.5,[392,440,523,587][k%4],.11,.5)
for k in range(int((P[13]-P[12]-1)/.7)): tick(P[12]+2+k*.7,.1,1500)
riser(P[13]-1,P[13],.25);boom(P[13],.3)
sparkle(P[14]+2,3,.2)
for k in range(3):knock(TOT-3+k*.5,.5)
env=np.convolve(np.abs(V),np.ones(int(.08*SR))/int(.08*SR),'same');env=np.convolve(env,np.ones(int(.25*SR))/int(.25*SR),'same');env=np.clip(env/np.percentile(env,92),0,1)
dm=1-.45*env;ds=1-.3*env

out=M*dm*0.33+S*ds*0.85+np.stack([V,V])*1.0
out=np.tanh(out*1.25)/1.1
fo=np.ones(N);fo[-int(.8*SR):]=np.linspace(1,0,int(.8*SR));out*=fo
wavfile.write('/home/claude/p59/out/audio_p59.wav',SR,(out.T*32767*.92).astype('<i2'))
print('ok',np.abs(out).max())
