// ===== Minha avó vs. o golpista =====
const VOVO={skin:SK.tan,hair:'#ecebf4',hs:'bun',gl:true,shirt:'#c9a0e0',pants:'#8a6fb0',shoe:'#e8808e',irisC:'#5a3a2a'};
const GOLP={skin:SK.light,hair:'#1a1a22',hs:'spiky',shirt:'#1a1a22',pants:'#2a2a3a',shoe:'#444',gl:true,irisC:'#ff2e3e'};
const TIO=CH.guard;
const MAE={skin:SK.tan,hair:'#8a8a9a',hs:'bun',shirt:'#7fcf8a',pants:'#5a7a6a',shoe:'#e8808e',irisC:'#3a5a3a'};
const vv=(t,o={})=>pq(VOVO,Object.assign({x:360,y:1250,s:2.0,t,bob:.5,shadow:false,mouth:'smile',brow:.2,cheek:true},o));
const gg=(t,o={})=>pq(GOLP,Object.assign({x:360,y:1250,s:2.0,t,bob:.5,shadow:false,mouth:'smirk',brow:1,cheek:false},o));
const kn=(t,o={})=>pq(NAR,Object.assign({x:360,y:1250,s:2.0,t,bob:.5,shadow:false},o));
const kit=(t,o={})=>room(t,Object.assign({wall:'#ffe9b0',floor:'#d9a066'},o));
function bubG(t,lines,y=330,size=58,o={}){const L=lines.split('|'),h=70+L.length*size*.95,k=eB(mp(t,o.d||.08,(o.d||.08)+.3));
  return GR(`translate(360 ${y}) scale(${f(k)})`,PA(`M-270,${-h/2} Q-270,${-h/2-60} -200,${-h/2-60} L200,${-h/2-60} Q270,${-h/2-60} 270,${-h/2} L270,${h/2-20} Q270,${h/2+40} 200,${h/2+40} L-30,${h/2+40} L-90,${h/2+120} L-90,${h/2+40} L-200,${h/2+40} Q-270,${h/2+40} -270,${h/2-20}Z`,o.bg||'#fff',{sw:8})+L.map((l,i)=>TX(0,-h/2+30+size*.35+i*size*.95+ (o.dy||0),size,l,o.col||'#222')).join(''))}
function vovoSay(t,txt,o={}){return kit(t,{dim:.05})+vv(t,Object.assign({tilt:Math.sin(t*3)*3,eyes:o.eyes},o.v||{}))+bubG(t,txt,o.y||330,o.size||60,o.b||{})+(o.fx||'')}
function golpFrame(t,o={}){const sh=o.shake?Math.sin(t*50)*3:0;
  return RC(50,70,620,470,o.alert?'#3a0a14':'#14141c',{rx:30,sw:8,sc:o.alert?RD:'#4a4a5a'})+`<clipPath id="gfr"><rect x="60" y="80" width="600" height="450" rx="24"/></clipPath><g clip-path="url(#gfr)">`+RC(60,80,600,450,o.alert?'#2a0510':'#0f1a2a')+gg(t,{x:360+sh,y:700,s:1.7,mouth:o.mouth||'smirk',brow:o.brow==null?1:o.brow,eyes:o.eyes,front:o.front||''})+`</g>`+CI(110,130,12,RD,{op:.5+.5*Math.sin(t*8)})+TX(210,140,26,'CHAMADA',RD,{op:.9})}
function dlg(t,txt,o={}){let s=kit(t,{dim:.1})+golpFrame(t,o)+bubG(t,txt,o.y||750,o.size||56,o.b||{});
  s+=vv(t,{x:360,y:1400,s:1.5,mouth:o.vm||'smile',brow:.2,eyes:o.ve});return s+(o.fx||'')}
