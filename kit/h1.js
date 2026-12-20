// ===== horror elements =====
const CH2={
 davi:{skin:SK.light,hair:'#3a2a22',hs:'spiky',shirt:'#4b6cb7',pants:'#3a3f5a',shoe:'#e8e8f0',irisC:'#3a5a8a'},
 bia:{skin:SK.light,hair:'#6a3d2a',hs:'pony',shirt:'#f59ac0',pants:'#f59ac0',shoe:'#fff',irisC:'#5a3a2a'},
 dad:{skin:SK.tan,hair:'#2a1d2e',hs:'spiky',mus:'#2a1d2e',shirt:'#8a6fb0',pants:'#5a4a7a',shoe:'#4a3a5a'}};
const dk=(a=.7,c='8,10,40')=>`<rect x="-20" y="-20" width="${W+40}" height="${H+40}" fill="rgba(${c},${a})"/>`;
const sleeper=(o)=>person(Object.assign({eyes:'closed',mouth:'flat',aL:78,aR:-78,tilt:6,bob:.6,cheek:false},o));
function fogB(t,y,a=.09,col='#9aa0d8'){let s='';for(let i=0;i<7;i++){const x=mod(i*160+t*(12+i*3),W+500)-250;s+=EL(x,y+Math.sin(t*.7+i)*14,280,46,col,{op:a})}return s}
function moon(x,y,r){return CI(x,y,r*1.9,'url(#moonGlow)')+CI(x,y,r,'#f4f1da')+CI(x-r*.3,y-r*.2,r*.18,'#dcd8bc')+CI(x+r*.35,y+r*.3,r*.12,'#dcd8bc')+CI(x+r*.1,y-r*.5,r*.1,'#dcd8bc')}
function nightSky(t,star=1){return RC(-20,-20,W+40,H+40,'url(#gNight2)')+starfield(t,{n:70,seed:11,h:.65,fn:(i,s,tt)=>({a:star*(.35+.3*Math.sin(tt*2+s.ph))})})}
function nightTown(t,camx=0,d=.62){return nightSky(t)+houses(camx,.3,880,.7,3)+trees(camx,.45,890,.7,4)+houses(camx,.6,905,1,9)+RC(-20,880,W+40,420,'#1b2048')+trees(camx,.9,905,1,11)+dk(d)}
function townDay(t,camx=0){return skyRect('gDay')+houses(camx,.3,880,.7,3)+trees(camx,.45,890,.7,4)+houses(camx,.6,905,1,9)+ground(camx,880,'#a4d8d2','#fff',t)+trees(camx,.9,905,1,11)}
const glowEye=(x,y,r,c)=>CI(x,y,r*2.1,c,{op:.18})+CI(x,y,r*1.4,c,{op:.28})+EL(x,y,r,r*1.3,c)+EL(x,y,r*.2,r*.9,'#120a1c');
function fingers(hx,hy,baseAng,len,curl,t,w=5,col='#0a0816',rim='#5a44a0'){
  let s='';for(let k=0;k<5;k++){const a=baseAng+(k-2)*.36,c=curl+Math.sin(t*3+k*1.3)*.22;
    const p1=[hx+Math.cos(a)*len*.5,hy+Math.sin(a)*len*.5],a2=a+c,p2=[p1[0]+Math.cos(a2)*len*.45,p1[1]+Math.sin(a2)*len*.45],a3=a2+c*.9,p3=[p2[0]+Math.cos(a3)*len*.35,p2[1]+Math.sin(a3)*len*.35];
    const d=`M${f(hx)},${f(hy)} L${f(p1[0])},${f(p1[1])} L${f(p2[0])},${f(p2[1])} L${f(p3[0])},${f(p3[1])}`;
    s+=PA(d,'none',{sw:w+4,sc:rim,op:.7})+PA(d,'none',{sw:w,sc:col})}
  return s}
