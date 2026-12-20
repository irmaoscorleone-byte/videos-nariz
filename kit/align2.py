import re,subprocess,json,numpy as np
PH=['Eu entrei numa loja que nunca existiu naquela rua.', 'A placa dizia: Loja de Segundas Chances.', 'O dono era um velhinho de colete, com um relógio enorme pendurado no pescoço.', 'Ele sorriu e falou: aqui você compra aquilo que não fez.', 'Nas prateleiras, tinha frascos com etiquetas.', 'Pedir desculpa ao meu irmão. Aceitar o emprego em Lisboa. Dizer eu te amo antes da ambulância.', 'Meu coração disparou, porque lá no fundo tinha um frasco com o meu nome.', 'Nele estava escrito: ter ligado pro meu pai.', 'Meu pai tinha morrido fazia três anos, e a última ligação dele eu deixei tocar até cair.', 'Perguntei quanto custava. O velhinho disse: o preço é a sua próxima hora.', 'Eu aceitei, abri o frasco, e de repente o meu celular estava tocando na minha mão.', 'Era ele. A voz dele, quente, dizendo: filho, eu só queria saber se você jantou.', 'Eu chorei, e a gente conversou até o relógio do velhinho parar.', 'Quando eu abri os olhos, estava na calçada, e a loja tinha sumido.', 'Mas no meu bolso tinha um frasco vazio, e uma etiqueta nova, com o meu nome: segunda chance número dois.', 'Comenta aí o que você faria no meu lugar,', 'e segue, porque na parte dois eu conto o que tinha na última prateleira.']
def syl(s):
    s=s.lower()
    for a,b in [('23h47','vinte e três quarenta e sete'),('15h42','quinze e quarenta e dois'),('22h50','vinte e duas e cinquenta'),('22h59','vinte e duas cinquenta e nove'),('23h','vinte e três horas'),('18','dezoito'),('90','noventa'),('10','dez'),('2','dois')]:s=s.replace(a,b);n=len(re.findall(r"[aeiouáéíóúâêôãõàü]+",s));n+=len(re.findall(r"[aeiou][aeiou]",s))*0  # groups
    return max(1,n)
out=subprocess.run(['ffmpeg','-hide_banner','-i','orig.wav','-af','silencedetect=noise=-40dB:d=0.15','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',out)];en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',out)]
DUR=89.09
sil=list(zip(st,en+[DUR]*(len(st)-len(en))))
seg=[];cur=0.0
for a,b in sil:
    if a-cur>0.08:seg.append((cur,a))
    cur=b
if DUR-cur>0.08:seg.append((cur,DUR))
print('segments',len(seg),'phrases',len(PH),'first',seg[:3],'last',seg[-2:])
S=[syl(p) for p in PH];tot=sum(b-a for a,b in seg);r=tot/sum(S);print('rate s/syl',round(r,3),'speech',round(tot,1))
M=len(seg);N=len(PH);INF=1e9
D=np.full((N+1,M+1),INF);B={};D[0][0]=0
def sd(j,k):return seg[j+k-1][1]-seg[j][0]-sum(seg[x+1][0]-seg[x][1] for x in range(j,j+k-1))  # speech dur incl gaps? use span
def span(j,k):return sum(seg[x][1]-seg[x][0] for x in range(j,j+k))
def cost(d,s):e=r*s;return (d-e)**2/(e+.25)
moves=[(1,1,0),(1,2,.1),(1,3,.3),(2,1,.1),(3,1,.2),(2,2,.3),(4,1,.4),(0,1,2.5)]
for i in range(N+1):
  for j in range(M+1):
    if D[i][j]>=INF:continue
    for dp,ds,pen in moves:
        ni,nj=i+dp,j+ds
        if ni>N or nj>M:continue
        if dp==0:c=pen+ (0 if span(j,1)<.3 else 4)
        else:c=cost(span(j,ds),sum(S[i:i+dp]))+pen
        if D[i][j]+c<D[ni][nj]:D[ni][nj]=D[i][j]+c;B[(ni,nj)]=(i,j,dp,ds)
i,j=N,M
if D[N][M]>=INF:
    j=min(range(M+1),key=lambda x:D[N][x]);print('end seg',j)
path=[]
while (i,j)!=(0,0):
    pi,pj,dp,ds=B[(i,j)];path.append((pi,pj,dp,ds));i,j=pi,pj
path.reverse()
# build word timings
words=[];phr=[]
for pi,pj,dp,ds in path:
    if dp==0:continue
    ivs=[seg[x] for x in range(pj,pj+ds)];tot_s=sum(b-a for a,b in ivs)
    if dp==1:
        groups=[(pi,ivs)]
    else:
        # split segment(s) proportionally among phrases
        groups=[];allsyl=sum(S[pi:pi+dp]);cum=0
        for k in range(dp):
            f0=cum/allsyl;cum+=S[pi+k];f1=cum/allsyl
            groups.append((pi+k,('frac',ivs,f0,f1)))
    for g in groups:
        idx,iv=g
        if isinstance(iv,tuple):
            _,ivs_,f0,f1=iv;tt=sum(b-a for a,b in ivs_)
            def at(f):
                x=f*tt
                for a,b in ivs_:
                    if x<=b-a:return a+x
                    x-=b-a
                return ivs_[-1][1]
            t0,t1=at(f0),at(f1);piv=[(t0,t1)]
        else:piv=iv
        ptot=sum(b-a for a,b in piv);ws=PH[idx].split();ss=[syl(w) for w in ws];cs=0;ptot_s=sum(ss)
        def mapt(f):
            x=f*ptot
            for a,b in piv:
                if x<=b-a+1e-9:return a+x
                x-=b-a
            return piv[-1][1]
        for w,sy in zip(ws,ss):
            words.append(dict(w=w,t0=round(mapt(cs/ptot_s),3),t1=round(mapt((cs+sy)/ptot_s),3),p=idx));cs+=sy
        phr.append(dict(i=idx,text=PH[idx],t0=round(piv[0][0],3),t1=round(piv[-1][1],3),syl=S[idx],dur=round(ptot,2)))
phr.sort(key=lambda p:p['i']);print('aligned phrases',len(phr))
for p in phr:print(f"{p['i']:2d} {p['t0']:6.2f}-{p['t1']:6.2f} {p['dur']:4.1f}s {p['dur']/p['syl']:.2f}s/syl  {p['text']}")
json.dump(dict(words=words,phr=phr,dur=DUR),open('align.json','w'),ensure_ascii=False)
