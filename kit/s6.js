// ===== O número no pulso: scene kit =====
const GOLD='#ffd23a',TEAL='#4ad2ff';
const NAR={skin:SK.brown,hair:'#2a1d2e',hs:'curly',shirt:'#e0b86a',pants:'#3a5a9e',shoe:'#e8e8f0',irisC:'#5a3a2a'};
const SIS=CH.lia,OLD={skin:SK.light,hair:'#e9e6ef',hs:'bun',gl:true,shirt:'#7a5a9e',pants:'#3f3a55',shoe:'#4a3a5a',irisC:'#5a7fa5'};
const fmtN=n=>Math.round(n).toLocaleString('pt-BR');
const numCol=n=>n>10000?TEAL:n>1000?'#7aff9a':n>100?GOLD:'#ff3a4a';
const tears=(t,k=1)=>[-1,1].map(s=>[0,1].map(i=>{const q=mod(t*1.3+i*.5+(s>0?.2:0),1);return EL(s*27,-288+q*70,4,7+q*3,'#bfe6ff',{op:(1-q*.7)*k})}).join('')).join('');
const nar=(t,o={})=>pq(NAR,Object.assign({x:360,y:1130,s:1.9,t,bob:.5,shadow:false},o));
const sis=(t,o={})=>pq(SIS,Object.assign({x:360,y:1130,s:1.9,t,bob:.5,shadow:false},o));
const old=(t,o={})=>pq(OLD,Object.assign({x:360,y:1130,s:1.9,t,bob:.5,shadow:false,mouth:'flat',brow:.4},o));
const bgG=(c,g='sunGlow',op=.6)=>RC(-20,-20,W+40,H+40,c)+CI(360,640,560,'url(#'+g+')',{op});
// ---------- wrist ----------
function armShot(t,o={}){const num=o.num==null?27000:o.num,col=o.col||numCol(num),pul=1+.03*Math.sin(t*8);const r=RND(Math.floor(t*30)+4);
  let txt=o.txt!=null?o.txt:fmtN(num);if(o.glitch&&Math.sin(t*40)>.3)txt=String(Math.floor(r()*99999));
  let s=bgG(o.bg||'#0d1030',o.g||'cyanGlow',.55)+GR(`translate(${f(Math.sin(t*70)*(o.shake||0))} ${f(Math.cos(t*60)*(o.shake||0))})`,
   RC(-30,520,230,240,'#e0b86a',{rx:30,sw:6})+RC(150,550,430,180,o.skin||SK.brown,{rx:90,sw:6})+
   [0,1,2,3].map(i=>RC(520+i*6,560+i*38,170,34,o.skin||SK.brown,{rx:17,sw:5})).join('')+EL(560,740,52,34,o.skin||SK.brown,{sw:5})+
   (o.grip?[0,1,2,3].map(i=>RC(195,500+i*0,0,0,'none')).join('')+GR('translate(240 640)',RC(-52,-190,104,380,'#e8cdb4',{rx:48,sw:6})+[-120,-50,20,90].map(y=>LN(-40,y,40,y,'#b89a84',4)).join('')+CI(0,150,16,'#ffd23a',{sw:4})+RC(-40,-210,80,50,'#e8cdb4',{rx:25,sw:6})):'')+
   RC(250,520,260,250,'#14162e',{rx:40,sw:6,sc:'#5a6090'})+RC(268,560,224,150,'#04050e',{rx:20,sw:3,sc:col})+
   (o.empty?'':CI(380,635,150,col==='#ff3a4a'?'url(#redGlow)':'url(#cyanGlow)',{op:.5+.2*Math.sin(t*6)})+GR(`translate(380 665) scale(${f(pul)})`,TX(0,0,txt.length>5?52:txt.length>3?64:96,txt,col,{sw:0}))+TX(380,700,15,'DIAS','rgba(255,255,255,.55)')));
  return s+(o.dust?sparkDust(t,16,o.dust,6,1,60):'')}
