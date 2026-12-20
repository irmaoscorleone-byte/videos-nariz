// ===== Escola dos anos de vida =====
const HEL={skin:SK.light,hair:'#6a2a8a',hs:'bun',gl:true,shirt:'#8a5ae0',pants:'#3f3a55',shoe:'#e8e8f0',irisC:'#8a5ae0'};
const hel=(t,o={})=>pq(HEL,Object.assign({x:360,y:1130,s:1.9,t,bob:.5,shadow:false,mouth:'smirk',brow:.8},o));

const ageTag=(x,y,n,col,lab='anos')=>GR(`translate(${f(x)} ${f(y)})`,CI(0,-8,50,col===RD?'url(#redGlow)':'url(#cyanGlow)',{op:.6})+RC(-52,-34,104,40,'rgba(10,12,34,.85)',{rx:14,sw:3,sc:col})+TX(0,-4,22,fmtN(n)+' '+lab,col));
function classroom(t,o={}){let s=RC(-20,-20,W+40,H+40,o.wall||'#f2e6b8')+RC(-20,880,W+40,420,o.floor||'#c9a066')+RC(-20,870,W+40,16,'#8a6a40');
  s+=RC(70,130,580,280,'#c9a066',{rx:10,sw:6})+RC(86,146,548,248,'#1f4a3a')+(o.board?TX(360,290,70,o.board,'rgba(255,255,255,.85)',{tf:`rotate(-2 360 290)`}):'')+RC(100,410,520,14,'#8a6a40');
  s+=RC(470,450,180,280,'#7fb8e8',{sw:6,sc:'#fff',op:.0});
  s+=Array.from({length:3},(_,i)=>`<g>${RC(40+i*220,800,190,24,'#b07a3a',{rx:6,sw:5})}${RC(60+i*220,824,14,100,'#7a5a30')}${RC(196+i*220,824,14,100,'#7a5a30')}</g>`).join('');
  return s+(o.dim?RC(-20,-20,W+40,H+40,`rgba(10,10,40,${o.dim})`):'')}
function schoolFront(t){const b=Math.abs(Math.sin(t*5))*8;let s=RC(-20,-20,W+40,H+40,'url(#gSky)')+CI(580,160,100,'url(#sunGlow)')+cloudsDay(t,220,25)+RC(-20,880,W+40,420,'#8fd88a')+RC(60,420,600,470,'#f59a7a',{sw:8})+PA('M30,430 L360,230 L690,430Z','#c0503a',{sw:8})+RC(280,600,160,290,'#7a4a2a',{sw:7})+[0,1].map(i=>RC(100+i*400,520,140,120,'#bfe6ff',{sw:6})).join('')+RC(220,360,280,70,'#fff',{rx:12,sw:6})+TX(360,412,50,'ESCOLA','#c0303a')+LN(360,230,360,100,'#555',6)+PA(`M360,100 L${f(450+Math.sin(t*6)*12)},130 L360,160Z`,RD);
  for(let i=0;i<5;i++){const m=crowdMember(100+i),x=mod(i*180+t*160,W+200)-60;s+=pq(m,{x,y:1090+(i%2)*60,s:.8,t,walk:t*12+i,mouth:'grin',shadow:true,lift:(i%2?Math.abs(Math.sin(t*8+i))*20:0)})}
  return s}
function yearsHour(t){const q=mod(t*.5,1);let s=bgG('#1a1040','sunGlow',.4)+GR('translate(360 620) scale(1.1)',RC(-110,-290,220,30,'#7a5a30',{rx:10,sw:6})+RC(-110,260,220,30,'#7a5a30',{rx:10,sw:6})+PA('M-90,-260 L90,-260 L12,0 L90,260 L-90,260 L-12,0Z','rgba(200,230,255,.25)',{sw:7,sc:'#cfd8ff'})+PA(`M-${f(80*(1-q))},-${f(250-q*20)} L${f(80*(1-q))},-${f(250-q*20)} L0,-${f(40*(1-q))}Z`,GOLD)+PA(`M-${f(14+q*70)},250 L${f(14+q*70)},250 L0,${f(250-q*190)}Z`,GOLD)+RC(-3,-30,6,280,GOLD));
  return s+TX(360,230,100,'ANOS',GOLD,{sw:10,sc:'#5a3a10'})+sparkDust(t,18,GOLD,5,-1,40)}
