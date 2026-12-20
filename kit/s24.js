// ===== Mensagem da morte =====
const AMG={skin:SK.tan,hair:'#1a1a1a',hs:'curly',shirt:'#ff8a2a',pants:'#2a3a6a',shoe:'#fff',irisC:'#2a1a0a'};
const az=(t,o={})=>pq(AMG,Object.assign({x:360,y:1250,s:2.0,t,bob:.5,shadow:false,mouth:'smile'},o));
const kk=(t,o={})=>pq(NAR,Object.assign({x:360,y:1250,s:2.0,t,bob:.5,shadow:false,mouth:'smile'},o));
const dkk0=(c='#080612')=>RC(-20,-20,W+40,H+40,c);
function msgScr(t,head,body,col,o={}){return RC(-150,-290,300,60,'#14142a')+TX(0,-250,20,head,'#8fa0c8')+TX(-125,-250,24,'✉','#fff',{an:'start'})+scrText(t,body,col,{size:o.size||34,sp:o.sp||1.2})}
function pm(t,head,body,col=RD,o={}){const gl=col===RD?'url(#redGlow)':'url(#cyanGlow)';
  let s=dkk(o.pg||'#080612')+CI(360,640,540,gl,{op:.45+.15*Math.sin(t*6)})+phoneBody(360+(o.vib?Math.sin(t*70)*o.vib:0),o.y||680,o.sc||1.85,o.rot==null?-4+Math.sin(t*1.5)*2:o.rot,msgScr(t,head,body,col,o),{glow:gl,bg:'#05050c'})+sparkDust(t,14,col,4,1,40);
  if(o.top)s+=TX(360,150,o.ts||56,o.top,o.tc||'#fff',{sw:10,sc:'#000'});return s}
function nightCity(t,o={}){let s=dkk('#0b1030')+CI(580,170,70,'#e8ecff',{op:.9})+CI(580,170,150,'url(#moonGlow)',{op:.6});
  for(let i=0;i<30;i++){const r=RND(i+9);s+=CI(r()*W,r()*420,1.5,'#fff',{op:.3+.5*Math.abs(Math.sin(t*2+i))})}
  for(let i=0;i<8;i++){const h=300+(i*73)%260,x=i*95-10;s+=RC(x,1000-h,92,h+320,'#171c4a',{sw:3,sc:'#0b0e2a'});for(let a=0;a<5;a++)for(let b=0;b<Math.floor(h/70);b++)if((a*7+b*3+i)%3)s+=RC(x+10+a*16,1000-h+16+b*60,10,22,((a+b+i)%4===0)?'#ffd88a':'#2c3470')}
  s+=RC(-20,1000,W+40,300,'#10132c');
  const n=o.n==null?5:o.n;for(let i=0;i<n;i++){const x=mod(i*150+t*(i%2?-30:30),W+200)-100;s+=cz(i+3,t,{x,y:1230,s:1.25,walk:t*7+i,legs:true,mouth:o.ping?'o':'smile',eyes:'open',brow:o.ping?-.8:0})+
    RC(x+26,1075,24,38,'#7fe0ff',{rx:5,sw:3,sc:'#fff'})+CI(x+38,1094,46,'url(#cyanGlow)',{op:.7});
    if(o.ping){const q=eB(mp(t,.3+i*.25,.55+i*.25));s+=GR(`translate(${f(x)} ${f(900)}) scale(${f(q)})`,TX(0,0,70,'📩','#fff'))}}
  return s+(o.title?TX(360,230,o.ts||64,o.title,GOLD,{sw:10,sc:'#000',tf:`rotate(-3 360 230)`}):'')}
function calSkull(t){const k=eB(mp(t,0,.4)),d=Math.floor(t*14)%30+1;let s=dkk('#0a0814')+CI(360,640,420,'url(#redGlow)',{op:.35});
  s+=GR(`translate(360 560) scale(${f(k)})`,RC(-250,-260,500,520,'#f4f4fa',{rx:26,sw:9})+RC(-250,-260,500,110,RD,{rx:26,sw:9})+TX(0,-185,62,'DIA DA MORTE','#fff'));
  const fin=t>1.2,txt=fin?'??/??':String(d).padStart(2,'0')+'/'+String(1+Math.floor(t*9)%12).padStart(2,'0');
  s+=TX(360,640,130,txt,fin?RD:'#333',{sw:0,op:1});if(fin)s+=TX(360,860,50,'EXATAMENTE','#222');
  s+=GR(`translate(360 ${f(980)}) scale(${f(eB(mp(t,.8,1.3)))})`,TX(0,0,140,'💀','#fff'));return s}