function hookVovo(t){let s=kit(t)+CI(360,640,520,'url(#sunGlow)',{op:.3})+sparkDust(t,16,'#fff',4,1,40);
  s+=vv(t,{x:360,y:1260,s:2.3,eyes:'happy',tilt:Math.sin(t*3)*3})+CI(360,330,150,'none',{sw:10,sc:GOLD,op:.7})+TX(360,200,64,'VOVÓ 78 ANOS',GOLD,{sw:10,sc:'#000',tf:`rotate(-3 360 200)`});
  s+=GR(`translate(${f(lerp(900,560,eO(mp(t,.3,.8))))} 560)`,PA('M-60,-90 Q-60,-150 0,-150 Q60,-150 60,-90 L70,0 L-70,0Z','#14141c',{sw:6})+EL(-20,-90,10,5,RD)+EL(20,-90,10,5,RD))+TX(560,630,44,'GOLPISTA',RD,{sw:8,sc:'#000',op:mp(t,.6,.9)});
  return s}
function devendo(t){let s=bgG('#1a1030','sunGlow',.4);
  for(let i=0;i<12;i++){const r=RND(i+3),x=r()*W,y=mod(r()*H+t*(120+r()*160),H);s+=GR(`translate(${f(x)} ${f(y)}) rotate(${f(t*100+i*30)})`,CI(0,0,26,GOLD,{sw:5,sc:'#8a6a10'})+TX(0,10,30,'$','#5a3a10'))}
  return s+TX(360,560,140,'QUEM',GOLD,{sw:12,sc:'#000'})+TX(360,720,140,'DEVIA?',RD,{sw:12,sc:'#000',tf:`rotate(${f(Math.sin(t*6)*3)} 360 720)`})}
function golpSweat(t){let s=bgG('#14141c','redGlow',.4)+gg(t,{x:360,y:1250,s:2.4,mouth:'worry',brow:-.8,eyes:'open'});
  for(let i=0;i<4;i++){const q=mod(t*1.5+i*.25,1);s+=EL(240+i*80,520+q*160,8,14,'#bfe6ff',{op:1-q})}
  return s+TX(360,230,90,'ELE DEVE!',GOLD,{sw:10,sc:'#000'})}
function phoneRing(t,o={}){let s=kit(t,{dim:.1})+RC(120,860,480,40,'#8a5a30',{rx:8});
  const sh=Math.sin(t*50)*6,rot=Math.sin(t*50)*4;
  s+=GR(`translate(${f(360+sh)} 800) rotate(${f(rot)})`,RC(-130,-40,260,80,'#c0503a',{rx:30,sw:8})+RC(-150,-60,300,40,'#a8402e',{rx:20,sw:8})+CI(0,0,36,'#f6dcc0',{sw:5}));
  for(let i=0;i<3;i++){const q=mod(t*2+i*.33,1);s+=CI(360,780,60+q*220,'none',{sw:8,sc:'#fff',op:1-q})}
  return s+TX(360,420,110,'RING!',RD,{sw:12,sc:'#fff',tf:`rotate(${f(Math.sin(t*30)*5)} 360 420)`})+vv(t,{x:130,y:1250,s:1.5,mouth:'o'})}
function viva(t){let s=kit(t,{dim:.1})+RC(120,880,480,40,'#8a5a30',{rx:8});
  s+=RC(250,780,220,100,'#14141c',{rx:20,sw:6,sc:'#4a4a5a'})+TX(360,850,44,'VIVA-VOZ',APC);
  for(let i=0;i<4;i++){const q=mod(t*2+i*.25,1);s+=PA(`M${470+q*160},${790-q*40} Q${520+q*180},830 ${470+q*160},${870+q*40}`,'none',{sw:8,sc:APC,op:1-q})}
  return s+vv(t,{x:200,y:1250,s:1.9,mouth:'grin',eyes:'happy',lx:.7,tilt:6})}
function notebook(t,o={}){let s=kit(t,{dim:.05})+sparkDust(t,12,'#fff',3,1,40);const p=1+.05*Math.sin(t*9);
  s+=GR(`translate(360 640) rotate(${f(-6+Math.sin(t*3)*3)}) scale(${f(p*(o.sc||1))})`,RC(-160,-220,320,440,'#e8404a',{rx:16,sw:9})+RC(-130,-190,260,380,'#fffdf0',{rx:8,sw:5})+[0,1,2,3,4,5].map(i=>LN(-100,-130+i*55,100,-130+i*55,'#9aa0c0',5)).join('')+TX(0,-150,48,'CADERNINHO','#c0303a')+RC(-170,-220,24,440,'#a02a34',{rx:8}));
  if(o.x){const k=mp(o.t0||t,.1,.5);s+=LN(200,360,lerp(200,520,k),920,RD,26,{op:k>0?1:0})+LN(520,360,lerp(520,200,k),920,RD,26,{op:k>0?1:0})}
  return s}