function examPaper(t,grade,o={}){const good=grade>=5,col=good?GRN:RD;const k=eB(mp(t,.15,.5)),sh=Math.sin(t*60)*(t>.3&&t<.5?8:0);
  let s=RC(-20,-20,W+40,H+40,good?'#1a3a2a':'#3a1a24')+CI(360,640,520,good?'rgba(51,209,122,.25)':'url(#redGlow)',{op:.7})+
   GR(`translate(${f(360+sh)} 640) rotate(${f(-5+Math.sin(t*3)*2)})`,RC(-230,-340,460,680,'#fffdf0',{rx:12,sw:6,sc:'#8a8a70'})+[0,1,2,3,4,5,6].map(i=>LN(-180,-250+i*60,i%3===2?60:170,-250+i*60,'#9aa0c0',6)).join('')+TX(-160,-290,34,'PROVA DE MATEMÁTICA','#5a5a7a',{an:'start'})+
   GR(`translate(110 170) rotate(-14) scale(${f(.2+k*.8+(k>0&&k<1?.3*(1-k):0))})`,CI(0,0,120,'none',{sw:14,sc:col})+TX(0,40,120,String(grade),col)));
  const q=mp(t,.5,1.5);if(q>0)s+=GR(`translate(360 ${f(500-q*160)})`,TX(0,0,110,(good?'+':'-')+Math.abs(good?10:10)+' ANOS',col,{sw:10,sc:'#000',op:1-q*q}));
  return s+(good?sparkDust(t,18,'#fff',3,1,70):'')}
function counterBig(t,from,to,col,o={}){const k=eO(mp(t,0,o.d||1.0)),n=Math.round(lerp(from,to,k)),pul=1+.04*Math.sin(t*10);
  let s=RC(-20,-20,W+40,H+40,o.bg||'#10132c')+CI(360,620,520,col===RD?'url(#redGlow)':col===GRN?'rgba(51,209,122,.3)':'url(#sunGlow)',{op:.7});
  s+=GR(`translate(360 600) scale(${f(pul)})`,CI(0,0,260,'none',{sw:18,sc:col,op:.4})+TX(0,70,230,String(n),col,{sw:14,sc:'#000'})+TX(0,170,70,'ANOS',col,{sw:8,sc:'#000'}));
  if(o.delta)s+=GR(`translate(360 ${f(300-k*40)})`,TX(0,0,110,o.delta,col,{sw:10,sc:'#000',op:clamp(k*3)}));
  return s+(o.big?'':'')}
function narSlump(t){let s=classroom(t,{dim:.2});
  for(let i=0;i<6;i++)s+=GR(`translate(${60+i*110+Math.sin(t*3+i)*6} ${300+i*130}) rotate(${-10+i*8})`,RC(-60,-80,120,160,'#fffdf0',{sw:4,sc:'#8a8a70',rx:6})+CI(18,30,40,'none',{sw:7,sc:RD})+TX(18,50,52,String(i%2),RD));
  return s+pq(NAR,{x:360,y:1180,s:1.6,t,mouth:'sad',brow:-.8,tilt:Math.sin(t*2)*6,shadow:true,front:RC(-60,-170,0,0,'none')})+TX(360,200,72,'ÚLTIMO LUGAR',RD,{sw:10,sc:'#fff',tf:`rotate(-6 360 200)`})}
