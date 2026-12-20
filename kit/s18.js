// ===== O botão de pular =====
const PROF={skin:SK.light,hair:'#cfd4e0',hs:'spiky',mus:'#cfd4e0',gl:true,shirt:'#f4f6ff',pants:'#5a5a6a',shoe:'#e8e8f0',irisC:'#2a6a8a'};
const NETO={skin:SK.light,hair:'#6a3d2a',hs:'tufts',shirt:'#55b3bf',pants:'#d8c28c',shoe:'#e8808e',irisC:'#5a3a2a'};
const NETO80=Object.assign({},NETO,{hair:'#e9e6ef',mus:'#cfd4e0',gl:true});
const pf=(t,o={})=>pq(PROF,Object.assign({x:360,y:1250,s:2.0,t,bob:.5,shadow:false,mouth:'smirk',brow:.8},o));
const nt=(t,o={})=>pq(NETO,Object.assign({x:360,y:1250,s:2.0,t,bob:.5,shadow:false,mouth:'worry',brow:-.4},o));
const n80=(t,o={})=>pq(NETO80,Object.assign({x:360,y:1250,s:2.0,t,bob:.2,shadow:false,mouth:'sad',brow:-.8,tilt:8},o));
const GRN2='#7dff4a';
function garage(t,o={}){let s=RC(-20,-20,W+40,H+40,'#1a3a3a')+RC(-20,900,W+40,400,'#2a2a30')+RC(-20,890,W+40,14,'#4a4a55');
  s+=RC(40,560,640,30,'#6a5a4a',{rx:6})+RC(60,590,30,310,'#4a3a2a')+RC(630,590,30,310,'#4a3a2a');
  s+=GR('translate(150 500)',PA('M-30,0 L-10,-120 L10,-120 L30,0Z','rgba(125,255,74,.5)',{sw:5})+CI(0,-125,10,GRN2))+GR('translate(560 480)',RC(-40,-60,80,60,'#4a4a60',{rx:8,sw:5})+CI(0,-30,16,RD));
  for(let i=0;i<4;i++){const y=140+i*60;s+=PA(`M0,${y} H${200+i*40} Q${240+i*40},${y} ${240+i*40},${y+40}`,'none',{sw:14,sc:'#3a5a5a'})}
  return s+(o.dim?RC(-20,-20,W+40,H+40,`rgba(0,10,20,${o.dim})`):'')}
function remoteObj(x,y,sc,rot,p=1,col=APC){return GR(`translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})`,CI(0,0,260,col===APC?'url(#cyanGlow)':'url(#redGlow)',{op:.5})+RC(-70,-170,140,340,'#1a1a22',{rx:30,sw:8,sc:'#4a4a5a'})+CI(0,-70,46*p,col,{sw:6,sc:'#fff'})+PA(`M-14,-90 L24,-70 L-14,-50Z`,'#06293a')+PA('M-14,-90 L24,-70 L-14,-50Z','#06293a')+RC(-40,10,80,16,'#2a2a3a',{rx:8})+RC(-40,40,80,16,'#2a2a3a',{rx:8})+RC(-40,70,80,16,'#2a2a3a',{rx:8}))}
function hookLab(t){let s=garage(t,{dim:.15});
  s+=pf(t,{x:200,y:1270,s:1.9,mouth:'grin',aR:-90,eyes:'open'})+nt(t,{x:540,y:1290,s:1.6,mouth:'worry',lx:-.6,flip:-1})+remoteObj(330,880,.9,16,1+.08*Math.sin(t*8));
  return s+TX(360,230,92,'BOTÃO',GOLD,{sw:10,sc:'#000',tf:`rotate(-4 360 230)`})+TX(360,330,92,'DE PULAR',APC,{sw:10,sc:'#000',tf:`rotate(-4 360 330)`})+sparkDust(t,14,APC,3,1,40)}
