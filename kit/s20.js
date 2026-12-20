// ===== Na minha cidade, ninguém pode ficar triste =====
const DOC={skin:SK.light,hair:'#2a1d2e',hs:'spiky',mus:'#2a1d2e',gl:true,shirt:'#ffffff',pants:'#3a5a7a',shoe:'#333',irisC:'#2a6a8a'};
const VIZ=Object.assign({},MAE,{shirt:'#ff9ad0',hair:'#c0a0e0'});
const PREF={skin:SK.light,hair:'#8a8a9a',hs:'bald',mus:'#8a8a9a',shirt:'#2a2a5a',pants:'#1a1a3a',shoe:'#222',irisC:'#2a2a2a',gl:true};
const GLD='#ffd23a',BLU='#4ab0ff';
const kz=(t,o={})=>pq(NAR,Object.assign({x:360,y:1250,s:2.0,t,bob:.5,shadow:false},o));
const mz=(t,o={})=>pq(MOM,Object.assign({x:360,y:1250,s:2.0,t,bob:.4,shadow:false,mouth:'smile',brow:.2},o));
const cz=(i,t,o={})=>pq(crowdMember(i),Object.assign({x:360,y:1250,s:1.0,t,bob:.5,shadow:false,mouth:'grin',brow:.3,cheek:true,eyes:'happy'},o));
const pastel=(t,a='#ffe6a8',b='#ffc0d8')=>`<defs><linearGradient id="pg${a.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`+RC(-20,-20,W+40,H+40,`url(#pg${a.slice(1)})`);
function cityBg(t,o={}){let s=pastel(t,o.a||'#aee4ff',o.b||'#ffe6a8')+CI(560,200,90,'#ffe06a',{op:.9});
  const cols=['#ff9ad0','#ffd447','#7fe0a8','#9ac0ff','#ffb07a'];
  for(let i=0;i<6;i++){const x=i*125-10,h=260+((i*7)%4)*70;s+=RC(x,900-h,115,h,cols[i%5],{sw:6})+[0,1,2,3].map(j=>CI(x+30+(j%2)*52,900-h+50+Math.floor(j/2)*70,16,'#fff',{sw:3})+PA(`M${x+22+(j%2)*52},${900-h+60+Math.floor(j/2)*70} q8,10 16,0`,'none',{sw:3,sc:OUT})).join('')}
  return s+RC(-20,900,W+40,400,'#8a8f9e')+LN(0,1000,720,1000,'#fff',8,{op:.6})}
function cityHappy(t){let s=cityBg(t);
  for(let i=0;i<5;i++){const x=mod(i*180+t*60*(i%2?1:-1),W+240)-120;s+=cz(i+3,t+i,{x,y:1230+(i%2)*20,s:1.2,walk:t*8+i,legs:true,mouth:'grin',eyes:'happy'})}
  return s+TX(360,200,60,'NA MINHA CIDADE',GOLD,{sw:10,sc:'#000',tf:`rotate(-3 360 200)`})+sparkDust(t,12,'#fff',3,1,30)}
function chorou(t){let s=bgG('#14102a','redGlow',.4);return s+kz(t,{x:360,y:1250,s:2.3,mouth:'sad',brow:-1,front:tears(t,.9)})+TX(360,300,150,'?',RD,{sw:12,sc:'#fff',tf:`rotate(${f(Math.sin(t*8)*6)} 360 300)`})}
function crime(t){let s=RC(-20,-20,W+40,H+40,Math.sin(t*14)>0?'#3a0a14':'#0a1a4a');s+=pq(CH.guard,{x:360,y:1260,s:2.3,t,mouth:'flat',brow:.9,bob:.4});
  return s+TX(360,420,150,'CRIME!',RD,{sw:14,sc:'#fff',tf:`rotate(-5 360 420) scale(${f(1+.05*Math.sin(t*10))})`})}
