// ===== App que previa 10 segundos =====
const BRO=CH.tuca;
const kd2=(t,o={})=>pq(NAR,Object.assign({x:360,y:1130,s:1.9,t,bob:.5,shadow:false},o));
const APR='#ff2e3e',APC='#4ad2ff';
function phoneBody(x,y,sc,rot,inner,o={}){return GR(`translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})`,CI(0,0,380,o.glow||'url(#cyanGlow)',{op:.5})+RC(-170,-310,340,620,'#14141c',{rx:44,sw:10,sc:'#4a4a5a'})+`<clipPath id="phs"><rect x="-150" y="-290" width="300" height="580" rx="30"/></clipPath><g clip-path="url(#phs)">${RC(-150,-290,300,580,o.bg||'#05050c')}${inner}</g>`+RC(-40,-300,80,14,'#05050c',{rx:7}))}
const apBG=(c='#0a0818')=>RC(-20,-20,W+40,H+40,c);
function scrText(t,txt,col=APC,o={}){const n=Math.floor(clamp(t/(o.sp||1.0))*txt.length),lines=txt.slice(0,n).split('|');
  return lines.map((l,i)=>TX(0,-60+i*50-(lines.length-1)*20,o.size||40,l,col)).join('')+(Math.sin(t*10)>0?RC(-4,200,8,40,col):'')}
function scrCount(t,from,txt,col=APC){const n=Math.max(0,from-Math.floor(t)),fr=t%1;
  return TX(0,-130,34,txt,col)+CI(0,70,130,'none',{sw:12,sc:col,op:.4})+TX(0,120,190,String(n),col,{op:.6+.4*(1-fr)})+RC(-110,230,220*(1-clamp(t/from)),14,col,{rx:7,op:.9})}
function scrBtn(t){const p=1+.08*Math.sin(t*8);return CI(0,0,120*p,'url(#cyanGlow)',{op:.8})+CI(0,0,86*p,APC,{sw:8,sc:'#fff'})+PA('M-22,-34 L40,0 L-22,34Z','#06293a')+TX(0,200,22,'PREVER 10 SEGUNDOS','#fff',{op:.8})}
function scrDown(t){const k=clamp(t/1.2);return RC(-60,-130,120,120,'#000',{rx:28,sw:6,sc:'#fff'})+TX(0,-40,100,'?','#fff')+RC(-100,40,200,18,'#222',{rx:9})+RC(-100,40,200*k,18,APC,{rx:9})+TX(0,120,30,k<1?'BAIXANDO...':'INSTALADO','#fff')}
function phoneShot(t,scr,o={}){return apBG(o.bg||'#0a0a1c')+CI(360,640,520,o.g||'url(#cyanGlow)',{op:.35})+phoneBody(360+Math.sin(t*2)*8,640,o.sc||1.6,-6+Math.sin(t*1.5)*3,scr(t),o)+sparkDust(t,18,o.c||'#4ad2ff',4,1,40)}
function finger(x,y,rot=-15){return GR(`translate(${f(x)} ${f(y)}) rotate(${rot})`,PA('M0,0 L0,-160 Q0,-190 26,-190 Q50,-190 50,-160 L50,-100 L130,-80 Q160,-70 150,-30 L130,60 Q120,120 60,120 L-20,120Z','#f3c4a0',{sw:6}))}
function tapShot(t){const k=eO(mp(t,0,.4)),rip=mp(t,.4,1);let s=phoneShot(t,tt=>scrBtn(tt+3));
  s+=finger(lerp(560,380,k),lerp(1150,860,k)+(t>.4?10:0));if(rip>0)s+=CI(380,860,40+rip*240,'none',{sw:10,sc:'#fff',op:1-rip});return s}
function brotherDoor(t){let s=room(t,{dim:.05});const k=eIO(mp(t,0,.5));
  s+=RC(470,300,200,580,'#6a4a2a',{rx:10,sw:7})+PA(`M470,300 L${f(470+160*k)},330 L${f(470+160*k)},850 L470,880Z`,'#8a5a30',{sw:6})+(k>.2?RC(480,310,170,560,'rgba(255,230,170,.2)'):'');
  const bx=lerp(560,300,eO(mp(t,.2,1.2)));
  return s+pq(BRO,{x:bx,y:1150,s:1.8,t,walk:t*12,legs:true,mouth:'grin',bob:.4,shadow:true,flip:-1})+kd2(t,{x:130,y:1190,s:1.3,mouth:'o',brow:-.6})}