function mystery(t,txt){let s=whoAmI(t);if(txt)s+=TX(360,1040,56,txt,'#fff',{sw:10,sc:'#000'});return s}
function stamp(t,lines,col=RD){const k=eB(mp(t,0,.25));return dkk('#08060f')+CI(360,640,520,'url(#redGlow)',{op:.4})+GR(`translate(360 640) rotate(-8) scale(${f(2.2-1.2*k)})`,RC(-300,-170,600,340,'none',{rx:20,sw:14,sc:col,op:k})+lines.split('|').map((l,i,a)=>TX(0,(i-(a.length-1)/2)*130+40,120,l,col,{op:k})).join(''))}
function bday(t){let s=pastel(t,'#2a1a4a','#6a3a8a')+sparkDust(t,30,'#ffd23a',6,1,60);
  s+=RC(160,760,400,40,'#8a5a30',{rx:8})+RC(210,640,300,120,'#ffb0d0',{rx:14,sw:8})+RC(210,610,300,40,'#fff',{rx:14,sw:6});
  for(let i=0;i<5;i++)s+=RC(235+i*52,560,12,50,['#4ad2ff','#ffd23a','#ff4a7a'][i%3],{sw:3})+EL(241+i*52,548+Math.sin(t*14+i)*2,9,15,'#ffb02a',{sw:2});
  s+=kk(t,{x:140,y:1290,s:1.5,mouth:'grin',eyes:'happy',aR:-130});
  return s+GR(`translate(360 280) scale(${f(eB(mp(t,.1,.5)))}) rotate(-4)`,TX(0,0,190,'18',GOLD,{sw:14,sc:'#000'})+TX(0,70,58,'ANOS','#fff',{sw:8,sc:'#000'}))}
function dreamAge(t){let s=pastel(t,'#ffd0a8','#ffe9a8')+sparkDust(t,20,'#fff',8,1,30);s+=kk(t,{x:360,y:1290,s:2.2,mouth:'grin',eyes:'happy',brow:.5,aR:-60});
  s+=thought(360,360,'VIVER ATÉ|OS 90',{size:74,pop:mp(t,.05,.4)});for(let i=0;i<5;i++){const q=mod(t*.6+i*.2,1);s+=TX(80+i*140,900-q*300,56,'🎂','#fff',{op:1-q})}return s}
function typingDots(t){return pm(t,'MENSAGEM...',' ',RD,{top:'A MENSAGEM DIZIA:',ts:46}).replace('','')+GR('translate(360 680)',[0,1,2].map(i=>CI(-60+i*60,Math.sin(t*9+i*.9)*14,16,'#fff')).join(''))}
function laugh(t,who){let s=pastel(t,'#cfe0ff','#ffe6a8');const p=who==='a'?az:kk;s+=p(t,{x:360,y:1290,s:2.3,mouth:'grin',eyes:'happy',brow:.6,tilt:Math.sin(t*14)*5,lift:Math.abs(Math.sin(t*10))*14});
  return s+TX(360,260,100,'HAHAHA',GOLD,{sw:12,sc:'#000',tf:`rotate(${f(-4+Math.sin(t*16)*3)} 360 260)`})+TX(360,380,34,who==='a'?'':'ACHEI QUE ERA BRINCADEIRA','#fff',{sw:8,sc:'#000'})}
function duoPhones(t,txt){let s=pastel(t,'#cfe0ff','#ffe6a8')+RC(-20,980,W+40,320,'#7a8aa8');
  s+=kk(t,{x:190,y:1290,s:1.8,mouth:'smile',aR:-50,eyes:'open'})+az(t,{x:530,y:1290,s:1.8,mouth:'smile',flip:-1,aR:-50,eyes:'open'});
  for(const x of[250,470])s+=RC(x-24,980,48,76,'#14141c',{rx:8,sw:4,sc:'#fff'})+RC(x-18,988,36,58,'#7fe0ff',{rx:5});
  return s+GR(`translate(360 250) scale(${f(eB(mp(t,.1,.4)))}) rotate(-3)`,TX(0,0,76,'MEU MELHOR','#fff',{sw:12,sc:'#000'})+TX(0,86,76,'AMIGO',GOLD,{sw:12,sc:'#000'}))}
