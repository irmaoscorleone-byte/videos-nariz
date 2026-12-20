const GRN='#33ff88';
function titleP(t,a,b,ca='#4ad2ff'){const q=eB(t/.3);let s=blk('#07060f')+CI(360,620,520,'url(#redGlow)',{op:.45});
  s+=GR(`translate(360 560) scale(${f(.3+.7*q)}) rotate(${f(Math.sin(t*50)*2*Math.exp(-t*4))})`,TX(4,4,150,a,ca,{op:.8})+TX(-4,-4,150,a,RD,{op:.8})+TX(0,0,150,a,'#fff',{sw:12,sc:'#000'}));
  if(b)s+=GR(`translate(360 770) scale(${f(eB(mp(t,.3,.6)))})`,TX(0,0,90,b,'#ffd23a',{sw:10,sc:'#000'}));
  return s+(t<.15?RC(0,0,W,H,'#fff',{op:.7}):'')}
function runRoom(t,dir=1){const x=lerp(dir>0?-120:840,dir>0?840:-120,mp(t,0,1.0));let s=room(t,{dim:.35,win:false})+RC(-20,1000,W+40,300,'#10122d');
  for(let i=0;i<8;i++){const lx=mod(i*160-t*900*dir,W+300)-100;s+=LN(lx,300+i*80,lx+dir*160,300+i*80,'rgba(255,255,255,.12)',5)}
  s+=pq(ME,{x,y:1130,s:1.5,t,walk:t*22,flip:dir,mouth:'o',brow:-.9,aL:-30,aR:30,shadow:true})+[0,1,2].map(i=>pq(ME,{x:x-dir*(60+i*60),y:1130,s:1.5,t,walk:t*22,flip:dir,shadow:false,eyes:'open'}).replace('<g','<g opacity="'+f(.12-i*.03)+'"')).join('');
  return s}
function lockShot(t,mode){let s=room(t,{dim:.5,win:false})+RC(-20,-20,W+40,H+40,'#2a1a1a')+RC(80,-20,560,1320,'#6b4a3a',{sw:7})+RC(120,40,480,500,'rgba(0,0,0,.2)',{rx:8,sw:4})+RC(120,640,480,560,'rgba(0,0,0,.2)',{rx:8,sw:4});
  const bolt=mode==='lock'?eO(mp(t,.3,.6)):0;
  s+=RC(500,540,70,160,'#9a9a9a',{rx:12,sw:6})+RC(440+bolt*(-1)*0,590,140,50,'#bbb',{rx:10,sw:5});
  s+=RC(80,590,520*bolt+10,50,'#d0d0d0',{rx:10,sw:6})+RC(560,500,90,90,'#e8c25a',{rx:12,sw:5})+CI(605,545,16,'#3a2a1a');
  if(mode==='slam'){const q=mp(t,0,.15);s=GR(`translate(${f(Math.sin(t*90)*14*Math.exp(-t*8))} 0)`,s)+(t<.2?RC(0,0,W,H,'#fff',{op:.4*(1-t/.2)}):'')}
  return s+CI(360,300,400,'url(#redGlow)',{op:.15})}
function passScreen(t){const n=Math.min(8,Math.floor(t*7));let d='';for(let i=0;i<8;i++)d+=CI(-70+i*20,20,i<n?6:3.5,i<n?'#fff':'#4a5070');
  return blk('#0b0e22')+phoneObj(360,640,2.7,0,RC(-116,-236,232,472,'#10142a')+CI(0,-110,26,'#4ad2ff')+TX(0,-98,28,'EU','#10142a')+TX(0,-50,15,'Senha','#9aa6d0')+d+(n>=8?CI(0,100,34,'#33d17a')+PA('M-16,100 L-4,112 L18,88','none',{sw:7,sc:'#fff'}):TX(0,110,14,'digitando...','#6a7090')),{glow:.9})+(n>=8?TX(360,1000,60,'ACESSO LIBERADO','#33d17a',{sw:8,sc:'#000'}):'')}