function sideEye(t){return bgG('#2a2240','amberGlow',.3)+kn(t,{x:360,y:1250,s:2.4,mouth:'flat',brow:.3,lx:1.2,ly:.2})+TX(560,380,80,'...','#fff',{sw:8,sc:'#000',op:.7})}
function nuncaTeve(t){let s=notebook(t,{sc:.8,x:true,t0:t});return s+TX(360,230,90,'NUNCA TEVE',RD,{sw:10,sc:'#fff',tf:`rotate(-4 360 230)`})+kn(t,{x:140,y:1260,s:1.4,mouth:'worry',brow:-.4,lx:.8})}
function cardNum(t,digits,o={}){let s=bgG('#14102a','sunGlow',.35);
  s+=GR(`translate(360 640) rotate(${f(-4+Math.sin(t*3)*2)})`,RC(-310,-190,620,380,'#2a5ad8',{rx:30,sw:9,sc:'#fff'})+RC(-310,-100,620,60,'#14141c')+RC(-260,-170,100,70,GOLD,{rx:10,sw:5})+TX(0,70,58,digits,'#fff',{sw:6,sc:'#14141c'})+TX(-120,140,34,'MARLENE','#cfe0ff',{an:'start'}));
  return s+(o.title?TX(360,260,58,o.title,'#fff',{sw:9,sc:'#000'}):'')+sparkDust(t,16,'#fff',5,-1,30)}
function onesPop(t){let s=bgG('#14102a','sunGlow',.3);for(let i=0;i<4;i++){const q=eB(mp(t,i*.28,i*.28+.25));s+=GR(`translate(${130+i*153} 640) scale(${f(q)})`,RC(-60,-100,120,200,'#fffdf0',{rx:16,sw:6})+TX(0,50,170,'1','#14102a'))}
  return s+vv(t,{x:360,y:1290,s:1.4,mouth:'grin',eyes:'happy'})}
function errConf(t){let s=bgG('#14141c','redGlow',.4)+gg(t,{x:360,y:1250,s:2.2,mouth:'worry',brow:-.7,eyes:'open',lx:Math.sin(t*4)});
  const k=eB(mp(t,.15,.5));s+=GR(`translate(360 460) scale(${f(k)})`,RC(-250,-90,500,180,'#fff',{rx:16,sw:8})+RC(-250,-90,500,50,RD,{rx:16,sw:8})+TX(0,-52,32,'ERRO','#fff')+TX(0,40,40,'NÚMERO INVÁLIDO','#222'));return s+TX(560,260,150,'?',GOLD,{sw:10,sc:'#000'})}
function vovoPoint(t,txt){return kit(t,{dim:.05})+vv(t,{x:300,y:1260,s:2.1,mouth:'grin',aR:-100,eyes:'happy',tilt:-4})+TX(360,330,100,txt,GOLD,{sw:11,sc:'#000',tf:`rotate(${f(-4+Math.sin(t*8)*2)} 360 330)`})+sparkDust(t,12,'#fff',3,1,30)}
function vovoPhone(t){let s=kit(t,{dim:.05})+vv(t,{x:300,y:1260,s:2.1,mouth:'smile',aR:-95,eyes:'happy'});
  const k=eO(mp(t,0,.5));s+=GR(`translate(${f(lerp(540,590,k))} ${f(lerp(1000,820,k))}) rotate(14)`,RC(-50,-90,100,180,'#14141c',{rx:14,sw:6,sc:'#4a4a5a'})+RC(-40,-78,80,150,APC,{rx:8,op:.5}));
  return s+TX(360,250,80,'QUER FALAR',GOLD,{sw:9,sc:'#000'})+TX(360,340,80,'COM ELE?',GOLD,{sw:9,sc:'#000'})}