function friendCry(t){let s=pastel(t,'#2a2a4a','#4a3a6a');s+=az(t,{x:360,y:1290,s:2.5,mouth:'sad',eyes:'open',brow:-1,tilt:Math.sin(t*6)*3,front:tears(t,.7)});
  return s+TX(360,240,100,'😭','#fff',{tf:`rotate(${f(Math.sin(t*9)*6)} 360 240)`})}
function bucket(t){const it=[['BEIJAR','UMA GAROTA'],['VIAJAR',''],['FAZER ALGO','INTERESSANTE']];let s=dkk('#14102a')+CI(360,640,420,'url(#amberGlow)',{op:.25});
  s+=RC(60,300,600,720,'#fff7dd',{rx:16,sw:9})+TX(360,390,56,'ANTES DE MORRER','#c0303a');
  it.forEach((l,i)=>{const y=520+i*180,k=eB(mp(t,.3+i*.5,.6+i*.5)),x=eB(mp(t,.9+i*.55,1.1+i*.55));s+=RC(100,y-34,64,64,'#fff',{rx:8,sw:7,sc:'#333',op:1})+TX(180,y-4,44,l[0],'#222',{an:'start'})+(l[1]?TX(180,y+42,44,l[1],'#222',{an:'start'}):'')+GR(`translate(132 ${y}) scale(${f(x)})`,TX(0,18,90,'✗',RD))});
  return s}
function dreamsRun(t){let s=pastel(t,'#ffd0a8','#ff8fa8');s+=RC(-20,1000,W+40,300,'#5a4a6a');for(let i=0;i<8;i++)s+=LN(mod(i*140-t*500,W+200)-100,1040+i%3*50,mod(i*140-t*500,W+200)+30,1040+i%3*50,'rgba(255,255,255,.4)',6);
  s+=kk(t,{x:200,y:1290,s:1.9,mouth:'grin',eyes:'happy',walk:t*14,legs:true,aR:-120})+az(t,{x:500,y:1290,s:1.9,mouth:'grin',eyes:'happy',walk:t*14+1,legs:true,aR:-120,flip:-1})+sparkDust(t,24,'#fff',3,1,120);
  return s+TX(360,250,80,'REALIZANDO',GOLD,{sw:11,sc:'#000',tf:`rotate(-3 360 250)`})+TX(360,340,80,'OS SONHOS','#fff',{sw:11,sc:'#000',tf:`rotate(-3 360 340)`})}
function food(t){const n=Math.min(5,1+Math.floor(t*3.2));let s=pastel(t,'#fff0c8','#ffb08a')+RC(40,860,640,40,'#b07a3a',{rx:10,sw:7})+RC(100,900,40,260,'#8a5a30')+RC(580,900,40,260,'#8a5a30');
  const em=['🍔','🍕','🍣','🍝','🌮'];for(let i=0;i<n;i++)s+=GR(`translate(${130+i*115} ${f(800-Math.sin(mp(t,i*.31,i*.31+.3)*Math.PI)*60)}) scale(${f(eB(mp(t,i*.31,i*.31+.25)))})`,TX(0,0,96,em[i],'#fff'));
  s+=kk(t,{x:150,y:1290,s:1.4,mouth:'grin',eyes:'happy'})+az(t,{x:570,y:1290,s:1.4,mouth:'grin',eyes:'happy',flip:-1});
  return s+TX(360,250,120,n+'/5',GOLD,{sw:12,sc:'#000',tf:`rotate(-3 360 250)`})+TX(360,350,62,'RESTAURANTES','#fff',{sw:10,sc:'#000'})}