function remoteBig(t){let s=bgG('#0a1020','cyanGlow',.45)+remoteObj(360,640,2.0,Math.sin(t*2)*5,1+.1*Math.sin(t*8));return s+TX(360,230,80,'PULAR',APC,{sw:9,sc:'#000'})+sparkDust(t,20,APC,5,1,50)}
function profBub(t,txt,o={}){return garage(t,{dim:.2})+pf(t,Object.assign({y:1290,s:2.1,tilt:Math.sin(t*3)*2},o.p||{}))+bubG(t,txt,o.y||330,o.size||60,o.b||{})+(o.fx||'')}
function burp(t){let s=garage(t,{dim:.2})+pf(t,{y:1290,s:2.1,mouth:'open',eyes:'happy'})+bubG(t,'TÁ... UM|POUCO.',320,62);
  for(let i=0;i<5;i++){const q=mod(t*1.2+i*.2,1);s+=CI(250+i*60+Math.sin(i)*20,760-q*100,30+q*40,'rgba(125,255,74,.5)',{op:1-q})}return s+TX(360,900,80,'*RRRP*',GRN2,{sw:9,sc:'#000',tf:`rotate(-6 360 900)`})}
function mathClass(t){let s=classroom(t,{board:'x²+y=?',dim:.1});for(let i=0;i<5;i++)s+=TX(120+i*120,220+Math.sin(t*2+i)*10,40,['∑','π','√','÷','%'][i],'rgba(255,255,255,.7)');
  return s+nt(t,{x:360,y:1250,s:1.9,mouth:'flat',brow:-.8,eyes:'closed',tilt:Math.sin(t*2)*6})+TX(560,700,70,'ZZZ',APC,{sw:8,sc:'#000',op:.6+.4*Math.sin(t*4)})}
function ffWipe(t,txt,col=APC){let s='';for(let i=0;i<14;i++){const y=mod(i*110+t*1600,H+200)-100;s+=RC(0,y,W,14+i%3*10,col,{op:.25})}return s+TX(360,640,Math.min(110,Math.floor(640/(txt.length*.68))),txt,col,{sw:11,sc:'#000',tf:`rotate(-5 360 640)`})}
function skipOver(t,base,txt){return base(t)+ (t>.45?RC(-20,-20,W+40,H+40,'rgba(10,20,40,.6)')+ffWipe(t,txt):'')}
function sinkPile(t){let s=kit(t,{dim:.1})+RC(60,780,600,220,'#c8d4e0',{rx:14,sw:8});
  for(let i=0;i<9;i++)s+=EL(260+(i%3)*110,780-Math.floor(i/3)*50+Math.sin(i)*4,90,18,['#fff','#f2e0a0','#ffd0d0'][i%3],{sw:5});
  return s+nt(t,{x:140,y:1280,s:1.5,mouth:'flat',brow:-.4})+TX(360,240,100,'LOUÇA',APC,{sw:10,sc:'#000',tf:`rotate(-3 360 240)`})}
function mamaYell(t){let s=kit(t,{dim:.1})+pq(MOM,{x:360,y:1290,s:2.2,t,mouth:'grit',brow:1.2,aL:-60,aR:60,bob:.3});
  s+=bubG(t,'POR QUE|NÃO FEZ?!',330,62,{bg:'#ffe0e0'});return s+TX(360,720,80,'!!!',RD,{sw:9,sc:'#fff',tf:`rotate(${f(Math.sin(t*20)*6)} 360 720)`})}
function dinner(t){let s=kit(t,{dim:.1})+RC(60,800,600,40,'#b07a3a',{rx:10,sw:7})+RC(120,840,40,300,'#8a5a30')+RC(560,840,40,300,'#8a5a30');
  s+=pq(DAD,{x:200,y:1230,s:1.6,t,mouth:Math.sin(t*14)>0?'open':'smile',bob:.5})+nt(t,{x:520,y:1250,s:1.5,mouth:'flat',brow:-.4,flip:-1,eyes:'closed'})+EL(360,790,70,18,'#fff',{sw:5});
  return s+bubG(t,'BLÁ BLÁ BLÁ|TRABALHO BLÁ',360,50,{col:'#555'})}