function helEntrance(t){const k=eO(mp(t,0,.8));let s=classroom(t,{dim:.1})+RC(-20,-20,W+40,H+40,'rgba(138,90,224,.15)');
  for(let i=0;i<5;i++){const m=crowdMember(120+i);s+=pq(m,{x:80+i*140,y:1100+(i%2)*50,s:.8,t,mouth:'o',eyes:'open',aL:140,aR:-140,shadow:true})}
  s+=CI(360,640,380*k,'url(#sunGlow)',{op:.5})+hel(t,{x:360+(1-k)*400,y:1130,s:1.5,mouth:'smirk',walk:k<1?t*8:null,shadow:true});
  return s+ageTag(360,300,400,GOLD)+[0,1,2,3,4,5].map(i=>sparkle(100+i*105,260+Math.sin(t*5+i)*30,16,GOLD,t*2+i)).join('')}
function helStars(t){let s=bgG('#2a1a5a','sunGlow',.4);for(let i=0;i<12;i++){const a=i*Math.PI/6+t,r=300+Math.sin(t*3+i)*30;s+=sparkle(360+Math.cos(a)*r,560+Math.sin(a)*r*.9,22+Math.sin(t*6+i)*6,GOLD,t)}
  return s+hel(t,{brow:.5,mouth:'smile'})+TX(360,230,56,'A MAIS INTELIGENTE','#fff',{sw:8,sc:'#4a2a8a'})}
function helGlint(t,o={}){return bgG(o.bg||'#1a0a2a','amberGlow',.2)+hel(t,Object.assign({mouth:'smirk',brow:1},o))+(o.glint!==0?sparkle(360+30,560-50,18+Math.sin(t*12)*6,'#fff',t*3):'')}
function examRoom(t,o={}){let s=classroom(t,{dim:.15});
  for(let i=0;i<3;i++){const m=crowdMember(130+i);s+=pq(m,{x:130+i*230,y:960,s:.75,t,mouth:'flat',eyes:'open',lx:Math.sin(t*3+i),shadow:false})}
  s+=pq(HEL,{x:560,y:1010,s:1.0,t,mouth:'smirk',brow:.6,tilt:o.lean?-14:0,shadow:true,lx:-1})+pq(NAR,{x:190,y:1010,s:1.0,t,mouth:'worry',brow:-.4,shadow:true,lx:1,tilt:o.lean?8:0});
  return s+CI(360,150,70,'#fff',{sw:6,sc:'#555'})+LN(360,150,360+Math.sin(t*6)*30,100,'#222',6)+LN(360,150,360+Math.cos(t*.7)*20,190,'#222',6)}
function noteFly(t){const k=eIO(mp(t,.2,1.2));let s=examRoom(t,{lean:1});const x=lerp(560,190,k),y=lerp(900,930,k)-Math.sin(k*Math.PI)*260;
  return s+GR(`translate(${f(x)} ${f(y)}) rotate(${f(k*540)})`,CI(0,0,34,'#fffdf0',{sw:5,sc:'#8a8a70'})+PA('M-20,-8 L10,12 M-10,-18 L20,4','none',{sw:3,sc:'#9aa0c0'}))+TX(360,330,70,'PSIU...','#fff',{sw:8,sc:'#4a2a8a',op:.9})}
function copyScene(t){let s=classroom(t,{dim:.1})+RC(60,740,600,240,'#b07a3a',{rx:14,sw:6})+RC(160,560,400,230,'#fffdf0',{rx:8,sw:5,sc:'#8a8a70',tf:'rotate(-3 360 700)'});
  for(let i=0;i<5;i++){const a=mp(t,i*.15,i*.15+.3);s+=LN(200,600+i*34,200+a*(i%2?240:300),600+i*34,'#2a3a8a',8)}
  s+=GR(`translate(${f(420+Math.sin(t*14)*10)} ${f(620+Math.cos(t*10)*8)}) rotate(-35)`,RC(-9,-150,18,160,'#ffd23a',{rx:6,sw:5})+PA('M-9,10 L9,10 L0,36Z','#3b2d42'));
  return s+pq(NAR,{x:360,y:1300,s:1.1,t,mouth:'grin',eyes:'happy',brow:.3,shadow:false,lift:0})}
