// ===== Todo mundo ouve o pensamento =====
const PROFE={skin:SK.tan,hair:'#2a1d2e',hs:'curly',mus:'#2a1d2e',gl:true,shirt:'#8a5ae0',pants:'#3a3a5a',shoe:'#333',irisC:'#3a2a1a'};
const BIA={skin:SK.light,hair:'#4a2a1a',hs:'twin',shirt:'#ff7fb0',pants:'#7a8ad8',shoe:'#fff',irisC:'#3a6a3a'};
const pz=(t,o={})=>pq(PROFE,Object.assign({x:360,y:1250,s:2.0,t,bob:.5,shadow:false,mouth:'smile',brow:.3},o));
const bz=(t,o={})=>pq(BIA,Object.assign({x:360,y:1250,s:2.0,t,bob:.5,shadow:false,mouth:'smile',brow:.3,cheek:true},o));
const vz=(t,o={})=>pq(VOVO,Object.assign({x:360,y:1250,s:2.0,t,bob:.3,shadow:false,mouth:'sad',brow:-.8},o));
function thought(x,y,txt,o={}){const sc=(o.sc||1)*(o.pop==null?1:eB(o.pop)),size=o.size||46,L=txt.split('|'),w=Math.max(...L.map(l=>l.length))*size*.56+90,h=L.length*size*1.0+70;
  const bg=o.bg||'#fff',tr=o.trail==null?1:o.trail;
  let g=EL(0,0,w/2,h/2,bg,{sw:7});for(let i=0;i<7;i++){const a=i*Math.PI*2/7;g+=CI(Math.cos(a)*w/2*.92,Math.sin(a)*h/2*.92,h*.26,bg,{sw:7})}g+=EL(0,0,w/2-4,h/2-4,bg,{sw:0});
  g+=L.map((l,i)=>TX(0,-(L.length-1)*size*.5+i*size+size*.32,size,l,o.col||'#222')).join('');
  if(tr){g+=CI(-w*.25,h/2+30,16,bg,{sw:5})+CI(-w*.32,h/2+66,10,bg,{sw:4})+CI(-w*.37,h/2+92,6,bg,{sw:3})}
  return GR(`translate(${f(x)} ${f(y)}) scale(${f(sc)}) rotate(${f(o.rot||0)})`,g)}
function cityThoughts(t){let s=cityBg(t);const ic=['❤','?','🍕','♪','$','!','☕','😴'];
  for(let i=0;i<5;i++){const x=mod(i*180+t*60*(i%2?1:-1),W+240)-120;s+=cz(i+3,t+i,{x,y:1230+(i%2)*20,s:1.2,walk:t*8+i,legs:true})}
  for(let i=0;i<8;i++){const q=mod(t*.4+i*.125,1);s+=thought(80+i%4*190+Math.sin(t*2+i)*14,820-q*520-(i%2)*100,ic[i],{sc:.5+q*.4,size:54,trail:0,pop:1})}
  return s+TX(360,200,72,'OUVE TUDO',GOLD,{sw:10,sc:'#000',tf:`rotate(-3 360 200)`})}
function bubbleFlood(t){let s=pastel(t,'#cfe0ff','#ffd0e8');const txt=['BLÁ','HMM','FOME','?','SONO','AI','UAU','🤔','OPA','ZZZ'];
  for(let i=0;i<22;i++){const r=RND(i+4),x=r()*W,q=mod(t*(.6+r()*.6)+r(),1),y=1300-q*1500;s+=thought(x,y,txt[i%10],{sc:.7+r()*.8,size:44,trail:0,pop:1,rot:Math.sin(t*3+i)*8})}
  return s+TX(360,640,100,'O TEMPO',GOLD,{sw:12,sc:'#000',tf:`rotate(-4 360 640)`})+TX(360,780,100,'TODO!',RD,{sw:12,sc:'#fff',tf:`rotate(-4 360 780)`})}