function passPhone(t){let s=kit(t,{dim:.05});const k=eIO(mp(t,0,.9));
  s+=vv(t,{x:130,y:1260,s:1.5,mouth:'grin',aR:-80})+pq(TIO,{x:590,y:1260,s:1.6,t,mouth:'flat',brow:.4,bob:.4,flip:-1});
  s+=GR(`translate(${f(lerp(200,520,k))} ${f(lerp(850,830,k)-Math.sin(k*Math.PI)*120)}) rotate(${f(k*360)})`,RC(-40,-70,80,140,'#14141c',{rx:14,sw:6,sc:APC}));return s+TX(360,250,70,'TIO!',GOLD,{sw:9,sc:'#000'})}
function delegado(t){let s=bgG('#0a1030','cyanGlow',.4);const f1=Math.sin(t*14)>0;
  s+=RC(-20,-20,W+40,H+40,f1?'rgba(255,40,60,.22)':'rgba(40,90,255,.22)')+pq(TIO,{x:360,y:1250,s:2.4,t,mouth:'flat',brow:.8,bob:.4});
  s+=GR(`translate(360 400) scale(${f(eB(mp(t,0,.3)))})`,PA('M0,-120 L100,-90 L90,40 Q60,110 0,140 Q-60,110 -90,40 L-100,-90Z',GOLD,{sw:9})+PA(starPath(0,0,50,22),'#fff',{sw:5}));
  return s+TX(360,640,100,'DELEGADO','#fff',{sw:11,sc:'#000',tf:`rotate(-3 360 640)`})}
function hangUp(t){let s=bgG('#14141c','redGlow',.4);const k=eIO(mp(t,0,.6));
  s+=gg(t,{x:lerp(360,-200,mp(t,.3,1)),y:1260,s:2.0,mouth:'o',brow:-1,walk:t*20,legs:true,flip:-1});s+=TX(360,540,150,'CLICK!',RD,{sw:14,sc:'#fff',tf:`rotate(-6 360 540)`});
  return s+(t>.3?TX(360,760,70,'💨','#fff'):'')}
function relief2(t){return bgG('#2a2240','amberGlow',.3)+kn(t,{x:360,y:1250,s:2.3,mouth:'smile',brow:-.2,eyes:'happy',tilt:Math.sin(t*2)*3})+TX(360,300,80,'ACABOU?',GOLD,{sw:9,sc:'#000'})}
function writeNum(t){let s=kit(t,{dim:.1})+vv(t,{x:300,y:1280,s:2.0,mouth:'smirk',brow:.9});
  s+=GR(`translate(520 880) rotate(-8)`,RC(-120,-160,240,320,'#fffdf0',{rx:10,sw:6})+TX(0,-60,40,'(11)','#222')+TX(0,0,40,'9 8 7 6','#222')+TX(0,60,40,'5 4 3 2','#222')+PA(`M${f(60+Math.sin(t*10)*14)},40 l60,-60 l16,16 l-60,60z`,GOLD,{sw:5}));
  return s+TX(360,240,80,'ANOTOU!',GOLD,{sw:10,sc:'#000'})}
function dialPad(t){let s=bgG('#10132c','cyanGlow',.35);const keys='123456789*0#'.split('');
  s+=RC(110,260,500,760,'#14141c',{rx:36,sw:8,sc:'#4a4a5a'});keys.forEach((k,i)=>{const on=Math.floor(t*8)%12===i;s+=CI(210+(i%3)*150,420+Math.floor(i/3)*150,56,on?APC:'#2a2a3a',{sw:4,sc:'#555'})+TX(210+(i%3)*150,442+Math.floor(i/3)*150,56,k,on?'#06293a':'#fff')});
  return s+TX(360,190,70,'LIGANDO...',APC,{sw:8,sc:'#000'})}
function maeAnswer(t){let s=kit(t,{dim:.1})+pq(MAE,{x:360,y:1260,s:2.2,t,mouth:'open',brow:.3,cheek:true,bob:.5})+bubG(t,'ALÔ?',350,100);
  for(let i=0;i<4;i++)s+=RC(150+i*110,520+Math.sin(i)*10,70,24,'#ff7f6e',{rx:12,sw:4,op:0});return s+TX(360,700,40,'(a mãe dele)',GOLD,{sw:6,sc:'#000'})}
