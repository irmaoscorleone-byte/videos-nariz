// ===== A mensagem do meu próprio número: scene kit =====
const CY='#4ad2ff',RD='#ff2e3e';
const hoodie=()=>PA('M-34,-166 L34,-166 L42,-128 L-42,-128Z','rgba(0,0,0,.18)',{sw:4})+LN(-12,-244,-14,-206,'#e8e8f0',4)+LN(12,-244,14,-206,'#e8e8f0',4)+PA('M-22,-250 Q0,-228 22,-250','none',{sw:5});
const scr=(c='#c4212e')=>[[-58,-298,-42,-262],[-50,-304,-34,-268],[-62,-286,-48,-256],[58,-298,42,-262],[50,-304,34,-268],[62,-286,48,-256]].map(([a,b,c2,d])=>LN(a,b,c2,d,c,4.5)).join('');
const ME={skin:SK.tan,hair:'#2b2230',hs:'spiky',shirt:'#7d8597',pants:'#3a3f5a',shoe:'#e8e8f0',irisC:'#4a6fa5',front:hoodie()};
const DBL=Object.assign({},ME,{front:hoodie()+scr(),irisC:'#4a6fa5'});
const pq=(c,o)=>person(Object.assign({},c,o));
const mef=(t,o={})=>pq(ME,Object.assign({x:360,y:1130,s:1.9,t,bob:.5,shadow:false},o));
const dbf=(t,o={})=>pq(DBL,Object.assign({x:360,y:1130,s:1.9,t,bob:.5,shadow:false,mouth:'flat',brow:.8},o));
const blk=(c='#07081a')=>RC(-20,-20,W+40,H+40,c);
const flick=(t,k=1)=>(Math.sin(t*37)+Math.sin(t*23.3)>1.15?.25:1)*k;
// ---------- room / door ----------
function room(t,o={}){const c1=o.c1||'#1b1f45',c2=o.c2||'#10122d';let s=RC(-20,-20,W+40,H+40,c1);
  for(let i=0;i<9;i++)s+=RC(i*90-10,-20,44,H,'rgba(255,255,255,.03)');
  s+=RC(-20,1000,W+40,300,c2)+RC(-20,988,W+40,16,'#080a20');
  if(o.win!==false)s+=RC(470,180,190,300,'#0a0c26',{sw:7,sc:'#08091c'})+RC(478,188,174,284,'#25306a')+CI(600,260,34,'#f4f1da')+CI(600,260,70,'url(#moonGlow)')+LN(565,188,565,472,'#08091c',6)+LN(478,330,652,330,'#08091c',6);
  return s+(o.dim?`<rect x="-20" y="-20" width="${W+40}" height="${H+40}" fill="rgba(5,6,24,${o.dim})"/>`:'')}
function door(cx,by,s,o={}){const w=300*s,h=640*s,x=cx-w/2,y=by-h,dx=o.shake?Math.sin((o.t||0)*70)*o.shake:0,col=o.col||'#6b4a3a';
  let g=RC(x-18*s,y-18*s,w+36*s,h+18*s,'#0d0b1c',{sw:5})+RC(x,y,w,h,'#2a1a1a')+RC(x+dx,y,w,h,col,{sw:6})+
   RC(x+dx+30*s,y+34*s,w-60*s,230*s,'rgba(0,0,0,.2)',{rx:6,sw:4})+RC(x+dx+30*s,y+300*s,w-60*s,290*s,'rgba(0,0,0,.2)',{rx:6,sw:4})+
   CI(cx+dx,y+150*s,17*s,'#c9c2b0',{sw:5})+CI(cx+dx,y+150*s,8*s,o.peep||'#0a0b20')+
   CI(x+w-42*s+dx,y+400*s,22*s,'#e8c25a',{sw:5})+RC(x+w-84*s+dx,y+392*s,50*s,16*s,'#e8c25a',{rx:8,sw:4})+
   RC(x+w-50*s+dx,y+120*s,14*s,60*s,'#9a9a9a',{rx:5,sw:4})+LN(x+w-43*s+dx,y+175*s,x+w-130*s+dx,y+175*s,'#9a9a9a',5);
  if(o.gap){const gl=o.gl==null?1:o.gl;g+=RC(x+8*s,by-12*s,w-16*s,12*s,'#ffe9a8',{op:gl})+EL(cx,by+10,w*.6,30*s,'#ffe9a8',{op:.18*gl});
    if(o.feet)g+=RC(cx-70*s,by-12*s,46*s,12*s,'#0a0a18')+RC(cx+20*s,by-12*s,46*s,12*s,'#0a0a18')}
  return g}