function legal(t){return bgG('#2a1a4a','sunGlow',.5)+kz(t,{x:360,y:1250,s:2.3,mouth:'grin',eyes:'happy',brow:.6,aR:-90,tilt:Math.sin(t*4)*3})+TX(560,420,120,'👍','#fff')+TX(360,230,100,'LEGAL?',GOLD,{sw:11,sc:'#000',tf:`rotate(-4 360 230)`})}
function kitchenMom(t,txt,o={}){let s=pastel(t,'#fff0c8','#ffc0a8')+RC(-20,960,W+40,320,'#d9a066')+RC(60,200,200,260,'#9fd8f5',{rx:10,sw:7});
  s+=mz(t,{x:250,y:1290,s:2.1,mouth:o.m||'worry',brow:-.4,eyes:'open'})+kz(t,{x:560,y:1300,s:1.5,mouth:o.km||'o',flip:-1,eyes:'open',brow:-.4});
  if(o.smoke)for(let i=0;i<5;i++){const q=mod(t*.8+i*.2,1);s+=CI(250+Math.sin(i*2+t*3)*50,780-q*400,30+q*50,'rgba(80,80,80,.5)',{op:1-q})}
  if(txt)s+=thought(260,o.y||420,txt,{size:o.size||50,pop:mp(t,.05,.35),col:o.col});return s}
function pot(t){let s=pastel(t,'#fff0c8','#ffc0a8')+RC(-20,960,W+40,320,'#d9a066');
  s+=RC(200,760,320,200,'#555',{rx:20,sw:8})+RC(180,740,360,40,'#666',{rx:14,sw:7})+PA('M520,800 L640,780 L640,820 L520,830Z','#444',{sw:6})+EL(360,800,130,30,'#1a1a1a');
  for(let i=0;i<7;i++){const q=mod(t*.9+i*.14,1);s+=CI(330+Math.sin(i*2+t*3)*70,720-q*500,30+q*60,'rgba(70,70,70,.6)',{op:1-q})}
  return s+thought(360,300,'A JANTA|QUEIMOU',{size:62,pop:mp(t,.05,.35)})+mz(t,{x:130,y:1300,s:1.3,mouth:'worry',brow:-.6})}
function momEyes(t,who){let s=bgG('#2a1a30','amberGlow',.4);const p=who==='mom'?mz:kz;return s+p(t,{x:360,y:1260,s:2.6,mouth:'o',eyes:'open',brow:-1,lx:who==='mom'?.6:-.6})+TX(360,260,64,who==='mom'?'ELA ME OLHOU':'EU OLHEI',GOLD,{sw:10,sc:'#000'})}
function pizzaDinner(t){let s=kit(t,{dim:.05})+RC(80,820,560,40,'#b07a3a',{rx:10,sw:7})+RC(140,860,40,300,'#8a5a30')+RC(540,860,40,300,'#8a5a30');
  s+=GR(`translate(360 800) rotate(${f(Math.sin(t*3)*2)})`,CI(0,0,120,'#f2c14e',{sw:8})+CI(0,0,100,'#e8603a')+[0,1,2,3,4].map(i=>CI(Math.cos(i*1.3)*55,Math.sin(i*1.3)*55,16,'#b0282a',{sw:3})).join(''));
  return s+mz(t,{x:160,y:1290,s:1.7,mouth:'grin',eyes:'happy'})+kz(t,{x:560,y:1290,s:1.5,mouth:'grin',eyes:'happy',flip:-1})+TX(360,260,110,'PIZZA!',GOLD,{sw:12,sc:'#000',tf:`rotate(-4 360 260)`})}
function schoolThought(t,txt,o={}){let s=classroom(t,{board:o.board||'2+2',dim:.05});
  s+=pz(t,{x:360,y:1290,s:2.1,mouth:o.m||'flat',brow:o.b==null?-.2:o.b,eyes:o.e});
  for(let i=0;i<3;i++)s+=cz(i+50,t,{x:90+i*270,y:1300,s:.9,mouth:'smile',eyes:'open',brow:0});
  if(txt)s+=thought(360,o.y||400,txt,{size:o.size||50,pop:mp(t,.05,.35),col:o.col,bg:o.bg});return s}
