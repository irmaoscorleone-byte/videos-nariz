// ===== scene templates =====
const pp=(c,o)=>person(Object.assign({},c,o));
const mix=(a,b,k)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*clamp(k)).toString(16).padStart(2,'0')).join('')};
const dv=(t,o={})=>pp(CH2.davi,Object.assign({x:360,y:1130,s:1.9,t,bob:.5,shadow:false},o));
const zs=(x,y,t,n=3,c='#bfc6ff')=>{let s='';for(let i=0;i<n;i++){const q=mod(t*.8+i/n,1);s+=TX(x+i*34+q*26,y-q*130,40+i*8,'Z',c,{op:(1-q)*.9,sw:4})}return s};
function towerMoon(t){return nightSky(t)+moon(500,300,115)+skyline(1150,t,.25,'#080a1e')+PA('M290,470 L360,330 L430,470Z','#0a0c24')+RC(300,460,120,720,'#0a0c24')+CI(360,540,46,'#f2d878',{sw:5,sc:'#05061a'})+LN(360,540,360,508,'#05061a',6)+LN(360,540,382,550,'#05061a',5)+fogB(t,1050,.12)}
function clockFace(t,u,m0,m1,glow=0){const m=lerp(m0,m1,u),ha=(2+m/60)*30*Math.PI/180,ma=m*6*Math.PI/180;
  let s=RC(0,0,W,H,'#0e0f2c')+CI(360,620,520,'url(#redGlow)',{op:.25+glow*.6})+CI(360,620,300,'#ece3c8',{sw:16,sc:'#7a5a30'})+CI(360,620,276,'none',{sw:4,sc:'#8a7a5a'});
  for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=LN(360+Math.sin(a)*236,620-Math.cos(a)*236,360+Math.sin(a)*268,620-Math.cos(a)*268,'#3a2a50',i%3?8:14)}
  [['12',0],['3',1],['6',2],['9',3]].forEach(([n,i])=>s+=TX(360+Math.sin(i*Math.PI/2)*190,620-Math.cos(i*Math.PI/2)*190+20,56,n,'#3a2a50'));
  return s+LN(360,620,360+Math.sin(ha)*130,620-Math.cos(ha)*130,'#2a1a40',18)+LN(360,620,360+Math.sin(ma)*220,620-Math.cos(ma)*220,'#2a1a40',11)+CI(360,620,16,'#c0303a')}
function cityRoofs(t){let s=nightSky(t)+moon(560,230,80);const r=RND(17);let x=-20,k=0;
  while(x<W+40){const w=70+r()*80,h=200+r()*380,top=1100-h;s+=RC(x,top,w,h+300,'#0b0c26',{sw:3,sc:'#241f55'});
    for(let wy=top+20;wy<1070;wy+=44)for(let wx=x+12;wx<x+w-26;wx+=32){const off=.1+r()*1.9+k*.03;s+=RC(wx,wy,18,24,t<off?'#ffd980':'#10102c',{op:t<off?.9:1})}x+=w+8;k++}
  return s+fogB(t,1080,.1)}
function sleepFall(t){const m=crowdMember(7);let s=nightTown(t,t*40,.5);const sway=mp(t,.6,1.1),fall=eI(mp(t,1.05,1.5)),x=lerp(200,360,eO(mp(t,0,.9)));
  s+=GR(`translate(${f(x+fall*70)},1110) rotate(${f(fall*88)})`,person(Object.assign({},m,{x:0,y:0,s:1.15,t,walk:t<.7?t*8:null,eyes:t>.7?'closed':'open',tilt:sway*28,mouth:t>.7?'o':'flat',aL:6,aR:-6,shadow:false})));
  return s+(t>1.5?zs(x+90,1000,t):'')+fogB(t,1100,.1)}