function dualCounter(t,ph){const k1=eO(mp(t,0,.8)),k2=ph>1?eO(mp(t,0,.9)):0;let s=RC(-20,-20,W+40,H+40,'#10132c')+CI(180,640,300,'url(#cyanGlow)',{op:.4})+CI(540,640,300,'url(#amberGlow)',{op:.4});
  const base=1000,mh=ph>1?(14+10*k1)*0+260*(1):0;
  s+=RC(80,base-180-k1*60,200,180+k1*60,TEAL,{rx:20,sw:6})+RC(440,base-380-(ph>1?k2*120:0),200,380+(ph>1?k2*120:0),GOLD,{rx:20,sw:6});
  s+=pq(NAR,{x:180,y:base-180-k1*60+10,s:.55,t,mouth:'smile',shadow:false,legs:false})+pq(HEL,{x:540,y:base-380-(ph>1?k2*120:0)+10,s:.7,t,mouth:'grin',brow:.7,shadow:false,legs:false});
  s+=GR(`translate(180 ${f(260-k1*30)})`,TX(0,0,110,'+10',TEAL,{sw:10,sc:'#000',op:clamp(k1*4)}))+(ph>1?GR(`translate(540 ${f(300-k2*40)}) scale(${f(1+.2*Math.sin(t*10))})`,TX(0,0,140,'+20',GOLD,{sw:10,sc:'#000',op:clamp(k2*4)})):'');
  return s+TX(180,1120,40,'EU',TEAL)+TX(540,1120,40,'HELENA',GOLD)}
function studentsHalf(t,half){let s=RC(-20,-20,W+40,H+40,'#16183a');
  for(let i=0;i<6;i++){const cx=130+(i%2)*460,cy=200+Math.floor(i/2)*370,m=crowdMember(140+i),q=eB(mp(t,i*.07,i*.07+.3));
    s+=`<clipPath id="sh${i}"><rect x="${cx-130}" y="${cy-150}" width="260" height="300" rx="26"/></clipPath>`+RC(cx-130,cy-150,260,300,'#252a66',{rx:26,sw:5,sc:'#0a0a30'})+`<g clip-path="url(#sh${i})">${pq(m,{x:cx,y:cy+250,s:1.0*(.6+.4*q),t,mouth:half?'sad':'smile',brow:half?-.7:0,eyes:'open',shadow:false})}</g>`;
    const bw=220,fill=half?mp(t,.4,1.1)*-.5+1:1;s+=RC(cx-bw/2,cy+160,bw,22,'#3a3f6a',{rx:11})+RC(cx-bw/2,cy+160,bw*fill,22,fill>.7?GRN:RD,{rx:11})}
  return s+(half?TX(360,640,90,'50%',RD,{sw:10,sc:'#000',op:.7+.3*Math.sin(t*8)}):'')}
function helLazy(t){return classroom(t,{dim:.1})+RC(120,720,480,260,'#b07a3a',{rx:14,sw:6})+RC(200,640,320,110,'#fffdf0',{rx:8,sw:5,sc:'#8a8a70'})+TX(360,720,50,'(em branco)','#aaa')+hel(t,{x:360,y:1200,s:1.3,mouth:'smile',eyes:'closed',tilt:Math.sin(t*2)*6,brow:0,shadow:false})+[0,1,2].map(i=>{const q=mod(t*.6+i/3,1);return TX(520+i*30+q*40,640-q*200,50+i*12,'Z','#fff',{op:1-q,sw:5,sc:'#4a2a8a'})}).join('')}
function jurosHel(t){let s=RC(-20,-20,W+40,H+40,'#1a0a2a')+CI(360,640,520,'url(#redGlow)',{op:.4});
  for(let i=0;i<20;i++){const q=mod(t*.5+i/20,1),x=(i*83)%W;s+=TX(x,-60+q*1400,50+(i%3)*20,i%2?'%':'⏳',i%2?GOLD:'#fff',{op:.5*(1-q*.4)})}
  return s+hel(t,{mouth:'grin',brow:1,irisC:'#ff2e3e'})+RC(-20,-20,W+40,H+40,'rgba(0,0,0,.1)')}