function monster(o){
  const M=Object.assign({x:360,y:1100,s:1,t:0,eye:'#ffd23a',reach:0,lean:0,hold:false,op:1,grin:1,ribs:false,sy:1,flip:1,glitch:0},o);
  const tt=M.hold?Math.floor(M.t*7)/7:M.t,col='#0a0816',rim='#5a44a0',sw=Math.sin(tt*1.7)*9;
  const L=(d,w)=>PA(d,'none',{sw:w+5,sc:rim,op:.6})+PA(d,'none',{sw:w,sc:col});
  let s='';
  for(const sx of[-1,1])s+=L(`M${sx*24},-330 L${sx*44+sw*sx*.3},-170 L${sx*34},0`,18);
  s+=PA('M-48,-545 Q-66,-420 -26,-330 L26,-330 Q66,-420 48,-545 Q0,-580 -48,-545Z',col,{sw:4,sc:rim});
  if(M.ribs)for(let i=0;i<5;i++)s+=PA(`M-30,${-500+i*34} Q0,${-480+i*34} 30,${-500+i*34}`,'none',{sw:3,sc:'#3a2d6a'});
  for(const sx of[-1,1]){
    const r=M.reach,hx=sx*(112+r*30)+Math.sin(tt*2+sx)*6,hy=-250-r*300+Math.cos(tt*1.6+sx)*8,ex=sx*(170+r*20),ey=-430-r*120;
    s+=L(`M${sx*46},-532 Q${ex},${ey} ${hx},${hy}`,15)+fingers(hx,hy,-Math.PI/2+sx*.0,78,r*.5+.15,tt)}
  const hx0=M.lean*22+Math.sin(tt*1.3)*4;
  s+=GR(`translate(${hx0},0)`,EL(0,-630,42,64,col,{sw:4,sc:rim})+glowEye(-17,-640,11,M.eye)+glowEye(17,-640,11,M.eye)+
    PA('M-30,-598 L-22,-583 L-14,-598 L-6,-583 L2,-598 L10,-583 L18,-598 L26,-583 L30,-598','none',{sw:3,sc:'#e8e4d8',op:clamp(M.grin)}));
  const jx=M.glitch?(Math.floor(M.t*20)%2?M.glitch:-M.glitch):0;
  return GR(`translate(${f(M.x+jx)},${f(M.y)}) scale(${f(M.s*M.flip)},${f(M.s*M.sy)})`,EL(0,6,90,14,'rgba(0,0,0,.4)')+s,{op:M.op})}
function king(o){
  const K=Object.assign({x:360,y:1150,s:1,t:0,reach:0,eyeOnly:false},o);const t=K.t,col='#150f2a',rim='#7a5ad0';
  let s=PA('M-210,0 L-130,-470 Q0,-520 130,-470 L210,0Z',col,{sw:5,sc:rim});
  for(let i=-3;i<=3;i++)s+=PA(`M${i*32},-60 Q${i*26},-250 ${i*14},-470`,'none',{sw:3,sc:'#2a1f4a'});
  for(const sx of[-1,1]){const r=K.reach,hx=sx*(150+r*20),hy=-300-r*330,ex=sx*(260),ey=-480-r*120;
    s+=PA(`M${sx*120},-460 Q${ex},${ey} ${hx},${hy}`,'none',{sw:30,sc:rim,op:.5})+PA(`M${sx*120},-460 Q${ex},${ey} ${hx},${hy}`,'none',{sw:24,sc:col})+fingers(hx,hy,-Math.PI/2,120,r*.5+.2,t,7)}
  const cx=0,cy=-600;
  s+=PA('M-100,-690 L-80,-780 L-45,-715 L0,-800 L45,-715 L80,-780 L100,-690Z','#7a5a20',{sw:5})+
     CI(cx,cy,132,'#e9dfc4',{sw:10,sc:'#3a2a50'})+CI(cx,cy,118,'none',{sw:3,sc:'#8a7a5a'});
  for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=LN(cx+Math.sin(a)*100,cy-Math.cos(a)*100,cx+Math.sin(a)*116,cy-Math.cos(a)*116,'#3a2a50',6)}
  const ha=t*40*Math.PI/180,hb=t*3.4*Math.PI/180;
  s+=LN(cx,cy,cx+Math.sin(hb)*60,cy-Math.cos(hb)*60,'#3a2a50',9)+LN(cx,cy,cx+Math.sin(ha)*96,cy-Math.cos(ha)*96,'#3a2a50',6)+CI(cx,cy,9,'#3a2a50');
  s+=glowEye(-45,cy-26,19,'#ff2e3e')+glowEye(45,cy-26,19,'#ff2e3e');
  let teeth='M-80,'+(cy+44);for(let i=0;i<9;i++)teeth+=` L${-80+i*20+10},${cy+72+(i%2?0:-16)} L${-80+(i+1)*20},${cy+44}`;
  s+=PA('M-84,'+(cy+40)+' Q0,'+(cy+110)+' 84,'+(cy+40)+' Q0,'+(cy+60)+' -84,'+(cy+40)+'Z','#14081a',{sw:4,sc:'#3a2a50'})+PA(teeth,'#e8e4d8',{op:.9});
  return GR(`translate(${K.x},${K.y}) scale(${K.s})`,EL(0,8,200,18,'rgba(0,0,0,.5)')+s)}