function comadre(t){let s=bgG('#2a1a30','amberGlow',.45)+sparkDust(t,20,'#ff7f9a',3,1,60);
  s+=vv(t,{x:190,y:1260,s:2.0,mouth:'grin',eyes:'happy',tilt:6,aL:140})+pq(MAE,{x:530,y:1260,s:2.0,t,mouth:'grin',eyes:'happy',tilt:-6,aR:-140,cheek:true,flip:-1});
  for(let i=0;i<6;i++){const q=mod(t*.8+i*.17,1);s+=TX(120+i*95,700-q*400,70,'❤','#ff4a7a',{op:1-q})}
  return s+TX(360,250,100,'COMADRE!',GOLD,{sw:12,sc:'#000',tf:`rotate(-4 360 250)`})}
function maeProud(t,txt){return kit(t,{dim:.1})+pq(MAE,{x:360,y:1260,s:2.2,t,mouth:'grin',eyes:'happy',cheek:true,bob:.5,front:tears(t,.8)})+bubG(t,txt,340,56)+sparkDust(t,14,'#ff7f9a',4,1,40)}
function invite(t){let s=kit(t,{dim:.05});
  s+=RC(80,760,560,40,'#b07a3a',{rx:10,sw:7})+RC(140,800,40,300,'#8a5a30')+RC(540,800,40,300,'#8a5a30');
  const foods=[['#e87a4a',200],['#ffd447',360],['#7fcf8a',520]];foods.forEach(([c,x],i)=>{const bob=Math.sin(t*5+i)*6;s+=EL(x,730+bob,70,22,'#fff',{sw:5})+EL(x,710+bob,50,30,c,{sw:5});for(let j=0;j<2;j++){const q=mod(t*1.2+j*.5+i*.2,1);s+=PA(`M${x-10+j*20},${690-q*70} q10,-14 0,-28`,'none',{sw:5,sc:'#fff',op:1-q})}});
  return s+TX(360,300,100,'DOMINGO',GOLD,{sw:11,sc:'#000',tf:`rotate(-3 360 300)`})+TX(360,420,70,'ALMOÇO!','#fff',{sw:9,sc:'#000'})}
function pudim(t,big){let s=bgG('#2a1a30','amberGlow',.5)+sparkDust(t,18,'#ffe9b0',4,1,40);
  const sh=Math.sin(t*(big?30:8))*(big?5:2),sc=big?1.9:1.2;
  s+=GR(`translate(${f(360+sh)} 700) scale(${sc})`,EL(0,100,170,28,'#fff',{sw:6})+PA('M-120,100 L-90,-40 Q0,-70 90,-40 L120,100Z','#e8a030',{sw:7})+PA('M-90,-40 Q0,-90 90,-40 Q0,-10 -90,-40Z','#7a3a10',{sw:6})+CI(0,-90,16,'#ff2e3e',{sw:4}));
  return s+(big?'':TX(360,330,90,'SOBREMESA',GOLD,{sw:10,sc:'#000'}))}
function doorSun(t){let s=kit(t,{dim:.0});const k=eIO(mp(t,0,.5));
  s+=RC(470,300,200,580,'#6a4a2a',{rx:10,sw:7})+RC(-20,500,W+40,10,'rgba(0,0,0,0)');
  s+=gg(t,{x:560,y:1260,s:1.8,mouth:'worry',brow:-.6,eyes:'open',tilt:12,flip:-1,front:tears(t,.9)})+vv(t,{x:200,y:1260,s:1.8,mouth:'flat',brow:.8});
  s+=GR(`translate(${f(560)} 1000)`,EL(0,40,70,20,'#fff',{sw:4})+PA('M-50,40 L-40,-20 Q0,-40 40,-20 L50,40Z','#e8a030',{sw:5}));
  return s+TX(360,250,90,'DOMINGO',GOLD,{sw:10,sc:'#000'})}
function sweatClose(t){let s=bgG('#14141c','redGlow',.35)+gg(t,{x:360,y:1300,s:2.8,mouth:'worry',brow:-1,eyes:'open',lx:Math.sin(t*2)*.8});
  for(let i=0;i<6;i++){const q=mod(t*1.6+i*.17,1);s+=EL(220+i*55,430+q*220,9,16,'#bfe6ff',{op:1-q})}return s}