function breadThought(t){let s=schoolThought(t,null,{m:'sad',b:-.8});
  return s+thought(360,380,'EU QUERO|SER PADEIRO',{size:56,pop:mp(t,.05,.35)})+GR('translate(560 640) rotate(-30)',EL(0,0,100,30,'#d9a050',{sw:6})+[0,1,2].map(i=>LN(-50+i*40,-20,-30+i*40,20,'#b07a30',5)).join(''))}
function clap(t){let s=classroom(t,{board:'👏',dim:.05});s+=pz(t,{x:360,y:1290,s:2.1,mouth:'grin',eyes:'happy'});
  for(let i=0;i<3;i++)s+=cz(i+50,t,{x:90+i*270,y:1300,s:1.0,mouth:'grin',eyes:'happy',aL:-130+Math.sin(t*20+i)*20,aR:130-Math.sin(t*20+i)*20,lift:Math.abs(Math.sin(t*10+i))*20});
  return s+TX(360,230,110,'PLAC PLAC!',GOLD,{sw:12,sc:'#000',tf:`rotate(${f(-4+Math.sin(t*16)*3)} 360 230)`})}
function quit(t){let s=classroom(t,{board:'',dim:.05});const k=eIO(mp(t,.2,1));
  s+=pz(t,{x:lerp(360,700,k),y:1290,s:2.1,mouth:'grin',eyes:'happy',walk:t*12,legs:true,aR:-120});
  s+=GR(`translate(360 ${f(500+Math.sin(t*3)*8)}) rotate(-6)`,RC(-230,-110,460,220,'#fffdf0',{rx:10,sw:7})+TX(0,-10,70,'DEMISSÃO','#c0303a')+RC(-110,30,220,50,'none',{rx:6,sw:6,sc:'#c0303a'})+TX(0,70,34,'APROVADA ✔','#c0303a'));
  return s}
function bakery(t){let s=pastel(t,'#ffe6a8','#ffc080')+RC(-20,980,W+40,300,'#9a6a4a')+RC(60,300,600,60,'#e8603a',{sw:8})+PA('M60,300 L110,220 L610,220 L660,300Z','#fff',{sw:8})+TX(360,350,44,'PADARIA DO PROFESSOR','#fff');
  s+=RC(80,700,560,50,'#b07a3a',{rx:10,sw:7});for(let i=0;i<6;i++)s+=EL(150+i*85,690,38,16,'#d9a050',{sw:5});
  for(let i=0;i<4;i++)s+=cz(i+60,t,{x:90+i*170,y:1280,s:.95,mouth:'grin',eyes:'happy',bob:.6});
  s+=pz(t,{x:360,y:900,s:1.2,mouth:'grin',eyes:'happy',hat:null});return s+TX(360,500,90,'MELHOR PÃO!',GOLD,{sw:10,sc:'#000',tf:`rotate(-3 360 500)`})}
function dreamy(t){let s=pastel(t,'#ffd0e8','#ffe6a8');s+=kz(t,{x:360,y:1270,s:2.3,mouth:'smile',eyes:'happy',brow:-.3,tilt:Math.sin(t*2)*4});
  s+=thought(360,330,'BIA',{size:120,pop:mp(t,.05,.4),bg:'#ffe0ee',col:'#e8407a'});for(let i=0;i<6;i++){const q=mod(t*.6+i*.17,1);s+=TX(100+i*100,700-q*400,56,'❤','#ff4a7a',{op:1-q})}return s}