function amando(t){let s=bgG('#2a1a4a','sunGlow',.5)+sparkDust(t,26,GOLD,3,1,90);return s+nt(t,{x:360,y:1250,s:2.2,mouth:'grin',eyes:'happy',aL:-130,aR:130,lift:Math.abs(Math.sin(t*7))*30,cheek:true})+TX(360,230,100,'AMANDO!',GOLD,{sw:11,sc:'#000',tf:`rotate(-4 360 230)`})}
function schoolOut(t){let s=RC(-20,-20,W+40,H+40,'url(#gSky)')+RC(-20,900,W+40,400,'#8fd88a')+RC(60,420,600,480,'#f59a7a',{sw:8})+PA('M30,430 L360,230 L690,430Z','#c0503a',{sw:8})+RC(280,640,160,260,'#7a4a2a',{sw:7});
  return s+(t>.35?RC(-20,-20,W+40,H+40,'rgba(10,20,40,.55)')+ffWipe(t,'ESCOLA PULADA!',RD):'')+TX(360,250,100,'1 DIA',GOLD,{sw:10,sc:'#000'})}
function calMonth(t){let s=apBG('#14102a');const n=Math.floor(t*40);
  for(let r=0;r<5;r++)for(let c=0;c<7;c++){const i=r*7+c,on=i<=n;s+=RC(40+c*93,300+r*130,84,118,on?'#ff2e3e':'#fffdf0',{rx:10,sw:5,sc:'#8a8a70',op:on?.9:1})+TX(82+c*93,380+r*130,44,String(i+1),on?'#fff':'#1a1a30')+(on?LN(52+c*93,310+r*130,114+c*93,400+r*130,'#fff',6):'')}
  return s+TX(360,200,100,'1 MÊS',GOLD,{sw:11,sc:'#000'})}
function profGrave(t){return garage(t,{dim:.3})+pf(t,{y:1300,s:2.5,mouth:'flat',brow:.6,eyes:'open'})+TX(360,230,70,'O AVISO...',GOLD,{sw:9,sc:'#000'})}
function semVolta(t){let s=bgG('#14050a','redGlow',.5)+remoteObj(360,640,1.9,Math.sin(t*3)*4,1,RD);const k=eB(mp(t,.2,.5));
  s+=LN(160,400,lerp(160,560,k),880,RD,34,{op:k>0?1:0})+LN(560,400,lerp(560,160,k),880,RD,34,{op:k>0?1:0});return s+TX(360,200,100,'SEM VOLTA',RD,{sw:11,sc:'#fff'})}
function cocky(t){return bgG('#14102a','sunGlow',.4)+nt(t,{x:360,y:1250,s:2.2,mouth:'smirk',brow:.8,aR:-110,tilt:-4,eyes:'happy'})+TX(360,260,100,'RELAXA!',GOLD,{sw:11,sc:'#000',tf:`rotate(-4 360 260)`})}
function rush(t,k){let s=apBG('#0a0818');for(let i=0;i<24;i++){const r=RND(i+k*9),a=r()*6.28,d=mod(t*(600+r()*500)+r()*500,900);s+=LN(360+Math.cos(a)*50,640+Math.sin(a)*50,360+Math.cos(a)*d,640+Math.sin(a)*d,['#4ad2ff','#ff2e3e','#ffd23a','#7dff4a'][i%4],10)}
  s+=remoteObj(360,640,1.1,Math.sin(t*30)*4,1.2);return s+TX(360,250,130,['PULA!','PULA!!','PULA!!!'][k],GOLD,{sw:12,sc:'#000',tf:`rotate(${f(-5+Math.sin(t*30)*3)} 360 250)`})}
function dropRemote(t){let s=bgG('#10132c','amberGlow',.3);const k=eI(mp(t,.1,.8));
  s+=remoteObj(360,lerp(500,1300,k),1.1,k*90,.8)+n80(t,{x:360,y:1300,s:1.9,mouth:'o',eyes:'open'});return s}
function oldHand(t){let s=bgG('#2a2030','amberGlow',.4);const p=1+.03*Math.sin(t*3);
  s+=GR(`translate(360 700) scale(${p})`,PA('M-150,300 L-130,-60 Q-140,-130 -90,-140 Q-60,-150 -50,-100 L-50,-240 Q-50,-290 -10,-290 Q30,-290 30,-240 L30,-260 Q30,-310 70,-300 Q100,-290 100,-250 L100,-250 Q130,-270 150,-230 Q170,-190 150,-120 L150,300Z','#e0b490',{sw:9}));
  for(let i=0;i<8;i++)s+=PA(`M${-100+i*30},${-40+(i%3)*40} q20,15 40,0`,'none',{sw:5,sc:'#a0745a'});
  for(let i=0;i<5;i++)s+=PA(`M${-40+i*25},${120+i*20} q30,10 60,-5`,'none',{sw:5,sc:'#a0745a'});
  return s+TX(360,200,90,'ENRUGADA',GOLD,{sw:10,sc:'#000'})}