function poolJump(t){const k=mp(t,0,.9),y=lerp(300,880,eI(k));let s=pastel(t,'#aee4ff','#e8faff')+RC(-20,900,W+40,400,'#2a9ae8')+RC(-20,880,W+40,30,'#7fd0ff',{op:.8});
  for(let i=0;i<6;i++)s+=LN(mod(i*140+t*60,W+100)-50,960+i%3*60,mod(i*140+t*60,W+100)+40,960+i%3*60,'rgba(255,255,255,.4)',6);
  if(k<1)s+=GR(`translate(${f(lerp(220,360,k))} ${f(y)}) rotate(${f(k*420)})`,kk(t,{x:0,y:0,s:1.3,mouth:'o',aL:-150,aR:150})+az(t,{x:90,y:20,s:1.3,mouth:'o',aL:-150,aR:150}));
  else{const q=mp(t,.9,1.6);for(let i=0;i<14;i++){const a=-Math.PI+i*.23;s+=CI(360+Math.cos(a)*q*260,880-Math.abs(Math.sin(a))*q*360+q*q*180,14*(1-q)+4,'#d8f4ff',{op:1-q})}s+=TX(360,500,130,'SPLASH!','#fff',{sw:14,sc:'#2a7ac8',tf:`rotate(-6 360 500)`})}
  return s+TX(360,240,54,'PULAMOS NA PISCINA','#fff',{sw:10,sc:'#000',tf:`rotate(-2 360 240)`})}
function cinema(t){let s=dkk('#120a1a')+RC(80,200,560,300,'#cfd8ff',{rx:10,sw:8,op:.9}+'')+TX(360,380,60,'🎬','#fff')+CI(360,240,440,'url(#moonGlow)',{op:.4});
  for(let r=0;r<3;r++)for(let c=0;c<5;c++)s+=RC(40+c*130,880+r*130,100,80,'#6a1a2a',{rx:16,sw:5});
  const k=mp(t,0,1.2);s+=kk(t,{x:lerp(-100,260,k),y:1290,s:1.5,mouth:'smirk',walk:t*8,legs:true,tilt:-8})+az(t,{x:lerp(-260,120,k),y:1290,s:1.5,mouth:'smirk',walk:t*8+1,legs:true,tilt:-8});
  return s+TX(360,120,58,'SHHH... ENTRAMOS','#fff',{sw:10,sc:'#000'})+TX(360,600,70,'ESCONDIDOS',GOLD,{sw:10,sc:'#000'})}
function clockShot(t,hh,mm,who,o={}){const nerv=o.nerv||0;let s=dkk('#0a0c20')+CI(360,560,380,'url(#redGlow)',{op:.25+nerv*.25});
  s+=CI(360,520,230,'#14183a',{sw:14,sc:'#fff'});for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=LN(360+Math.sin(a)*190,520-Math.cos(a)*190,360+Math.sin(a)*210,520-Math.cos(a)*210,'#fff',7)}
  const ma=(mm/60)*Math.PI*2,ha=((hh%12)/12+mm/720)*Math.PI*2;s+=LN(360,520,360+Math.sin(ha)*110,520-Math.cos(ha)*110,'#fff',14)+LN(360,520,360+Math.sin(ma)*165,520-Math.cos(ma)*165,RD,9)+CI(360,520,14,RD);
  s+=TX(360,200,110,hh+':'+String(mm).padStart(2,'0'),nerv?RD:'#fff',{sw:10,sc:'#000',tf:`rotate(${f(Math.sin(t*40)*nerv*2)} 360 200)`});
  return s+(who==='a'?az(t,{x:360,y:1290,s:1.7,mouth:'worry',brow:-1,eyes:'open',tilt:Math.sin(t*30)*nerv*2}):'')}
function hugg(t,txt){let s=pastel(t,'#2a2a4a','#6a4a6a');s+=kk(t,{x:270,y:1290,s:2.2,mouth:'sad',eyes:'closed',aR:70,tilt:6})+az(t,{x:450,y:1290,s:2.2,mouth:'sad',eyes:'closed',aL:-70,flip:-1,tilt:-6});
  return s+(txt?bubG(t,txt,330,64,{}):'')+sparkDust(t,16,'#ffd23a',5,1,30)}
function bigClock(t,a,b,tm){const sw=t>tm;let s=dkk(sw?'#05050a':'#0a0c20')+CI(360,640,520,'url(#redGlow)',{op:sw?.1:.4+.2*Math.sin(t*10)});
  s+=TX(360,720,200,sw?b:a,sw?'#fff':RD,{sw:14,sc:'#000',tf:`rotate(${f(sw?0:Math.sin(t*50)*2)} 360 720)`});return s+TX(360,330,60,sw?'ZERO.':'3... 2... 1...','#fff',{sw:10,sc:'#000'})}