function sleepGrid(t){let s=RC(0,0,W,H,'#171235');
  for(let i=0;i<12;i++){const cx=130+(i%3)*230,cy=170+Math.floor(i/3)*255,m=crowdMember(40+i),q=mp(t,i*.09+.1,i*.09+.45);
    s+=`<clipPath id="g${i}"><rect x="${cx-105}" y="${cy-120}" width="210" height="240" rx="26"/></clipPath>`+RC(cx-105,cy-120,210,240,'#2c2760',{rx:26,sw:5,sc:'#0c0a24'})+`<g clip-path="url(#g${i})">`+person(Object.assign({},m,{x:cx,y:cy+330,s:1.02,t,eyes:q>.5?'closed':'open',mouth:q>.5?'o':'flat',tilt:q*14*(i%2?1:-1),shadow:false,bob:.3}))+'</g>'+(q>.7?TX(cx+70,cy-40-(t*30+i*9)%40,40,'Z','#bfc6ff',{sw:4}):'')}
  return s}
function townSign(t){return nightTown(t,t*10,.5)+fogB(t,1000,.14)+GR('translate(360,520)',RC(-12,60,24,460,'#1a1030',{sw:5,sc:'#4a3a8a'})+RC(-250,-90,500,150,'#2a2a3c',{rx:18,sw:7,sc:'#6a6a8a'})+TX(0,-8,62,'VILA CINZAS','#c8cbe0',{sw:6,sc:'#0a0a1a'}))+lamp(100,900,1,true)}
function bellShot(t,hits,extra=''){let ang=0,fl=0,rings='';hits.forEach((h,i)=>{const q=t-h;if(q>0){ang+=24*Math.exp(-q*2.2)*Math.cos(q*13)*(i%2?-1:1);if(q<.7)rings+=CI(360,640,60+q*700,'none',{sw:14*(1-q/.7),sc:'#ffd98a',op:1-q/.7});if(q<.1)fl=1-q/.1}});
  return RC(0,0,W,H,'#120c22')+CI(360,300,420,'url(#amberGlow)',{op:.4})+RC(40,180,640,44,'#2a1c2a',{sw:5})+GR('translate(360,560) scale(1.15)',bellShape(ang,{cl:-ang*.8}))+rings+(fl?RC(0,0,W,H,'#fff',{op:fl*.5}):'')}
function collapseStreet(t){let s=nightTown(t,0,.5);for(let i=0;i<7;i++){const m=crowdMember(60+i),ft=.2+i*.24,q=eI(mp(t,ft,ft+.32)),dir=i%2?1:-1,x=70+i*98,y=1040+(i%3)*34;
    s+=GR(`translate(${f(x+dir*q*40)},${y}) rotate(${f(dir*q*88)})`,person(Object.assign({},m,{s:.62,t,walk:q<.01?t*7+i:null,eyes:q>.5?'closed':'open',mouth:q>.5?'o':'flat',shadow:false,tilt:q*20,aL:6,aR:-6})))+(q>.99?TX(x+dir*90,y-120-((t*40+i*17)%40),34,'Z','#bfc6ff',{sw:4,op:.9}):'')}
  return s+fogB(t,1120,.1)}
function lying(t){let s=RC(0,0,W,H,'#232a5a')+RC(0,900,W,400,'#2e3670');for(let i=0;i<8;i++)s+=LN(i*110-30,900,i*110-80,1280,'#1a2050',5);
  s+=GR('translate(70,900) rotate(88)',person(Object.assign({},crowdMember(12),{s:1.45,t,eyes:'closed',mouth:'o',shadow:false,aL:10,aR:-10,bob:.4})))+zs(620,760,t,3)+fogB(t,1000,.12);return s+dk(.2)}
function talkSleep(t){const m=crowdMember(9),f1=eI(mp(t,1.0,1.4));
  return wall('#3a2f4a','#2a2238')+RC(80,150,180,230,'#0f1230',{rx:12,sw:6,sc:'#6a5a9a'})+moon(170,250,30)+
   GR(`rotate(${f(f1*30)} 360 1000)`,pp(m,{x:360,y:1010,s:1.1,t,mouth:t<1?(Math.sin(t*16)>0?'open':'o'):'o',eyes:t<1.1?'open':'closed',tilt:f1*55,aL:50,aR:-50,shadow:false}))+RC(0,900,W,400,'#6a4a3a',{sw:5})+
   (t<1.15?GR('translate(360,260)',RC(-250,-70,500,130,'#fff',{rx:36,sw:5})+TX(0,-8,36,'…e foi aí que eu disse qu—','#2a2040')+PA('M-30,60 L-6,100 L20,60Z','#fff',{sw:5})):'')+(t>1.4?zs(450,820,t):'')}