// ---------- town ----------
function dusk(t,camx=0){return RC(-20,-20,W+40,H+40,'url(#gDusk)')+CI(520,330,150,'url(#sunGlow)')+CI(520,330,60,'#fff3b0')+houses(camx,.3,880,.7,3)+trees(camx,.45,890,.7,4)+houses(camx,.6,905,1,9)+ground(camx,880,'#a4d8d2','#fff0cc',t)+trees(camx,.9,905,1,11)}
function numTag(x,y,n,col){return GR(`translate(${f(x)} ${f(y)})`,CI(0,-8,40,col==='#ff3a4a'?'url(#redGlow)':'url(#cyanGlow)',{op:.6})+RC(-36,-30,72,34,'rgba(10,12,34,.82)',{rx:12,sw:2,sc:col})+TX(0,-5,n>9999?20:22,fmtN(n),col))}
function cityNums(t,o={}){const cam=t*(o.sp||60);let s=dusk(t,cam);
  for(let i=0;i<7;i++){const m=crowdMember(i*3+2),x=mod(i*150-cam*1.3,W+300)-100,n=[4210,18900,730,12000,52,9800,30100][i];s+=pq(m,{x,y:1060+(i%2)*40,s:.9,t,walk:t*6+i,shadow:true})+numTag(x,1060+(i%2)*40-330*.9-30,n,numCol(n))}
  return s}
function crowdStare(t){let s=RC(-20,-20,W+40,H+40,'#1a2a20');
  for(let i=0;i<6;i++){const cx=130+(i%2)*460,cy=200+Math.floor(i/2)*370,m=crowdMember(60+i),q=eB(mp(t,i*.07,i*.07+.3));
    s+=`<clipPath id="cs${i}"><rect x="${cx-130}" y="${cy-150}" width="260" height="300" rx="26"/></clipPath>`+RC(cx-130,cy-150,260,300,'#243a2a',{rx:26,sw:5,sc:'#0a1a10'})+`<g clip-path="url(#cs${i})">${pq(m,{x:cx,y:cy+250,s:1.0*(.6+.4*q),t,mouth:'smirk',brow:.9,lx:cx<360?1:-1,ly:0,shadow:false})}</g>`+numTag(cx,cy+140,[900,4000,310,7700,120,2200][i],numCol([900,4000,310,7700,120,2200][i]))}
  return s+RC(-20,-20,W+40,H+40,'rgba(60,200,90,.14)')+GR('translate(360 640)',numTag(0,0,27000,TEAL).replace('scale','scale')+'')}
function hourglass(t){const q=mod(t*.35,1);let s=bgG('#10132c','amberGlow',.5);
  s+=GR('translate(360 640) scale(1.5)',RC(-110,-290,220,30,'#7a5a30',{rx:10,sw:6})+RC(-110,260,220,30,'#7a5a30',{rx:10,sw:6})+PA('M-90,-260 L90,-260 L12,0 L90,260 L-90,260 L-12,0Z','rgba(200,230,255,.25)',{sw:7,sc:'#cfd8ff'})+
   PA(`M-${f(80*(1-q))},-${f(250-q*20)} L${f(80*(1-q))},-${f(250-q*20)} L0,-${f(40*(1-q))}Z`,GOLD)+PA(`M-${f(14+q*70)},${f(250)} L${f(14+q*70)},250 L0,${f(250-q*190)}Z`,GOLD)+RC(-3,-30,6,280,GOLD));
  return s+sparkDust(t,14,GOLD,3,-1,40)}