function smileGrid(t){let s=pastel(t,'#ffe6a8','#ffb0c8');for(let i=0;i<12;i++){const x=90+(i%3)*270,y=200+Math.floor(i/3)*280,q=eB(mp(t,i*.04,i*.04+.2));
  s+=GR(`translate(${x} ${y}) scale(${f(q)})`,CI(0,0,100,'#ffe06a',{sw:7})+CI(-32,-18,10,OUT)+CI(32,-18,10,OUT)+PA(`M-50,20 Q0,${60+Math.sin(t*6+i)*10} 50,20`,'none',{sw:8,sc:OUT}))}
  return s+TX(360,1120,70,'TODOS IGUAIS',RD,{sw:9,sc:'#fff',tf:`rotate(-3 360 1120)`})}
function triple(t){const k=Math.floor(t/.65)%3;let s='';
  const P=[['#aee4ff','NA RUA'],['#ffd0a0','NA ESCOLA'],['#2a2a3a','ATÉ NO VELÓRIO']][k];
  s+=RC(-20,-20,W+40,H+40,P[0])+(k===2?RC(100,700,520,200,'#3a2a20',{rx:20,sw:8})+[0,1,2].map(i=>CI(160+i*200,690,40,['#fff','#ffd2e0','#fff'][i],{sw:5})).join(''):'')+RC(-20,980,W+40,300,k===2?'#1a1a22':'#8a8f9e');
  for(let i=0;i<4;i++)s+=cz(i+10*k,t,{x:130+i*150,y:1230,s:1.1,shirt:k===2?'#222':undefined,mouth:'grin'});
  return s+TX(360,260,62,P[1],k===2?GLD:'#fff',{sw:10,sc:'#000',tf:`rotate(-3 360 260)`})}
function forced(t){return bgG('#2a1a30','amberGlow',.4)+kz(t,{x:360+Math.sin(t*30)*2,y:1250,s:2.4,mouth:'grin',brow:-.9,eyes:'open',tilt:Math.sin(t*3)*2})+TX(360,260,64,'SORRIR SEMPRE',GOLD,{sw:10,sc:'#000'})}
function holdTears(t){return bgG('#14102a','cyanGlow',.35)+kz(t,{x:360+Math.sin(t*25)*2,y:1250,s:2.4,mouth:'grit',brow:-1.1,eyes:'open',front:tears(t,.6)})}
function biteLip(t){let s=bgG('#14102a','redGlow',.3);const p=1+.03*Math.sin(t*14);return s+kz(t,{x:360,y:1250,s:2.4*p,mouth:'grit',brow:-.6,eyes:'closed',tilt:Math.sin(t*20)*2})+TX(360,300,100,'NHAC!',RD,{sw:11,sc:'#fff',tf:`rotate(${f(-8+Math.sin(t*20)*4)} 360 300)`})}
function momTear(t){return bgG('#2a1a30','amberGlow',.5)+mz(t,{x:360,y:1260,s:2.4,mouth:'sad',brow:-.9,eyes:'open',front:tears(t,.9)})}
function kitchenFoto(t){let s=pastel(t,'#fff0c8','#ffc0a8')+RC(-20,960,W+40,320,'#d9a066')+RC(60,200,200,260,'#9fd8f5',{rx:10,sw:7})+RC(380,740,280,200,'#c8a070',{rx:10,sw:7});
  s+=mz(t,{x:230,y:1280,s:2.0,mouth:'sad',brow:-.8,front:tears(t,.7),tilt:-4})+GR(`translate(520 700) rotate(${f(Math.sin(t*3)*3)})`,RC(-70,-90,140,180,'#fffdf0',{rx:6,sw:6,sc:'#8a5a30'})+RC(-56,-76,112,152,'#c8a888')+pq(DAD,{x:0,y:90,s:.4,t,mouth:'smile',bob:.1}));
  return s+TX(360,200,80,'NA COZINHA',GOLD,{sw:9,sc:'#000',op:0})}