function eighty(t){let s=bgG('#2a1a30','amberGlow',.45)+n80(t,{x:360,y:1300,s:2.3,mouth:'o',eyes:'open',brow:-1});return s+TX(360,520,260,'80',GOLD,{sw:16,sc:'#000',tf:`scale(${f(1+.05*Math.sin(t*8))})`,op:.95})+TX(360,640,100,'ANOS',APR,{sw:10,sc:'#fff'})}
function emptyHouse(t){let s=RC(-20,-20,W+40,H+40,'#8a8a96')+RC(-20,900,W+40,400,'#6a6a74')+RC(60,240,240,300,'#b8c8d8',{rx:10,sw:7,op:.7})+RC(440,260,190,150,'#b0b0bc',{rx:8,sw:6,op:.5});
  s+=RC(120,740,480,120,'#5a5a66',{rx:30,sw:8})+RC(100,700,60,200,'#5a5a66',{rx:20,sw:8});
  for(let i=0;i<18;i++){const r=RND(i+2),x=r()*W,y=mod(r()*H-t*20,H);s+=CI(x,y,2+r()*2,'#fff',{op:.3})}
  return s+n80(t,{x:360,y:1260,s:1.9,mouth:'sad',brow:-.9,tilt:6,lx:-.5,eyes:'open'})+RC(-20,-20,W+40,H+40,'rgba(20,20,40,.3)')}
function emptyRoom(t){let s=RC(-20,-20,W+40,H+40,'#7a7a86')+RC(-20,900,W+40,400,'#5a5a66')+RC(240,300,240,580,'#8a8a96',{rx:10,sw:7});
  s+=GR(`translate(360 560) rotate(${f(Math.sin(t*2)*3)})`,RC(-80,-100,160,200,'#fffdf0',{rx:8,sw:6,op:.7})+pq(CH.lia,{x:0,y:100,s:.55,t,mouth:'grin',bob:.3}));
  return s+TX(360,200,80,'IRMÃ ➜ FOI EMBORA',GOLD,{sw:9,sc:'#000',op:.0})+TX(360,250,50,'SUA IRMÃ SE MUDOU',APC,{sw:8,sc:'#000'})+RC(-20,-20,W+40,H+40,'rgba(20,20,40,.35)')}
function emptyChairs(t){let s=RC(-20,-20,W+40,H+40,'#6a6a76')+RC(-20,960,W+40,320,'#4a4a56');
  for(const x of[200,520]){s+=RC(x-80,700,160,30,'#8a6a4a',{rx:8,sw:7})+RC(x-80,560,30,150,'#8a6a4a',{rx:8,sw:7})+RC(x-70,730,20,230,'#6a4a2a')+RC(x+50,730,20,230,'#6a4a2a')}
  s+=pq(MOM,{x:200,y:900,s:1.5,t,mouth:'smile',bob:.3})+pq(DAD,{x:520,y:900,s:1.5,t,mouth:'smile',bob:.3,flip:-1})+RC(-20,-20,W+40,H+40,'rgba(70,70,86,.8)');
  return s+TX(360,250,70,'OS PAIS... FORAM',APC,{sw:8,sc:'#000',op:.0})+TX(360,300,70,'SÓ AS CADEIRAS',GOLD,{sw:9,sc:'#000'})}
function voices(t){let s=bgG('#10132c','amberGlow',.3)+n80(t,{x:360,y:1280,s:2.4,mouth:'sad',brow:-1,eyes:'open',lx:Math.sin(t*2)});
  for(let i=0;i<5;i++){const q=mod(t*.7+i*.2,1);s+=PA(`M${130-i*5},${520-q*60} q40,-30 80,0 q40,30 80,0`,'none',{sw:8,sc:APC,op:(1-q)*.5})}
  return s+TX(360,230,100,'...','#fff',{sw:9,sc:'#000',op:.5+.5*Math.sin(t*3)})}