function crowdHears(t){let s=cityBg(t);for(let i=0;i<5;i++){const tw=eB(mp(t,i*.08,i*.08+.2));s+=cz(i+3,t,{x:80+i*140,y:1230,s:1.2,mouth:'o',eyes:'open',brow:-1,tilt:(i%2?1:-1)*6*tw})}
  return s+TX(360,240,72,'A RUA OUVIU',GOLD,{sw:10,sc:'#000'})+sparkDust(t,10,'#fff',3,1,25)}
function biaLinda(t){let s=cityBg(t,{a:'#ffd0e8'});for(let i=0;i<5;i++)s+=cz(i+3,t,{x:80+i*140,y:1250,s:1.2,mouth:'o',eyes:'open',brow:-.6});
  s+=thought(360,520,'BIA,|VOCÊ É LINDA',{size:92,pop:mp(t,.05,.3),bg:'#ffe0ee',col:'#e8407a',trail:0});for(let i=0;i<8;i++){const q=mod(t*.7+i*.13,1);s+=TX(60+i*90,900-q*600,60,'❤','#ff4a7a',{op:1-q})}return s}
function dog(t){let s=pastel(t,'#aee4ff','#8fd88a');const tilt=eB(mp(t,.1,.4))*25;
  s+=GR(`translate(360 820) rotate(${f(tilt)})`,EL(0,0,230,200,'#c8a070',{sw:9})+EL(-190,-60,70,140,'#8a6030',{sw:8})+EL(190,-60,70,140,'#8a6030',{sw:8})+CI(-80,-30,34,'#fff',{sw:6})+CI(80,-30,34,'#fff',{sw:6})+CI(-80,-30,16,OUT)+CI(80,-30,16,OUT)+EL(0,70,60,40,'#3a2a1a')+PA('M-40,120 Q0,170 40,120','none',{sw:8,sc:OUT}));
  return s+TX(360,240,58,'ATÉ O CACHORRO',GOLD,{sw:10,sc:'#000'})+TX(360,330,70,'🐶','#fff')}
function biaThinks(t,txt,o={}){let s=pastel(t,'#ffd0e8','#ffe6a8');s+=bz(t,{x:360,y:1290,s:2.3,mouth:o.m||'smirk',eyes:o.e||'open',brow:.4});s+=thought(360,360,txt,{size:o.size||52,pop:mp(t,.05,.35),bg:'#ffe0ee',col:'#c03060'});return s}
function sockThought(t){let s=pastel(t,'#ffd0e8','#ffe6a8');
  s+=bz(t,{x:200,y:1290,s:1.9,mouth:'o',eyes:'open',brow:.2})+kz(t,{x:540,y:1300,s:1.8,mouth:'worry',brow:-1,eyes:'open',flip:-1,tilt:6});
  s+=thought(300,420,'ELE É FOFO,|MAS TEM CHEIRO|DE MEIA',{size:46,pop:mp(t,.05,.35),bg:'#ffe0ee',col:'#c03060'});
  s+=GR(`translate(560 760) rotate(${f(Math.sin(t*3)*8)})`,PA('M-30,-80 L30,-80 L30,20 L80,70 Q90,110 40,110 L-30,110 Z','#7dff4a',{sw:7}));for(let i=0;i<4;i++){const q=mod(t*1.2+i*.25,1);s+=PA(`M${520+i*28},${700-q*140} q14,-20 0,-40 q-14,-20 0,-40`,'none',{sw:5,sc:'#7dff4a',op:1-q})}
  return s}
function aloneBench(t){let s=pastel(t,'#cfe0ff','#aee4ff')+RC(-20,980,W+40,300,'#8a8f9e');
  for(let i=0;i<4;i++)s+=RC(40+i*170,880,150,30,'#8a6a4a',{rx:8,sw:6})+RC(60+i*170,910,20,100,'#6a4a2a');
  s+=kz(t,{x:130,y:960,s:1.1,mouth:'sad',brow:-.8,eyes:'open'});for(let i=1;i<4;i++)s+=cz(i+70,t,{x:100+i*170,y:960,s:1.0,mouth:'grin',eyes:'happy',lx:-.5});
  return s+TX(360,300,70,'NUNCA MAIS',APC,{sw:9,sc:'#000'})+TX(360,380,70,'SENTEI PERTO',APC,{sw:9,sc:'#000'})}