function oldPhoto(t){let s=bgG('#2a2018','amberGlow',.3);const p=1+.03*Math.sin(t*3);
  return s+GR(`translate(360 640) scale(${f(p*2.2)}) rotate(-3)`,RC(-100,-130,200,260,'#fffdf0',{rx:8,sw:5,sc:'#8a5a30'})+RC(-86,-116,172,232,'#c8a888')+pq(DAD,{x:0,y:118,s:.5,t,mouth:'smile',bob:.2,shirt:'#9a8060'})+RC(-86,-116,172,232,'rgba(120,90,50,.25)'))+TX(360,200,70,'FOTO ANTIGA',GOLD,{sw:9,sc:'#000'})}
function sunrise(t){let s=pastel(t,'#ffb070','#ffe6a8')+CI(360,lerp(1000,640,eO(mp(t,0,.8))),180,'#fff3a0',{sw:0});
  s+=RC(-20,900,W+40,400,'#6a4a5a')+TX(360,320,120,'7:00',GOLD,{sw:11,sc:'#000'});return s+sparkDust(t,12,'#fff',3,1,30)}
function emptyBed(t){let s=pastel(t,'#c8d0e8','#a8a8c8')+RC(-20,950,W+40,330,'#7a6a7a')+RC(60,720,600,240,'#e8e8f0',{rx:24,sw:8})+RC(80,680,200,100,'#fff',{rx:30,sw:6})+PA('M300,740 Q500,690 640,760 L640,900 L300,900Z','#c0a0e0',{sw:6});
  s+=kz(t,{x:360,y:1280,s:1.5,mouth:'o',brow:-.8,lx:-.8,ly:.6,eyes:'open'});s+=sparkDust(t,12,'#fff',3,-1,20);return s+TX(360,300,80,'VAZIA...',APC,{sw:9,sc:'#000',op:.9})}
function neighbor(t){let s=pastel(t,'#ffd0e8','#ffe6a8');return s+pq(VIZ,{x:360,y:1290,s:2.5,t,mouth:'grin',eyes:'open',brow:.4,cheek:true,bob:.5,tilt:Math.sin(t*2)*2})+TX(360,230,54,'A VIZINHA SORRIU',GOLD,{sw:9,sc:'#000'})}
function hospital(t,o={}){let s=pastel(t,'#fff6c0','#ffd870')+CI(360,640,520,'url(#sunGlow)',{op:.4});
  s+=RC(120,420,480,520,'#fffdf0',{sw:9})+RC(100,380,520,60,GLD,{sw:9})+TX(360,430,40,'HOSPITAL DA ALEGRIA','#5a3a10')+RC(300,700,120,240,GLD,{rx:10,sw:7})+CI(360,330,60,'#ffe06a',{sw:7})+CI(340,320,8,OUT)+CI(380,320,8,OUT)+PA('M335,345 Q360,370 385,345','none',{sw:6,sc:OUT});
  for(let i=0;i<3;i++)for(let j=0;j<2;j++)s+=RC(150+i*150,500+j*100,80,70,'#9fd8f5',{rx:6,sw:5});
  return s+sparkDust(t,18,'#fff',4,1,40)+TX(360,200,80,'HOSPITAL',GLD,{sw:10,sc:'#000'})+TX(360,290,80,'DA ALEGRIA',GLD,{sw:10,sc:'#000'})}
function runKid(t){let s=cityBg(t,{a:'#c8d0ff',b:'#ffe6a8'});for(let i=0;i<10;i++){const y=300+i*80;s+=LN(mod(i*200-t*2400,W+300),y,mod(i*200-t*2400,W+300)+260,y,'rgba(255,255,255,.7)',8)}
  return s+kz(t,{x:360,y:1230+Math.sin(t*20)*8,s:1.6,walk:t*22,legs:true,mouth:'open',brow:-.8,eyes:'open',aL:-140,aR:140,tilt:6,flip:1})+TX(360,230,80,'CORRENDO!',APC,{sw:9,sc:'#000'})}