// ---------- phone ----------
let PHID=0;
function phoneObj(cx,cy,s,rot,screen,o={}){const id='ph'+(PHID++%9);
  return GR(`translate(${f(cx)},${f(cy)}) rotate(${f(rot)}) scale(${f(s)})`,
   (o.glow?CI(0,0,360,'url(#cyanGlow)',{op:o.glow}):'')+RC(-130,-250,260,500,'#0d0e18',{rx:40,sw:6,sc:'#2a2f4a'})+
   `<clipPath id="${id}"><rect x="-116" y="-236" width="232" height="472" rx="30"/></clipPath><g clip-path="url(#${id})">${screen}</g>`+
   RC(-34,-232,68,14,'#05060e',{rx:7}))}
function bubble(x,y,lines,o={}){const w=Math.max(...lines.map(l=>l.length))*8.6+26,h=lines.length*21+16,col=o.col||(o.out?'#2e7dff':'#2a2f4d');
  const sc=o.sc==null?1:o.sc;
  let s=RC(o.out?x-w:x,y,w,h,col,{rx:14,sw:o.bd?3:0,sc:o.bd||'none'});
  lines.forEach((l,i)=>s+=TX(o.out?x-w+13:x+13,y+27+i*21,15.5,l,'#fff',{an:'start'}));
  return GR(`translate(${o.out?x:x} ${y+h/2}) scale(${f(sc)}) translate(${-(o.out?x:x)} ${-(y+h/2)})`,s,{op:o.op==null?1:o.op})}
function chat(t,o={}){const hd=o.name||'EU';let s=RC(-116,-236,232,472,'#0f1220')+RC(-116,-236,232,58,'#1a1f36')+CI(-88,-206,15,'#4ad2ff')+TX(-88,-201,13,'E','#0f1220')+TX(-62,-205,16,hd,'#fff',{an:'start'})+TX(-62,-190,9.5,o.sub||'meu número','#8ea0c8',{an:'start'});
  let y=-160;for(const m of(o.msgs||[])){const q=t-m.at;if(q<0)continue;const lines=m.lines,h=lines.length*21+16;
    s+=bubble(m.out?104:-104,y,lines,{out:m.out,col:m.col,bd:m.bd,sc:eB(q/.25),op:clamp(q/.12)});y+=h+10}
  if(o.typ&&t>=o.typ[0]&&t<o.typ[1]){const ty=y;s+=RC(-104,ty,70,34,'#2a2f4d',{rx:16});for(let i=0;i<3;i++)s+=CI(-88+i*16,ty+17-Math.abs(Math.sin(t*8+i*.8))*6,4.5,'#9aa6d0')}
  return s}
function notif(t,o={}){const q=eB(t/.3),y=-236+10+(o.dy||0)-(1-q)*90;return RC(-110,y,220,64,'rgba(240,242,255,.96)',{rx:16,sw:2,sc:'#fff'})+CI(-90,y+32,14,'#4ad2ff')+TX(-68,y+26,13,'Meu número','#1a1f36',{an:'start'})+TX(-68,y+46,12,o.txt||'Daqui a 3 minutos...','#4a5070',{an:'start'})}
// ---------- hero shots ----------
function clockBed(t){const tk=Math.floor(t*2)%2;return room(t,{dim:.35})+RC(60,820,600,50,'#2a1c3a',{sw:5})+RC(-20,870,W+40,420,'#14102c')+
  RC(120,560,480,250,'#0a0a1e',{rx:24,sw:7,sc:'#2a2f4a'})+CI(360,680,330,'url(#redGlow)',{op:.35+.1*Math.sin(t*5)})+
  TX(335,745,170,'03','#ff3a4a',{an:'end'})+(tk?TX(360,730,150,':','#ff3a4a'):'')+TX(385,745,170,'07','#ff3a4a',{an:'start'})+
  TX(360,500,36,'MADRUGADA','rgba(255,255,255,.35)')}