function bellShape(ang,o={}){
  return GR(`rotate(${f(ang)} 0 -270)`,RC(-14,-330,28,70,'#3a2a20',{sw:5})+PA('M-120,0 Q-132,-160 -64,-242 Q0,-286 64,-242 Q132,-160 120,0 Q0,28 -120,0Z','#c8913a',{sw:7})+
    PA('M-84,-120 Q-92,-190 -48,-232','none',{sw:12,sc:'rgba(255,240,180,.4)'})+EL(0,2,120,16,'#a8742a',{sw:6})+
    LN(0,10,0,50,'#6a4a20',10)+CI(0,60+(o.cl||0),26,'#6a4a20',{sw:6})+(o.extra||''))}
function bigEyeX(t,o){
  const O=Object.assign({open:1,iris:'#7a4a2a',veins:0,tear:0,look:[0,0],refl:'',skin:'#b9784f',shake:0,lid:0},o);
  const ex=360+Math.sin(t*50)*O.shake,ey=640+Math.cos(t*43)*O.shake,w=330,h=170*clamp(O.open);
  const shape=`M${ex-w},${ey} Q${ex},${ey-h*2.0} ${ex+w},${ey} Q${ex},${ey+h*1.6} ${ex-w},${ey}Z`;
  const ix=ex+O.look[0]*60,iy=ey+O.look[1]*40;
  let inner=CI(ix,iy,142,O.iris,{sw:6})+CI(ix,iy,100,'rgba(0,0,0,.18)')+CI(ix,iy,58,'#1d1a2b');
  for(let i=0;i<24;i++){const a=i*Math.PI/12;inner+=LN(ix+Math.cos(a)*62,iy+Math.sin(a)*62,ix+Math.cos(a)*136,iy+Math.sin(a)*136,'rgba(255,255,255,.12)',3)}
  inner+=CI(ix+44,iy-48,26,'#fff')+CI(ix-40,iy+38,11,'#fff')+O.refl;
  const vr=RND(5);for(let i=0;i<O.veins*14;i++){const a=vr()*6.28,r0=330-vr()*90;inner+=PA(`M${ex+Math.cos(a)*r0*1.0},${ey+Math.sin(a)*r0*.5} Q${ex+Math.cos(a+.2)*r0*.7},${ey+Math.sin(a+.2)*r0*.4} ${ex+Math.cos(a)*(150+vr()*60)},${ey+Math.sin(a)*(60+vr()*40)}`,'none',{sw:3+vr()*3,sc:'#d83a3a',op:.7})}
  return RC(0,0,W,H,O.skin)+PA(shape,'#fff',{sw:7})+`<clipPath id="eyeclip2"><path d="${shape}"/></clipPath><g clip-path="url(#eyeclip2)">${inner}${O.veins?PA(shape,'rgba(255,60,60,'+O.veins*.18+')','none'):''}</g>`+
    PA(`M${ex-w-14},${ey+6} Q${ex},${ey-h*2.0-10} ${ex+w+14},${ey+6}`,'none',{sw:16})+(O.tear?CI(ex+120,ey+130+O.tear*80,16*(1-O.tear*.3),'rgba(160,210,255,.8)',{sw:3,sc:'#fff'}):'')}
function wall(c1='#2b2547',c2='#1b1738'){return RC(-20,-20,W+40,H+40,c1)+RC(-20,980,W+40,300,c2)}
function sparkDust(t,n,col,seed=3,up=1,sp=80){let s='';const r=RND(seed);for(let i=0;i<n;i++){const x=r()*W,y=mod(r()*H-t*sp*up*(.4+r()),H),rr=1.5+r()*3;s+=CI(x,y,rr,col,{op:.3+.5*Math.abs(Math.sin(t*2+i))})}return s}
