const LBL={a:'OLHAR',as:100,b:'NÃO OLHAR',bs:80};
// ===== Meus pais nunca me deram bronca =====
const MOM={skin:SK.light,hair:'#7a3a2a',hs:'bun',shirt:'#e87a9a',pants:'#5a4a7a',shoe:'#e8e8f0',irisC:'#4a7a5a'};
const DAVI=Object.assign({},NAR,{shirt:'#7ac0e0',irisC:'#3a5a8a'});
const kd=(t,o={})=>pq(NAR,Object.assign({x:360,y:1130,s:1.9,t,bob:.5,shadow:false},o));
const mm=(t,o={})=>pq(MOM,Object.assign({x:360,y:1130,s:1.9,t,bob:.5,shadow:false,mouth:'smile',brow:.2,cheek:true},o));
const dd=(t,o={})=>pq(DAD,Object.assign({x:360,y:1130,s:1.9,t,bob:.5,shadow:false,mouth:'smile',brow:.2},o));
const AMB='#ffb04a';
function room(t,o={}){let s=RC(-20,-20,W+40,H+40,o.wall||'#f6dcc0')+RC(-20,900,W+40,400,o.floor||'#b98a5a')+RC(-20,890,W+40,16,'#7a5530');
  s+=RC(60,200,220,260,'#9fd8f5',{rx:10,sw:7,sc:'#fff'})+LN(170,200,170,460,'#fff',7)+LN(60,330,280,330,'#fff',7);
  s+=RC(440,220,200,150,'#f2c14e',{rx:8,sw:6})+RC(456,236,168,118,'#fff7ea')+CI(540,295,36,'#e87a9a',{sw:4});
  return s+(o.dim?RC(-20,-20,W+40,H+40,`rgba(20,10,30,${o.dim})`):'')}
function kidChaos(t){let s=room(t);const r=RND(5);
  for(let i=0;i<6;i++){const x=mod(r()*W+t*(120+i*40)*(i%2?1:-1),W+120)-60,y=250+r()*500+Math.sin(t*5+i)*50;
    s+=GR(`translate(${f(x)} ${f(y)}) rotate(${f(t*260+i*50)})`,RC(-22,-22,44,44,['#ff7f6e','#ffd447','#4ad2ff','#7fcf8a','#c08be0','#f59ac0'][i],{rx:8,sw:5}))}
  s+=PA(`M40,640 Q120,600 200,650 T380,630`,'none',{sw:9,sc:'#ff2e3e',op:.7})+PA(`M420,700 Q500,660 600,710`,'none',{sw:9,sc:'#4ad2ff',op:.7});
  const x=mod(t*420,W+300)-150;
  return s+kd(t,{x,y:1150,s:1.7,walk:t*18,aL:-150,aR:150,mouth:'grin',brow:-.4,legs:true,shadow:true,cheek:true})}
function tvBreak(t){let s=room(t,{dim:.1});const hit=t>.4,k=mp(t,.4,.8);
  s+=RC(150,640,420,40,'#6a4a30',{rx:8})+RC(180,380,360,260,'#1a1a22',{rx:18,sw:8})+RC(198,396,324,228,hit?(Math.sin(t*50)>0?'#e8e8ee':'#4a4a5a'):'#4ad2ff');
  if(hit)for(let i=0;i<7;i++){const a=i*0.9+.3;s+=LN(360,510,360+Math.cos(a)*170*k,510+Math.sin(a)*115*k,'#fff',5)+(i%2?LN(360+Math.cos(a)*80*k,510+Math.sin(a)*55*k,360+Math.cos(a+.5)*130*k,510+Math.sin(a+.5)*90*k,'#fff',4):'')}
  const bx=lerp(-60,360,eI(mp(t,0,.4))),by=lerp(900,500,mp(t,0,.4))-Math.sin(mp(t,0,.4)*Math.PI)*200;
  if(!hit||t<.5)s+=CI(bx,by,34,'#fff',{sw:6})+PA(`M${bx-34},${by} L${bx+34},${by}`,'none',{sw:4});
  if(hit)for(let i=0;i<10;i++){const a=i*.63,d=k*(140+i*18);s+=PA(`M${f(360+Math.cos(a)*d)},${f(510+Math.sin(a)*d+k*k*120)} l12,-10 l-4,18z`,'#bfe6ff',{op:1-k*.6})}
  return s+(hit?TX(360,300,120,'CRASH!',RD,{sw:12,sc:'#fff',tf:`rotate(-6 360 300)`}):'')+kd(t,{x:130,y:1160,s:1.4,mouth:'grin',aR:-150,brow:-.5,cheek:true})}