function dadScene(t,close){let s=wall('#2e2850','#1c1738')+RC(440,160,200,260,'#0f1230',{rx:16,sw:7,sc:'#6a5a9a'})+moon(540,260,34)+LN(540,160,540,420,'#6a5a9a',5)+LN(440,290,640,290,'#6a5a9a',5);
  const talk=Math.sin(t*14)>0?'open':'o';
  s+=close?pp(CH2.dad,{x:300,y:1200,s:1.55,t,mouth:talk,brow:-.6,tilt:-3,lx:.4})+pp(CH2.davi,{x:610,y:1230,s:.8,t,mouth:'worry',brow:-1,lx:-.6}):pp(CH2.dad,{x:230,y:1140,s:.95,t,mouth:talk,brow:-.6,aR:-40,aL:20})+pp(CH2.davi,{x:500,y:1170,s:.85,t,mouth:'worry',brow:-1,lx:-.6});return s+dk(.2)}
function peekWindow(t){const bob=Math.sin(t*3)*4,cs=Math.sin(t*1.5)*8;
  return RC(0,0,W,H,'#14122e')+`<clipPath id="win"><rect x="130" y="240" width="460" height="520" rx="12"/></clipPath><g clip-path="url(#win)">${nightTown(t,t*6,.45)}</g>`+
   RC(130,240,460,520,'none',{sw:16,sc:'#3a2f5a'})+LN(360,240,360,760,'#3a2f5a',12)+LN(130,500,590,500,'#3a2f5a',12)+
   dv(t,{x:360,y:1070+bob,s:1.25,lx:.8,ly:.2,mouth:'o',brow:-.5,tilt:-2})+RC(60,800,600,500,'#1c1840')+RC(100,770,520,34,'#4a3f6a',{rx:8,sw:5})+
   PA(`M-20,150 L150,150 Q${110+cs},500 90,800 L-20,800Z`,'#4a2f6a',{sw:4})+PA(`M740,150 L570,150 Q${610-cs},500 630,800 L740,800Z`,'#4a2f6a',{sw:4})+dk(.25)}
function rise(t){let s=nightTown(t,0,.5);for(let i=0;i<9;i++){const m=crowdMember(80+i),q=mp(t,.15+i*.05,.9+i*.05),qs=Math.floor(q*7)/7,x=60+i*76,y=1020+(i%3)*40;
    s+=GR(`translate(${x},${y}) rotate(${f(90*(1-qs)*(i%2?1:-1))})`,sleeper(Object.assign({},m,{x:0,y:0,s:.58,t:qs*3,shadow:false})))}
  return s+RC(-20,-20,W+40,50,'#0a0a1a')+RC(-20,1230,W+40,60,'#0a0a1a')+RC(-20,-20,50,H+40,'#0a0a1a')+RC(690,-20,50,H+40,'#0a0a1a')+LN(360,0,360,H,'#0a0a1a',14)+LN(0,420,W,420,'#0a0a1a',14)}
function sleepFace(t){return nightSky(t)+CI(360,560,380,'url(#moonGlow)',{op:.35})+sleeper(Object.assign({},crowdMember(33),{x:360+Math.sin(t*1.3)*14,y:1130,s:1.9,t,mouth:'grin',tilt:Math.sin(t*1.3)*7,aL:20,aR:-20}))+RC(0,0,W,H,'rgba(30,50,140,.18)')}
function march(t){let s=nightTown(t,t*110,.5)+moon(570,200,56);for(let r=0;r<3;r++){const sc=[.5,.62,.76][r],y=[990,1070,1160][r];for(let i=0;i<5;i++){const m=crowdMember(100+r*10+i),x=mod(i*190+r*70-t*90*(.7+r*.3)+300,W+380)-190;s+=sleeper(Object.assign({},m,{x,y,s:sc,t,walk:t*6}))}}
  return s+fogB(t,1060,.12)}
