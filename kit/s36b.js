// ===== 3 da Manhã no Corredor =====
const p2=n=>String(Math.floor(n)).padStart(2,'0');
const HEROC={skin:SK.tan,hair:'#2a2438',hs:'spiky',shirt:'#6a7ab0',pants:'#4a5a8a',shoe:'#ddd',irisC:'#5a6a9a'};
const HOODY={skin:SK.tan,hair:'#2b2b38',hs:'curly',shirt:'#2b2b38',pants:'#1c1c2a',shoe:'#444',irisC:'#5a6a9a'};
const PORT={skin:SK.brown,hair:'#c8c8d8',hs:'bald',mus:'#c8c8d8',shirt:'#2f3f6b',pants:'#222b50',shoe:'#111',hat:'guard',irisC:'#3a2a1a'};
const VUL={skin:SK.tan,hair:'#23232f',hs:'bald',shirt:'#23232f',pants:'#14141f',shoe:'#222'};
const hz=(t,o={})=>pq(HEROC,fitL(Object.assign({x:360,y:1110,s:1.9,t,bob:.5,shadow:false,mouth:'worry',eyes:'open'},o)));
const hyd=(t,o={})=>pq(HOODY,fitL(Object.assign({x:360,y:1110,s:1.9,t,bob:.5,shadow:false,mouth:'flat',eyes:'open',brow:0},o)));
const pzs=(t,o={})=>pq(PORT,fitL(Object.assign({x:360,y:1110,s:1.9,t,bob:.4,shadow:false,mouth:'flat',eyes:'open'},o)));
const vulto=(t,o={})=>pq(VUL,Object.assign({x:360,y:1000,s:1.0,t,bob:.2,shadow:false,back:true,legs:true,aL:8,aR:-8},o))+(o.hood===false?'':GR(`translate(${o.x==null?360:o.x} ${(o.y==null?1000:o.y)-300*(o.s||1)}) scale(${o.s||1})`,PA('M-66,10 Q-60,-86 0,-92 Q60,-86 66,10 Q0,-20 -66,10Z','#23232f',{sw:5})));
function ghostG(x,y,s,t,o={}){const sw=Math.sin(t*1.5)*3;return GR(`translate(${f(x)} ${f(y)}) scale(${s})`,
  RC(-38,-110,30,110,'#07070e',{sw:0})+RC(8,-110,30,110,'#07070e',{sw:0})+PA('M-68,-90 C-78,-270 -56,-330 0,-340 C56,-330 78,-270 68,-90Z','#07070e',{sw:0})+CI(sw,-390,62,'#07070e',{sw:0})+RC(-96,-300,30,200,'#07070e',{rx:14,sw:0})+RC(66,-300,30,200,'#07070e',{rx:14,sw:0})
  +EL(sw-24,-398,14,6,'#fff',{sw:0})+EL(sw+24,-398,14,6,'#fff',{sw:0})+(o.smile?PA(`M${sw-40},-372 Q${sw},${-330+8*Math.sin(t*3)} ${sw+40},-372 Q${sw},-352 ${sw-40},-372Z`,'#fff',{sw:0}):''))}