function goldDoor(t){let s=bgG('#2a2010','sunGlow',.7)+sparkDust(t,24,'#ffe9b0',5,1,60);
  s+=GR(`translate(360 640) scale(${f(eB(mp(t,0,.3)))})`,RC(-170,-330,340,660,GLD,{rx:20,sw:10,sc:'#fff'})+RC(-130,-290,260,580,'#ffe27a',{rx:12})+CI(100,0,22,'#fff',{sw:6,sc:'#8a6a10'})+PA('M-130,-290 L130,-290','none',{sw:4,sc:'#fff',op:.6}));
  return s+RC(-20,-20,W+40,H+40,`rgba(255,255,255,${f(.2*Math.max(0,Math.sin(t*6)))})`)}
function sign(t){let s=bgG('#2a2010','sunGlow',.5);return s+GR(`translate(360 600) rotate(${f(Math.sin(t*3)*2)})`,RC(-300,-170,600,340,'#fffdf0',{rx:20,sw:10,sc:GLD})+TX(0,-60,50,'AQUI,','#5a3a10')+TX(0,10,86,'NINGUÉM','#c0303a')+TX(0,100,86,'SOFRE','#c0303a')+CI(-250,-120,16,GLD)+CI(250,-120,16,GLD))}
function rows(t,o={}){let s=pastel(t,o.a||'#fff6c0',o.b||'#ffd870');const cry=o.cry||0;
  for(let r=0;r<3;r++)for(let c=0;c<4;c++){const i=r*4+c,x=100+c*170+(r%2)*30,y=520+r*270,on=cry>(i/12);
    s+=cz(i+20,t,{x,y:y+250,s:.9,mouth:on?'sad':'grin',eyes:on?'open':'happy',brow:on?-.8:.3,front:on?tears(t+i*.2,.6):'',cheek:!on})}
  return s+(o.title?TX(360,220,70,o.title,GLD,{sw:9,sc:'#000'}):'')}
function emptyEyes(t){let s=pastel(t,'#fff6c0','#ffd870');return s+cz(33,t,{x:360,y:1300,s:2.8,mouth:'grin',eyes:'open',brow:0,cheek:false,lx:0,ly:0})+EL(300,560,4,4,'#fff',{op:0})+TX(360,230,64,'OLHAR VAZIO',GLD,{sw:10,sc:'#000'})}
function findMom(t){let s=rows(t,{});const k=eB(mp(t,0,.4));s+=CI(240,780,140*k+10,'none',{sw:10,sc:RD})+TX(240,600,60,'MÃE?',RD,{sw:8,sc:'#fff',op:k});return s}
function runRows(t){let s=pastel(t,'#fff6c0','#ffd870');for(let i=0;i<8;i++){const y=mod(i*300-t*1500,H+400)-200;s+=cz(i+40,t,{x:100+(i%3)*260,y:y+220,s:.9+((y)/H)*.8,mouth:'grin',eyes:'happy'})}
  return s+kz(t,{x:360,y:1300,s:1.5,back:true,walk:t*20,legs:true})+TX(360,200,80,'CORRI!',APC,{sw:9,sc:'#000'})}
function mother(t){return bgG('#1a1428','amberGlow',.5)+kz(t,{x:360,y:1250,s:2.4,mouth:'open',eyes:'open',brow:-1.2,aL:-60,aR:60})+TX(360,300,200,'MÃE!',GOLD,{sw:14,sc:'#000',tf:`rotate(-4 360 300) scale(${f(1+.06*Math.sin(t*12))})`})}
function momBlank(t,txt){let s=pastel(t,'#fff6c0','#ffd870');s+=mz(t,{x:360,y:1290,s:2.5,mouth:'grin',eyes:'open',brow:0,cheek:false,tilt:Math.sin(t*2)*2});return s+(txt?bubG(t,txt,330,64):'')}
function quemEVoce(t){let s=bgG('#1a1428','redGlow',.4);const g=Math.sin(t*20)>.8;
  s+=mz(t,{x:200,y:1260,s:1.7,mouth:'grin',eyes:'open',brow:0,cheek:false})+kz(t,{x:540,y:1280,s:1.6,mouth:'o',brow:-1.2,eyes:'open',flip:-1,front:tears(t,.6)});
  return s+TX(360,420,110,'QUEM É',GOLD,{sw:12,sc:'#000'})+TX(360,540,130,'VOCÊ?',RD,{sw:12,sc:'#fff',tf:`rotate(${f(-4+Math.sin(t*9)*3)} 360 540)`})+(g?RC(-20,-20,W+40,H+40,'rgba(255,255,255,.15)'):'')}