function safeThoughts(t){let s=bgG('#10132c','cyanGlow',.4);s+=kz(t,{x:360,y:1270,s:2.3,mouth:'flat',eyes:'closed',brow:.2,tilt:Math.sin(t*2)*2});
  return s+thought(360,380,'COISAS|SEGURAS',{size:70,pop:mp(t,.05,.35),bg:'#d8f0ff',col:'#1a5a8a'})+TX(560,700,70,'🔒','#fff')}
function safeList(t){const it=[['🍮','PUDIM'],['7×8=56','TABUADA'],['♪','CHICLETE']];let s=pastel(t,'#cfe0ff','#ffe6a8');
  it.forEach(([e,n],i)=>{const q=eB(mp(t,i*.5,i*.5+.3));s+=thought(160+i*200,520+i*230,e,{sc:q,size:i===1?44:90,trail:0,bg:'#fff'})+TX(160+i*200,700+i*230,40,n,GOLD,{sw:7,sc:'#000',op:q})});return s+kz(t,{x:600,y:1300,s:1.2,mouth:'flat',eyes:'closed',flip:-1})}
function works(t){return bgG('#2a1a4a','sunGlow',.5)+kz(t,{x:360,y:1250,s:2.3,mouth:'smirk',eyes:'happy',brow:.7,aR:-100})+TX(360,230,78,'FUNCIONAVA',GOLD,{sw:11,sc:'#000',tf:`rotate(-4 360 230)`})+TX(560,420,100,'✔','#33d17a',{sw:8,sc:'#fff'})}
function tuesday(t){let s=apBG('#14102a');const k=eB(mp(t,0,.4));s+=GR(`translate(360 600) rotate(${f(Math.sin(t*3)*2)}) scale(${f(k)})`,RC(-250,-300,500,600,'#fffdf0',{rx:18,sw:8,sc:'#8a8a70'})+RC(-250,-300,500,120,RD,{rx:18,sw:8})+TX(0,40,100,'TERÇA','#1a1a30')+TX(0,-215,50,'DIA 23','#fff')+TX(0,200,60,'ATÉ QUE...','#5a5a7a'));
  return s+RC(-20,-20,W+40,H+40,`rgba(10,10,40,${f(.4*mp(t,.3,1))})`)}
function noiseThoughts(t,faint){let s=pastel(t,'#cfe0ff','#d8c0e8');const txt=['BLÁ','HMM','FOME','?','SONO','AI','UAU','OPA','ZZZ','CAFÉ','🤔','$$'];
  for(let i=0;i<30;i++){const r=RND(i+9),x=r()*W,q=mod(t*(.4+r()*.5)+r(),1),y=1300-q*1500;s+=thought(x,y,txt[i%12],{sc:.6+r()*.7,size:40,trail:0,pop:1,bg:'rgba(255,255,255,.85)'})}
  if(faint){const k=mp(t,.4,.9);s+=RC(-20,-20,W+40,H+40,`rgba(10,10,40,${f(.55*k)})`)+thought(360,640,'...',{sc:.8*k,size:60,bg:'#ccd',col:'#667'})}
  return s+(faint?'':TX(360,260,70,'MILHARES',GOLD,{sw:9,sc:'#000'}))}
function faintVoice(t,txt,o={}){let s=bgG('#0c0c1e','cyanGlow',.3);const sh=Math.sin(t*30)*2;
  for(let i=0;i<14;i++){const r=RND(i+3),x=r()*W,y=mod(r()*H-t*40,H);s+=thought(x,y,'?',{sc:.5,size:30,trail:0,pop:1,bg:'rgba(255,255,255,.12)',col:'rgba(255,255,255,.2)'})}
  s+=thought(360+sh,640+sh,txt,{size:o.size||60,sc:1+.03*Math.sin(t*6),bg:'#dde6ff',col:'#334',pop:mp(t,0,.4)});return s+TX(360,230,64,o.title||'UMA VOZ',APC,{sw:9,sc:'#000',op:.85})}