function bedMorning(t){let s=RC(-20,-20,W+40,H+40,'#f6dcc0')+PA('M470,0 L720,0 L720,900 L300,900Z','rgba(255,240,180,.35)')+RC(430,150,220,320,'#7fb8e8',{sw:8,sc:'#fff'})+LN(540,150,540,470,'#fff',8)+LN(430,310,650,310,'#fff',8)+CI(600,250,50,'url(#sunGlow)')+RC(-20,980,W+40,300,'#c9a07a');
  const rg=Math.max(0,1-t*2);return s+sis(t,{x:300,y:1160,s:1.3,mouth:'sad',brow:-.6,eyes:'open',aL:40,aR:-40,front:tears(t)})+(rg>0?RC(0,0,W,H,'#fff',{op:rg*.6}):'')}
function sisCry(t,o={}){return bgG('#f2d2b0','sunGlow',.7)+sis(t,Object.assign({mouth:'sad',brow:-.8,front:tears(t)},o))}
function clockMid(t,s0,s1,o={}){const sec=lerp(s0,s1,o.u||0)+t*(o.rate||0),mins=58+sec/60,ma=(mins%60)*6*Math.PI/180,ha=(23+mins/60)/12*Math.PI*2;
  let s=RC(0,0,W,H,'#0b0c24')+CI(360,620,520,'url(#redGlow)',{op:.25+(o.glow||0)});
  s+=GR(`translate(${f(Math.sin(t*80)*(o.shake||0))} 0)`,CI(360,620,300,'#ece3c8',{sw:16,sc:'#7a5a30'})+CI(360,620,276,'none',{sw:4,sc:'#8a7a5a'}));
  for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=LN(360+Math.sin(a)*236,620-Math.cos(a)*236,360+Math.sin(a)*268,620-Math.cos(a)*268,'#3a2a50',i%3?8:14)}
  s+=TX(360,444,60,'12','#3a2a50')+LN(360,620,360+Math.sin(ha)*120,620-Math.cos(ha)*120,'#2a1a40',18)+LN(360,620,360+Math.sin(ma)*225,620-Math.cos(ma)*225,'#2a1a40',11)+CI(360,620,16,'#c0303a');
  return s+(o.txt?TX(360,260,130,o.txt,RD,{sw:10,sc:'#000'}):'')}
function runTown(t,dir=1,night=0){const cam=t*260*dir;let s=night?nightTown(t,cam,.2):dusk(t,cam);
  const x=360+Math.sin(t*3)*20;return s+pq(NAR,{x,y:1150,s:1.6,t,walk:t*20,flip:dir,mouth:'o',brow:-.8,aL:-30,aR:30,shadow:true})+[0,1,2,3].map(i=>LN(mod(i*200-t*1400*dir,W+200)-100,420+i*140,mod(i*200-t*1400*dir,W+200)+dir*140,420+i*140,'rgba(255,255,255,.35)',6)).join('')}
function crowdAway(t){let s=dusk(t,0);
  for(let i=0;i<8;i++){const m=crowdMember(30+i),side=i%2?1:-1,x=360+side*(120+i*34+t*90*(1+i%3*.2)),y=1020+(i%3)*30;s+=pq(m,{x,y,s:.95,t,walk:null,flip:-side,mouth:'o',brow:-.8,aL:50,aR:-50,lx:-side,shadow:true})}
  return s+pq(NAR,{x:360,y:1090,s:1.4,t,mouth:'sad',brow:-.6,shadow:true})+RC(-20,-20,W+40,H+40,'rgba(20,10,40,.25)')}
function hugDrop(t){const n=Math.round(lerp(4200,3100,mp(t,.3,1.6)));let s=bgG('#2a2250','amberGlow',.4)+pq(NAR,{x:300,y:1180,s:1.6,t,mouth:'smile',eyes:'happy',aL:-100,aR:130,shadow:false})+pq(crowdMember(8),{x:430,y:1180,s:1.6,t,mouth:'o',eyes:'open',aL:100,aR:-130,flip:-1,shadow:false});
  return s+numTag(480,380,n,numCol(n))+GR('translate(480 330)',TX(0,0,50,'▼','#ff3a4a',{op:.5+.5*Math.sin(t*14)}))+(t>.3?TX(480,300,44,'-'+fmtN(4200-n),'#ff3a4a',{sw:6,sc:'#000'}):'')}