function plazaTop(t){let s=RC(0,0,W,H,'#202755');for(let i=1;i<9;i++)s+=CI(360,640,i*80,'none',{sw:3,sc:'#2e3670'});
  s+=CI(360,640,86,'#3b4a8a',{sw:6,sc:'#141a40'})+CI(360,640,56,'#4a6ab0');
  for(let i=0;i<44;i++){const ring=i%3,n=Math.floor(i/3),a=(n/15)*6.283+ring*.7+t*.05,R=lerp(560,180+ring*58,eO(mp(t,i*.012,1.8))),x=360+Math.cos(a)*R,y=640+Math.sin(a)*R,m=crowdMember(200+i);s+=EL(x,y+4,22,15,'rgba(0,0,0,.35)')+EL(x,y,22,17,m.shirt,{sw:3})+CI(x,y,15,m.hair,{sw:3})}
  for(let k=0;k<4;k++){const a=k*1.57+.8+t*.1;s+=PA(`M${360+Math.cos(a)*760},${640+Math.sin(a)*760} L${360+Math.cos(a+.05)*260},${640+Math.sin(a+.05)*260} L${360+Math.cos(a-.05)*260},${640+Math.sin(a-.05)*260}Z`,'#05061a',{op:.6})}
  return s}
function shadowsMove(t){let s=nightSky(t)+moon(150,240,70)+RC(-20,880,W+40,420,'#161a40')+fogB(t,900,.12);
  for(let i=0;i<5;i++){const q=eO(mp(t,i*.18,i*.18+.9));s+=monster({x:90+i*135,y:1130+(i%2)*40,s:.55+(i%2)*.08,t:t+i,sy:Math.max(.02,q),op:.4+q*.6,eye:q>.9?'#ffd23a':'#3a2d6a',hold:true})}return s+dk(.18)}
function eyesLayer(t,n=40,seed=5,col='#ffd23a',y0=60,hh=H*.8){let s='';const r=RND(seed);for(let i=0;i<n;i++){const x=40+r()*640,y=y0+r()*hh,sz=8+r()*14,st=.05+i*(1.0/n)*1.4,q=eO(mp(t,st,st+.18))*(Math.sin(t*3+i*2)>.96?0:1);
  s+=EL(x-sz*1.4,y,sz,sz*1.3*q,col,{op:.9})+EL(x+sz*1.4,y,sz,sz*1.3*q,col,{op:.9})+EL(x-sz*1.4,y,sz*.22,sz*q,'#05040c')+EL(x+sz*1.4,y,sz*.22,sz*q,'#05040c')}return s}
const eyesDark=(t,n,seed,col)=>RC(0,0,W,H,'#05040c')+eyesLayer(t,n,seed,col);
function monsterLow(t){return nightSky(t)+moon(360,420,150)+monster({x:360,y:1300,s:1.55,t,reach:.15+.1*Math.sin(t*2),hold:true})+fogB(t,1150,.15)}
function monsterThin(t){return RC(0,0,W,H,'#0a0a1e')+CI(360,500,420,'url(#moonGlow)',{op:.3})+monster({x:360,y:1900,s:2.7,t,reach:.3+.2*Math.sin(t*1.5),hold:true,ribs:true,grin:0})+fogB(t,1150,.1)}
function fingerHand(t){return RC(0,0,W,H,'#0a0a1e')+CI(360,500,420,'url(#moonGlow)',{op:.4})+EL(360,1260,230,150,'#0a0816',{sw:5,sc:'#5a44a0'})+fingers(360,1160,-Math.PI/2,520,.3+.25*Math.sin(t*1.4),t,26)}
function threadNape(t){const Y=1200,S=2.3,nx=360,ny=Y-244*S,q=eO(mp(t,.2,1.1)),qq=eO(mp(t,1.1,1.5)),fx=lerp(760,nx+60,q),fy=lerp(-40,ny-90,q);
  return RC(0,0,W,H,'#12142e')+CI(360,600,380,'url(#moonGlow)',{op:.3})+person(Object.assign({},crowdMember(33),{x:360,y:Y,s:S,t,back:true,eyes:'closed',shadow:false,tilt:6,aL:20,aR:-20}))+
   LN(fx+70,fy-110,fx,fy,'#0a0816',30)+fingers(fx,fy,Math.PI*.6,150,.5,t,9)+(qq>0?LN(fx,fy+40,lerp(fx,nx,qq),lerp(fy+40,ny,qq),'#9a7aff',4):'')+(qq>.99?CI(nx,ny,9+Math.sin(t*10)*2,'#05040c',{sw:2,sc:'#9a7aff'}):'')}