function vovoSick(t){let s=pastel(t,'#d8d0e8','#b8b0d0')+RC(60,760,600,260,'#e8e8f0',{rx:24,sw:8})+RC(80,720,200,100,'#fff',{rx:30,sw:6});
  s+=vz(t,{x:360,y:1010,s:1.8,mouth:'sad',brow:-1,eyes:'open',tilt:-6,front:tears(t,.6)});return s+thought(360,330,'ESTÁ DOENDO...',{size:52,pop:mp(t,.1,.4),bg:'#e8e0f8',col:'#556'})+TX(360,200,54,'ERA A MINHA AVÓ',GOLD,{sw:9,sc:'#000'})}
function weeks(t){let s=apBG('#14102a');for(let i=0;i<4;i++){const q=eB(mp(t,i*.2,i*.2+.25));s+=GR(`translate(${130+(i%2)*460} ${360+Math.floor(i/2)*360}) scale(${f(q)})`,RC(-170,-150,340,300,'#fffdf0',{rx:14,sw:6,sc:'#8a8a70'})+RC(-170,-150,340,70,RD,{rx:14,sw:6})+TX(0,-100,36,'SEMANA '+(i+1),'#fff')+TX(0,70,110,'😔','#000'))}
  return s+TX(360,1020,60,'FAZIA SEMANAS',GOLD,{sw:9,sc:'#000'})}
function lookAround(t){let s=cityBg(t,{a:'#b8c8e8',b:'#d8d0c0'});for(let i=0;i<5;i++)s+=cz(i+3,t,{x:80+i*140,y:1250,s:1.2,mouth:'flat',eyes:'open',brow:0});
  return s+kz(t,{x:360,y:1330,s:1.8,mouth:'worry',eyes:'open',lx:Math.sin(t*5)*1.2,brow:-.8,tilt:Math.sin(t*5)*4})+TX(360,240,58,'OLHEI EM VOLTA',GOLD,{sw:10,sc:'#000'})}
function everyoneHears(t){let s=cityBg(t,{a:'#b8c8e8',b:'#d8d0c0'});for(let i=0;i<5;i++){s+=cz(i+3,t,{x:80+i*140,y:1250,s:1.2,mouth:'flat',eyes:'open',brow:-.4});s+=GR(`translate(${80+i*140} 760)`,PA('M-18,-30 Q-30,-70 0,-70 Q30,-70 24,-20 Q22,0 8,10 Q0,30 -14,28','none',{sw:7,sc:'#fff'}))}
  return s+TX(360,240,64,'TODOS OUVINDO',GOLD,{sw:9,sc:'#000'})}
function nobodySpeaks(t){let s=bgG('#10132c','cyanGlow',.2);for(let i=0;i<5;i++)s+=cz(i+3,t,{x:80+i*140,y:1250,s:1.2,mouth:'flat',eyes:'open',brow:0,bob:.1});
  return s+TX(360,560,200,'. . .','#fff',{sw:12,sc:'#000',op:.5+.5*Math.sin(t*3)})+TX(360,300,56,'NINGUÉM FALAVA',GOLD,{sw:9,sc:'#000'})}
function pretend(t){let s=cityBg(t,{a:'#b8c8e8',b:'#d8d0c0'});for(let i=0;i<5;i++)s+=cz(i+3,t,{x:80+i*140,y:1250,s:1.2,mouth:'o',eyes:'closed',brow:.4,aL:140,aR:-140,tilt:(i%2?1:-1)*3});
  for(let i=0;i<3;i++){const q=mod(t*.8+i*.33,1);s+=TX(120+i*240,820-q*100,44,'♪','#fff',{op:1-q})}
  return s+TX(360,240,44,'FINGIAM NÃO ESCUTAR',GOLD,{sw:9,sc:'#000'})}