function carPaint(t){let s=RC(-20,-20,W+40,H+40,'url(#gSky)')+RC(-20,860,W+40,420,'#8a8f9e')+RC(-20,850,W+40,14,'#e8e8ee')+cloudsDay(t,160,20);
  s+=RC(60,610,600,200,'#4a8ae8',{rx:60,sw:8})+RC(170,520,380,130,'#4a8ae8',{rx:50,sw:8})+RC(200,545,150,90,'#cfeaff',{rx:20})+RC(370,545,150,90,'#cfeaff',{rx:20});
  const k=mp(t,0,1.2);
  for(let i=0;i<6;i++){const q=clamp(k*6-i);s+=PA(`M${90+i*95},${620} q20,${60*q} 0,${160*q}`,'none',{sw:24,sc:['#ff2e3e','#ffd23a','#7fcf8a','#ff7f6e','#c08be0','#fff'][i],op:q>0?1:0})}
  s+=CI(190,830,60,'#222',{sw:8})+CI(190,830,26,'#bbb')+CI(530,830,60,'#222',{sw:8})+CI(530,830,26,'#bbb');
  const sx=lerp(110,600,k);s+=kd(t,{x:sx-130,y:1220,s:1.4,mouth:'grin',aR:-110,brow:-.4,cheek:true,walk:t*10,legs:true})+PA(`M${sx-60},${900} l60,-30 l20,20 l-60,30z`,'#ff2e3e',{sw:5});
  for(let i=0;i<14;i++)s+=CI(sx-20+Math.sin(i*3+t*20)*50,860+Math.cos(i*5+t*18)*40,5,['#ff2e3e','#ffd23a','#7fcf8a'][i%3],{op:.8});
  return s}
function ballWindow(t){let s=RC(-20,-20,W+40,H+40,'url(#gSky)')+RC(-20,900,W+40,400,'#8fd88a')+RC(40,300,640,600,'#f59a7a',{sw:8})+PA('M10,310 L360,120 L710,310Z','#c0503a',{sw:8});
  const hit=t>.45,k=mp(t,.45,1);
  for(const [x,y] of[[100,450],[400,450],[100,680],[400,680]])s+=RC(x,y,200,170,hit&&x===400&&y===450?'#1a1a30':'#9fd8f5',{rx:8,sw:7,sc:'#fff'});
  if(hit)for(let i=0;i<12;i++){const a=i*.52,d=k*(90+i*14);s+=PA(`M${f(500+Math.cos(a)*d)},${f(535+Math.sin(a)*d+k*k*200)} l14,-8 l-6,18z`,'#bfe6ff',{op:1-k*.7})}
  const q=mp(t,0,.45),bx=lerp(100,500,q),by=lerp(1000,535,q)-Math.sin(q*Math.PI)*260;
  if(!hit)s+=CI(bx,by,30,'#fff',{sw:6});
  return s+(hit?TX(500,400,90,'CRASH!',RD,{sw:10,sc:'#fff',tf:`rotate(8 500 400)`}):'')+kd(t,{x:90,y:1180,s:1.3,mouth:'grin',aR:-140,cheek:true})}
function parentsQ(t){let s=RC(-20,-20,W+40,H+40,'#14102a')+CI(360,620,520,'url(#amberGlow)',{op:.35});
  s+=GR(`translate(190 1130)`,'')+mm(t,{x:190,y:1150,s:1.6,mouth:'flat'})+dd(t,{x:530,y:1150,s:1.6,mouth:'flat'});
  return s+TX(360,560,320,'?','#fff',{sw:16,sc:'#000',op:.95,tf:`rotate(${f(Math.sin(t*6)*5)} 360 560) scale(${f(1+.06*Math.sin(t*9))})`})}