function doctor(t,txt){let s=pastel(t,'#e8f6ff','#bfe6ff');s+=pq(DOC,{x:360,y:1300,s:2.4,t,mouth:'smirk',brow:.9,bob:.4});return s+(txt?bubG(t,txt,330,54):'')}
function helmet(t,red){let s=bgG(red?'#2a0a14':'#10202a',red?'redGlow':'cyanGlow',.5);
  s+=GR(`translate(360 660) rotate(${f(Math.sin(t*3)*3)})`,PA('M-190,60 Q-200,-190 0,-200 Q200,-190 190,60 Q190,140 100,140 L-100,140 Q-190,140 -190,60Z','#c8d0e0',{sw:10})+PA('M-120,40 Q-120,-100 0,-110 Q120,-100 120,40Z','#4a5a7a',{sw:6}));
  for(let i=0;i<8;i++){const a=-2.6+i*.4;s+=PA(`M${Math.cos(a)*180},${Math.sin(a)*180-10} Q${Math.cos(a)*260+Math.sin(t*3+i)*30},${Math.sin(a)*260-60} ${Math.cos(a)*300+Math.sin(t*2+i)*40},${Math.sin(a)*260+120}`,'none',{sw:8,sc:i%2?'#ff2e3e':'#ffd23a'})}
  return s+CI(360,660,120,red?'rgba(255,46,62,.3)':'rgba(74,176,255,.3)',{op:.5+.5*Math.sin(t*8)})+TX(360,230,80,'O CAPACETE',red?RD:APC,{sw:10,sc:'#000'})}
function dadFade(t,mode){let s=bgG('#2a2018','amberGlow',.4);const k=mp(t,.2,1);
  s+=GR(`translate(360 620) scale(2.2)`,RC(-100,-130,200,260,'#fffdf0',{rx:8,sw:5,sc:'#8a5a30'})+RC(-86,-116,172,232,'#c8a888')+`<g opacity="${mode==='dad'?(1-k*.7):Math.max(0,1-k)}">`+(mode==='kid'?pq(NAR,{x:0,y:118,s:.5,t,mouth:'smile',bob:.2}):pq(DAD,{x:0,y:118,s:.5,t,mouth:'smile',bob:.2,shirt:'#9a8060'}))+`</g>`);
  return s+(mode==='kid'?sparkDust(t,16,'#fff',3,-1,20):'')+TX(360,200,52,mode==='kid'?'ELE ESQUECEU VOCÊ':'O SEU PAI',GOLD,{sw:9,sc:'#000'})}
function handHelmet(t){let s=pastel(t,'#e8f6ff','#bfe6ff');const k=eIO(mp(t,0,.7));s+=pq(DOC,{x:180,y:1300,s:2.0,t,mouth:'smirk',brow:.9,aR:-80})+kz(t,{x:560,y:1300,s:1.7,mouth:'worry',brow:-.8,eyes:'open',flip:-1,front:tears(t,.5)});
  s+=GR(`translate(${f(lerp(260,420,k))} 820) scale(.4)`,PA('M-190,60 Q-200,-190 0,-200 Q200,-190 190,60 Q190,140 100,140 L-100,140 Q-190,140 -190,60Z','#c8d0e0',{sw:14}));return s}