function phoneNotif(t){const sh=t>.35?Math.sin(t*90)*5*Math.exp(-(t-.35)*2.5):0;
  return room(t,{dim:.55})+RC(-20,940,W+40,360,'#1a1534')+RC(-20,930,W+40,18,'#2a2250')+
   phoneObj(360+sh,620,2.2,sh*.6,RC(-116,-236,232,472,'#171a3a')+TX(0,-130,64,'03:07','#fff')+TX(0,-100,13,'madrugada','#9aa6d0')+(t>.3?notif(t-.3,{dy:110}):''),{glow:.9})+
   [0,1,2].map(i=>{const q=mod(t*1.2+i/3,1);return t>.3?CI(360,620,300+q*320,'none',{sw:4,sc:CY,op:(1-q)*.5}):''}).join('')}
function phoneContact(t){return blk('#0b0e22')+phoneObj(360,640,2.7,0,
   RC(-116,-236,232,472,'#0f1220')+CI(0,-90,44,'#4ad2ff',{sw:3})+TX(0,-76,44,'EU','#0f1220')+TX(0,-8,24,'EU (meu número)','#fff')+TX(0,26,20,'(11) 9 8765-4321','#4ad2ff')+
   RC(-90,70,180,40,'#1f2442',{rx:20})+TX(0,98,15,'Mensagem nova','#9aa6d0')+
   (t>.6?CI(0,20,110+Math.sin(t*10)*6,'none',{sw:4,sc:RD,op:clamp((t-.6)/.2)}):''),{glow:.9})+
   (t>.5?`<g opacity="${f(.6+.3*Math.sin(t*40))}">${RC(0,360+Math.sin(t*30)*20,W,10,'rgba(255,46,62,.45)')}${RC(0,760+Math.cos(t*25)*30,W,8,'rgba(74,210,255,.5)')}</g>`:'')}
function meLit(t,o={}){return blk('#080a1c')+CI(360,1060,620,'url(#cyanGlow)',{op:.8})+mef(t,o)}
function chatShot(t,msgs,o={}){return blk('#0b0e22')+phoneObj(360,640+(o.dy||0),2.7,o.rot||0,chat(t,Object.assign({msgs},o)),{glow:.9})}
function timerBig(t,secs,col=RD){const m=Math.floor(secs/60),s=Math.floor(secs%60),txt=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  return blk('#0b0610')+CI(360,620,520,'url(#redGlow)',{op:.35+.2*Math.sin(t*8)})+RC(50,430,620,300,'#0a0610',{rx:30,sw:8,sc:'#3a1a2a'})+TX(360,640,190,txt,col,{sw:0})+TX(360,380,44,'DAQUI A 3 MINUTOS','rgba(255,255,255,.55)')}
function bigWord(t,txt,col=RD,bg='#06060f',size=150){const q=eB(t/.2),sh=Math.sin(t*60)*4*Math.exp(-t*3);
  return RC(-20,-20,W+40,H+40,bg)+CI(360,640,520,'url(#redGlow)',{op:.4})+GR(`translate(${360+sh},640) scale(${f(.4+.6*q)}) rotate(${f(-4+Math.sin(t*3)*1.5)})`,
   txt.split('\n').map((l,i,a)=>TX(0,(i-(a.length-1)/2)*size*1.05+size*.35,size,l,col,{sw:14,sc:'#000'})).join(''))}
// ---------- peephole ----------
function hallBG(t,o={}){const L=flick(t);let s=RC(0,0,W,H,'#1c2a24')+PA('M0,0 L300,470 L300,700 L0,1280Z','#26382f')+PA('M720,0 L420,470 L420,700 L720,1280Z','#22332b')+PA('M0,0 L720,0 L420,470 L300,470Z','#16211c')+PA('M0,1280 L720,1280 L420,700 L300,700Z','#31423a')+
   RC(300,470,120,230,'#101a15')+RC(326,500,68,200,'#5a4a3a',{sw:3})+
   PA('M60,330 L200,470 L200,720 L60,760Z','#3a2a22',{sw:3})+PA('M660,330 L520,470 L520,720 L660,760Z','#3a2a22',{sw:3});
  for(let i=0;i<5;i++){const y=700+i*120;s+=LN(300-(i*0),700,300-i*70-20,1280,'rgba(0,0,0,.2)',3)}
  s+=CI(360,150,420,'#ffe9a8',{op:.25*L})+RC(300,30,120,24,'#fff6d0',{rx:10,sw:4,op:L})+CI(360,56,60,'#ffe9a8',{op:.3*L});
  return s+(o.dark?`<rect width="${W}" height="${H}" fill="rgba(0,0,10,${o.dark})"/>`:'')}