function silenc(t){let s=dkk('#02020a');for(let i=0;i<5;i++)s+=CI(120+i*120,1100+Math.sin(t*3+i)*10,3,'#9fffa0',{op:.4+.5*Math.abs(Math.sin(t*4+i))});
  return s+TX(360,620,130,'NADA',Math.sin(t*20)>.9?'#333':'#fff',{sw:0})+TX(360,760,90,'ACONTECEU','#fff')+TX(360,900,50,'...','#888')}
function cheer(t){let s=pastel(t,'#cfffd8','#ffe6a8')+sparkDust(t,30,'#ffd23a',2,1,100);s+=az(t,{x:360,y:1290,s:2.4,mouth:'grin',eyes:'happy',aL:-140,aR:140,lift:Math.abs(Math.sin(t*9))*30,brow:.6});
  return s+TX(360,250,96,'ERRADA!',GOLD,{sw:12,sc:'#000',tf:`rotate(${f(-4+Math.sin(t*14)*3)} 360 250)`})+TX(360,360,60,'✔','#2ac85a')}
function vibe(t){return pm(t,'NOVA MENSAGEM','...',RD,{vib:10,top:'BZZZT!',ts:100,tc:GOLD,rot:Math.sin(t*50)*6})}
function kidStare(t,txt,o={}){let s=dkk(o.bg||'#0a0814')+CI(360,700,420,o.g||'url(#cyanGlow)',{op:.5});s+=kk(t,{x:360,y:1300,s:2.8,mouth:o.m||'o',eyes:'open',brow:-1,tilt:Math.sin(t*20)*(o.sh||0)});
  return s+(txt?TX(360,230,o.size||74,txt,o.col||'#fff',{sw:12,sc:'#000'}):'')}
function countdown(t){const tot=600-Math.floor(t*95),m=Math.floor(tot/60),sc=tot%60;let s=dkk('#14040a')+CI(360,640,560,'url(#redGlow)',{op:.5+.3*Math.sin(t*14)});
  return s+TX(360,360,64,'VOCÊ MORRERÁ EM','#fff',{sw:10,sc:'#000'})+TX(360,720,230,m+':'+String(sc).padStart(2,'0'),RD,{sw:16,sc:'#fff',tf:`rotate(${f(Math.sin(t*40)*2)} 360 720)`})+TX(360,900,56,'MINUTOS','#fff',{sw:8,sc:'#000'})}
function runStreet(t,o={}){let s=dkk('#0b1030')+CI(580,170,70,'#e8ecff',{op:.9});for(let i=0;i<5;i++)s+=RC(mod(i*180-t*700,W+300)-150,500+i%2*100,120,500,'#171c4a');
  s+=RC(-20,1000,W+40,300,'#10132c');for(let i=0;i<6;i++)s+=RC(mod(i*200-t*900,W+400)-200,1130,120,14,'#e8d08a');
  s+=GR(`translate(0 ${f(Math.sin(t*22)*8)})`,kk(t,{x:360,y:1220,s:2.0,mouth:'o',eyes:'open',brow:-1,walk:t*20,legs:true,tilt:14,aL:-60,aR:60}));
  for(let i=0;i<8;i++){const y=700+i*60;s+=LN(mod(i*97-t*1600,W+400)+300,y,mod(i*97-t*1600,W+400)+420,y,'rgba(255,255,255,.5)',5)}
  return s+(o.txt?TX(360,240,o.size||90,o.txt,RD,{sw:12,sc:'#fff',tf:`rotate(-4 360 240)`}):'')}
function callMom(t){let s=dkk('#0a0c22')+CI(360,640,420,'url(#cyanGlow)',{op:.4});const r=1+.08*Math.sin(t*16);
  s+=GR(`translate(360 600) scale(${f(r)})`,CI(0,0,180,'#1a2a5a',{sw:10,sc:'#4ad2ff'})+TX(0,-10,140,'📞','#fff')+TX(0,140,50,'MÃE','#fff'));
  for(let i=0;i<3;i++){const q=mod(t*1.4+i*.33,1);s+=CI(360,600,180+q*240,'none',{sw:8,sc:'#4ad2ff',op:1-q})}
  return s+TX(360,1000,60,'CHAMANDO...','#9ab',{op:.6+.4*Math.sin(t*10)})}