function hugKids(t,age){const k=Math.sin(t*3)*3;let s=RC(-20,-20,W+40,H+40,'#f0cf9a')+CI(360,560,560,'url(#sunGlow)',{op:.8})+RC(-20,980,W+40,300,'#c9a066');
  s+=pq(SIS,{x:290+k,y:1130,s:1.7,t,mouth:'smile',eyes:'happy',aL:-100,aR:130,shadow:false})+pq(Object.assign({},NAR,{hs:'curly'}),{x:430-k,y:1130,s:1.6,t,mouth:'smile',eyes:'happy',aL:100,aR:-130,flip:-1,shadow:false});
  for(let i=0;i<14;i++){const q=mod(t*.8+i/14,1),x=lerp(280,420,q),y=lerp(560,600,q)-Math.sin(q*Math.PI)*120;s+=CI(x,y,6+4*Math.sin(i),GOLD,{op:.9*Math.sin(q*Math.PI)})+CI(x,y,14,'url(#sunGlow)',{op:.5})}
  return s+(age?TX(360,210,90,age,'#fff',{sw:12,sc:'#7a4a20'}):'')+RC(-20,-20,W+40,H+40,'rgba(150,90,30,.16)')}
function stealFlow(t){let s=RC(-20,-20,W+40,H+40,'#150812')+CI(360,640,520,'url(#redGlow)',{op:.35});
  s+=pq(Object.assign({},SIS,{shirt:'#2a1a2a',pants:'#2a1a2a',skin:'#3a2a3a',hair:'#1a1020',shoe:'#1a1020'}),{x:150,y:1100,s:1.5,t,mouth:'sad',eyes:'open',op:.7,shadow:false}).replace('<g','<g opacity="'+f(1-.5*mp(t,0,3))+'"')+pq(NAR,{x:570,y:1100,s:1.5,t,mouth:'flat',brow:-.6,flip:-1,shadow:false});
  for(let i=0;i<20;i++){const q=mod(t*.9+i/20,1),x=lerp(190,540,q),y=lerp(780,740,q)-Math.sin(q*Math.PI)*130*(.5+(i%3)*.3);s+=CI(x,y,7,GOLD,{op:Math.sin(q*Math.PI)})+CI(x,y,18,'url(#sunGlow)',{op:.4})}
  return s}
function handsClasp(t,o={}){const sh=o.shake?Math.sin(t*80)*o.shake:0;let s=bgG('#10132c','amberGlow',.5)+GR(`translate(${f(sh)} 0)`,
  RC(-40,560,420,170,'#e0b86a',{rx:60,sw:6})+RC(300,590,200,110,SK.brown,{rx:55,sw:6})+RC(340,540,420,170,'#f6a0c0',{rx:60,sw:6})+RC(220,570,200,130,SK.brown,{rx:60,sw:6,tf:'translate(0 0)'})+EL(360,640,120,90,SK.brown,{sw:6})+[0,1,2].map(i=>RC(280+i*40,590,34,70,SK.brown,{rx:16,sw:4})).join('')+
  RC(120,590,150,100,'#14162e',{rx:24,sw:5,sc:'#5a6090'})+TX(195,655,38,'27.000',TEAL));
  for(let i=0;i<16;i++){const q=mod(t*1.2+i/16,1);s+=CI(360+Math.cos(i*2.4)*q*320,640+Math.sin(i*2.4)*q*320,7,GOLD,{op:1-q})}
  return s}
function sibEnd(t,o={}){const sl=mp(t,.4,1.8);let s=bgG('#0d1030','cyanGlow',.35);
  s+=pq(SIS,{x:360,y:1150+sl*40,s:1.7,t,eyes:'closed',mouth:'smile',tilt:sl*18,aL:20+sl*-20,aR:-20+sl*20,shadow:false,cheek:false,front:tears(t,.7)});
  return s+(o.num!=null?'':'')}