function headDown(t){return bgG('#14141c','amberGlow',.3)+gg(t,{x:360,y:1180,s:2.3,mouth:'sad',brow:-1,tilt:lerp(0,26,eO(mp(t,0,.5))),ly:1,eyes:'open'})+TX(360,250,70,'😓','#fff')}
function pointSink(t){let s=kit(t,{dim:.05});
  s+=RC(380,700,320,300,'#c8d4e0',{rx:12,sw:8})+RC(400,730,280,100,'#8aa0b8',{rx:10})+LN(540,700,540,640,'#8a8a90',16)+LN(540,640,590,640,'#8a8a90',16);
  s+=vv(t,{x:200,y:1260,s:2.1,mouth:'grit',brow:1,aR:-100,tilt:-3})+TX(540,560,100,'PIA',APC,{sw:10,sc:'#000',tf:`rotate(8 540 560)`});return s+sparkDust(t,10,'#fff',3,1,30)}
function louca(t){let s=bigWord(t,'LOUÇA!',APC,'#10132c',125);for(let i=0;i<6;i++){const q=mod(t*.9+i*.17,1);s+=CI(120+i*100,1000-q*600,14+i%3*6,'rgba(200,235,255,.5)',{sw:3,sc:'#fff'})}return s}
function stern(t){return bgG('#2a1a30','amberGlow',.4)+vv(t,{x:360,y:1300,s:2.8,mouth:'flat',brow:1.2,eyes:'open'})+(Math.sin(t*3)>.2?SPARK(220,600)+SPARK(500,610):'')+TX(360,230,56,'DEPOIS A GENTE',GOLD,{sw:9,sc:'#000'})+TX(360,320,56,'CONVERSA...',RD,{sw:9,sc:'#000'})}
const SPARK=(x,y)=>sparkle(x,y,30,'#fff',0);
function washing(t){let s=kit(t,{dim:.1})+RC(60,820,600,200,'#c8d4e0',{rx:14,sw:8})+RC(80,840,560,150,'#8ac0e8',{rx:10});
  const n=Math.floor(t*6);for(let i=0;i<Math.min(8,n+2);i++)s+=EL(500-i%4*12,800-i*18,100,16,'#fff',{sw:5});
  for(let i=0;i<10;i++){const q=mod(t*1.5+i*.1,1);s+=CI(100+i*55+Math.sin(i)*20,830-q*220,10+i%3*6,'rgba(255,255,255,.7)',{sw:3,sc:'#8ac0e8'})}
  s+=gg(t,{x:200,y:1260,s:2.1,mouth:'sad',brow:-.6,aL:-30,aR:-60,lx:.6,front:tears(t,.6)});return s+TX(360,250,80,'LAVANDO...',APC,{sw:9,sc:'#000'})}
function pots(t){let s=kit(t,{dim:.1});
  for(let i=0;i<4;i++){const y=1000-i*110,w=240-i*16,sw=Math.sin(t*6+i)*3;s+=GR(`translate(${f(360+sw)} ${y})`,RC(-w/2,-70,w,100,['#9aa0b0','#7a8090','#aab0c0','#8a90a0'][i],{rx:14,sw:7})+RC(-w/2-34,-50,40,16,'#555',{rx:6})+RC(w/2-6,-50,40,16,'#555',{rx:6}))}
  return s+gg(t,{x:130,y:1280,s:1.4,mouth:'worry',brow:-.6,eyes:'open'})+TX(360,250,66,'ATÉ AS PANELAS',GOLD,{sw:10,sc:'#000',tf:`rotate(-3 360 250)`})}
function leaving(t,txt){return kit(t,{dim:.1})+RC(450,300,220,580,'#6a4a2a',{rx:10,sw:7})+gg(t,{x:260,y:1270,s:2.0,mouth:'worry',brow:-.4,eyes:'open'})+vv(t,{x:560,y:1270,s:1.6,mouth:'smile',flip:-1,brow:.3})+(txt?bubG(t,txt,330,48):'')}
function openBook(t){let s=bgG('#2a1a30','amberGlow',.5);const k=eIO(mp(t,0,.6));
  s+=GR(`translate(360 700)`,PA(`M0,-230 L${-300*k},-210 L${-300*k},230 L0,250Z`,'#fffdf0',{sw:8})+PA(`M0,-230 L${300*k},-210 L${300*k},230 L0,250Z`,'#fffdf0',{sw:8})+RC(-320,-240,640*(1-k)+0,20,'rgba(0,0,0,0)'));
  if(k>.9)for(let i=0;i<6;i++)s+=LN(-250,-140+i*70,-40,-140+i*70,'#9aa0c0',6)+LN(40,-140+i*70,250,-140+i*70,'#9aa0c0',6);
  return s+sparkDust(t,22,'#ffe9b0',5,1,50)+(k>.9?'':'')+vv(t,{x:360,y:1320,s:1.4,mouth:'smirk',brow:.9})}