function puppetCrowd(t,snap,n=11,extra=''){let s=nightTown(t,0,.55);const jerk=t>snap?eO(mp(t-snap,0,.12)):0,ord=[];for(let i=0;i<n;i++)ord.push(i);ord.sort((a,b)=>(a%3)-(b%3));
  for(const i of ord){const m=crowdMember(120+i),row=i%3,sc=[.5,.62,.74][row],y=[1000,1080,1170][row],x=40+((i*113)%660),hy=y-364*sc,slack=t<snap?1-eO(mp(t,0,snap))*.4:0,sx=x+Math.sin(t*1.5+i)*(30*slack);
    s+=sleeper(Object.assign({},m,{x,y,s:sc,t,tilt:t>snap?-26*jerk:8,aL:78-jerk*30,aR:-78+jerk*30}))+PA(`M${x},${hy} Q${(x+sx)/2+(t<snap?Math.sin(t*3+i)*20:0)},${hy/2} ${sx},-60`,'none',{sw:3,sc:'#9a7aff',op:.85})}
  return s+fogB(t,1080,.1)+extra}
function crowdPush(t){return puppetCrowd(t,999,11)+pp(CH2.bia,{x:360,y:1130,s:.95,t,eyes:'closed',aL:78,aR:-78,mouth:'flat',tilt:6})+PA('M360,-60 L360,'+(1130-364*.95),'none',{sw:3,sc:'#9a7aff'})+`<rect width="${W}" height="${H}" fill="url(#spot2)"/>`}
function biaShot(t,mode){const bg=RC(0,0,W,H,'#14122e')+CI(360,560,380,'url(#moonGlow)',{op:.35});
  if(mode==='full')return bg+pp(CH2.bia,{x:360,y:1180,s:1.05,t,eyes:'closed',aL:78,aR:-78,mouth:'flat',tilt:5})+PA('M360,-40 L360,'+(1180-364*1.05),'none',{sw:3,sc:'#9a7aff'});
  if(mode==='turn'){const k=eIO(mp(t,0,1.4));return bg+pp(CH2.bia,{x:360,y:1130,s:1.9,t,eyes:'closed',mouth:'flat',tilt:lerp(-14,2,k),lx:lerp(-5,0,k),cheek:false,aL:78,aR:-78,shadow:false})}
  if(mode==='smile')return bg+pp(CH2.bia,{x:360,y:1130,s:1.9+t*.08,t,eyes:'closed',mouth:'grin',tilt:2,cheek:false,shadow:false})+RC(0,0,W,H,'rgba(160,0,30,'+(.12+.1*Math.sin(t*8))+')');
  const hy=1130-300*2.0;return bg+pp(CH2.bia,{x:360,y:1130,s:2.0,t,eyes:'open',irisC:'#ffffff',mouth:'grin',cheek:false,shadow:false})+CI(310,hy,70,'#fff',{op:.22})+CI(410,hy,70,'#fff',{op:.22})}
function monsterGrid(t){let s=RC(0,0,W,H,'#05040c');for(let r=0;r<5;r++)for(let c=0;c<3;c++){const cx=120+c*240+(r%2)*40,cy=130+r*250,k=eO(mp(t,r*.08+c*.05,r*.08+c*.05+.5)),off=(1-k)*(c===0?-26:26);
    let tt='';for(let i=0;i<8;i++)tt+=(i?' L':'M')+(cx-34+i*9.7)+','+(cy+44+(i%2?14:0));
    s+=EL(cx,cy,70,100,'#0f0b22',{sw:4,sc:'#5a44a0'})+glowEye(cx-26+off,cy-12,14,'#ff2e3e')+glowEye(cx+26+off,cy-12,14,'#ff2e3e')+(k>.8?PA(tt,'none',{sw:3,sc:'#e8e4d8'}):'')}return s}
function run(t){let s=nightTown(t,t*520,.45);for(let i=0;i<9;i++){const y=(i*140+t*900)%1280;s+=LN(0,y,720,y+20,'rgba(255,255,255,.05)',3)}
  for(let i=0;i<3;i++)s+=monster({x:70+i*55+Math.sin(t*8+i)*8,y:1130,s:.9-i*.07,t,reach:.5,hold:true,eye:'#ff5a3a'});
  s+=pp(CH2.davi,{x:480+Math.sin(t*20)*3,y:1130,s:.85,t,walk:t*15,mouth:'o',brow:-1,tilt:-8,aL:40,aR:-40,lx:-.6});return s+fogB(t,1100,.1)}