function wetEyes(t){let s=bgG('#10202a','cyanGlow',.4);s+=EL(360,640,180,120,'#fff',{sw:8})+CI(360,640,80,'#5a3a2a')+CI(360,640,42,'#1d1a2b')+CI(385,615,18,'#fff');
  for(let i=0;i<2;i++){const q=mod(t*.8+i*.5,1);s+=PA(`M${300+i*120},700 Q${320+i*120},${740+q*260} ${300+i*120},${800+q*260} Q${280+i*120},${760+q*260} ${300+i*120},700Z`,'#bfe6ff',{sw:4,sc:'#fff',op:1-q*.4})}
  return s+PA('M180,540 Q360,420 540,540','none',{sw:14,sc:OUT})+TX(360,230,50,'OLHOS MOLHADOS',APC,{sw:9,sc:'#000'})}
function lookMom(t){return pastel(t,'#fff6c0','#ffd870')+mz(t,{x:200,y:1280,s:1.9,mouth:'grin',eyes:'open',brow:0,cheek:false})+kz(t,{x:540,y:1290,s:1.7,mouth:'sad',brow:-.9,eyes:'open',lx:-1,flip:-1,front:tears(t,.6)})}
function momVazia(t,dark){let s=pastel(t,'#fff6c0','#ffd870');s+=mz(t,{x:360,y:1300,s:2.7,mouth:'grin',eyes:'open',brow:0,cheek:false});return s+(dark?RC(-20,-20,W+40,H+40,`rgba(20,10,30,${f(.2+.5*eO(mp(t,0,.4)))})`)+TX(360,300,130,'VAZIA',GREY2,{sw:12,sc:'#000'}):'')}
const GREY2='#c8c8d8';
function helmetThrow(t){let s=pastel(t,'#e8f6ff','#bfe6ff');const k=mp(t,.1,.7),x=lerp(360,100,k),y=lerp(700,1150,eI(k))-Math.sin(k*Math.PI)*200;
  s+=GR(`translate(${f(x)} ${f(y)}) rotate(${f(k*540)}) scale(.35)`,PA('M-190,60 Q-200,-190 0,-200 Q200,-190 190,60 Q190,140 100,140 L-100,140 Q-190,140 -190,60Z','#c8d0e0',{sw:16}));
  if(k>=1){for(let i=0;i<8;i++){const a=-Math.PI+i*.45,d=(t-.7)*400;s+=PA(`M${f(100+Math.cos(a)*d)},${f(1150-Math.abs(Math.sin(a))*d*.6)} l14,-8 l-4,16z`,'#c8d0e0')}s+=TX(360,500,130,'CRASH!',RD,{sw:12,sc:'#fff',tf:`rotate(-6 360 500)`})}
  return s+kz(t,{x:560,y:1300,s:1.8,mouth:'open',brow:-1,eyes:'open',aL:-60,aR:100,flip:-1})}
function cryKid(t,big){let s=bgG('#10202a','cyanGlow',.5);return s+kz(t,{x:360,y:1260,s:2.4,mouth:'open',brow:-1.2,eyes:'closed',front:tears(t,big?1.8:1.2),tilt:Math.sin(t*10)*2})+(big?TX(360,260,110,'ALTO!',APC,{sw:12,sc:'#000',tf:`rotate(-4 360 260) scale(${f(1+.06*Math.sin(t*14))})`}):'')}
function realCry(t){let s=bgG('#10202a','cyanGlow',.5);for(let i=0;i<5;i++){const q=mod(t*.8+i*.2,1);s+=PA(`M${100+i*130},${400+q*500} q-20,40 0,70 q20,-30 0,-70Z`,'#bfe6ff',{sw:4,sc:'#fff',op:1-q*.5})}
  return s+TX(360,640,82,'DE VERDADE',APC,{sw:12,sc:'#000',tf:`rotate(-4 360 640)`})+kz(t,{x:360,y:1300,s:1.4,mouth:'sad',brow:-1,front:tears(t,1.2)})}
function screamWaves(t){let s=bgG('#10202a','cyanGlow',.5);for(let i=0;i<5;i++){const q=mod(t*1.6+i*.2,1);s+=CI(360,700,80+q*500,'none',{sw:10,sc:APC,op:1-q})}
  return s+kz(t,{x:360,y:1260,s:2.2,mouth:'open',brow:-1.2,eyes:'closed',front:tears(t,1.6)})}