// --- cenários
function apCorr(t,o={}){const bx0=250,bx1=470,by0=400,by1=700,sp=o.sp||0,on=o.off?0:(o.fl?(Math.sin(t*37)>-.2?1:.15):1);
  let s=RC(-20,-20,W+40,H+40,'#1c1a2e')+PA(`M-20,-20 L${bx0},${by0} L${bx1},${by0} L740,-20Z`,'#2a2740')+PA(`M-20,1300 L${bx0},${by1} L${bx1},${by1} L740,1300Z`,'#3a3552')+PA(`M-20,-20 L${bx0},${by0} L${bx0},${by1} L-20,1300Z`,'#2e2a48')+PA(`M740,-20 L${bx1},${by0} L${bx1},${by1} L740,1300Z`,'#2e2a48')+RC(bx0,by0,bx1-bx0,by1-by0,'#24213a');
  for(let i=0;i<10;i++){const q=mod(i/10+t*sp*.2,1),k=q*q,y=by1+(1300-by1)*k,xl=bx0+(-20-bx0)*k,xr=bx1+(740-bx1)*k;s+=LN(xl,y,xr,y,'rgba(0,0,0,.28)',3)}
  for(let side=-1;side<=1;side+=2)for(let j=0;j<3;j++){const q=mod(j/3+t*sp*.2+(side>0?.15:0),1),k=Math.pow(q,1.8),k2=k+.14*(.25+k),bx=side<0?bx0:bx1,ex=side<0?-20:740;const X=(kk)=>bx+(ex-bx)*kk,F=(kk)=>by1+(1300-by1)*kk,T=(kk)=>by0+(-20-by0)*kk,Dt=(kk)=>F(kk)-.72*(F(kk)-T(kk));
    s+=PA(`M${f(X(k))},${f(F(k))} L${f(X(k2))},${f(F(k2))} L${f(X(k2))},${f(Dt(k2))} L${f(X(k))},${f(Dt(k))}Z`,j%2?'#6a4a34':'#7a5a3a',{sw:3})}
  s+=RC(300,470,120,230,'#7a5a3a',{sw:4})+CI(406,600,5,'#ffd23a')+RC(325,490,70,24,'#e8d8a8',{rx:4,sw:2})+TX(360,508,18,'304',OUT);
  for(let i=0;i<4;i++){const q=mod(i/4+t*sp*.2,1),k=Math.pow(q,1.6),y=by0+(-20-by0)*k*.97,w=40+k*300;s+=EL(360,f(y+10),w,10+k*26,'#fff6c8',{sw:0,op:.75*on})+EL(360,f(y+10),w*2,(10+k*26)*3,'url(#sunGlow)',{sw:0,op:.2*on})}
  return s+RC(-20,-20,W+40,H+40,`rgba(4,4,20,${o.dark||0})`)}
function apCCTV(inner,t,o={}){const sec=o.sec==null?t:o.sec;let s=GR('',inner)+`<rect x="-20" y="-20" width="760" height="1320" fill="#3f8a60" style="mix-blend-mode:color"/>`;
  for(let i=0;i<48;i++)s+=LN(-20,i*28+mod(t*40,28),740,i*28+mod(t*40,28),'rgba(0,0,0,.2)',3);
  s+=RC(-20,mod(t*160,1500)-120,W+40,46,'rgba(255,255,255,.08)')+RC(-20,-20,W+40,H+40,'url(#vig)');
  s+=CI(70,86,11,Math.sin(t*5)>0?RD:'#400',{sw:0})+TX(150,98,32,'REC','#fff',{op:.9,sw:4})+TX(560,98,30,(o.time||'03:00:')+p2(sec%60),'#fff',{op:.9,sw:4})+TX(240,1210,28,o.cam||'CAM 02 • CORREDOR','#fff',{op:.8,sw:4});
  return s+(o.glitch?GR(`translate(${f(Math.sin(t*50)*14)} 0)`,RC(-20,mod(t*300,1200),W+40,24,'rgba(255,255,255,.22)')):'')}