function shout(t){let s=dkk('#14040a')+CI(360,700,520,'url(#redGlow)',{op:.4});s+=kk(t,{x:360,y:1300,s:2.8,mouth:'open',eyes:'open',brow:-1,aL:-110,aR:110,tilt:Math.sin(t*30)*3});
  return s+GR(`translate(360 330) scale(${f(1+.1*Math.sin(t*20))}) rotate(-5)`,TX(0,0,120,'SOCORRO!',RD,{sw:14,sc:'#fff'}))}
function popMsg(t,txt){let s=dkk('#080612')+CI(360,640,520,'url(#cyanGlow)',{op:.35});const k=eB(mp(t,.1,.4));
  s+=GR(`translate(360 ${f(lerp(-100,640,eO(mp(t,0,.3))))}) scale(${f(.8+.2*k)})`,RC(-300,-110,600,220,'#1a1a3a',{rx:36,sw:8,sc:'#4ad2ff'})+TX(-260,-30,32,'✉  NOVA MENSAGEM','#8fa0c8',{an:'start'})+TX(0,50,52,txt,'#fff'));return s}
function freeze(t){let s=dkk('#0a0c20')+CI(360,700,460,'url(#cyanGlow)',{op:.4});s+=kk(t,{x:360,y:1300,s:2.8,mouth:'o',eyes:'open',brow:-1,aL:-30,aR:30});
  for(let i=0;i<10;i++)s+=PA(`M${60+i*60},${f(100+Math.sin(i)*30)} l14,40 l-14,10z`,'#bfe6ff',{op:.5});return s+TX(360,230,110,'PAREI.','#fff',{sw:12,sc:'#000'})}
function lookBack(t){const k=eIO(mp(t,0,.7));let s=dkk('#0b0e22')+CI(360,700,460,'url(#cyanGlow)',{op:.3});
  s+=kk(t,{x:360,y:1300,s:2.8,mouth:'o',eyes:'open',brow:-1,lx:lerp(.9,-.9,k),tilt:lerp(8,-8,k),flip:k>.5?-1:1});return s+TX(360,230,70,'OLHEI PARA TRÁS','#fff',{sw:12,sc:'#000'})}
function streetFriend(t){let s=dkk('#0b1030')+CI(580,170,70,'#e8ecff',{op:.9});for(let i=0;i<4;i++)s+=RC(i*190-10,540+i%2*80,170,480,'#171c4a');
  s+=RC(-20,980,W+40,320,'#10132c');for(let i=0;i<8;i++)s+=RC(i*100,1120,60,12,'#e8d08a');
  const f2=.5+.5*Math.sin(t*9);s+=CI(360,820,260,'url(#cyanGlow)',{op:.35*f2});
  s+=az(t,{x:360,y:1040,s:1.1,mouth:'flat',eyes:'open',brow:-.2,bob:.1,aR:-40})+RC(334,870,50,70,'#7fe0ff',{rx:8,sw:4,sc:'#fff'})+CI(360,905,70,'url(#cyanGlow)',{op:.8});
  return s+TX(360,200,60,'MEU AMIGO','#fff',{sw:10,sc:'#000'})+TX(360,280,60,'NO MEIO DA RUA',RD,{sw:10,sc:'#000'})}
function friendSmile(t,txt,o={}){const k=eO(mp(t,0,.6));let s=dkk('#0a0610')+CI(360,740,480,'url(#redGlow)',{op:.4});
  s+=az(t,{x:360,y:1320,s:3.0,mouth:k>.4?'grin':'flat',eyes:'open',brow:k>.4?.9:-.2,tilt:Math.sin(t*3)*2,lift:-k*0});
  if(k>.5)s+=[-1,1].map(q=>CI(360+q*62,640,70,'url(#redGlow)',{op:.6})).join('');return s+(txt?bubG(t,txt,300,o.size||60,{}):'')}
function ask(t){let s=dkk('#0a0c20')+CI(360,700,460,'url(#cyanGlow)',{op:.3});s+=kk(t,{x:360,y:1300,s:2.8,mouth:'o',eyes:'open',brow:-1,tilt:Math.sin(t*5)*4});
  return s+GR(`translate(360 340) rotate(${f(Math.sin(t*6)*6)})`,TX(0,0,230,'?',GOLD,{sw:14,sc:'#000'}))+TX(360,1000,0,'','#fff')}