function parentsSmile(t){let s=room(t,{dim:.05});
  s+=PA('M60,560 Q200,520 360,580 T700,560','none',{sw:14,sc:'#ff2e3e',op:.6})+PA('M40,700 Q200,660 360,720','none',{sw:14,sc:'#4ad2ff',op:.6});
  return s+mm(t,{x:200,y:1190,s:1.7,mouth:'grin',tilt:Math.sin(t*3)*3})+dd(t,{x:520,y:1190,s:1.7,mouth:'grin',tilt:-Math.sin(t*3)*3})+kd(t,{x:360,y:1230,s:1.0,mouth:'smirk',brow:-.4,cheek:true})}
function quietShot(t){let s=RC(-20,-20,W+40,H+40,'#1a1830');
  s+=GR(`translate(360 520) scale(${f(eB(t/.25))})`,PA('M-190,-130 Q-190,-190 -130,-190 L130,-190 Q190,-190 190,-130 L190,70 Q190,130 130,130 L-60,130 L-130,200 L-120,130 Q-190,130 -190,70Z','#fff',{sw:8})+TX(0,40,170,'!!!',RD));
  const k=mp(t,.3,.8);s+=LN(130,260,lerp(130,590,k),780,RD,24,{op:k>0?1:0})+LN(590,260,lerp(590,130,k),780,RD,24,{op:k>0?1:0});
  return s+mm(t,{x:190,y:1200,s:1.1,mouth:'smile'})+dd(t,{x:530,y:1200,s:1.1,mouth:'smile'})}
function momBubble(t,txt,o={}){let s=RC(-20,-20,W+40,H+40,'#2a1a30')+CI(360,620,520,'url(#amberGlow)',{op:.45})+sparkDust(t,16,'#ffe27a',4,1,50);
  s+=GR(`translate(360 360) scale(${f(eB(mp(t,.1,.45)))})`,PA('M-260,-120 Q-260,-190 -190,-190 L190,-190 Q260,-190 260,-120 L260,60 Q260,130 190,130 L-30,130 L-110,210 L-100,130 L-190,130 Q-260,130 -260,60Z','#fff',{sw:8})+TX(0,18,o.size||74,txt,'#5a2a4a'));
  return s+mm(t,Object.assign({x:360,y:1220,s:1.9,mouth:'smile',eyes:'happy',tilt:Math.sin(t*2)*3},o.m||{}))}
function kidLucky(t){let s=room(t)+sparkDust(t,22,'#ffd23a',6,1,60);
  for(let i=0;i<5;i++){const x=80+i*140,y=330+Math.sin(t*3+i)*30;s+=GR(`translate(${x} ${f(y)}) rotate(${f(t*90+i*70)})`,CI(-12,-8,12,'#33d17a')+CI(12,-8,12,'#33d17a')+CI(-12,12,12,'#33d17a')+CI(12,12,12,'#33d17a'))}
  return s+kd(t,{x:360,y:1170,s:1.9,mouth:'grin',eyes:'happy',aL:-140,aR:140,lift:Math.abs(Math.sin(t*7))*40,cheek:true,shadow:true})}
function vaseObj(x,y,sc,rot=0){return GR(`translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${sc})`,PA('M-40,-170 Q-40,-120 -90,-70 Q-130,-10 -90,70 Q-70,120 -50,130 L50,130 Q70,120 90,70 Q130,-10 90,-70 Q40,-120 40,-170Z','#4a8ae8',{sw:8})+PA('M-60,-30 Q0,-10 60,-30','none',{sw:6,sc:'#fff',op:.6})+PA('M-80,30 Q0,60 80,30','none',{sw:6,sc:'#ffd23a'})+RC(-50,-185,100,22,'#2f5ab8',{rx:8,sw:6}))}
function vaseShot(t){let s=room(t,{dim:.15})+RC(250,740,220,170,'#8a5a3a',{rx:6,sw:7})+CI(360,610,170,'url(#amberGlow)',{op:.55});
  const k=mp(t,.55,1.2);
  if(t<.8)s+=vaseObj(360,730,1.0,t>.4?(t-.4)*60:0);else{for(let i=0;i<9;i++){const a=-1.3+i*.65,d=k*(80+i*30);s+=PA(`M${f(360+Math.cos(a)*d*1.5)},${f(780+Math.sin(a)*d*.6+k*k*160)} l30,-14 l-8,30z`,i%2?'#4a8ae8':'#2f5ab8',{sw:5,op:1})}
    s+=TX(360,420,130,'CRASH!',RD,{sw:12,sc:'#fff',tf:`rotate(-6 360 420)`})}
  const bx=lerp(60,360,eI(mp(t,.1,.55))),by=lerp(1050,720,mp(t,.1,.55))-Math.sin(mp(t,.1,.55)*Math.PI)*160;
  if(t<.8)s+=CI(bx,by,30,'#ff7f6e',{sw:6});
  return s+kd(t,{x:100,y:1200,s:1.3,mouth:'o',brow:-.8,aR:-140})}