function standoff(t,blinks,sc0=1){const done=blinks.filter(b=>t>b+.12).length;let s=nightTown(0,0,.5)+fogB(t,1050,.12);
  [[130,.62,0],[560,.6,1],[260,.7,2],[450,.74,3],[360,.8,4]].forEach(([x,sc,i])=>{const g=1+.2*done;s+=monster({x:360+(x-360)*g,y:1040+22*done+i*4,s:sc*g*sc0,t,hold:true,reach:.2+.12*done,eye:'#ff5a3a'})});
  s+=pp(CH2.davi,{x:360,y:1290,s:1.0,t,back:true,tilt:0,aL:10,aR:-10,shadow:false});
  for(const b of blinks){const p=mp(t,b,b+.2),h=640*(p<.5?p*2:(1-p)*2);if(h>1)s+=RC(0,0,W,h,'#000')+RC(0,H-h,W,h,'#000')}return s}
function stairs(t,cnt,dark='#171433'){let s=RC(0,0,W,H,dark)+CI(360,360,200,'url(#amberGlow)',{op:.3});const fr=(t*2.6)%1;
  for(let k=11;k>=0;k--){const p=(k-fr)/11,e=Math.pow(Math.max(p,0),.85),y=lerp(1000,330,e),w=lerp(680,150,e),h=lerp(130,26,e);
    s+=PA(`M${360-w/2},${y} L${360-w/2-40*(1-e)},${y+h} L${360+w/2+40*(1-e)},${y+h} L${360+w/2},${y}Z`,k%2?'#5a3f30':'#6a4a3a',{sw:3})+RC(360-w/2,y-h*.3,w,h*.3,'#8a6a50')}
  s+=RC(0,0,50,H,'#0a0816')+RC(670,0,50,H,'#0a0816')+person(Object.assign({},CH2.davi,{x:360,y:1230,s:.95,t,back:true,walk:t*9,aL:30,aR:-30,bob:0,shadow:false}));
  return s+TX(360,250,170,String(Math.max(0,Math.min(112,cnt))),'#fff',{sw:12})+TX(360,320,40,'DEGRAUS','#ff4a5a',{sw:6})}
function spiralUp(t,cnt){let s=RC(0,0,W,H,'#0a0816');const fr=(t*.9)%1;for(let k=16;k>=0;k--){const z=(k+fr)/16,sz=40+Math.pow(z,2.2)*1500;s+=GR(`translate(360,560) rotate(${f(t*28+k*9)})`,RC(-sz/2,-sz/2,sz,sz,k%2?'#1a1438':'#241a4a',{sw:3,sc:'#6a4a9a'}))}
  s+=CI(360,560,60,'url(#amberGlow)',{op:.9})+dv(t,{x:360,y:1250,s:.5,t,back:true,walk:t*9,aL:160,aR:-160})+TX(360,250,170,String(Math.max(0,Math.min(112,cnt))),'#fff',{sw:12});return s}
function topDoor(t){const o=eIO(mp(t,.1,.7)),pw=250*(1-o);return RC(0,0,W,H,'#0a0612')+CI(360,650,520*o+40,'url(#redGlow)',{op:.9})+RC(110,260,500,760,'#c03020',{op:.5*o})+GR('translate(360,840) scale(1.1)',bellShape(0))+RC(110,260,pw,760,'#4a3020',{sw:6})+RC(610-pw,260,pw,760,'#4a3020',{sw:6})+fogB(t,1000,.2,'#ff9a7a')}
function kingShot(t,mode){const bg=RC(0,0,W,H,'#0a0612')+CI(360,520,520,'url(#redGlow)',{op:.4});
  if(mode==='reveal')return bg+king({x:360,y:1250,s:1.15*(.6+.4*eB(mp(t,0,.8))),t,reach:.1})+fogB(t,1150,.15,'#c07aff');
  if(mode==='face'){let r='';for(let i=0;i<3;i++){const q=mod(t*1.2+i/3,1);r+=CI(360,700,100+q*500,'none',{sw:6,sc:'#ff2e3e',op:(1-q)*.5})}return bg+r+king({x:360,y:1980,s:2.3,t})}
  const q=eO(mp(t,0,1.2));return bg+dv(t,{x:360,y:1230,s:.9,mouth:'o',brow:-1,lx:0,ly:-.8})+PA('M360,-80 L360,'+f(lerp(-40,640,q)),'none',{sw:46,sc:'#150f2a'})+fingers(360,lerp(-40,640,q),Math.PI/2,300,.4+.2*Math.sin(t*4),t,24,'#150f2a','#7a5ad0')}