function cityRing(t,o={}){let s=dkk('#080a1c');const n=o.big?5:4;for(let c=0;c<n;c++)for(let r=0;r<6;r++){const x=70+c*145,y=170+r*190,d=(c+r)*.08,on=t>d;
    s+=GR(`translate(${f(x+(on?Math.sin(t*70+c+r)*5:0))} ${f(y)})`,(on?CI(0,0,70,'url(#redGlow)',{op:.8}):'')+RC(-30,-52,60,104,'#14141c',{rx:12,sw:4,sc:on?RD:'#4a4a5a'})+RC(-24,-42,48,84,on?'#ff7a88':'#05050c',{rx:6}))}
  return s+GR(`translate(360 640) scale(${f(eB(mp(t,.3,.7)))})`,TX(0,0,100,'TODOS OS','#fff',{sw:14,sc:'#000'})+TX(0,100,100,'CELULARES',RD,{sw:14,sc:'#000'}))}
function ringWave(t){let s=nightCity(t,{n:5,ping:false});for(let i=0;i<4;i++){const q=mod(t*1.2+i*.25,1);s+=CI(360,640,q*800,'none',{sw:14,sc:RD,op:1-q})}
  return s+TX(360,230,56,'AO MESMO TEMPO',RD,{sw:12,sc:'#fff',tf:`rotate(-3 360 230)`})}
function noDate(t){return pm(t,'NOVA MENSAGEM','DATA:|-- / --',RD,{top:'NINGUÉM RECEBEU',ts:50,sp:.6})+TX(360,1180,100,'DATA',RD,{sw:0,op:0})}
function sameName(t){let s=dkk('#06040c');for(let c=0;c<4;c++)for(let r=0;r<5;r++){const x=100+c*170,y=200+r*210,on=t>(c+r)*.12;s+=GR(`translate(${x} ${y})`,RC(-60,-90,120,180,'#14141c',{rx:16,sw:4,sc:RD})+RC(-52,-78,104,156,'#05050c',{rx:10})+(on?TX(0,6,26,'?????',RD):''))}
  return s+TX(360,1180,60,'O MESMO NOME','#fff',{sw:10,sc:'#000'})}
function target(t){const k=eB(mp(t,0,.3));let s=dkk('#14040a')+CI(360,640,540,'url(#redGlow)',{op:.6});s+=kk(t,{x:360,y:1300,s:2.8,mouth:'o',eyes:'open',brow:-1});
  s+=GR(`translate(360 760) scale(${f(2.4-1.4*k)}) rotate(${f(t*60)})`,CI(0,0,260,'none',{sw:12,sc:RD})+CI(0,0,150,'none',{sw:8,sc:RD})+LN(-320,0,-90,0,RD,10)+LN(90,0,320,0,RD,10)+LN(0,-320,0,-90,RD,10)+LN(0,90,0,320,RD,10));
  return s+TX(360,220,130,'O MEU.',RD,{sw:14,sc:'#fff'})}
function trust(t){let s=dkk('#0a0c20')+CI(180,700,300,'url(#cyanGlow)',{op:.35})+CI(540,700,300,'url(#redGlow)',{op:.35});
  s+=kk(t,{x:190,y:1290,s:1.9,mouth:'worry',eyes:'open',brow:-1})+az(t,{x:530,y:1290,s:1.9,mouth:'smirk',eyes:'open',brow:.5,flip:-1});
  return s+GR(`translate(360 340) scale(${f(1+.06*Math.sin(t*8))})`,TX(0,0,80,'VOCÊ',  '#fff',{sw:12,sc:'#000'})+TX(0,86,80,'CONFIARIA?',GOLD,{sw:12,sc:'#000'}))}
function part2(t){let s=mystery(t,'');return s+TX(360,120,110,'PARTE 2',RD,{sw:14,sc:'#fff',tf:`rotate(${f(-4+Math.sin(t*10)*2)} 360 120)`})+TX(360,940,44,'QUEM ESTÁ ENVIANDO?','#fff',{sw:10,sc:'#000'})}