function vaseClose(t){let s=bgG('#2a1a30','amberGlow',.7)+sparkDust(t,18,'#ffe27a',8,1,40);
  s+=vaseObj(360,780,2.3,Math.sin(t*3)*2);
  s+=GR(`translate(360 330) rotate(${f(Math.sin(t*4)*4)})`,RC(-230,-60,460,120,'#fffdf0',{rx:14,sw:7,sc:'#8a8a70'})+TX(0,24,60,'NÃO ENCOSTE',RD));
  return s}
function waitShot(t){let s=room(t,{dim:.3});
  for(let i=0;i<7;i++)s+=PA(`M${180+i*50},${1180} l16,-10 l-6,18z`,i%2?'#4a8ae8':'#2f5ab8',{sw:4});
  s+=kd(t,{x:360,y:1220,s:2.0,mouth:'worry',brow:-1,lx:Math.sin(t*2)*1.2,ly:.3,tilt:Math.sin(t*14)*2});
  for(let i=0;i<3;i++){const q=mod(t*1.4+i*.33,1);s+=EL(300+i*60,720+q*90,6,10,'#bfe6ff',{op:1-q})}
  return s}
function silence(t){let s=RC(-20,-20,W+40,H+40,'#1c1c26')+CI(360,620,520,'rgba(255,255,255,.08)');
  s+=mm(t,{x:190,y:1180,s:1.6,mouth:'smile',brow:.4})+dd(t,{x:530,y:1180,s:1.6,mouth:'smile',brow:.4});
  s+=TX(360,430,110,'. . .','#fff',{sw:8,sc:'#000',op:.5+.5*Math.sin(t*4)});
  s+=GR(`translate(360 220)`,CI(0,0,70,'#fffdf0',{sw:8})+LN(0,0,0,-48,OUT,7)+LN(0,0,Math.sin(t*6)*34,Math.cos(t*6)*-34+20,OUT,5));
  return s}
function momCry(t,sc=2.3){return bgG('#2a1a30','amberGlow',.6)+mm(t,{x:360,y:1260,s:sc,mouth:'sad',brow:-.9,eyes:'open',front:tears(t,1.2),tilt:Math.sin(t*3)*3})}
function tearZoom(t){let s=bgG('#241632','amberGlow',.5);const q=mod(t*.8,1);
  s+=EL(360,640,150,100,'#fff',{sw:8})+CI(360,640,70,'#4a7a5a')+CI(360,640,36,'#1d1a2b')+CI(380,620,16,'#fff');
  s+=PA(`M${280},${700} Q${300},${740+q*300} ${300},${790+q*300} Q${268},${760+q*300} ${280},${700}Z`,'#bfe6ff',{sw:4,sc:'#fff',op:1-q*.4});
  return s+PA(`M200,560 Q360,430 520,560`,'none',{sw:14,sc:OUT})}
function hugShot(t){let s=bgG('#f2c4a8','sunGlow',.8)+sparkDust(t,16,'#fff',3,1,40);
  s+=mm(t,{x:360,y:1250,s:2.2,mouth:'sad',brow:-.8,front:tears(t),tilt:-4})+kd(t,{x:380,y:1260,s:1.5,mouth:'worry',brow:-.6,back:false,tilt:4,lx:-.8});
  const k=eB(mp(t,0,.5));s+=GR(`translate(250 ${f(1010-k*10)}) rotate(-70)`,RC(-30,0,60,230,MOM.shirt,{rx:30,sw:5}))+GR(`translate(510 ${f(1010-k*10)}) rotate(70)`,RC(-30,0,60,230,MOM.shirt,{rx:30,sw:5}));
  return s}