function ruleSign(t){let s=bgG('#2a1a30','amberGlow',.4);return s+GR(`translate(360 620) rotate(${f(Math.sin(t*3)*2)}) scale(${f(eB(mp(t,0,.3)))})`,RC(-300,-220,600,440,'#c0303a',{rx:24,sw:10,sc:'#fff'})+TX(0,-120,56,'REGRA','#fff')+TX(0,-30,70,'PENSAMENTO','#fff')+TX(0,60,70,'NÃO SE','#ffd23a')+TX(0,150,70,'COMENTA','#ffd23a'))}
function ruleQuote(t){let s=bgG('#150f26','amberGlow',.4)+sparkDust(t,16,GOLD,5,1,40);return s+TX(360,560,80,'PENSAMENTO',GOLD,{sw:10,sc:'#000',tf:`rotate(-3 360 560)`})+TX(360,670,64,'NÃO SE COMENTA',RD,{sw:10,sc:'#fff',tf:`rotate(-3 360 670)`})}
function breakRule(t){let s=bgG('#2a1a30','redGlow',.5);const k=eB(mp(t,.1,.4));s+=GR(`translate(360 600) scale(${f(k)})`,RC(-300,-130,600,260,'#c0303a',{rx:24,sw:10,sc:'#fff'})+TX(0,-10,64,'REGRA','#fff')+TX(0,80,30,'PENSAMENTO NÃO SE COMENTA','#fff'));
  if(t>.4){const p=mp(t,.4,.7);s+=LN(360,500,360-p*40,600+p*40,'#fff',10)+LN(360,500,360+p*60,540,'#fff',10)+LN(360,600,360-p*140,680,'#fff',10)+LN(360,600,360+p*120,690,'#fff',10)+TX(360,1000,90,'QUEBREI!',RD,{sw:11,sc:'#fff'})}
  return s+RC(-20,-20,W+40,H+40,Math.sin(t*20)>.9?'rgba(255,255,255,.12)':'rgba(0,0,0,0)')}
function carryVovo(t){let s=cityBg(t,{a:'#ffd8a8'});s+=kz(t,{x:360,y:1300,s:2.0,mouth:'grit',eyes:'open',brow:-.8,aL:-30,aR:30});s+=GR(`translate(360 1010) rotate(80)`,RC(-90,-40,180,80,'#c9a0e0',{rx:30,sw:6})+CI(-100,0,40,SK.tan,{sw:6}))+vz(t,{x:360,y:1010,s:.0});return s+TX(360,230,64,'PEGUEI MINHA AVÓ',GOLD,{sw:9,sc:'#000'})}
function plaza(t,o={}){let s=cityBg(t,{a:'#ffd8a8'});for(let i=0;i<5;i++)s+=cz(i+3,t,{x:80+i*140,y:1180,s:.9,mouth:'o',eyes:'open',brow:-.6});
  s+=kz(t,{x:360,y:1330,s:2.0,mouth:'open',eyes:'closed',brow:-1,aL:-60,aR:60,tilt:Math.sin(t*20)*2});for(let i=0;i<4;i++){const q=mod(t*1.4+i*.25,1);s+=CI(360,820,60+q*480,'none',{sw:9,sc:'#fff',op:(1-q)*.8})}return s+(o.title?TX(360,230,56,o.title,GOLD,{sw:9,sc:'#000'}):'')}
function shoutPain(t){let s=bgG('#2a1a30','redGlow',.5);for(let i=0;i<6;i++){const q=mod(t*1.6+i*.17,1);s+=CI(360,700,80+q*520,'none',{sw:10,sc:RD,op:1-q})}
  return s+TX(360,560,96,'ELA ESTÁ',GOLD,{sw:12,sc:'#000',tf:`rotate(-4 360 560)`})+TX(360,700,110,'COM DOR!',RD,{sw:14,sc:'#fff',tf:`rotate(-4 360 700) scale(${f(1+.05*Math.sin(t*14))})`})}