function plazaNight(t,o={}){const arms=o.arms?1:0;let s=nightSky(t)+moon(120,200,60)+houses(0,.3,900,.7,3)+RC(-20,880,W+40,420,'#10142e');
  const N=o.n||18;for(let i=0;i<N;i++){const m=crowdMember(i*5+1),row=i%3,x=60+(i*(W-120)/N*1.0)%W,y=900+row*80,sc=.7+row*.25,adv=(o.adv||0)*row*20;
    const dark={skin:'#10101c',hair:'#06060e',hs:m.hs,shirt:'#12122a',pants:'#0a0a1c',shoe:'#06060e'};
    s+=pq(dark,{x,y:y+adv,s:sc*(1+(o.adv||0)*.03),t,mouth:'flat',eyes:'open',aL:arms?150:6,aR:arms?-150:-6,shadow:false,cheek:false})+GR(`translate(${x+sc*54} ${y-228*sc-4+adv})`,CI(0,0,16*sc,'rgba(255,40,60,.5)')+TX(0,6*sc,18*sc,'0','#ff3a4a'))+GR(`translate(${x-sc*54} ${y-228*sc-4+adv})`,CI(0,0,16*sc,'rgba(255,40,60,.5)')+TX(0,6*sc,18*sc,'0','#ff3a4a'))}
  return s+fogB(t,1000,.1)}
function windowBack(t){return RC(-20,-20,W+40,H+40,'#0a0c20')+GR('translate(0 0)',`<clipPath id="wv"><rect x="90" y="140" width="540" height="760"/></clipPath><g clip-path="url(#wv)"><g transform="translate(360 520) scale(.78) translate(-360 -520)">${plazaNight(t,{n:14})}</g></g>`)+RC(90,140,540,760,'none',{sw:14,sc:'#2a2250'})+LN(360,140,360,900,'#2a2250',12)+LN(90,520,630,520,'#2a2250',12)+
  PA('M-20,0 L120,0 Q160,500 90,1280 L-20,1280Z','#3a2a5a')+PA('M740,0 L600,0 Q560,500 630,1280 L740,1280Z','#3a2a5a')+pq(NAR,{x:360,y:1300,s:1.5,t,back:true,shadow:false,aL:6,aR:-6})}
function armsRow(t){let s=RC(-20,-20,W+40,H+40,'#10061a')+CI(360,640,520,'url(#redGlow)',{op:.4});
  for(let i=0;i<5;i++){const y=150+i*230,sh=Math.sin(t*3+i)*14;s+=GR(`translate(${f(sh)} ${y}) scale(.8)`,RC(-30,0,620,150,[SK.tan,SK.light,SK.brown,SK.dark,SK.tan][i],{rx:70,sw:6})+RC(250,-20,230,190,'#14162e',{rx:30,sw:5,sc:'#ff3a4a'})+RC(266,10,198,130,'#04050e',{rx:18})+TX(365,110+Math.sin(t*9+i)*2,84,'0','#ff3a4a'))}
  return s}
function giftDays(t){let s=bgG('#10132c','sunGlow',.6);
  s+=GR(`translate(360 ${f(640+Math.sin(t*3)*12)})`,CI(0,0,200,'url(#sunGlow)',{op:.8})+TX(0,26,120,'+27.000',GOLD,{sw:10,sc:'#6a3a10'})+TX(0,90,30,'DIAS DE VIDA','#fff',{op:.8}));
  s+=GR(`translate(360 ${f(lerp(1400,1000,eO(mp(t,0,.8))))})`,RC(-130,0,260,500,SK.brown,{rx:100,sw:6})+[-80,-27,27,80].map(x=>RC(x-24,-190,48,230,SK.brown,{rx:24,sw:5})).join(''));
  return s+sparkDust(t,22,GOLD,4,1,70)}