function starers(t){return rows(t,{a:'#fff6c0',b:'#ffd870',title:'TODOS OLHANDO'})}
function smileFades(t){let s=pastel(t,'#fff6c0','#ffd870');const k=eIO(mp(t,0,.9));
  s+=mz(t,{x:360,y:1300,s:2.7,mouth:k>.5?'flat':'grin',eyes:'open',brow:k*-.8,cheek:k<.5,front:tears(t,k*.8)});return s+RC(-20,-20,W+40,H+40,`rgba(74,176,255,${f(k*.25)})`)}
function handCheek(t){let s=bgG('#10202a','cyanGlow',.4);const k=eIO(mp(t,0,.7));
  s+=kz(t,{x:360,y:1260,s:2.4,mouth:'sad',brow:-1,eyes:'open',front:tears(t,1)});return s+GR(`translate(${f(lerp(700,470,k))} ${f(lerp(1000,760,k))}) rotate(-30)`,PA('M0,0 L0,-160 Q0,-190 26,-190 Q50,-190 50,-160 L50,-100 L130,-80 Q160,-70 150,-30 L130,60 Q120,120 60,120 L-20,120Z','#f3c4a0',{sw:6}))+sparkDust(t,12,'#fff',3,1,25)}
function whisper(t){return bgG('#10202a','amberGlow',.5)+mz(t,{x:360,y:1290,s:2.6,mouth:'o',eyes:'open',brow:-.9,cheek:false,front:tears(t,1.1)})+TX(360,240,70,'ELA SUSSURROU',GOLD,{sw:9,sc:'#000'})}
function filho(t){let s=bgG('#10202a','sunGlow',.7)+sparkDust(t,24,'#ffe9b0',5,1,60);return s+TX(360,640,150,'FILHO?',GOLD,{sw:14,sc:'#000',tf:`rotate(-4 360 640) scale(${f(eB(mp(t,0,.3))*(1+.05*Math.sin(t*9)))})`})}
function oneByOne(t){return rows(t,{a:'#c0d8ff',b:'#8ab0e8',cry:clamp(t/1.5)*1.1,title:'UMA POR UMA'})}
function allCry(t){let s=rows(t,{a:'#8ab0e8',b:'#4a70c8',cry:2});for(let i=0;i<24;i++){const r=RND(i+7),x=r()*W,y=mod(r()*H-t*(60+r()*80),H);s+=CI(x,y,4+r()*5,'rgba(200,230,255,.7)')}
  return s+sparkDust(t,30,'#cfe8ff',5,-1,70)+TX(360,200,56,'TODOS CHORANDO',APC,{sw:10,sc:'#000'})}
function askKid(t){return bgG('#10132c','amberGlow',.4)+kz(t,{x:360,y:1250,s:2.4,mouth:'sad',brow:-.6,lx:Math.sin(t*2),front:tears(t,.6)})+TX(560,420,220,'?',GOLD,{sw:12,sc:'#000',tf:`rotate(${f(Math.sin(t*5)*8)} 560 420)`})}
function mayor(t){let s=bgG('#0a0710','redGlow',.4)+sparkDust(t,12,'#fff',3,1,25);
  s+=pq(PREF,{x:360,y:1300,s:2.4,t,mouth:'grin',eyes:'open',brow:0,bob:.2,cheek:false})+TX(360,230,90,'PARTE 2',GOLD,{sw:10,sc:'#000',tf:`rotate(-3 360 230)`});return s}
function thirty(t){let s=bgG('#0a0710','redGlow',.5);return s+TX(360,560,420,'30',RD,{sw:20,sc:'#fff',tf:`scale(${f(1+.08*Math.sin(t*9))})`,op:.95})+TX(360,780,110,'ANOS',GOLD,{sw:12,sc:'#000'})+pq(PREF,{x:360,y:1320,s:1.3,t,mouth:'grin',eyes:'open',brow:0,cheek:false})}