function brotherAsk(t){let s=room(t,{dim:.05});
  s+=GR(`translate(360 300) scale(${f(eB(mp(t,.1,.4)))})`,PA('M-260,-120 Q-260,-190 -190,-190 L190,-190 Q260,-190 260,-120 L260,60 Q260,130 190,130 L-30,130 L-110,210 L-100,130 L-190,130 Q-260,130 -260,60Z','#fff',{sw:8})+TX(0,-10,54,'ME EMPRESTA','#222')+TX(0,56,54,'O CARREGADOR?','#222'));
  return s+pq(BRO,{x:360,y:1230,s:2.0,t,mouth:'open',bob:.5,brow:.3})}
function shrug(t){return room(t,{dim:.1})+kd2(t,{x:360,y:1200,s:2.0,mouth:'smirk',brow:-.3,aL:-50,aR:50,tilt:Math.sin(t*4)*4,lift:Math.abs(Math.sin(t*5))*10})+TX(360,300,200,'?',GOLD,{sw:12,sc:'#000',tf:`rotate(${f(Math.sin(t*5)*8)} 360 300)`})}
function glassFall(t){let s=room(t,{dim:.05})+RC(120,820,480,40,'#8a5a30',{rx:8})+RC(160,860,40,260,'#6a4a30')+RC(520,860,40,260,'#6a4a30');
  const k=mp(t,.15,.7),y=lerp(760,1100,eI(k));
  if(k<1)s+=GR(`translate(${f(300+k*30)} ${f(y)}) rotate(${f(k*80)})`,PA('M-34,-90 L34,-90 L26,0 L-26,0Z','rgba(191,230,255,.8)',{sw:6})+PA('M-30,-50 L30,-50 L26,0 L-26,0Z','#4ad2ff',{op:.7}));
  else{for(let i=0;i<10;i++){const a=-Math.PI+i*.35,d=(k-1+mp(t,.7,1.2))*(120+i*14);s+=PA(`M${f(340+Math.cos(a)*d)},${f(1110-Math.abs(Math.sin(a))*d*.8)} l14,-8 l-4,16z`,'#bfe6ff')}
    s+=EL(340,1115,90*Math.min(1,mp(t,.7,1)),16,'#4ad2ff',{op:.6})+TX(360,450,120,'SPLASH!',APC,{sw:10,sc:'#fff',tf:`rotate(-6 360 450)`})}
  return s+kd2(t,{x:520,y:1230,s:1.5,mouth:'o',brow:-.8,aR:-90})}
function calFlip(t){let s=apBG('#14102a');const d=Math.min(7,1+Math.floor(t*4.5));
  for(let i=0;i<7;i++){const q=eB(mp(t,i*.22,i*.22+.3));s+=GR(`translate(${130+(i%3)*230} ${300+Math.floor(i/3)*300}) scale(${f(q)}) rotate(${(i%3-1)*4})`,RC(-100,-110,200,220,'#fffdf0',{rx:14,sw:6,sc:'#8a8a70'})+RC(-100,-110,200,60,APR,{rx:14,sw:6})+TX(0,-65,36,'DIA','#fff')+TX(0,60,110,String(i+1),'#1a1a30')+(i<d-1?TX(60,-10,70,'✔','#33d17a'):''))}
  return s+TX(360,930,80,'1 SEMANA',GOLD,{sw:9,sc:'#000'})}
function gameWin(t){let s=apBG('#1a1040')+CI(360,600,500,'url(#sunGlow)',{op:.45});
  s+=GR(`translate(360 600) scale(${f(eB(mp(t,0,.4))*(1+.04*Math.sin(t*10)))})`,PA('M-130,-170 L130,-170 L110,10 Q80,90 0,100 Q-80,90 -110,10Z',GOLD,{sw:10})+PA('M-130,-140 Q-210,-140 -190,-60 Q-170,0 -110,0','none',{sw:14,sc:GOLD})+PA('M130,-140 Q210,-140 190,-60 Q170,0 110,0','none',{sw:14,sc:GOLD})+RC(-30,100,60,70,GOLD,{sw:8})+RC(-90,170,180,40,'#c09a20',{rx:10,sw:8})+TX(0,-40,70,'WIN','#5a3a10'));
  for(let i=0;i<30;i++){const r=RND(i+3),x=r()*W,y=mod(r()*H+t*(200+r()*200),H);s+=RC(x,y,14,8,['#ff2e3e','#ffd23a','#4ad2ff','#33d17a'][i%4],{op:.9})}
  return s+TX(360,230,110,'VITÓRIA!',GOLD,{sw:12,sc:'#000'})+kd2(t,{x:360,y:1250,s:1.5,mouth:'grin',eyes:'happy',aL:-140,aR:140})}