function dawnWindow(t,u){const p=u,top=mix('#06081e','#6a4a8a',p),bot=mix('#101a40','#ff9a5a',p),secs=Math.max(0,Math.round(lerp(600,10,u)));
  const mm=String(Math.floor(secs/60)).padStart(2,'0'),ss=String(secs%60).padStart(2,'0');
  return RC(0,0,W,H,'#0e0a1c')+linGrad('dw',[[0,top],[1,bot]])+RC(110,140,500,640,'url(#dw)',{sw:14,sc:'#3a2f5a',rx:250})+LN(360,140,360,780,'#3a2f5a',8)+
   TX(360,980,140,mm+':'+ss,mix('#ff2e3e','#ffd23a',p),{sw:10})+dv(t,{x:200,y:1290,s:.7,t,mouth:'worry',brow:-1,lx:.6,ly:-.2,tilt:Math.sin(t*14)*4})+RC(0,0,W,H,'rgba(0,0,0,'+(.15+.1*Math.sin(t*9))+')')}
function sweat(t,x,y){return [0,1].map(i=>{const q=mod(t*.9+i*.5,1);return PA(`M${x+i*90},${y+q*60} q-10,18 0,26 q10,-8 0,-26Z`,'#9fd4ff',{op:1-q*.6,sw:2,sc:'#fff'})}).join('')}
function bellGrab(t){const ang=26*Math.sin(t*9)*(.6+.4*Math.sin(t*2)),dav=pp(CH2.davi,{x:0,y:250,s:.75,t,aL:150,aR:-150,mouth:'grit',brow:1,shadow:false,legs:false,bob:0});
  let s=RC(0,0,W,H,'#120c22')+CI(360,300,420,'url(#amberGlow)',{op:.35})+RC(40,160,640,44,'#2a1c2a',{sw:5})+GR('translate(360,500) scale(1.3)',bellShape(ang,{cl:0,extra:dav}));
  for(let i=0;i<8;i++){const y=(i*170+t*1300)%1280;s+=LN(30+i*90,y,30+i*90,y+120,'rgba(255,255,255,.07)',4)}return s}
function sunbeam(t,u){const p=eO(u);return RC(0,0,W,H,'#120c22')+PA('M520,-20 L720,-20 L420,1300 L-40,1300Z','#ffe9a0',{op:.2+.35*p})+CI(620,40,300*p+50,'url(#sunGlow)')+sparkDust(t,50,'#fff3b0',9,1,40)+
  dv(t,{x:330,y:1200,s:1.05,eyes:'closed',mouth:'smile',tilt:-4,shadow:false})+RC(0,0,W,H,'rgba(255,190,110,'+(.18*p)+')')+RC(0,0,W,H,'#fff',{op:Math.max(0,1-t/.5)})}
function dustShot(t){let s=RC(0,0,W,H,'#2a2048')+CI(360,500,560,'url(#sunGlow)',{op:.4}),r=RND(77);
  [[360,1.1],[150,.8],[590,.85]].forEach(([x,sc],i)=>{const q=mp(t,.1+i*.25,1.5+i*.25);s+=monster({x,y:1150,s:sc,t,op:1-q,sy:1-q*.4,hold:true});
    for(let j=0;j<60;j++){const rx=r(),ry=r(),rz=r(),px=x+(rx-.5)*180*sc+q*80*(rz-.3),py=1150-ry*650*sc-q*380*(.3+rz);s+=RC(px,py,3+rz*7,3+rz*7,mix('#7a5ad0','#ffe9a0',q),{op:Math.min(1,q*3)*(1-q*.8),tf:`rotate(${f(q*300*rz)} ${f(px)} ${f(py)})`})}});return s}