function penName(t){const n='TEO',k=mp(t,.2,1.3);let s=RC(-20,-20,W+40,H+40,'#2a2540')+CI(360,640,520,'url(#amberGlow)',{op:.3})+RC(60,300,600,700,'#fffdf0',{rx:12,sw:6,sc:'#8a8a70'})+TX(360,380,34,'NOME:','#5a5a7a');
  s+=`<clipPath id="pn"><rect x="0" y="480" width="${f(120+k*460)}" height="200"/></clipPath><g clip-path="url(#pn)">${TX(360,640,180,n,'#2a3a8a',{tf:'skewX(-10)'})}</g>`;
  return s+GR(`translate(${f(120+k*460)} ${f(640+Math.sin(t*20)*8)}) rotate(-40)`,RC(-9,-170,18,170,'#ffd23a',{rx:6,sw:5})+PA('M-9,0 L9,0 L0,30Z','#3b2d42'))}
function blankHand(t){const k=eO(mp(t,0,1.0));let s=classroom(t,{dim:.15})+RC(60,820,600,50,'#b07a3a',{rx:10,sw:6})+RC(-20,-20,W+40,H+40,'rgba(0,0,0,0)');
  s+=pq({skin:SK.light,hair:'#bbb',hs:'tufts',mus:'#bbb',gl:true,shirt:'#4a5a7a',pants:'#2a2a3a',shoe:'#1a1a2a'},{x:520,y:1010,s:1.2,t,mouth:'o',brow:-.6,shadow:true})+GR(`translate(${f(lerp(200,480,k))} ${f(lerp(960,790,k))}) rotate(${f(-10+k*8)})`,RC(-90,-120,180,240,'#fffdf0',{rx:8,sw:5,sc:'#8a8a70'})+TX(0,-60,30,'TEO','#2a3a8a'))+pq(NAR,{x:140,y:1100,s:1.1,t,mouth:'flat',brow:.4,shadow:true,aL:80,aR:-8});
  return s}
function zeroSlam(t){const k=eB(mp(t,0,.3)),sh=Math.sin(t*80)*14*Math.exp(-t*7);return RC(-20,-20,W+40,H+40,'#2a0a14')+CI(360,640,540,'url(#redGlow)',{op:.7})+GR(`translate(${f(360+sh)} 640) rotate(-8) scale(${f(.2+k*.9)})`,CI(0,0,260,'none',{sw:30,sc:RD})+TX(0,110,340,'0',RD,{sw:18,sc:'#fff'}))+(t<.12?RC(0,0,W,H,'#fff',{op:.7}):'')}
function helCounter(t,mode){const fall=mode==='fall',k=fall?eIO(mp(t,0,1.4)):0,n=fall?Math.round(lerp(400,12,k)):400,jit=mode==='freeze'?Math.sin(t*70)*10:0;
  let s=RC(-20,-20,W+40,H+40,'#1a0a2a')+CI(360,400,420,'url(#redGlow)',{op:.4});
  s+=hel(t,{y:1320,s:1.7,mouth:fall?'open':'o',brow:-1,eyes:'open',lx:Math.sin(t*20)*.6,shadow:false,tilt:Math.sin(t*30)*(fall?6:2)});
  return s+GR(`translate(${f(360+jit)} 300)`,RC(-230,-110,460,200,'rgba(10,12,34,.9)',{rx:30,sw:6,sc:fall?RD:GOLD})+TX(0,40,130,String(n),fall?RD:GOLD)+(mode==='freeze'?TX(0,80,34,'ERRO',RD,{op:.5+.5*Math.sin(t*20)}):''))}