function listScroll(t,speed=1){const names=['MARCOS|PUDIM','JOÃO|LASANHA','PEDRO|ESTROGONOFE','LUCAS|BOLO','RAFAEL|FEIJOADA','DIEGO|PUDIM','BRUNO|FRANGO','TIAGO|PAVÊ','CAIO|COXINHA','ANDRÉ|QUIBE','FELIPE|MOUSSE','???|???'];
  let s=bgG('#fffdf0','sunGlow',.0);const off=(t*speed*420)%0;
  s+=RC(-20,-20,W+40,H+40,'#fffdf0');for(let i=0;i<12;i++){const y=140+i*84;const k=eB(mp(t*speed,i*.18,i*.18+.2)),[n,d]=names[i].split('|');
    s+=GR(`translate(0 ${y})`,LN(40,40,680,40,'#9aa0c0',3)+TX(60,10,40,(i+1)+'.','#c0303a',{an:'start',op:k})+TX(120,10,40,n,'#14102a',{an:'start',op:k})+TX(680,10,32,d,'#c07a30',{an:'end',op:k}))}
  return s+TX(360,80,56,'LISTA DOS GOLPISTAS','#c0303a')}
function twelve(t){let s=bgG('#1a0a14','redGlow',.6);const p=1+.1*Math.sin(t*10);
  s+=TX(360,700,520,'12',RD,{sw:20,sc:'#fff',tf:`scale(${f(p)})`,op:.95})+gg(t,{x:130,y:1280,s:1.4,mouth:'o',brow:-1,eyes:'open'});return s+TX(360,260,80,'NÚMERO',GOLD,{sw:10,sc:'#000'})}
function ringAgain(t){return phoneRing(t)+TX(360,200,70,'DE NOVO?',GOLD,{sw:9,sc:'#000'})}
function glint(t){return bgG('#2a1a30','amberGlow',.45)+vv(t,{x:360,y:1300,s:2.8,mouth:'smirk',brow:1.0,eyes:'open'})+SPARK(230,610)+SPARK(490,620)}
function markShot(t){let s=bgG('#0b0e22','cyanGlow',.4);const n=['@MÃE','@TIA ZEZÉ','@VOVÓ','@PRIMA','@TIO'];
  s+=GR(`translate(360 280) scale(${f(eB(mp(t,0,.3)))})`,RC(-250,-90,500,180,'#4a8aff',{rx:50,sw:8,sc:'#fff'})+TX(0,20,50,'MARCA AQUELE',' #fff'.trim()))
  n.forEach((x,i)=>{const q=eB(mp(t,.4+i*.25,.7+i*.25));s+=GR(`translate(${i%2?470:250} ${540+i*120}) scale(${f(q)})`,RC(-170,-44,340,88,'#fff',{rx:44,sw:5,sc:'#4a8aff'})+CI(-120,0,28,['#ff7f6e','#ffd447','#7fcf8a','#c08be0','#f59ac0'][i],{sw:4})+TX(20,14,38,x,'#14102a'))});return s}
function parte2(t){let s=bgG('#0a0710','redGlow',.4)+sparkDust(t,16,'#fff',4,1,40);
  return s+TX(360,420,150,'PARTE 2',GOLD,{sw:14,sc:'#000',tf:`rotate(${f(-4+Math.sin(t*4)*2)} 360 420)`})+TX(360,640,300,'#13',RD,{sw:16,sc:'#fff',tf:`scale(${f(1+.05*Math.sin(t*9))})`})}
function lastRing(t){return phoneRing(t)+TX(360,640,0,'','#fff')+TX(360,1000,200,'13',RD,{sw:14,sc:'#fff',op:.9})}