function dodge(t){let s=room(t,{dim:.05});const k=eIO(mp(t,.1,.7));
  s+=pq(DAD,{x:200,y:1230,s:2.0,t,mouth:'grit',brow:1.2,aR:-70-k*10,bob:.3})+TX(220,280,120,'!!!',RD,{sw:12,sc:'#fff',tf:`rotate(${f(Math.sin(t*20)*5)} 220 280)`});
  s+=kd2(t,{x:lerp(480,640,k),y:1230,s:1.6,mouth:'grin',tilt:-12*k,cheek:true,walk:t*14,legs:true});
  return s+(k>.1&&k<.9?TX(540,780,60,'SWOOSH!',APC,{sw:8,sc:'#000'}):'')}
function examApp(t,help){let s=apBG('#1a3a2a')+CI(360,600,520,'rgba(51,209,122,.25)');
  s+=GR(`translate(360 520) rotate(${f(-4+Math.sin(t*3)*2)})`,RC(-230,-340,460,640,'#fffdf0',{rx:12,sw:6,sc:'#8a8a70'})+[0,1,2,3,4,5].map(i=>LN(-180,-250+i*60,i%3===2?60:170,-250+i*60,'#9aa0c0',6)).join('')+GR(`translate(110 160) rotate(-14) scale(${f(.3+.7*eB(mp(t,.2,.6)))})`,CI(0,0,110,'none',{sw:14,sc:'#33d17a'})+TX(0,36,100,'10','#33d17a')));
  if(help)s+=GR(`translate(360 ${f(lerp(1400,960,eO(mp(t,0,.4))))})`,RC(-180,-90,360,180,'#14141c',{rx:30,sw:6,sc:APC})+TX(0,-20,30,'RESPOSTA:',APC)+TX(0,50,80,'B',APC));
  return s}
function invinc(t){let s=apBG('#1a1230')+CI(360,640,520,'url(#sunGlow)',{op:.5+.2*Math.sin(t*8)})+sparkDust(t,30,GOLD,4,1,90);
  for(let i=0;i<12;i++){const a=i*Math.PI/6+t*1.5;s+=LN(360+Math.cos(a)*300,640+Math.sin(a)*300,360+Math.cos(a)*600,640+Math.sin(a)*600,'rgba(255,210,58,.4)',14)}
  return s+kd2(t,{x:360,y:1230,s:2.1,mouth:'smirk',brow:.9,aL:-110,aR:110,eyes:'happy',lift:Math.abs(Math.sin(t*6))*14})+TX(360,230,84,'INVENCÍVEL',GOLD,{sw:11,sc:'#000',tf:`rotate(-4 360 230)`})}
function nightRoom(t,o={}){let s=RC(-20,-20,W+40,H+40,'#0a0e24')+RC(-20,930,W+40,400,'#1a1a30');
  s+=RC(420,200,220,300,'#101a3a',{rx:10,sw:7,sc:'#2a3a6a'})+CI(540,300,50,'#e8eeff')+CI(515,285,50,'#101a3a')+LN(530,200,530,500,'#2a3a6a',6);
  s+=RC(40,720,640,260,'#3a3a6a',{rx:20,sw:8})+RC(40,680,160,120,'#e8e8f0',{rx:30,sw:6});
  if(o.lie)s+=kd2(t,{x:240,y:880,s:1.2,mouth:o.mouth||'flat',brow:o.brow||.4,tilt:-80,bob:.2})+RC(220,800,440,190,'#5a5aa0',{rx:30,sw:8});
  if(o.glow)s+=CI(300,780,260,'url(#cyanGlow)',{op:o.glow})+RC(150,760,120,80,'rgba(74,210,255,.5)',{rx:10,sw:4,sc:APC});
  return s+(o.door?RC(500,520,160,430,'#2a1a10',{rx:8,sw:6,sc:'#4a3a2a'}):'')}
function stillShot(t){return nightRoom(t,{lie:true,glow:.4,mouth:'flat',brow:.6,door:true})+RC(-20,-20,W+40,H+40,'rgba(60,60,80,.25)')+TX(360,300,100,'NÃO VOU.','#fff',{sw:9,sc:'#000',op:.85})}
function clockBig(t){let s=apBG('#0a0818')+CI(360,640,520,'url(#redGlow)',{op:.3});
  s+=CI(360,640,300,'#fffdf0',{sw:14,sc:'#8a8a70'});for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=LN(360+Math.sin(a)*250,640-Math.cos(a)*250,360+Math.sin(a)*280,640-Math.cos(a)*280,OUT,10)}
  const a=Math.floor(t*1)*Math.PI/6*2+(t%1<.1?Math.sin(t%1*30)*.05:0);
  s+=LN(360,640,360+Math.sin(a)*220,640-Math.cos(a)*220,APR,12)+LN(360,640,360+Math.sin(a/12)*140,640-Math.cos(a/12)*140,OUT,16)+CI(360,640,18,OUT);
  return s+TX(360,250,100,'TIC TAC',APR,{sw:10,sc:'#000'})}