function dayTown(t){let s=townDay(t,0)+CI(580,160,90,'#fff3b0',{op:.9})+CI(580,160,160,'url(#sunGlow)',{op:.7});
  for(let i=0;i<6;i++){const m=crowdMember(300+i),ph=Math.sin(t*3+i),yw=mp(t,i*.15,i*.15+.3)>0;s+=person(Object.assign({},m,{x:70+i*112,y:1050+(i%2)*50,s:.6,t,aL:yw?150+ph*10:8,aR:yw?-150-ph*10:-8,mouth:ph>0?'open':'o',eyes:ph>.5?'closed':'open'}))}
  return s+[0,1,2].map(i=>bird({x:mod(t*120+i*250,900)-100,y:200+i*60,s:.4,t:t+i,fly:t*14+i})).join('')}
function hug(t){return RC(0,0,W,H,'#ffd9a8')+CI(360,500,500,'url(#sunGlow)',{op:.7})+pp(CH2.bia,{x:290,y:1200,s:1.5,t,eyes:'happy',mouth:'smile',aL:130,aR:-110,tilt:6,shadow:false})+pp(CH2.davi,{x:440,y:1210,s:1.5,t,eyes:'happy',mouth:'open',aL:110,aR:-130,tilt:-6,shadow:false})+sparkDust(t,20,'#fff',4,1,30)}
function napeMark(t){const Y=1260,S=2.3,ny=Y-222*S,p=mp(t,0,1.3);return RC(0,0,W,H,mix('#ffe0b0','#1a1438',p))+CI(360,500,420,'url(#sunGlow)',{op:.6*(1-p)})+
  person({...CH2.bia,x:360,y:Y,s:S,t,back:true,shadow:false,tilt:3})+CI(360,ny,8+Math.sin(t*9)*2.5,'#05040c',{sw:2,sc:'#9a7aff',op:.3+.7*p})+LN(360,ny,360,ny-160,'#9a7aff',3,{op:p*.8})}
function bedShot(t){const cl=t>1.1;let s=wall('#231d44','#171335')+RC(440,170,200,260,'#0f1230',{rx:16,sw:7,sc:'#6a5a9a'})+moon(540,290,36)+RC(30,830,660,330,'#2f3468',{rx:30,sw:6})+RC(50,760,210,110,'#e8e8f5',{rx:30,sw:5})+
  GR(`translate(420,${850+Math.sin(t*2)*3}) rotate(-88)`,pp(CH2.davi,{x:0,y:0,s:.8,t,eyes:cl?'closed':'open',mouth:cl?'smile':'worry',shadow:false,bob:0,tilt:4}))+RC(250,800,460,360,'#4a5aa8',{rx:30,sw:6})+LN(300,820,300,1150,'#3a4a98',6)+LN(450,820,450,1150,'#3a4a98',6);return s+dk(.2)}
function eyeOpenSnap(t){return bigEyeX(t,{open:eO(mp(t,0,.15)),iris:'#3a5a8a',veins:.6,skin:'#c89a7a'})}
function finalSky(t){const e=eIO(mp(t,.8,2.0));let s=RC(0,0,W,H,mix('#6ec0f0','#1a0a24',e))+CI(360,360,150,'#ffe066',{op:1-e*.3})+CI(360+(1-e)*-420,360,146,'#08040e')+CI(360,360,152,'none',{sw:10,sc:'#ff5a3a',op:e})+
  RC(0,1000,W,300,mix('#7ac07a','#10081a',e))+RC(300,560,120,500,mix('#9a7aa0','#1a1030',e),{sw:5})+PA('M290,570 L360,440 L430,570Z',mix('#7a5a8a','#140c24',e),{sw:5})+CI(360,640,50,'#fff',{sw:6})+LN(360,640,360,606,OUT,6)+LN(360,640,392,640,OUT,5)+
  (e>.4?eyesLayer(t-1.2,36,9,'#ff2e3e',40,700):'');return s}
function titleEnd(t){const j=Math.sin(t*50)*(t<1?5:1.5);return RC(0,0,W,H,'#000')+TX(360+j+4,640,84,'CONTINUA...','#00e5ff',{op:.6})+TX(360-j,640,84,'CONTINUA...','#ff2e3e',{sw:8})}