function quoteShot(t,line,col=AMB){let s=bgG('#150f26','amberGlow',.35)+sparkDust(t,20,col,5,1,40);
  const k=eB(mp(t,0,.35));s+=GR(`translate(360 560) scale(${f(.5+.5*k)})`,TX(0,0,84,line.a,'#fff',{sw:10,sc:'#000'})+(line.b?TX(0,110,70,line.b,col,{sw:10,sc:'#000'}):''));
  return s+mm(t,{x:360,y:1300,s:1.5,mouth:'sad',front:tears(t),brow:-.8})}
function kidScared(t){return bgG('#14122a','redGlow',.35)+kd(t,{x:360+Math.sin(t*40)*3,y:1260,s:2.4,mouth:'worry',brow:-1,lx:Math.sin(t*3)*1.2,front:tears(t,.8)})}
function hallway(t){const k=eIO(mp(t,0,1));let s=RC(-20,-20,W+40,H+40,'#2a2236');
  s+=PA('M0,0 L260,330 L460,330 L720,0Z','#3a2f4a')+PA('M0,1280 L260,860 L460,860 L720,1280Z','#4a3a38')+PA('M0,0 L260,330 L260,860 L0,1280Z','#33293f')+PA('M720,0 L460,330 L460,860 L720,1280Z','#33293f');
  const ds=lerp(1,1.7,k);s+=GR(`translate(360 ${f(lerp(600,640,k))}) scale(${f(ds)})`,RC(-100,-270,200,540,'#6a4a2a',{rx:12,sw:7})+RC(-80,-250,160,500,'#8a5a30',{rx:8})+CI(60,10,12,'#ffd23a',{sw:4})+TX(0,-130,60,'?','#fff',{op:.6}));
  for(let i=0;i<4;i++)s+=RC(40+i*0,300+i*190,70,100,'#e8c8a0',{op:.15});
  s+=kd(t,{x:360,y:lerp(1240,950,k),s:lerp(2.2,1.2,k),back:true,walk:t*9,legs:true,mouth:'flat'});
  return s+RC(-20,-20,W+40,H+40,'rgba(10,0,20,.25)')}
function doorLock(t){let s=bgG('#1a1424','amberGlow',.3);
  s+=RC(120,160,480,900,'#6a4a2a',{rx:16,sw:9})+RC(160,200,400,820,'#8a5a30',{rx:10})+CI(480,640,22,'#ffd23a',{sw:5});
  const sw=Math.sin(t*8)*(t<.6?6:2);s+=GR(`translate(360 600) rotate(${f(sw)})`,RC(-50,0,100,90,'#bbb',{rx:16,sw:7})+PA('M-30,0 L-30,-50 Q0,-90 30,-50 L30,0','none',{sw:14,sc:'#999'})+CI(0,38,10,'#222'));
  return s+sparkDust(t,14,'#fff',2,-1,25)+TX(360,130,70,'PROIBIDO','#ff2e3e',{sw:8,sc:'#000',op:.8})}
function keyRug(t){let s=RC(-20,-20,W+40,H+40,'#8a6a48')+RC(-20,-20,W+40,260,'#6a4a30');
  const k=eO(mp(t,0,.5)),lift=k*120;
  s+=PA(`M60,420 L660,420 L660,${900} L60,${900}Z`,'#c0503a',{sw:8})+PA('M120,480 L600,480 L600,840 L120,840Z','none',{sw:6,sc:'#ffd23a'})+PA('M180,540 L540,540 L540,780 L180,780Z','none',{sw:6,sc:'#fff',op:.6});
  s+=PA(`M60,${900} L660,${900} L${660},${900-lift*1.2} L${60},${900-lift*1.2}Z`,'#a8402e',{sw:8,op:.0});
  s+=PA(`M60,900 L660,900 L700,${900-lift} L100,${900-lift}Z`,'#c0503a',{sw:8});
  if(t>.35){const g=1+.15*Math.sin(t*12);s+=GR(`translate(360 ${f(960)}) rotate(-20) scale(${f(g)})`,CI(0,0,34,'none',{sw:14,sc:'#ffd23a'})+RC(20,-8,120,16,'#ffd23a',{sw:5})+RC(110,8,16,30,'#ffd23a',{sw:5})+RC(80,8,16,24,'#ffd23a',{sw:5}))+CI(360,960,150,'url(#glow)',{op:.7})+sparkle(300,930,26,'#fff',t*3)}
  return s+kd(t,{x:130,y:1240,s:1.2,mouth:'worry',brow:-.4,lx:.8,ly:.6,aR:-30})}