function camApp(t){const q=eB(t/.3);let s=blk('#0b0e22')+CI(360,640,520,'url(#cyanGlow)',{op:.4});
  const icon=(x,y,c,lb,bd)=>GR(`translate(${x} ${y})`,RC(-70,-70,140,140,c,{rx:34,sw:4})+TX(0,10,34,lb,'#fff')+(bd?CI(58,-58,26,RD,{sw:4,sc:'#fff'})+TX(58,-48,24,bd,'#fff'):''));
  const cs=['#5a48a8','#2e7dff','#33d17a','#ffb04a','#c08be0','#f59ac0','#6fa0e8','#ff7f6e'];
  for(let i=0;i<12;i++){const x=130+(i%3)*230,y=260+Math.floor(i/3)*230;if(i===7)continue;s+=icon(x,y,cs[i%8],['A','B','C','D','E','F','G','','H','I','J','K'][i],0)}
  s+=GR(`translate(360 720) scale(${f(1+.1*Math.sin(t*8))})`,RC(-80,-80,160,160,'#222',{rx:38,sw:6,sc:'#fff'})+CI(0,-6,28,'#111',{sw:5,sc:'#555'})+CI(0,-6,10,'#4ad2ff')+CI(34,-46,7,RD)+TX(0,56,22,'CASA','#fff')+CI(66,-66,30,RD,{sw:4,sc:'#fff'})+TX(66,-55,26,'47','#fff'));
  return s+TX(360,1190,40,'47 alertas ignorados','#ff6a78',{op:eO(mp(t,.3,.6))})}
function camObj(t){return room(t,{dim:.6,win:false})+RC(180,520,360,24,'#3a2a22',{sw:5})+RC(240,400,240,120,'#f2f2f2',{rx:18,sw:6})+CI(360,460,40,'#111',{sw:5,sc:'#555'})+CI(360,460,16,'#4ad2ff')+CI(448,422,8+(Math.sin(t*6)>0?3:0),Math.sin(t*6)>0?RD:'#600')+
  sparkDust(t,18,'rgba(255,255,255,.7)',5,.3,20)+RC(-20,-20,W+40,H+40,'rgba(0,0,0,.0)')+TX(360,700,40,'câmera da sala','rgba(255,255,255,.5)')}
