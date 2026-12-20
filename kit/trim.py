import re,subprocess,json,numpy as np
from scipy.io import wavfile
sr,v=wavfile.read('orig.wav');v=v.astype(float)/32768
out=subprocess.run(['ffmpeg','-hide_banner','-i','orig.wav','-af','silencedetect=noise=-40dB:d=0.15','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',out)];en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',out)]
DUR=len(v)/sr;sil=list(zip(st,en+[DUR]*(len(st)-len(en))))
GAP=0.2;H=GAP/2;keep=[];cur=0.0
for a,b in sil:
    if a>cur:keep.append((cur,a))
    if b-a>GAP:keep.append((a,a+H));keep.append((b-H,b))
    else:keep.append((a,b))
    cur=b
if cur<DUR:keep.append((cur,DUR))
m=[]
for a,b in keep:
    if m and abs(m[-1][1]-a)<1e-6:m[-1]=(m[-1][0],b)
    else:m.append((a,b))
mp=[];xf=int(.006*sr);res=np.zeros(0)
for a,b in m:
    seg=v[int(a*sr):int(b*sr)].copy()
    if len(res)>xf and len(seg)>xf:
        fo=np.linspace(1,0,xf);res[-xf:]=res[-xf:]*fo+seg[:xf]*(1-fo);seg=seg[xf:]
    mp.append((a,b,len(res)/sr));res=np.concatenate([res,seg])
newdur=len(res)/sr;print('old',round(DUR,2),'new',round(newdur,2))
def f(x):
    for a,b,n0 in mp:
        if a<=x<=b:return n0+(x-a)
    best=min(mp,key=lambda q:min(abs(x-q[0]),abs(x-q[1])))
    return best[2]+(0 if abs(x-best[0])<abs(x-best[1]) else best[1]-best[0])
al=json.load(open('align.json'))
for w in al['words']:w['t0']=round(f(w['t0']),3);w['t1']=round(f(w['t1']),3)
for p in al['phr']:p['t0']=round(f(p['t0']),3);p['t1']=round(f(p['t1']),3)
al['dur']=round(newdur,3);json.dump(al,open('align.json','w'),ensure_ascii=False)
open('align.js','w').write('const ALIGN='+json.dumps(al,ensure_ascii=False)+';')
res=res/np.max(np.abs(res))*.95;wavfile.write('voz.wav',sr,(res*32767).astype('<i2'))
n=int(newdur*30)+3;e=[]
for i in range(n):
    c=res[int(i/30*sr):int((i+1)/30*sr)];e.append(float(np.sqrt((c**2).mean())) if len(c) else 0)
mx=max(e);open('voice.js','w').write('const VOICE='+json.dumps([round(min(1,x/mx*1.6),3) for x in e])+';')
for p in al['phr']:print(f"{p['i']:2d} {p['t0']:6.2f} {p['text'][:36]}")