function commentShot(t){let s=bgG('#0b0e22','cyanGlow',.4);const msgs=[['SIM','#33d17a'],['NÃO',RD],['SIM!!','#33d17a'],['NÃO...',RD],['SIM','#33d17a']];
  s+=GR(`translate(360 560) scale(${f(eB(t/.3))})`,PA('M-220,-170 H220 Q250,-170 250,-140 V90 Q250,120 220,120 H0 L-90,200 L-80,120 H-220 Q-250,120 -250,90 V-140 Q-250,-170 -220,-170Z','#2e7dff',{sw:8,sc:'#fff'})+[-70,0,70].map((x,i)=>CI(x,-20-Math.abs(Math.sin(t*8+i))*12,22,'#fff')).join(''));
  msgs.forEach(([m,c],i)=>{const q=mp(t,.3+i*.18,1.8+i*.18);if(q>0&&q<1)s+=GR(`translate(${130+i*115} ${f(1000-q*500)})`,RC(-70,-34,140,64,c,{rx:30,sw:5,sc:'#fff',op:1-q*q}),{op:1-q*q})+TX(130+i*115,1000-q*500+14,38,m,'#fff',{op:1-q*q})});
  return s}
function simNao(t){const a=Math.sin(t*9)>0;let s=RC(-20,-20,W+40,H+40,'#0a0a1c');
  s+=GR(`translate(360 330) scale(${f(a?1.12:.95)})`,RC(-250,-120,500,240,'#33d17a',{rx:60,sw:10,sc:'#fff'})+TX(0,40,130,'SIM','#fff'))+GR(`translate(360 930) scale(${f(a?.95:1.12)})`,RC(-250,-120,500,240,RD,{rx:60,sw:10,sc:'#fff'})+TX(0,40,130,'NÃO','#fff'));
  return s+CI(360,640,64,'#fff',{sw:6,sc:'#000'})+TX(360,660,50,'VS','#000')}
function likeBtn(t){const tap=t>.7,pop=tap?eB(mp(t,.7,1.1)):0;let s=bgG('#0a0818','redGlow',.4);
  s+=GR(`translate(360 600) scale(${f(tap?1+.25*Math.sin(pop*Math.PI)+.15:1)})`,PA('M0,150 C-260,-20 -150,-200 0,-70 C150,-200 260,-20 0,150Z',tap?RD:'#2a2a3a',{sw:12,sc:'#fff'}));
  if(tap)for(let i=0;i<18;i++){const a=i*Math.PI/9,q=mp(t,.7,1.6);s+=CI(360+Math.cos(a)*(150+q*320),600+Math.sin(a)*(150+q*320),12*(1-q),i%2?RD:GOLD,{op:1-q})}
  const fy=lerp(1100,700,eO(mp(t,0,.6)));return s+GR(`translate(${f(430)} ${f(fy+(tap?10:0))}) rotate(-15)`,PA('M0,0 L0,-160 Q0,-190 26,-190 Q50,-190 50,-160 L50,-100 L130,-80 Q160,-70 150,-30 L130,60 Q120,120 60,120 L-20,120Z','#f3c4a0',{sw:6}))}
function whoAmI(t){const e=eO(mp(t,0,1));let s=RC(-20,-20,W+40,H+40,'#06050f')+CI(360,560,420,'url(#amberGlow)',{op:.4+.2*Math.sin(t*5)});
  s+=pq({skin:'#05050c',hair:'#05050c',hs:'curly',shirt:'#05050c',pants:'#05050c',shoe:'#05050c'},{x:360,y:1180,s:1.9,t,eyes:'closed',mouth:'flat',cheek:false,shadow:false})+[-1,1].map(q=>glowEye(360+q*48,1180-300*1.9+8,14*e,GOLD)).join('');
  return s+TX(360,330,260,'?','#fff',{sw:14,sc:'#000',op:.9})}