function peep(t,o={}){const mode=o.mode||'far',R=o.R||330;let inner=hallBG(t,{dark:o.dark});
  if(mode==='far'){const k=o.k==null?1:o.k;inner+=dbf(t,{x:360,y:900+(1-k)*30,s:.9+.5*(k-1)+(o.s||0),mouth:'flat',brow:.8,lx:0,ly:0,eyes:'open'})}
  if(mode==='mid')inner+=dbf(t,{x:360,y:1180,s:1.7,mouth:o.mouth||'flat'});
  if(mode==='close')inner+=dbf(t,{x:360+Math.sin(t*3)*8,y:1560,s:2.9,mouth:o.mouth||'flat',lx:0,ly:0,brow:1});
  const lens=`<clipPath id="pcl"><circle cx="360" cy="620" r="${R}"/></clipPath>`;
  return blk('#030308')+lens+`<g clip-path="url(#pcl)"><g transform="translate(360 620) scale(1.12) translate(-360 -640)">${inner}</g>`+CI(360,620,R,'url(#lensDark)')+PA('M170,420 Q250,320 380,300','none',{sw:10,sc:'rgba(255,255,255,.28)',x:'stroke-linecap="round"'})+`</g>`+CI(360,620,R+8,'none',{sw:22,sc:'#b89a5a'})+CI(360,620,R+22,'none',{sw:6,sc:'#6a5a30'})}
function eyePeep(t,o={}){return bigEyeX(t,Object.assign({open:.7,iris:'#4a6fa5',skin:'#e2a77c',veins:.5},o))+CI(360,640,360,'none',{sw:44,sc:'#05050c',op:.9})+CI(360,640,392,'none',{sw:20,sc:'#b89a5a'})}
// ---------- door shots ----------
function doorWide(t,o={}){return room(t,{dim:.5,win:false,c1:'#1a1d3d'})+door(360,1000,1.2,Object.assign({t,gap:1,feet:o.feet,gl:flick(t,1),shake:o.shake||0},o))+(o.timer?TX(360,250,100,o.timer,RD,{op:.9+.1*Math.sin(t*9)}):'')}
function knockShot(t,hits){let sh=0,rings='';hits.forEach(h=>{const q=t-h;if(q>0&&q<.35){sh+=14*(1-q/.35);rings+=CI(360,560,60+q*500,'none',{sw:10*(1-q/.35),sc:'#fff',op:.6*(1-q/.35)})}});
  return room(t,{dim:.5,win:false,c1:'#1a1d3d'})+GR(`translate(${f(Math.sin(t*90)*sh)} 0)`,door(360,1010,1.45,{t,gap:1,feet:1,gl:.7}))+rings+(sh>3?CI(360,560,420,'url(#redGlow)',{op:.35}):'')}
function knobShot(t){const a=Math.sin(t*9)*.5*mp(t,0,.3)+(t>.9?-.6:0);
  return room(t,{dim:.55,win:false})+RC(-20,-20,W+40,H+40,'#2a1a1a')+RC(80,-20,560,1320,'#6b4a3a',{sw:7})+RC(120,40,480,500,'rgba(0,0,0,.2)',{rx:8,sw:4})+RC(120,640,480,560,'rgba(0,0,0,.2)',{rx:8,sw:4})+
   GR(`translate(520,640) rotate(${f(a*30)})`,CI(0,0,70,'#e8c25a',{sw:7})+RC(-250,-18,250,36,'#e8c25a',{rx:16,sw:6})+CI(0,0,26,'#c9a23a',{sw:4}))+RC(560,560,40,90,'#9a9a9a',{rx:8,sw:4})+CI(360,300,400,'url(#redGlow)',{op:.2+.15*Math.sin(t*6)})}
function whisperDoor(t){let s=room(t,{dim:.55,win:false})+door(360,1040,1.5,{t,gap:1,feet:1,gl:flick(t,.9),peep:'#ffd23a'});
  for(let i=0;i<5;i++){const q=mod(t*.9+i/5,1),y=620-q*60+i*8;s+=PA(`M${410+q*150},${y} q16,-20 32,0 t32,0 t32,0`,'none',{sw:5,sc:'rgba(255,255,255,'+f((1-q)*.7)+')'})}
  return s}