function ambulance(t){let s=cityBg(t,{a:'#c8d0ff'});const x=lerp(-300,820,eIO(mp(t,0,1.9))),fl=Math.sin(t*16)>0;
  s+=GR(`translate(${f(x)} 1000)`,RC(-180,-120,360,200,'#fff',{rx:20,sw:8})+RC(60,-120,120,100,'#fff',{rx:12,sw:8})+RC(80,-100,80,60,'#aee4ff',{rx:8})+RC(-120,-90,90,24,'#e8303a')+RC(-87,-123,24,90,'#e8303a')+CI(-110,80,40,'#222',{sw:7})+CI(110,80,40,'#222',{sw:7})+RC(-30,-150,60,30,fl?RD:'#4a8aff',{rx:6,sw:5})+CI(0,-170,70,fl?'rgba(255,40,60,.4)':'rgba(40,90,255,.4)'));
  return s+TX(360,240,64,'2 MINUTOS',GOLD,{sw:9,sc:'#000'})+RC(-20,-20,W+40,H+40,fl?'rgba(255,40,60,.08)':'rgba(40,90,255,.08)')}
function goldBubbles(t,txt){let s=pastel(t,'#fff0c0','#ffd070');for(let i=0;i<14;i++){const r=RND(i+5),x=r()*W,q=mod(t*(.3+r()*.3)+r(),1),y=1300-q*1500;s+=thought(x,y,['❤','☺','✨'][i%3],{sc:.8+r()*.6,size:60,trail:0,pop:1,bg:'rgba(255,255,255,.9)'})}
  if(txt)s+=thought(360,640,txt,{size:txt.length>10?64:(txt.length>6?70:110),pop:mp(t,.05,.35),bg:'#fffbe0',col:'#8a5a10',trail:0});return s+sparkDust(t,24,'#fff',5,-1,60)}
function beautiful(t){let s=cityBg(t,{a:'#ffe0a0',b:'#ffd070'});for(let i=0;i<5;i++)s+=cz(i+3,t,{x:80+i*140,y:1240,s:1.2,mouth:'grin',eyes:'happy',brow:.4,tilt:Math.sin(t*3+i)*4});
  for(let i=0;i<10;i++){const r=RND(i+2),q=mod(t*.4+r(),1);s+=thought(r()*W,900-q*700,'❤',{sc:.5+r()*.4,size:60,trail:0,pop:1})}
  return s+RC(-20,-20,W+40,H+40,'rgba(255,200,80,.12)')+TX(360,200,64,'FOI BONITO',GOLD,{sw:10,sc:'#000'})+sparkDust(t,24,'#fff',5,-1,60)}
function askThought(t){let s=bgG('#10132c','amberGlow',.4);s+=kz(t,{x:360,y:1280,s:2.3,mouth:'worry',eyes:'open',brow:-.6,lx:Math.sin(t*2)});return s+thought(360,380,'QUAL|PENSAMENTO?',{size:52,pop:mp(t,.05,.35),bg:'#fff',col:'#14102a'})}
function mayorThought(t,bad){let s=bgG('#0a0710','redGlow',.4)+sparkDust(t,10,'#fff',3,1,25);const g=Math.sin(t*20)>.8;
  s+=pq(PREF,{x:360,y:1300,s:2.4,t,mouth:'grin',eyes:'open',brow:0,bob:.2,cheek:false});s+=thought(360,330,bad?'??????':'...',{size:bad?90:70,sc:1+.04*Math.sin(t*8),bg:'#14141c',col:RD,pop:mp(t,.05,.35)});return s+(g?RC(-20,-20,W+40,H+40,'rgba(255,255,255,.12)'):'')}