function grabShot(t){return RC(-20,-20,W+40,H+40,'#1a1a3a')+CI(360,640,520,'url(#redGlow)',{op:.3})+GR(`translate(${f(Math.sin(t*50)*3)} 0)`,RC(-40,540,560,170,SK.brown,{rx:80,sw:6})+RC(-60,520,200,210,'#e0b86a',{rx:30,sw:6})+GR('translate(380 630)',RC(-70,-210,140,420,SK.light,{rx:60,sw:6,tf:'rotate(-14)'})+[-110,-40,30,100].map(y=>RC(-60,y,120,34,SK.light,{rx:17,sw:5})).join('')+RC(-40,-230,80,60,SK.light,{rx:28,sw:5}))+RC(520,590,200,70,'#8a5ae0',{rx:30,sw:6}))+sparkDust(t,10,'#fff',3,1,50)}
function shadowsWall(t){let s=RC(-20,-20,W+40,H+40,'#0a0818')+CI(360,500,520,'url(#redGlow)',{op:.3});
  for(let i=0;i<7;i++){const x=60+i*100,k=eO(mp(t,i*.1,i*.1+.6));s+=GR(`translate(${x} ${f(1300-k*(520+(i%3)*80))})`,PA('M-40,0 L-34,-300 L-18,-380 L-10,-300 L0,-420 L10,-300 L24,-390 L30,-300 L40,-320 L44,0Z','#000',{op:.9})+[ -10,10].map(q=>EL(q*3,-250,6,10,'#ff2e3e')).join(''))}
  return s+TX(360,230,90,'COBRAR','#ff2e3e',{sw:8,sc:'#000',op:.8+.2*Math.sin(t*9)})}
function povTurn(t){const k=eIO(mp(t,0,1.4));let s=classroom(t,{dim:.5,wall:'#3a3a5a',floor:'#2a2a3a'});
  return GR(`translate(${f(-k*500)} 0)`,s+pq({skin:'#05050c',hair:'#05050c',hs:'curly',shirt:'#05050c',pants:'#05050c',shoe:'#05050c'},{x:900,y:1100,s:1.3,t,eyes:'closed',shadow:false})+[-1,1].map(q=>glowEye(900+q*30,1100-390+6,8,RD)).join(''))}
function standing(t){let s=RC(-20,-20,W+40,H+40,'#0a0818')+CI(360,500,520,'url(#redGlow)',{op:.3})+RC(-20,980,W+40,300,'#10102a');
  for(let r=0;r<3;r++)for(let c=0;c<4;c++){const k=eO(mp(t,(r+c)*.07,(r+c)*.07+.5)),x=80+c*190+(r%2)*40,y=1010-r*210+(1-k)*60,sc=1.0-r*.18;
    s+=pq({skin:'#0a0a14',hair:'#0a0a14',hs:crowdMember(r*4+c).hs,shirt:'#10102a',pants:'#0a0a1c',shoe:'#06060e'},{x,y,s:sc,t,eyes:'closed',mouth:'flat',cheek:false,shadow:false})+[-1,1].map(q=>glowEye(x+q*24*sc,y-300*sc+5,9*sc,RD)).join('')}
  return s}
function teacherShadow(t){return eyesDark2(t)+GR('translate(360 1000)',RC(-260,-60,520,160,'#2a1a10',{rx:12,sw:6,sc:'#000'})+RC(-120,-120,240,70,'#fffdf0',{rx:6,sw:4,sc:'#8a8a70'})+TX(0,-70,30,'DÍVIDAS','#7a2a2a'))+TX(360,330,260,'?','#fff',{sw:14,sc:'#000',op:.8})}