// ---------- people shots ----------
function throwPhone(t){const q=mp(t,.15,1.0),x=lerp(300,640,q),y=1000-Math.sin(q*Math.PI)*620+q*q*120;
  return room(t,{dim:.2})+RC(-20,990,W+40,300,'#1a1534')+RC(430,860,300,160,'#4b3a8a',{rx:30,sw:6})+RC(440,800,280,90,'#5a48a8',{rx:30,sw:6})+
   pq(ME,{x:230+Math.sin(t*20)*3,y:1150,s:1.5,t,mouth:'grin',eyes:'happy',aL:t<.25?-80:-30,aR:-10+Math.sin(t*14)*20,tilt:Math.sin(t*14)*5,shadow:true})+
   (t>.15?GR(`translate(${f(x)} ${f(y)}) rotate(${f(q*480)})`,RC(-26,-44,52,88,'#0d0e18',{rx:8,sw:4})+RC(-21,-39,42,78,'#4ad2ff',{rx:5})):'')+
   (t>.1?TX(250,300,90,'HA HA',RD,{sw:10,sc:'#fff',tf:`rotate(${f(-8)} 250 300)`,op:eO(mp(t,.1,.3))}):'')}
function backShot(t){const k=mp(t,0,2.2);return room(t,{dim:.55,c1:'#14173a',win:false})+RC(-20,1000,W+40,300,'#0c0e24')+
   GR(`translate(360 1000) scale(${f(1+k*.3)}) translate(-360 -1000)`,
   EL(360,1005,360*(.5+k*.5),90,'#000',{op:.35+k*.5})+PA(`M${-60},1000 L360,${1000-250*k} L780,1000Z`,'#000',{op:0})+pq(ME,{x:360,y:1110,s:1.55,t,back:true,legs:true,shadow:true,aL:6,aR:-6,tilt:Math.sin(t*2)*1.5})+
   // looming shadow behind
   `<g opacity="${f(.15+k*.75)}">${EL(360,720,150+k*140,450+k*110,'#000')}${[-1,1].map(s=>glowEye(360+s*40*(1+k*.4),420-k*30,10+k*5,RD)).join('')}</g>`)}
function darkApt(t){const px=lerp(0,-70,mp(t,0,2));let s=RC(-20,-20,W+40,H+40,'#0b0d24')+RC(-20,980,W+40,300,'#07081a');
  s+=GR(`translate(${px} 0)`,RC(60,720,330,220,'#2a2150',{rx:36,sw:5,sc:'#0a0a1e'})+RC(60,640,330,140,'#352a62',{rx:36,sw:5,sc:'#0a0a1e'})+RC(520,420,200,330,'#0e1030',{sw:6,sc:'#1c2050'})+RC(528,430,184,310,'#162050')+CI(620,520,130,'url(#moonGlow)',{op:.5}));
  s+=RC(-20,-20,W+40,H+40,'rgba(3,4,16,.35)');
  const sx=lerp(560,520,mp(t,0,2.2));s+=GR(`translate(${px*.4} 0)`,pq({skin:'#04040c',hair:'#04040c',hs:'spiky',shirt:'#04040c',pants:'#04040c',shoe:'#04040c'},{x:sx,y:1050,s:1.3,t,eyes:'closed',mouth:'flat',shadow:false,cheek:false})+[-1,1].map(q=>glowEye(sx+q*30,1050-390+4,9,RD)).join(''));
  return s+fogB(t,1020,.1)}