function apDoor(t,o={}){const op=o.open||0;let s=apCorr(t,{dark:o.dark==null?.3:o.dark,fl:o.fl,off:o.off,sp:o.sp||0});
  const wall='#3c3454';s+=RC(-20,-20,160+20,H+40,wall)+RC(560,-20,200,H+40,wall)+RC(140,-20,420,230,wall)+RC(140,1000,420,300,'#2a2038');
  const pw=400*(1-op*.88);s+=RC(160,200,pw,800,'#8a5a38',{sw:8});if(op<.6){s+=RC(195,250,pw-70,300,'#7a4c2c',{sw:4})+RC(195,600,pw-70,330,'#7a4c2c',{sw:4})+CI(160+pw*.5,460,12,'#222',{sw:3})+CI(160+pw*.5,460,5,'#aef',{sw:0})+RC(160+pw-70,640,24,60,'#ffd23a',{rx:8,sw:4})+(o.chain?LN(160+pw-120,520,160+pw-40,520,'#ccc',6):'')}
  s+=RC(-20,1000,W+40,300,'#2a2038')+RC(130,990,460,30,'#5a3a2a',{rx:8,sw:4});if(o.feet&&op<.2){const sw=Math.sin(t*2)*4;s+=RC(150,1000,420,14,'rgba(255,230,160,.55)')+EL(260+sw,1007,42,8,'#0a0a14',{sw:0})+EL(420+sw,1007,42,8,'#0a0a14',{sw:0})}
  if(o.breath){for(let i=0;i<5;i++){const q=mod(t*.6+i*.2,1);s+=CI(300+i*30,1030+q*70,10+q*30,'rgba(220,230,255,'+(.3*(1-q))+')',{sw:0})}}
  return s}
function apPeep(t,o={}){let s=apCorr(t,{dark:o.dark==null?.75:o.dark,fl:1,off:o.off});s+=(o.shape?ghostG(360,720,.5,t,{}):'');return s+CI(360,640,520,'none',{sw:440,sc:'#050508'})+CI(360,640,300,'none',{sw:10,sc:'#99a'})}
function apRoom(t,o={}){let s=RC(-20,-20,W+40,H+40,'#262a4a');for(let c=0;c<9;c++)s+=RC(c*84-20,-20,42,1000,'rgba(255,255,255,.03)');
  s+=RC(60,150,260,330,'#0d0f2a',{rx:8,sw:7})+LN(190,150,190,480,OUT,5)+moon(230,260,34);for(let i=0;i<8;i++)s+=RC(80+(i*37)%220,330+(i*53)%130,8,10,'#ffd88a',{sw:0,op:.4+.5*Math.abs(Math.sin(t*2+i))});
  s+=PA(`M40,140 Q${f(90+Math.sin(t*1.2)*14)},300 50,520 L120,520 Q${f(150+Math.sin(t*1.2)*14)},300 110,140Z`,'#5a4a8a',{sw:4})+PA(`M340,140 Q${f(290+Math.sin(t*1.2+1)*14)},300 330,520 L260,520 Q${f(240+Math.sin(t*1.2+1)*14)},300 270,140Z`,'#5a4a8a',{sw:4});
  s+=RC(-20,880,W+40,420,'#3a2a3a')+RC(-20,870,W+40,14,'#1a1020',{sw:3})+RC(400,690,320,190,'#4a3a6a',{rx:12,sw:6})+RC(410,630,300,90,'#e8e4f4',{rx:20,sw:5})+RC(410,700,300,170,'#5a6ab0',{rx:14,sw:5});
  s+=RC(360,700,40,180,'#5a3a2a',{sw:5})+RC(340,640,80,70,'#111',{rx:8,sw:4})+TX(380,692,34,o.clock||'02:59',RD,{sw:0})+GR('translate(150 800)',RC(-8,-110,16,110,'#aaa',{sw:4})+PA('M-50,-110 L50,-110 L30,-170 L-30,-170Z','#ffd88a',{sw:5})+CI(0,-130,110,'url(#amberGlow)',{op:.4+.08*Math.sin(t*3)}));return s+RC(-20,-20,W+40,H+40,'rgba(10,10,40,.2)')}