function camFeed(t,o={}){const day=o.day||3,nz=RND(Math.floor(t*30)+9);
  let s=RC(-20,-20,W+40,H+40,'#0c2a18')+RC(-20,980,W+40,300,'#0a2214')+RC(520,300,200,320,'#0e3a22',{sw:4,sc:'#1c5a38'})+RC(534,314,172,292,'#124a2c')+
   RC(60,780,430,230,'#14442a',{rx:30,sw:5,sc:'#1c6a40'})+RC(60,700,430,130,'#18502f',{rx:30,sw:5,sc:'#1c6a40'})+RC(540,820,140,170,'#0a2a18',{sw:4,sc:'#1c5a38'});
  const fig=o.fig;
  if(fig==='walk')s+=dbf(t,{x:lerp(640,360,eO(mp(t,0,1.2))),y:1000,s:1.1,t,walk:t*6,mouth:'flat',brow:.8});
  if(fig==='sofa')s=s.replace(/RC\(60,780[^]*$/,'')+RC(60,780,430,230,'#14442a',{rx:30,sw:5,sc:'#1c6a40'}).slice(0,0)+dbf(t,{x:275,y:1010,s:1.15,t,mouth:'flat',brow:.8,lx:.3})+RC(60,830,430,180,'#18502f',{rx:30,sw:5,sc:'#1c6a40'})+RC(40,800,60,210,'#14442a',{rx:26,sw:5,sc:'#1c6a40'})+RC(450,800,60,210,'#14442a',{rx:26,sw:5,sc:'#1c6a40'});
  if(fig==='bed'){s=RC(-20,-20,W+40,H+40,'#0c2a18')+RC(-20,980,W+40,300,'#0a2214')+RC(40,620,640,260,'#14442a',{rx:26,sw:5,sc:'#1c6a40'})+RC(60,560,200,120,'#1e5a38',{rx:30,sw:5,sc:'#1c6a40'})+GR('translate(200 700) rotate(-90)',pq(ME,{x:0,y:0,s:.8,t,eyes:'closed',mouth:'flat',bob:.5,shadow:false,legs:false,aL:0,aR:0}))+RC(120,700,560,190,'#1c5a38',{rx:24,sw:5,sc:'#1c6a40',op:.9})+dbf(t,{x:lerp(620,560,mp(t,0,2)),y:1130,s:1.25,t,mouth:'flat',brow:.9,lx:-.6})}
  if(fig==='face')s=RC(-20,-20,W+40,H+40,'#0c2a18')+dbf(t,{x:360,y:1130+(1-eO(mp(t,0,1.4)))*320,s:1.4+eO(mp(t,0,1.4))*.9,t,mouth:'flat',brow:1,lx:0,ly:0,eyes:'open'});
  s+=`<rect x="-20" y="-20" width="${W+40}" height="${H+40}" fill="rgba(40,255,130,.2)"/>`;
  for(let y=0;y<H;y+=6)s+=RC(0,y,W,2,'rgba(0,0,0,.18)');
  for(let i=0;i<50;i++)s+=RC(nz()*W,nz()*H,3,3,'#9fffc8',{op:.08+nz()*.22});
  const roll=o.rw?Math.floor((o.rw-t*50)):0;
  s+=RC(0,mod(t*260,H+200)-100,W,60,'rgba(120,255,170,.07)');
  s+=CI(44,70,12,Math.floor(t*2)%2?RD:'#600')+TX(66,82,32,'REC','#fff',{an:'start'})+TX(690,82,30,o.stamp||`DIA ${day}  03:07:${String(Math.floor(14+t*3)%60).padStart(2,'0')}`,'#d6ffe6',{an:'end'})+TX(40,1220,28,o.cam||'CAM 01  SALA','#d6ffe6',{an:'start'});
  if(o.rw)s+=RC(0,0,W,H,'rgba(0,0,0,.0)')+TX(360,640,120,'◀◀','#fff',{op:.5+.4*Math.sin(t*20)})+RC(60,1180,600,10,'rgba(255,255,255,.3)',{rx:5})+CI(60+600*(1-mp(t,0,o.rwd||1)),1185,14,'#fff');
  return s+CI(360,640,620,'url(#lensDark)')}
function lips(t){const o=.4+.6*Math.abs(Math.sin(t*7))*(Math.sin(t*2.3)>-.4?1:.2);
  return RC(-20,-20,W+40,H+40,'#0c2a18')+EL(360,640,300,90+o*120,'#7a3a40',{sw:8,sc:'#2a0e12'})+EL(360,640,236,16+o*100,'#150508')+PA(`M130,600 Q360,${f(520-o*40)} 590,600`,'none',{sw:0})+
   RC(-20,-20,W+40,H+40,'rgba(40,255,130,.2)')+Array.from({length:H/6},(_,y)=>RC(0,y*6,W,2,'rgba(0,0,0,.18)')).join('')+
   GR('translate(110 220)',PA('M-30,-20 L-10,-20 L18,-44 L18,44 L-10,20 L-30,20Z','#fff')+LN(-36,52,36,-52,RD,10)+TX(100,14,40,'SEM SOM','#fff',{an:'start'}))}
function blackout(t){const e=mp(t,.6,1.0);return blk('#010106')+(t>.5?[-1,1].map(q=>glowEye(360+q*34,620,8*e,RD)).join(''):'')+(t<.1?RC(0,0,W,H,'#fff',{op:.8}):'')}
function fallPhone(t,mode){const q=mode==='fall'?eI(mp(t,0,.9)):1,y=mode==='fall'?lerp(100,1000,q):1000-Math.abs(Math.sin(t*9))*60*Math.exp(-t*3),rot=mode==='fall'?q*160:160+Math.sin(t*5)*2;
  const lit=mode!=='fall'?clamp(t*3):0;
  return room(t,{dim:.6,win:false})+RC(-20,1010,W+40,300,'#0a0b20')+(lit?PA('M300,1010 L420,1010 L720,1280 L0,1280Z','rgba(74,210,255,.22)'):'')+phoneObj(360,y-60,1.1,rot,RC(-116,-236,232,472,'#10142a')+CI(0,0,60,CY)+TX(0,14,50,'EU','#10142a'),{glow:mode==='fall'?.4:1})+(mode==='fall'&&t>.85?RC(0,0,W,H,'#fff',{op:.3}):'')+(lit?`<g opacity="${lit}">${PA('M0,1010 L720,1010','none',{sw:0})}</g>`:'')}
function photoPhone(t,o={}){return blk('#0b0e22')+phoneObj(360,640,2.7,0,RC(-116,-236,232,472,'#000')+GR('translate(-115 -205) scale(.32)',kidDog(t,o)+RC(0,0,W,H,'rgba(130,90,40,.22)'))+RC(-116,-236,232,22,'rgba(0,0,0,.6)')+TX(0,-220,11,'Fotos  •  há 20 anos','#fff'),{glow:.9})}
function photoBack(t,k){const rev=mp(t,0,.5),w=Math.abs(Math.cos(rev*Math.PI/2*1.0));let s=blk('#0b0610')+CI(360,640,500,'url(#amberGlow)',{op:.3});
  const lines=['Ele sempre','foi o de','verdade.'];let inner=RC(-250,-340,500,680,'#d9c9a0',{rx:10,sw:6,sc:'#8a7a50'})+RC(-250,-340,500,680,'rgba(120,90,40,.15)');
  lines.forEach((l,i)=>{const a=mp(t,.5+i*.6,.5+i*.6+.7);inner+=`<clipPath id="hw${i}"><rect x="-240" y="${-170+i*130-90}" width="${f(480*a)}" height="130"/></clipPath><g clip-path="url(#hw${i})">${TX(0,-170+i*130,68,l,'#2a1a10',{tf:'skewX(-12)'})}</g>`});
  return s+GR(`translate(360 640) rotate(-3) scale(${f(Math.max(.02,rev<1?w:1))} 1)`,inner)}
function handsPOV(t){const k=eO(mp(t,0,1.6)),cover=eI(mp(t,1.5,2.5));let s=room(t,{dim:.3,win:false});
  const hand=(sx)=>{const rot=sx*(8+(1-k)*20),x=360+sx*(200-k*100),y=1450-k*820;
    return GR(`translate(${f(x+Math.sin(t*30)*3)} ${f(y)}) rotate(${f(rot)}) scale(${f(1+cover*3)})`,RC(-60,60,120,500,'#7d8597',{rx:50,sw:6})+RC(-70,-60,140,150,SK.tan,{rx:60,sw:6})+[-48,-16,16,48].map((fx,i)=>RC(fx-14,-140-(i%3===1?20:0)+Math.sin(t*20+i)*4,28,110,SK.tan,{rx:14,sw:5})).join('')+RC(sx*-70-14,-10,28,90,SK.tan,{rx:14,sw:5,tf:`rotate(${-sx*40} 0 0)`}))};
  return s+hand(-1)+hand(1)+`<rect width="${W}" height="${H}" fill="rgba(0,0,0,${f(cover*.4)})"/>`}
function doorOpen(t){const a=eIO(mp(t,.2,1.5));return room(t,{dim:.6,win:false})+RC(120,120,480,900,'#fff6d0')+CI(360,560,500,'#fff3b0',{op:.5*a})+
  [-1,1].map(q=>'').join('')+GR(`translate(120 0) scale(${f(Math.max(.06,1-a*.92))} 1)`,RC(0,120,480,900,'#6b4a3a',{sw:7})+RC(40,160,400,320,'rgba(0,0,0,.2)',{rx:6})+RC(40,540,400,420,'rgba(0,0,0,.2)',{rx:6})+CI(430,580,24,'#e8c25a',{sw:5}))+RC(-20,1010,W+40,300,'#0b0c24')+PA(`M${300},1010 L420,1010 L${700},1280 L${20},1280Z`,`rgba(255,246,208,${f(.35*a)})`)}
function splitFaces(t,q){const hl=eB(mp(t,.2,.5));let s=RC(-20,-20,W+40,H+40,'#101433')+`<clipPath id="spL"><rect x="0" y="0" width="358" height="${H}"/></clipPath><clipPath id="spR"><rect x="362" y="0" width="358" height="${H}"/></clipPath>`+
  `<g clip-path="url(#spL)">${RC(0,0,360,H,'#1b2050')}${pq(ME,{x:180,y:1260,s:2.3,t,mouth:'flat',brow:-.3,shadow:false,lx:0,ly:0})}</g><g clip-path="url(#spR)">${RC(360,0,360,H,'#3a1a40')}${pq(DBL,{x:540,y:1260,s:2.3,t,mouth:'grin',brow:.5,shadow:false,lx:0,ly:0,irisC:'#ff2e3e'})}</g>`+RC(358,0,4,H,'#fff');
  s+=TX(180,300,40,q?'ORIGINAL?':'EU','#fff',{sw:8,sc:'#000'})+TX(540,300,40,q?'ORIGINAL?':'REFLEXO','#fff',{sw:8,sc:'#000'});
  if(q)s+=TX(180,640,200,'?','#ffd23a',{sw:12,sc:'#000',op:.8+.2*Math.sin(t*8)})+TX(540,640,200,'?','#ffd23a',{sw:12,sc:'#000',op:.8+.2*Math.cos(t*8)});
  return s}
function calNights(t){let s=RC(-20,-20,W+40,H+40,'#0a0a18')+CI(360,640,520,'url(#redGlow)',{op:.25});s+=TX(360,260,70,'TODA NOITE','#fff',{sw:10,sc:'#000'});
  for(let i=0;i<7;i++){const x=120+(i%4)*160,y=520+Math.floor(i/4)*200,q=eB(mp(t,i*.07,i*.07+.25));s+=RC(x-60,y-60,120,120,'#1a1f3a',{rx:16,sw:4,sc:'#4a5070'})+TX(x,y+12,40,String(i+1),'#8ea0c8')+GR(`translate(${x} ${y}) scale(${f(q)})`,LN(-44,-44,44,44,RD,10)+LN(44,-44,-44,44,RD,10))}
  return s}