function roomReveal(t){const k=eIO(mp(t,0,1));let s=RC(-20,-20,W+40,H+40,'#0c0a18');
  s+=PA(`M${360-60-k*200},0 L${360+60+k*200},0 L${700},1280 L${20},1280Z`,'rgba(255,230,170,.18)');
  s+=RC(-20,900,W+40,400,'#3a2a30')+RC(420,700,260,200,'#5a4a7a',{rx:14,sw:6})+RC(440,660,220,60,'#7a6aa0',{rx:14,sw:6})+RC(60,780,120,120,'#4a8ae8',{rx:12,sw:6})+TX(120,860,70,'A','#fff',{op:.5})+CI(260,860,40,'#ff7f6e',{sw:6,op:.7})+RC(120,300,200,260,'#2a2340',{rx:6,sw:5,op:.7});
  s+=sparkDust(t,28,'#ffe9b0',7,1,30)+kd(t,{x:200,y:1190,s:1.8,back:true,mouth:'o'});
  return s+RC(-20,-20,W+40,H+40,'rgba(0,0,20,.3)')}
function photoFace(x,y,sc,col,tt,o={}){return GR(`translate(${f(x)} ${f(y)}) scale(${sc})`,RC(-80,-100,160,200,'#fffdf0',{rx:8,sw:6,sc:o.fr||'#8a5a30'})+`<clipPath id="pf${Math.round(x)}${Math.round(y)}"><rect x="-68" y="-88" width="136" height="176"/></clipPath><g clip-path="url(#pf${Math.round(x)}${Math.round(y)})">`+RC(-68,-88,136,176,col)+pq(DAVI,{x:0,y:130,s:.55,t:tt,mouth:o.mouth||'grin',cheek:true,bob:.3,eyes:o.eyes})+'</g>')}
function photoWall(t){let s=RC(-20,-20,W+40,H+40,'#2a2036');const cols=['#ffd23a','#7fcf8a','#ff7f6e','#4ad2ff','#c08be0','#f59ac0'];
  for(let i=0;i<9;i++){const q=eB(mp(t,i*.12,i*.12+.3));s+=photoFace(130+(i%3)*230,250+Math.floor(i/3)*340,q*1.15,cols[i%6],t+i,{mouth:i%2?'grin':'smile'})}
  return s+RC(-20,-20,W+40,H+40,'rgba(0,0,30,.3)')}
function sideBySide(t){let s=RC(-20,-20,W+40,H+40,'#14102a');const k=eO(mp(t,0,.5));
  s+=photoFace(180,640,2.0,'#ffd23a',t,{mouth:'grin'})+GR(`translate(540 640)`,RC(-140,-200,280,400,'#2a2540',{rx:10,sw:6})+`<clipPath id="sb"><rect x="-130" y="-190" width="260" height="380"/></clipPath><g clip-path="url(#sb)">`+kd(t,{x:0,y:260,s:1.0,mouth:'grin',cheek:true,bob:.3})+'</g>');
  return s+TX(360,230,110,'= =','#fff',{sw:10,sc:'#000',op:k})+TX(360,930,60,'IGUAIS',RD,{sw:8,sc:'#fff',op:k})}
function scarShot(t){let s=bgG('#1a1220','amberGlow',.4);const p=1+.03*Math.sin(t*8);
  s+=GR(`translate(360 560) scale(${p})`,CI(0,0,360,NAR.skin,{sw:10})+EL(0,150,170,90,'rgba(0,0,0,.12)')+PA('M-70,260 L-20,330 L-60,380 L10,430','none',{sw:14,sc:'#ff7f6e'})+PA('M-70,260 L-20,330 L-60,380 L10,430','none',{sw:5,sc:'#fff',op:.5}));
  s+=CI(300,820,180,'url(#redGlow)',{op:.4+.3*Math.sin(t*8)});
  return s+TX(360,200,70,'A CICATRIZ','#fff',{sw:9,sc:'#000'})}
function yearsBack(t){const k=eIO(mp(t,0,.9)),yr=Math.round(lerp(2026,2016,k));let s=bgG('#1a1424','amberGlow',.3);
  s+=GR(`translate(360 560) rotate(${f(Math.sin(t*4)*2)})`,RC(-250,-300,500,600,'#fffdf0',{rx:18,sw:8,sc:'#8a8a70'})+RC(-250,-300,500,120,RD,{rx:18,sw:8})+TX(0,40,190,String(yr),'#1a1a30')+TX(0,-210,64,'CALENDÁRIO','#fff')+TX(0,200,58,'há 10 anos','#5a5a7a'));
  return s+sparkDust(t,16,'#fff',9,-1,50)}