function apLobby(t){let s=RC(-20,-20,W+40,H+40,'#3a3a52');for(let c=0;c<9;c++)s+=RC(c*84-20,-20,42,1000,'rgba(255,255,255,.04)');
  for(let i=0;i<4;i++){const x=70+i*160;s+=RC(x,140,130,110,'#111',{rx:8,sw:5})+RC(x+8,148,114,94,Math.sin(t*9+i*2)>0?'#3a7a5a':'#2e6a4a',{sw:0});s+=RC(x+8,mod(t*60+i*30,94)+148,114,6,'rgba(255,255,255,.25)',{sw:0})}
  s+=GR(`translate(600 ${f(360)})`,CI(0,0,56,'#f4e4c0',{sw:6})+LN(0,0,Math.sin(t*.8)*20,-34,OUT,4)+LN(0,0,30,8,OUT,4));
  s+=RC(-20,980,W+40,320,'#7a7a92')+[0,1,2,3,4,5,6,7].map(c=>RC(c*100-20+(c%2)*0,990,100,50,c%2?'#9a9ab2':'#6a6a82',{sw:0})).join('')
  s+=GR(`translate(110 ${f(930)})`,RC(-10,0,20,80,'#6a4a2a',{sw:4})+EL(0,0,60,26,'#2a8a5a',{sw:4})+EL(-40,-40+Math.sin(t*2)*4,34,18,'#3aaa6a',{sw:4})+EL(40,-40-Math.sin(t*2)*4,34,18,'#3aaa6a',{sw:4}));
  s+=RC(60,780,600,200,'#6a4a2a',{rx:10,sw:7})+RC(60,770,600,30,'#8a6a42',{rx:8,sw:6});
  s+=GR(`translate(360 0)`,LN(0,-20,Math.sin(t*1.2)*12,90,OUT,4))+CI(360+Math.sin(t*1.2)*12,110,140,'url(#amberGlow)',{op:.35});return s}
function apBuilding(t,o={}){let s=nightSky(t)+moon(560,230,64);for(let i=0;i<4;i++){const x=mod(i*260+t*14,1000)-150;s+=EL(x,200+i*90,150,34,'#15183a',{sw:0,op:.8})}
  s+=RC(60,330,600,900,'#2a2c52',{sw:7});for(let r=0;r<9;r++)for(let c=0;c<5;c++){const lit=(r===3&&c===2)?1:(RND(r*7+c)()>.7);const x=100+c*115,y=370+r*95;s+=RC(x,y,70,56,lit?(r===3&&c===2?'#ffe27a':'#c8a85a'):'#0d1030',{sw:4,op:lit&&!(r===3&&c===2)?.55+.2*Math.sin(t*3+c):1})}
  s+=CI(100+2*115+35,370+3*95+28,90+10*Math.sin(t*4),'url(#sunGlow)',{op:.5})+RC(-20,1180,W+40,200,'#14162e')+RC(0,1170,W,14,'#555',{sw:0});
  const cx=mod(t*200,1100)-200;s+=RC(cx,1210,160,42,'#6a2a3a',{rx:14,sw:5})+RC(cx+20,1186,100,30,'#8a3a4a',{rx:10,sw:5})+EL(cx+150,1230,60,16,'rgba(255,240,180,.4)',{sw:0});return s}
function apMonitor(t,inner,o={}){let s=RC(-20,-20,W+40,H+40,'#0a0c1a')+RC(-20,880,W+40,420,'#1a1426');
  s+=`<clipPath id="mc"><rect x="60" y="250" width="600" height="510"/></clipPath><g clip-path="url(#mc)"><g transform="translate(60 ${250-300*.8333}) scale(.8333)">${inner}</g></g>`;
  s+=RC(40,230,640,550,'none',{sw:14,sc:'#2a2a3a',rx:14})+RC(300,780,120,80,'#2a2a3a',{sw:5})+RC(220,850,280,30,'#2a2a3a',{rx:10,sw:5})+CI(360,520,520,'url(#cyanGlow)',{op:.2});
  if(o.bar!=null)s+=RC(80,720,560,12,'rgba(255,255,255,.2)',{rx:6,sw:0})+RC(80,720,560*o.bar,12,RD,{rx:6,sw:0})+CI(80+560*o.bar,726,14,'#fff',{sw:0});
  return s+pq(HEROC,{x:360,y:1500,s:2.3,t,back:true,bob:.4,shadow:false,legs:false})}