function dayCard(t,n){const k=eB(t/.25);let s=RC(-20,-20,W+40,H+40,'#0a0a18')+CI(360,640,520,'url(#redGlow)',{op:.28});
  s+=GR(`translate(360 260) scale(${f(.3+.7*k)})`,TX(0,0,140,'DIA '+n,'#fff',{sw:14,sc:'#000'}));
  const ic=n==1?
    [0,1,2,3,4,5].map(i=>GR(`translate(${200+i*60} ${900-i*90}) rotate(${i%2?-12:12})`,EL(0,0,22,38,'#9aa6d0',{sw:4,op:.9})+EL(0,-50,14,12,'#9aa6d0',{sw:4,op:.9}))).join('')+TX(360,930,40,'pegadas molhadas','#8ea0c8'):
   n==2?RC(250,640,220,220,'#cfd8ff',{rx:24,sw:6})+RC(262,652,196,40,'#e8eefc',{rx:10})+RC(470,690,70,100,'none',{sw:14,sc:'#cfd8ff',x:'rx="35"'})+PA('M300,600 Q320,540 300,480 M360,600 Q380,540 360,480 M420,600 Q440,540 420,480','none',{sw:7,sc:'rgba(255,255,255,.5)'})+TX(360,930,40,'copo ainda quente','#8ea0c8'):
   RC(80,780,560,200,'#2a1c4a',{rx:24,sw:6})+RC(60,840,600,260,'#1a1238',{sw:6})+[-1,1].map(q=>glowEye(360+q*60,1010,14,RD)).join('')+TX(360,930,40,'alguém sob a cama','#8ea0c8');
  return s+GR(`translate(0 0)`,ic)}
// ---------- call / chat shots ----------
function callScreen(t,o={}){const ring=[0,1,2].map(i=>{const q=mod(t*.9+i/3,1);return CI(0,-60,50+q*160,'none',{sw:3,sc:'#4ad2ff',op:(1-q)*.7})}).join('');
  const sw=o.sw?mp(t,o.sw,o.sw+.25):0;
  const scn=RC(-116,-236,232,472,'#0f1426')+ring+CI(0,-60,50,'#4ad2ff',{sw:3})+TX(0,-44,50,'EU','#0f1220')+TX(0,56,25,'Meu número','#fff')+TX(0,86,16,'ligando...','#9aa6d0')+
   CI(-60,190,32,'#ff4a5a')+CI(60+sw*0,190,32,'#33d17a',{sw:o.sw&&sw>0?3:0,sc:'#fff'})+(o.sw?'':CI(60,190,40+Math.sin(t*10)*6,'none',{sw:3,sc:'#33d17a',op:.7}));
  return blk('#0b0e22')+CI(360,640,520,'url(#cyanGlow)',{op:.7})+phoneObj(360+Math.sin(t*60)*(o.vib||0),640,o.sc||2.7,Math.sin(t*50)*(o.vib||0)*.2,scn,{glow:.9})}
function ringTable(t){return room(t,{dim:.6,win:false})+RC(-20,880,W+40,420,'#2a1c3a')+RC(-20,870,W+40,16,'#4a3a6a')+[0,1,2,3].map(i=>{const q=mod(t*1.6+i/4,1);return CI(360,840,90+q*300,'none',{sw:6,sc:CY,op:(1-q)*.6})}).join('')+
   phoneObj(360+Math.sin(t*70)*7,720,2,Math.sin(t*60)*3,RC(-116,-236,232,472,'#10142a')+CI(0,-40,40,CY)+TX(0,-26,42,'EU','#10142a')+TX(0,50,22,'Meu número','#fff'),{glow:1})}
function voiceShot(t){let waves='';for(let i=0;i<4;i++){const q=mod(t*1.1+i/4,1);waves+=CI(360,640,260+q*420,'none',{sw:10*(1-q),sc:RD,op:(1-q)*.8})}
  const bars=Array.from({length:21},(_,i)=>{const h=30+Math.abs(Math.sin(t*9+i*1.3))*150*(.5+.5*Math.sin(i/21*Math.PI));return RC(60+i*28.5,640-h/2,16,h,RD,{rx:8})}).join('');
  return blk('#0b0610')+CI(360,640,560,'url(#redGlow)',{op:.35})+waves+bars+TX(360,320,44,'VOZ IGUAL À MINHA','rgba(255,255,255,.55)')+TX(360,1020,38,'sussurrando...','rgba(255,255,255,.4)')}
function typingMe(t){return blk('#0b0e22')+phoneObj(360,780,2.4,0,chat(t,{msgs:[{at:0,lines:['Preciso confirmar…'],out:1}],typ:null}),{glow:.8})+
  mef(t,{x:360,y:1300,s:1.0,mouth:'flat',brow:-.4,aL:60,aR:-60,lx:0,ly:.6}).replace(/^/,'')}
