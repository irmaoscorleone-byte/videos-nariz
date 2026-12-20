import json,re,subprocess
exec(open('align2.py').read().split("S=[syl(p)")[0].split("print('segments'")[0])
S=[syl(p) for p in PH];tot=sum(b-a for a,b in seg);T=sum(S)
def at(x):
    for a,b in seg:
        if x<=b-a:return a+x
        x-=b-a
    return seg[-1][1]
starts=[];c=0
for s in S:
    t=at(c/T*tot);c+=s
    cand=min(seg,key=lambda q:abs(q[0]-t))[0]
    starts.append(cand if abs(cand-t)<1.6 else t)
for i in range(1,len(starts)):
    if starts[i]<=starts[i-1]+.8:starts[i]=starts[i-1]+.8
starts.append(DUR)
words=[];phr=[]
def inside(t0,t1):
    return [(max(a,t0),min(b,t1)) for a,b in seg if b>t0 and a<t1 and min(b,t1)-max(a,t0)>.05]
for i,p in enumerate(PH):
    t0,t1=starts[i],starts[i+1];iv=inside(t0,t1) or [(t0,t1)];ptot=sum(b-a for a,b in iv)
    def mapt(f):
        x=f*ptot
        for a,b in iv:
            if x<=b-a+1e-9:return a+x
            x-=b-a
        return iv[-1][1]
    ws=p.split();ss=[syl(w) for w in ws];cs=0;ps=sum(ss)
    for w,sy in zip(ws,ss):
        words.append(dict(w=w,t0=round(mapt(cs/ps),3),t1=round(mapt((cs+sy)/ps),3),p=i));cs+=sy
    phr.append(dict(i=i,text=p,t0=round(iv[0][0],3),t1=round(iv[-1][1],3),syl=S[i],dur=round(ptot,2)))
    print(i,round(iv[0][0],2),round(ptot,1),p[:40])
json.dump(dict(words=words,phr=phr,dur=DUR),open('align.json','w'),ensure_ascii=False)