function nameDavi(t){let s=bgG('#150f26','amberGlow',.5);const p=eB(mp(t,0,.4));
  s+=GR(`translate(360 600) scale(${f(p)})`,RC(-290,-110,580,220,'#ffd23a',{rx:20,sw:10,sc:'#8a6a10'})+TX(0,40,150,'DAVI','#3a2a10'))+sparkDust(t,24,'#ffe9b0',11,1,40)+sparkle(100,420,40,'#fff',t*2)+sparkle(620,780,36,'#fff',-t*2);
  return s}
function eightYears(t){let s=bgG('#150f26','amberGlow',.5);
  s+=RC(130,860,460,200,'#f59ac0',{rx:30,sw:8})+RC(130,820,460,70,'#fff',{rx:30,sw:6});
  for(let i=0;i<8;i++){const x=170+i*54,off=t>.3+i*.12,y=720;s+=RC(x-8,y,16,100,'#4ad2ff',{rx:4,sw:4})+(off?'':PA(`M${x},${y-8} q-14,-26 0,-44 q14,18 0,44Z`,'#ffb04a',{sw:3})+CI(x,y-30,22,'url(#amberGlow)',{op:.7}))+(off&&t<.3+i*.12+.6?CI(x+Math.sin(t*9+i)*6,y-40-(t-.3-i*.12)*90,8,'rgba(200,200,220,.5)'):'')}
  return s+TX(360,400,220,'8','#fff',{sw:14,sc:'#000'})+TX(360,520,90,'ANOS','#ffd23a',{sw:10,sc:'#000'})}
function notDavi(t){return bgG('#14102a','redGlow',.4)+kd(t,{x:360+Math.sin(t*50)*2,y:1260,s:2.5,mouth:'o',brow:-1.2,eyes:'open',lx:-.8,front:tears(t,.6)})+TX(360,240,90,'DAVI?','#ffd23a',{sw:10,sc:'#000',tf:`rotate(${f(-5+Math.sin(t*6)*2)} 360 200)`})+PA('M130,190 L590,250','none',{sw:14,sc:RD,op:mp(t,.3,.6)})}
function behindMe(t){let s=RC(-20,-20,W+40,H+40,'#0c0a18')+RC(-20,900,W+40,400,'#2a2030');
  const k=eIO(mp(t,0,1));
  s+=PA(`M${360-70},900 L${360+70},900 L${360+70+k*420},1300 L${360-70-k*420},1300Z`,'rgba(255,230,170,.18)');
  s+=PA(`M${360-60},${900} L${360+60},900 L${360+40+k*100},${900+k*400} L${360-40-k*100},${900+k*400}Z`,'#000',{op:.8});
  s+=kd(t,{x:360,y:1010+k*0,s:1.7-.0,back:true,mouth:'flat'});
  s+=GR(`translate(360 ${f(lerp(1280,980,k))}) scale(${f(lerp(.4,2.2,k))})`,PA('M-70,0 Q-70,-300 0,-330 Q70,-300 70,0Z','#000',{op:.85})+CI(0,-260,60,'#000'));
  return s+kd(t,{x:360,y:1000,s:1.4,back:true,tilt:Math.sin(t*20)*2})+sparkDust(t,16,'#ffe9b0',4,1,20)}
function doorShut(t){const k=eIO(mp(t,0,1.1));let s=RC(-20,-20,W+40,H+40,'#08060f');
  s+=PA(`M${360-200*(1-k)},0 L${360+200*(1-k)},0 L${360+200*(1-k)},1280 L${360-200*(1-k)},1280Z`,'rgba(255,230,170,.35)');
  s+=GR(`translate(360 700)`,PA('M-60,0 Q-60,-300 0,-340 Q60,-300 60,0Z','#000',{op:.8})+CI(0,-290,55,'#000'))+RC(-20,-20,360*k,H+40,'#2a1a10')+RC(380+(1-k)*340,-20,400,H+40,'#2a1a10');
  s+=RC(-20,-20,360*k,H+40,'#6a4a2a')+RC(360+(1-k)*360,-20,400,H+40,'#6a4a2a');
  return s+(k>.95?TX(360,640,100,'CLIC.','#fff',{sw:8,sc:'#000',op:.8}):'')}