function countNothing(t){const n=Math.max(0,10-Math.floor(t*1.2));let s=apBG('#0a0a14')+CI(360,640,500,'url(#redGlow)',{op:.3});
  s+=TX(360,720,420,String(n),APR,{sw:16,sc:'#000',op:.85})+TX(360,300,70,'10 SEGUNDOS',APC,{sw:8,sc:'#000'});
  return s+(n===0?TX(360,980,90,'NADA.','#fff',{sw:9,sc:'#000'}):'')}
function relief(t){return nightRoom(t,{lie:true,mouth:'smile',brow:-.2,door:true})+RC(-20,-20,W+40,H+40,'rgba(10,10,40,.2)')+sparkDust(t,10,'#fff',3,-1,20)}
function glitchPhone(t){let s=phoneShot(t,tt=>scrText(tt+9,'...',APC),{});
  const r=RND(Math.floor(t*20)+9);for(let i=0;i<6;i++){const y=r()*H;s+=RC(0,y,W,10+r()*30,i%2?'rgba(255,46,62,.35)':'rgba(74,210,255,.35)')}
  return s}
function redPhone(t,txt){return phoneShot(t,tt=>scrText(tt,txt,APR,{sp:1.6,size:34}),{bg:'#14050a',g:'url(#redGlow)',c:'#ff2e3e',glow:'url(#redGlow)'})}
function puppetStrings(x,y,s,lift,t,mode){let st='';const pts=[[x,y-364*s-lift,0],[x-110*s,y-120*s-lift,1],[x+110*s,y-120*s-lift,1],[x-25*s,y-8*s-lift,2],[x+25*s,y-8*s-lift,2]];
  pts.forEach(([px,py],i)=>{const sx=x+(i-2)*60+Math.sin(t*3+i)*8;st+=LN(sx,-20,px,py,'rgba(255,255,255,.75)',3)+CI(px,py,6,APC)});return st}
function puppet(t,mode){const k=mode==='rise'?eIO(mp(t,0,1.4)):mode==='fight'?.6:1;let lift=k*70;
  const s=1.9,x=360,y=1200;let sh=mode==='fight'?Math.sin(t*40)*6:0;
  return RC(-20,-20,W+40,H+40,'#0a0e24')+CI(360,640,520,'url(#cyanGlow)',{op:.25})+puppetStrings(x+sh,y,s,lift,t,mode)+kd2(t,{x:x+sh,y:y-lift,s,mouth:mode==='fight'?'grit':'o',brow:-1,legs:true,aL:-30-k*40,aR:30+k*40,lx:0,ly:0,tilt:mode==='fight'?Math.sin(t*30)*5:0,front:tears(t,.7)})}
function doorKnob(t){let s=apBG('#1a1020')+RC(120,100,480,1100,'#6a4a2a',{rx:16,sw:9})+RC(160,140,400,1020,'#8a5a30',{rx:10})+CI(480,700,40,GOLD,{sw:8})+RC(470,690,10,10,'#fff',{op:.3});
  const k=eIO(mp(t,0,.8));
  s+=PA(`M${f(lerp(300,470,k))},${f(lerp(1250,700,k))} l-60,-20 l-10,-60 l50,-30 l30,40z`,'#f3c4a0',{sw:6})+LN(lerp(300,470,k),lerp(1250,700,k),lerp(300,470,k)-60,0,'rgba(255,255,255,.8)',3)+LN(lerp(300,470,k)-40,lerp(1250,700,k),lerp(300,470,k)-220,0,'rgba(255,255,255,.8)',3);
  return s+TX(360,150,90,'NÃO...',APR,{sw:9,sc:'#000',op:.9})+RC(-20,-20,W+40,H+40,'rgba(0,0,30,.2)')}