function allSkipped(t){let s=bgG('#1a1030','amberGlow',.4)+remoteObj(360,640,1.8,Math.sin(t*3)*3,1);return s+TX(360,250,110,'TUDO',GOLD,{sw:12,sc:'#000',tf:`rotate(-4 360 250)`})+TX(360,1040,70,'PULADO',APR,{sw:9,sc:'#fff'})}
function garageDoor(t){const k=eIO(mp(t,0,1));let s=RC(-20,-20,W+40,H+40,'#1a1a22');
  s+=RC(60,200+(1-k)*0,600,700,'#3a3a46',{rx:10,sw:8});for(let i=0;i<7;i++)s+=LN(70,230+i*95-k*620,650,230+i*95-k*620,'#2a2a34',8,{op:230+i*95-k*620>200?1:0});
  s+=RC(60,200,600,k*700*0,'rgba(0,0,0,0)')+PA(`M${360-120-k*220},${900} L${360+120+k*220},900 L${360+300+k*300},1280 L${360-300-k*300},1280Z`,'rgba(255,255,220,.35)');
  return s+sparkDust(t,16,'#fff',3,1,25)+n80(t,{x:200,y:1270,s:1.5,back:true,tilt:4})}
function profSilhouette(t){const k=eO(mp(t,0,.8));return RC(-20,-20,W+40,H+40,'#14141c')+PA('M0,300 L720,300 L720,1280 L0,1280Z','rgba(255,255,220,.0)')+CI(360,700,420,'rgba(255,255,220,.35)',{op:k})+GR(`translate(360 1270) scale(${f(2.0+k*.4)})`,PA('M-70,0 Q-70,-300 0,-330 Q70,-300 70,0Z','#000')+CI(0,-290,58,'#000'))+EL(340,640,16,8,'#fff',{op:.0})+TX(360,230,80,'ELE?',GOLD,{sw:9,sc:'#000'})}
function flaskProf(t){let s=garage(t,{dim:.3});const sh=Math.sin(t*5)*4;
  s+=pf(t,{y:1310,s:2.5,mouth:'flat',brow:.6});s+=GR(`translate(${f(520+sh)} 880) rotate(${f(-10+sh)})`,PA('M-26,-120 L26,-120 L26,-50 L80,80 Q90,120 40,120 L-40,120 Q-90,120 -80,80 L-26,-50Z','rgba(125,255,74,.55)',{sw:7})+RC(-30,-140,60,24,'#bbb',{rx:6,sw:5})+CI(0,60,30,'url(#sunGlow)',{op:.5}));
  return s+TX(360,230,52,'JALECO E FRASCO',GRN2,{sw:9,sc:'#000'})}
function quoteBig(t,l1,l2,col=GOLD){let s=bgG('#150f26','amberGlow',.4)+sparkDust(t,20,col,5,1,40);const k=eB(mp(t,0,.35));
  return s+GR(`translate(360 560) scale(${f(.5+.5*k)}) rotate(-2)`,TX(0,0,62,l1,'#fff',{sw:10,sc:'#000'})+TX(0,100,62,l2,col,{sw:10,sc:'#000'}))+pf(t,{x:360,y:1320,s:1.5,mouth:'flat',brow:.4})}
function handButton(t){let s=garage(t,{dim:.3});const k=eIO(mp(t,0,.7));
  s+=pf(t,{x:200,y:1290,s:2.0,mouth:'smirk',aR:-80,flip:1})+n80(t,{x:560,y:1300,s:1.7,mouth:'sad',brow:-.6,flip:-1})+GR(`translate(${f(lerp(260,430,k))} 840)`,CI(0,0,80,'rgba(125,255,74,.6)',{op:.7})+CI(0,0,48,'#33d17a',{sw:7,sc:'#fff'})+PA('M-22,0 L8,-20 L8,20Z','#fff'));
  return s+TX(360,230,76,'BOTÃO NOVO',GRN2,{sw:9,sc:'#000'})}