function kidDog(t,o={}){const wag=Math.sin(t*14)*18,hop=Math.abs(Math.sin(t*6))*10;
  let s=RC(-20,-20,W+40,H+40,'#e0c28a')+CI(360,560,560,'url(#glow)',{op:.7})+RC(-20,860,W+40,420,'#b7d28a')+RC(-20,850,W+40,14,'#8fb060');
  s+=GR(`translate(470 ${f(1000-hop)})`,GR(`translate(70 -70) rotate(${f(wag)})`,PA('M0,0 Q50,-30 40,-70 Q20,-30 -10,-10Z','#f4e6c8',{sw:5}))+EL(0,-70,90,64,'#f4e6c8',{sw:6})+EL(-60,-130,52,48,'#f4e6c8',{sw:6})+EL(-100,-150,22,36,'#c9a878',{sw:5})+CI(-72,-138,7,'#1d1a2b')+CI(-96,-122,8,'#1d1a2b')+
   [-40,36].map(x=>RC(x-12,-30,24,46,'#f4e6c8',{rx:12,sw:5})).join('')+EL(-98,-100,18,10,'#ff7a8a',{sw:3}));
  s+=pq(Object.assign({},ME,{front:''}),{x:240,y:1000,s:1.2,t,mouth:o.scr?'flat':'grin',eyes:'happy',hs:'curly',aL:30+Math.sin(t*6)*20,aR:-40,shadow:true,front:o.scr?`<g opacity="${o.scr}">${scr()}</g>`:''});
  s+=TX(110,360,150,'7','#fff',{sw:14,sc:'#3b2d42',tf:'rotate(-8 110 360)'})+TX(220,420,34,'anos','#fff',{sw:8,sc:'#3b2d42'});
  return s+`<rect width="${W}" height="${H}" fill="rgba(120,80,30,.18)"/>`}
function ecg(t){const x0=-20,pts=[];const fl=t>.9;for(let x=0;x<=760;x+=5){const ph=mod((x/760*3+(fl?0:t*.8)),1);let y=0;
  if(!fl){if(ph>.1&&ph<.14)y=-14*Math.sin((ph-.1)/.04*Math.PI);if(ph>.3&&ph<.32)y=18;if(ph>.32&&ph<.36)y=-120*Math.sin((ph-.32)/.04*Math.PI);if(ph>.36&&ph<.39)y=40*Math.sin((ph-.36)/.03*Math.PI);if(ph>.5&&ph<.58)y=-22*Math.sin((ph-.5)/.08*Math.PI)}
  pts.push((x?'L':'M')+x+','+(640+y*(fl?0:1)))}
  const hr=fl?0:1;return blk('#050a0a')+Array.from({length:12},(_,i)=>LN(0,i*110,W,i*110,'rgba(51,209,122,.1)',2)).join('')+Array.from({length:7},(_,i)=>LN(i*120,0,i*120,H,'rgba(51,209,122,.1)',2)).join('')+
   PA(pts.join(''),'none',{sw:7,sc:fl?RD:'#33d17a'})+TX(360,330,100,fl?'0':String(Math.round(180-t*80)),fl?RD:'#33d17a')+TX(360,400,32,'BPM',fl?RD:'#33d17a',{op:.7})+(fl&&Math.sin(t*14)>0?CI(360,640,420,'url(#redGlow)',{op:.4}):'')}