function faceStr(t){return RC(-20,-20,W+40,H+40,'#0a0e24')+CI(360,600,500,'url(#redGlow)',{op:.3})+[0,1,2].map(i=>LN(200+i*160,-20,300+i*60,400,'rgba(255,255,255,.7)',4)).join('')+kd2(t,{x:360+Math.sin(t*40)*5,y:1260,s:2.5,mouth:'grit',brow:-1.2,eyes:'open',front:tears(t,.9)})}
function realize(t){return apBG('#10132c')+CI(360,620,500,'url(#amberGlow)',{op:.4})+kd2(t,{x:360,y:1250,s:2.4,mouth:'o',brow:-1,eyes:'open',lx:Math.sin(t*2)*.5})+TX(560,380,200,'!',GOLD,{sw:12,sc:'#000',tf:`rotate(10 560 380)`})}
function neverX(t){let s=phoneShot(t,tt=>TX(0,-80,44,'PREVISÃO',APC)+TX(0,0,44,'DO FUTURO',APC)+RC(-110,60,220,60,'#222',{rx:16}));
  const k=mp(t,.3,.7);return s+LN(240,420,lerp(240,480,k),860,APR,26,{op:k>0?1:0})+LN(480,420,lerp(480,240,k),860,APR,26,{op:k>0?1:0})}
function writes(t){let s=phoneShot(t,tt=>scrText(tt,'VOCÊ VAI|ABRIR A|PORTA',APR,{sp:1.2,size:44}),{bg:'#14050a',g:'url(#redGlow)'});
  return s+kd2(t,{x:130,y:1240,s:.9,back:true,legs:true,aL:-40,aR:40})}
function hallPhone(t,txt){const k=eIO(mp(t,0,1));let s=RC(-20,-20,W+40,H+40,'#05040c')+PA('M0,0 L260,330 L460,330 L720,0Z','#14101e')+PA('M0,1280 L260,860 L460,860 L720,1280Z','#1a1420')+PA('M0,0 L260,330 L260,860 L0,1280Z','#100c1a')+PA('M720,0 L460,330 L460,860 L720,1280Z','#100c1a');
  s+=CI(360,600,200,'rgba(255,255,255,.04)')
  if(txt)s+=TX(360,450,80,txt,APR,{sw:9,sc:'#000',op:.5+.5*Math.sin(t*10)});
  s+=GR(`translate(360 ${f(lerp(1400,1000,k))}) rotate(-6)`,CI(0,-80,300,'url(#cyanGlow)',{op:.4})+RC(-150,-290,300,580,'#14141c',{rx:34,sw:8,sc:'#4a4a5a'})+RC(-136,-276,272,552,txt?'#2a0508':'#0a1a2a')+(txt?TX(0,0,44,'OLHE',APR)+TX(0,60,44,'PARA TRÁS',APR):TX(0,0,38,'...',APC)));
  return s}
function hallDoor(t){const k=eIO(mp(t,0,1));let s=RC(-20,-20,W+40,H+40,'#08060f')+PA(`M${360-60-k*140},300 L${360+60+k*140},300 L${360+120+k*240},1280 L${360-120-k*240},1280Z`,'rgba(255,230,170,.2)');
  s+=GR(`translate(360 ${f(lerp(1250,1050,k))}) scale(${f(1.5)})`,PA('M-60,0 Q-60,-300 0,-340 Q60,-300 60,0Z','#000')+CI(0,-290,55,'#000'))
  return s+sparkDust(t,14,'#ffe9b0',3,1,20)}
function shadowType(t){let s=RC(-20,-20,W+40,H+40,'#05040c')+CI(360,540,420,'url(#redGlow)',{op:.35});
  s+=GR(`translate(360 1160) scale(2.3)`,PA('M-70,0 Q-70,-300 0,-330 Q70,-300 70,0Z','#000')+CI(0,-290,58,'#000'))+EL(330,590,22,10,APR)+EL(390,590,22,10,APR)+CI(330,590,70,'url(#redGlow)',{op:.6});
  s+=GR(`translate(360 1000) rotate(${f(Math.sin(t*20)*2)})`,RC(-150,-40,300,170,'#14141c',{rx:20,sw:6,sc:APC})+RC(-130,-20,260,130,'#0a1a2a')+[0,1,2,3].map(i=>RC(-110+i*60,(i%2)*20-5,40,10,APC,{op:Math.sin(t*14+i)>0?1:.3})).join(''));
  return s+TX(360,230,90,'QUEM?',APR,{sw:10,sc:'#000',op:.8})+(Math.sin(t*25)>.9?RC(0,0,W,H,'rgba(255,255,255,.1)'):'')}
function scaredQ(t){return apBG('#10132c')+CI(360,620,500,'url(#amberGlow)',{op:.35})+kd2(t,{x:360,y:1250,s:2.4,mouth:'worry',brow:-.6,lx:Math.sin(t*2),tilt:Math.sin(t*3)*3})+TX(560,420,220,'?',GOLD,{sw:12,sc:'#000',tf:`rotate(${f(Math.sin(t*5)*8)} 560 420)`})}