function voltarBig(t){let s=bgG('#0a2a1a','sunGlow',.4)+sparkDust(t,22,'#7dff4a',4,-1,60);
  return s+GR(`translate(360 560) scale(${f(eB(mp(t,0,.3))*(1+.04*Math.sin(t*9)))})`,CI(0,0,230,'#33d17a',{sw:12,sc:'#fff'})+PA('M60,-80 L-60,0 L60,80Z','#fff')+PA('M-30,-80 L-150,0 L-30,80Z','#fff'))+TX(360,900,100,'VOLTAR',GRN2,{sw:12,sc:'#000',tf:`rotate(-3 360 980)`})}
function onceOnly(t){let s=bgG('#14050a','redGlow',.4);return s+TX(360,640,420,'1x',GOLD,{sw:18,sc:'#000',tf:`scale(${f(eB(mp(t,0,.3))*(1+.04*Math.sin(t*8)))})`})+TX(360,880,70,'SÓ UMA VEZ',RD,{sw:9,sc:'#fff'})}
function rewind(t){let s=apBG('#0a0818');for(let i=0;i<14;i++){const y=mod(i*120-t*1800,H+200)-100;s+=RC(0,y,W,16,'#7dff4a',{op:.3})}
  const p=mp(t,.3,.9);s+=PA(`M${420+p*40},500 L${200-p*40},640 L${420+p*40},780Z`,'#fff',{op:.9})+PA(`M${600+p*40},500 L${380-p*40},640 L${600+p*40},780Z`,'#fff',{op:.9});return s+TX(360,330,110,'APERTEI',APC,{sw:11,sc:'#000'})+(t>.35?RC(-20,-20,W+40,H+40,`rgba(255,255,255,${f(Math.min(1,(t-.35)*2))})`):'')}
function wakeClass(t){return classroom(t,{board:'x²+y=?',dim:0})+nt(t,{x:360,y:1250,s:2.0,mouth:'sad',eyes:'open',brow:-.8,front:tears(t,1.2),tilt:Math.sin(t*3)*3})+TX(360,240,44,'AULA DE MATEMÁTICA',APC,{sw:8,sc:'#000'})}
function homework(t){let s=classroom(t,{board:'2+2=4',dim:0})+RC(120,860,480,60,'#b07a3a',{rx:8,sw:6})+RC(190,820,340,56,'#fffdf0',{rx:6,sw:4})+LN(220,845,220+Math.min(260,t*200),845,'#222',5);
  return s+nt(t,{x:360,y:1300,s:2.0,mouth:'grin',eyes:'happy',brow:-.2,front:tears(t,.5),aR:-50,cheek:true})+sparkDust(t,12,GOLD,4,1,30)+TX(360,240,52,'COM UM SORRISO',GOLD,{sw:9,sc:'#000'})}
function backRick(t){let s=classroom(t,{dim:.05});s+=pf(t,{x:560,y:1260,s:1.3,mouth:'smirk',brow:.8,flip:-1})+nt(t,{x:180,y:1260,s:1.2,mouth:'grin',eyes:'happy'});return s+bubG(t,'RRRP...',330,80,{bg:'#e6ffe0',col:'#2a7a2a'})}
function nojo(t){return garage(t,{dim:.25})+pf(t,{y:1300,s:2.2,mouth:'grit',brow:.6,eyes:'open',tilt:Math.sin(t*4)*3})+bubG(t,'QUE NOJO DE|GENTE EMOTIVA',330,54,{bg:'#e6ffe0',col:'#2a7a2a'})+TX(360,860,60,'*RRRP*',GRN2,{sw:8,sc:'#000',op:.8})}
function bigQ(t,txt,col){return bigWord(t,txt,col,'#10132c',140)}
function goldButton(t){let s=bgG('#2a1a30','sunGlow',.6)+sparkDust(t,30,GOLD,6,1,70);
  for(let i=0;i<10;i++){const a=i*.628+t;s+=LN(360+Math.cos(a)*200,640+Math.sin(a)*200,360+Math.cos(a)*520,640+Math.sin(a)*520,'rgba(255,210,58,.4)',12)}
  return s+GR(`translate(360 640) scale(${f(eB(mp(t,0,.3))*(1+.05*Math.sin(t*7)))})`,CI(0,0,190,GOLD,{sw:12,sc:'#fff'})+TX(0,-20,56,'MELHOR','#5a3a10')+TX(0,50,56,'DIA','#5a3a10'))+TX(360,230,80,'PARTE 2',APC,{sw:9,sc:'#000'})}