// ---------- hallway + mirror ----------
function hallMirror(t,o={}){const k=o.k||0,rv=o.rv||0,L=flick(t,1),cx=360,cy=530,mw=250,mh=370;
  let s=RC(0,0,W,H,'#171c34')+PA('M0,0 L200,330 L200,830 L0,1280Z','#1e2342')+PA('M720,0 L520,330 L520,830 L720,1280Z','#1a1f3c')+PA('M0,0 L720,0 L520,330 L200,330Z','#10132a')+PA('M0,1280 L720,1280 L520,830 L200,830Z','#262c52')+
   RC(200,330,320,500,'#1b2040')+PA('M300,830 L420,830 L520,1280 L200,1280Z','#6a2a3a',{op:.8})+
   CI(360,100,420,'#ffe9a8',{op:.2*L})+RC(300,30,120,24,'#fff6d0',{rx:10,sw:4,op:L});
  const gl=(inner)=>`<clipPath id="mcl"><rect x="${cx-mw/2}" y="${cy-mh/2}" width="${mw}" height="${mh}" rx="10"/></clipPath>`+RC(cx-mw/2-16,cy-mh/2-16,mw+32,mh+32,'#6a4a2a',{rx:14,sw:6})+RC(cx-mw/2,cy-mh/2,mw,mh,'#2b3658',{rx:10})+`<g clip-path="url(#mcl)">${RC(cx-mw/2,cy-mh/2,mw,mh,'#2a3558')+PA('M200,330 L520,330 L520,830 L200,830Z','#1c2243',{op:.6})+CI(cx,cy-120,120,'#ffe9a8',{op:.18*L})+inner}</g>`;
  let refl='';if(rv>0&&!o.nodbl)refl+=dbf(t,{x:cx+58,y:cy+mh/2-6,s:.42,mouth:rv>1?'grin':'smirk',brow:.6,lx:0,ly:0,eyes:'open',irisC:'#ff2e3e',shadow:false,aR:o.wave?-150+Math.sin(t*9)*22:-8}).replace('<g','<g opacity="'+f(clamp(rv))+'"');
  refl+=pq(ME,{x:cx-10,y:cy+mh/2-6,s:.55,t,mouth:o.rm||'flat',eyes:o.re||'open',lx:0,ly:0,brow:-.4,shadow:false});
  s+=gl(refl)+LN(cx-mw/2+20,cy-mh/2+10,cx-mw/2+90,cy-mh/2+110,'rgba(255,255,255,.18)',10);
  s+=pq(ME,{x:360,y:1340,s:1.5,t,back:true,legs:true,shadow:false,aL:5,aR:-5})+RC(-20,-20,W+40,H+40,'rgba(0,0,12,.25)');
  return s}
function smileClose(t){const sh=Math.sin(t*80)*6*Math.exp(-t*2);let s=blk('#070810')+CI(360,620,500,'url(#redGlow)',{op:.55+.2*Math.sin(t*12)})+
   dbf(t,{x:360+sh,y:1120,s:2.1,mouth:'grin',brow:.9,eyes:'open',irisC:'#ff2e3e',lx:0,ly:0,shape:0});
  return s+PA('M300,640 Q360,720 420,640','none',{sw:0})}
function titleCard(t){const q=eB(t/.3),g=t<.4?1:0;let s=blk('#07060f')+CI(360,620,520,'url(#redGlow)',{op:.45});
  s+=GR(`translate(360 520) scale(${f(.3+.7*q)})`,TX(3,3,150,'PARTE 2','#4ad2ff',{op:.8})+TX(-3,-3,150,'PARTE 2',RD,{op:.8})+TX(0,0,150,'PARTE 2','#fff',{sw:12,sc:'#000'}));
  s+=GR(`translate(360 760) scale(${f(eB(mp(t,.3,.6)))})`,TX(0,0,90,'AMANHÃ','#ffd23a',{sw:10,sc:'#000'}));
  return s+(g?`<rect width="${W}" height="${H}" fill="#fff" opacity=".6"/>`:'')}
function cta(t){const pul=1+.06*Math.sin(t*9);let s=RC(-20,-20,W+40,H+40,'#0a0818')+CI(360,600,520,'url(#redGlow)',{op:.4})+sparkDust(t,22,'#fff',9);
  s+=GR(`translate(360 520) scale(${f(eB(t/.3)*pul)})`,RC(-250,-90,500,180,RD,{rx:90,sw:10,sc:'#fff'})+TX(0,34,92,'SEGUE','#fff'));
  const fy=mp(t,.2,.55);s+=GR(`translate(${f(lerp(560,480,eO(fy)))} ${f(lerp(1000,790,eO(fy))+Math.sin(t*12)*(fy>=1?6:0))}) rotate(-15)`,PA('M0,0 L0,-160 Q0,-190 26,-190 Q50,-190 50,-160 L50,-100 L130,-80 Q160,-70 150,-30 L130,60 Q120,120 60,120 L-20,120Z','#f3c4a0',{sw:6}));
  s+=GR(`translate(360 900) rotate(${f(Math.sin(t*14)*14)})`,PA('M-50,40 Q-50,-40 0,-70 Q50,-40 50,40 L66,60 L-66,60Z','#ffd23a',{sw:7})+CI(0,76,14,'#ffd23a',{sw:6}))+TX(360,960,40,'para não perder','#fff',{sw:8,sc:'#000'});
  return s}