function momWhisper(t){return RC(-20,-20,W+40,H+40,'#0a0710')+CI(360,500,420,'url(#amberGlow)',{op:.5})+mm(t,{x:360,y:1270,s:2.5,mouth:'smile',brow:.9,eyes:'open',front:tears(t,1),tilt:Math.sin(t*2)*2})+RC(-20,-20,W+40,H+40,'rgba(10,0,20,.35)')+(Math.sin(t*20)>.92?RC(0,0,W,H,'rgba(255,255,255,.08)'):'')}
function momLate(t){return momBubble(t,'Cedo demais.',{size:58,m:{brow:.9,mouth:'smile'}})}
function questionKid(t){return bgG('#10132c','amberGlow',.4)+kd(t,{x:360,y:1250,s:2.4,mouth:'worry',brow:-.5,lx:Math.sin(t*2),tilt:Math.sin(t*3)*3})+TX(560,420,220,'?',GOLD,{sw:12,sc:'#000',tf:`rotate(${f(Math.sin(t*5)*8)} 560 420)`})+TX(150,520,150,'?',GOLD,{sw:10,sc:'#000',op:.6})}
function choice(t,mode){let s=RC(-20,-20,W+40,H+40,'#0a0a1c')+CI(360,640,500,'url(#amberGlow)',{op:.25});
  const a=eB(mp(t,0,.3)),b=mode==='both'?a:(mode==='fake'?eB(mp(t,0,.3)):0);
  const A=GR(`translate(360 440) scale(${f(a*(mode==='ask'?1+.05*Math.sin(t*10):1))})`,RC(-290,-120,580,240,'#4ad2ff',{rx:40,sw:10,sc:'#fff'})+TX(0,28,LBL.as,LBL.a,'#06293a')+TX(0,-70,40,'A','#fff',{op:.0}));
  const B=GR(`translate(360 840) scale(${f((mode==='ask'?0:eB(mp(t,0,.3)))*(mode==='fake'?1+.05*Math.sin(t*10):1))})`,RC(-290,-120,580,240,RD,{rx:40,sw:10,sc:'#fff'})+TX(0,30,LBL.bs,LBL.b,'#fff'));
  s+=A+B;
  return s+TX(360,640,64,'VS','#fff',{sw:8,sc:'#000',op:a})+sparkDust(t,14,'#fff',2,1,40)}
function commentK(t){let s=bgG('#0b0e22','cyanGlow',.4);const ms=[[LBL.a,'#4ad2ff'],[LBL.b,RD],[LBL.a+'!!','#4ad2ff'],[LBL.b+'...',RD],[LBL.a,'#4ad2ff']];
  s+=GR(`translate(360 300) scale(${f(eB(mp(t,0,.3)))})`,PA('M-190,-130 L190,-130 Q230,-130 230,-90 L230,50 Q230,90 190,90 L-60,90 L-120,150 L-110,90 L-190,90 Q-230,90 -230,50 L-230,-90 Q-230,-130 -190,-130Z','#4a8aff',{sw:8})+CI(-70,-20,18,'#fff')+CI(0,-20,18,'#fff')+CI(70,-20,18,'#fff'));
  ms.forEach(([x,c],i)=>{const q=eB(mp(t,.5+i*.25,.8+i*.25)),y=560+i*115;s+=GR(`translate(${i%2?460:260} ${y}) scale(${f(q)})`,RC(-170,-42,340,84,c,{rx:42,sw:5,sc:'#fff'})+TX(0,16,44,x,'#fff'))});
  return s}
function daviEnd(t){let s=bgG('#0a0710','redGlow',.4);const g=Math.sin(t*20)>.6;
  s+=photoFace(360,600,3.1,'#ffd23a',t,{mouth:'smile'});
  if(t>.6)s+=EL(330,560,30,14,'#ff2e3e',{op:.9})+EL(400,560,30,14,'#ff2e3e',{op:.9});
  return s+(g?RC(-20,-20,W+40,H+40,'rgba(255,255,255,.1)'):'')+TX(360,200,80,'DAVI?','#fff',{sw:9,sc:'#000',op:.8})}
