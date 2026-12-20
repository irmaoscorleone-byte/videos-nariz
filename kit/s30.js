// ===== v3: cenas encenadas =====
window.NOTITLE=true;
const PALS=[
 {sky:['#2e3164','#4b4a82','#6a5f8e'],far:[['#5a5a98','#6a4a7a'],['#6a6aa8','#7a5a8a']],near:[['#d9a0a0','#8a4a68'],['#9a9ad8','#5a4a8e'],['#e8b890','#8a4a68']],gr:'#6a6a98',rd:'#4a4878'},
 {sky:['#1d4656','#2f6a7a','#5a8a96'],far:[['#3a7a8a','#2a5a6a'],['#4a8a9a','#3a6a7a']],near:[['#e8c890','#8a5a3a'],['#8ac8d8','#2a6a7a'],['#e89a8a','#7a3a4a']],gr:'#7a8aa0',rd:'#4a5a78'},
 {sky:['#5a3a6a','#b8607a','#f0a070'],far:[['#8a5a8a','#6a3a6a'],['#a06a90','#7a4a70']],near:[['#f0c090','#9a4a4a'],['#c89ad8','#6a4a8e'],['#f0a890','#8a3a4a']],gr:'#a0788a',rd:'#6a4a6a'}];
function houseG(x,gy,w,h,wall,roof,seed,lit,shop){const r=RND(seed*7+3);let g=RC(x,gy-h,w,h,wall,{sw:4});
  g+=PA(`M${x-10},${gy-h} L${x+w/2},${gy-h-w*.42} L${x+w+10},${gy-h}Z`,roof,{sw:4});
  const cols=Math.max(1,Math.floor(w/54)),rows=Math.max(1,Math.floor((h-(shop?130:40))/64));
  for(let a=0;a<cols;a++)for(let b=0;b<rows;b++){const wx=x+14+a*((w-28)/cols)+((w-28)/cols-34)/2,wy=gy-h+18+b*64,on=r()<lit;
    g+=RC(wx,wy,34,44,on?WIN[Math.floor(r()*3)]:'#3a4272',{rx:4,sw:3.5})+LN(wx+17,wy,wx+17,wy+44,OUT,2.5)+LN(wx,wy+22,wx+34,wy+22,OUT,2.5)+RC(wx-4,wy+44,42,8,'#8a6a5a',{rx:2,sw:2.5})}
  if(shop){const sy=gy-120;g+=RC(x+10,sy,w-20,110,'#ffe8b8',{rx:6,sw:4})+RC(x+20,sy+20,w-70,70,'#9fd8f5',{rx:4,sw:3.5,op:.85})+RC(x+w-46,sy+30,28,80,'#8a5a3a',{rx:3,sw:3.5});
    for(let a=0;a<6;a++)g+=PA(`M${x+a*((w)/6)},${sy-6} l${w/6},0 l-6,22 l-${w/6},0z`,a%2?'#fff':'#e8503a',{sw:3})}
  return g}
function townBG(t,o={}){const P=PALS[o.v||0],sp=o.sp||0,gy=o.gy||1010,sd=(o.seed||0);
  let s=RC(-20,-20,W+40,H+40,P.sky[0])+RC(-20,300,W+40,300,P.sky[1],{op:.55})+RC(-20,520,W+40,500,P.sky[2],{op:.5});
  s+=CI(570,190,62,'#f6f0ff',{op:.95})+CI(570,190,130,'url(#moonGlow)',{op:.55});
  for(let i=0;i<26;i++){const r=RND(i+21);s+=CI(r()*W,r()*360,1.6,'#fff',{op:.25+.5*Math.abs(Math.sin(t*1.6+i))})}
  if(!o.notower){const tx=200+sd*37%250;s+=GR(`translate(${tx-300} 0)`,PA(`M300,${gy-100} L318,120 L342,40 L378,40 L402,120 L420,${gy-100}Z`,P.far[0][1],{sw:4})+PA('M330,40 L360,-40 L390,40Z',P.far[0][0],{sw:4})+[0,1,2,3,4,5,6,7,8].map(i=>RC(354,130+i*64,12,32,'#ffd88a',{rx:5,op:.85})).join(''))}
  const ox2=mod(t*sp*.25,W+260);for(let k=-1;k<2;k++){const base=k*(W+260)-ox2;const q0=[[0,150,230],[190,130,190],[360,160,260],[560,140,210]];
    q0.forEach((q,i)=>{const pc=P.far[(i+sd)%2];s+=houseG(base+q[0]+i*60-60,gy-30,q[1],q[2]+((sd*13+i*29)%50),pc[0],pc[1],i+k*9+1+sd,.5)})}
  const ox=mod(t*sp*.6,W+380);for(let k=-1;k<2;k++){const base=k*(W+380)-ox;const q1=[[20,210,330],[300,190,270],[560,220,350]];
    q1.forEach((q,i)=>{const pc=P.near[(i+sd)%3];s+=houseG(base+q[0],gy,q[1],q[2],pc[0],pc[1],i+k*5+40+sd,.7,(o.shop!=null?i===o.shop:false))})}
  const lx=mod(t*sp,W+400);for(let k=-1;k<2;k++)s+=lampG(k*(W+400)+330-lx,gy+10,t);
  s+=RC(-20,gy,W+40,H-gy+40,P.gr)+RC(-20,gy,W+40,26,'#9a9ac0',{sw:4});
  for(let r=0;r<4;r++){const y=gy+26+r*28;s+=LN(-20,y,W+20,y,'rgba(42,49,84,.45)',3);const off=mod(t*sp*.9,70);for(let c=-1;c<12;c++)s+=LN(c*70-off+(r%2?35:0),y,c*70-off+(r%2?35:0),y+28,'rgba(42,49,84,.45)',3)}
  s+=RC(-20,gy+140,W+40,H,P.rd)+RC(-20,gy+140,W+40,6,'#2a3154');
  for(let i=0;i<7;i++)s+=RC(mod(i*150-t*sp*1.2,W+300)-150,gy+230,90,12,'#e8d08a',{rx:6,op:.8});
  return s}
function helm(){return PA('M-70,-346 C-78,-440 78,-440 70,-346 L66,-340 C30,-352 -30,-352 -66,-340Z','#e8503a',{sw:5})+PA('M-6,-432 L-6,-348 L6,-348 L6,-432Z','#fff',{op:.85})+PA('M-48,-400 C-34,-420 -10,-426 10,-424','none',{sw:7,sc:'rgba(255,255,255,.55)'})+RC(-80,-352,18,70,'#c0402e',{rx:7,sw:4})+RC(62,-352,18,70,'#c0402e',{rx:7,sw:4})+PA('M-62,-282 Q-58,-236 -36,-232 M62,-282 Q58,-236 36,-232','none',{sw:4,sc:'#c0402e'})}
function moto(t,o={}){const x=o.x==null?360:o.x,y=o.y==null?1060:o.y,s=o.s||1,rot=t*(o.spd||14),bn=o.bounce==null?3:o.bounce;
  let g=EL(0,62,230,16,'rgba(20,20,50,.28)')+wheel(-125,0,64,-rot)+wheel(125,0,64,-rot)+PA('M-125,0 L-45,-95 L55,-105 L125,0 L55,-50 L-45,-40Z','#e8503a',{sw:7});
  g+=RC(-200,-258,124,104,'#ffcf3a',{rx:14,sw:7})+PA('M-190,-246 L-86,-246','none',{sw:5,sc:'rgba(255,255,255,.5)'})+TX(-138,-190,22,'ENTREGA','#b8402e');
  g+=LN(95,-104,128,-170,OUT,10)+LN(108,-170,152,-170,OUT,11);
  if(o.rider!==false)g+=GR(`translate(0 ${f(Math.sin(t*(o.spd||14)*.8)*bn)})`,rd(t,{x:-10,y:-52,s:.72,legs:false,mouth:o.m||'smile',eyes:'open',brow:o.brow==null?-.4:o.brow,aL:-20,aR:-75,tilt:o.lean==null?-6:o.lean,talk:o.talk!==false}));
  g+=RC(-80,-128,170,50,'#b8402e',{rx:22,sw:7})+PA('M80,-92 L140,-96 L150,-60 L100,-50Z','#e8503a',{sw:6})+CI(150,-78,16,'#fff3b0',{sw:4})+CI(168,-78,48,'url(#sunGlow)',{op:.55})+PA('M-125,-8 L-190,10 L-185,22 L-120,14','#aab',{sw:4});
  return GR(`translate(${f(x)} ${f(y)}) scale(${f(s)}) rotate(${f(o.rot||0)})`,g)}
function handBox(t){let s=townBG(t,{v:1,seed:2,shop:0,sp:0});const k=eIO(mp(t,.2,1.1));
  s+=dz(t,{x:170,y:1300,s:1.75,mouth:'flat',eyes:'open',aL:20,aR:-95})+rd(t,{x:560,y:1300,s:1.75,mouth:'o',eyes:'open',flip:-1,aL:20,aR:-95,talk:false});
  return s+boxObj(lerp(310,380,k),1010,.34,t,{rate:5})}
function money(t){let s=townBG(t,{v:2,seed:1,sp:0});for(let i=0;i<10;i++){const q=mod(t*.7+i*.1,1),x=60+i*62,y=1180-q*1000;s+=GR(`translate(${f(x)} ${f(y)}) rotate(${f(Math.sin(t*4+i)*25)})`,RC(-60,-30,120,60,'#6ad878',{rx:6,sw:5})+CI(0,0,18,'#4aa85a',{sw:3})+TX(0,10,26,'R$','#1a5a2a'))}
  s+=rd(t,{x:360,y:1320,s:2.3,mouth:'o',eyes:'open',brow:-1,aL:20,aR:-120,talk:false});
  return s+GR(`translate(${f(560+Math.sin(t*3)*6)} ${f(560)}) rotate(-10)`,RC(-120,-55,240,110,'#6ad878',{rx:10,sw:7})+CI(0,0,32,'#4aa85a',{sw:4})+TX(0,12,34,'1000','#1a5a2a'))}
function docClose(t,txt,o={}){let s=wallBG('#2c2a52')+CI(360,740,460,'url(#cyanGlow)',{op:.3});s+=dz(t,{x:360,y:1500,s:3.1,mouth:'flat',eyes:'open',brow:-.3,talk:!!txt});return s+(txt&&txt!=='...'?bubG(t,txt,o.y||240,o.size||58,{}):(txt?bubG(t,'...',240,64,{}):''))}
function bombScare(t){let s=wallBG('#3a1a2a')+CI(360,700,440,'url(#redGlow)',{op:.45});const k=eB(mp(t,.1,.4));s+=rd(t,{x:360,y:1400,s:2.5,mouth:'o',eyes:'open',brow:-1,aL:-30,aR:30,talk:false,tilt:Math.sin(t*20)*2});
  s+=boxObj(360,1000,.55,t,{rate:12});return s+GR(`translate(360 ${f(330)}) scale(${f(k)})`,thought(0,0,'💣',{size:150,pop:1,trail:0}))}
function burnout(t){let s=townBG(t,{v:0,seed:3,sp:700});for(let i=0;i<8;i++){const q=mod(t*1.4+i*.125,1);s+=CI(120-q*80,1190-q*100,40+q*80,'rgba(230,230,240,.75)',{op:1-q})}
  return s+moto(t,{x:430+Math.min(220,t*420),y:1180,s:1.15,spd:30,rot:-5+Math.min(8,t*10),lean:-12})+speedL(t,8,640)}
function chase(t,o={}){let s=townBG(t,{v:o.v||0,seed:o.seed||4,sp:800});s+=car(150+Math.sin(t*3)*20,1230,1.35,t,'#fff');s+=moto(t,{x:530,y:1200,s:1.0,spd:30,rot:-2,lean:-10});return s+speedL(t,8,640)}
function explain(t){let s=townBG(t,{v:1,seed:5,sp:700});s+=moto(t,{x:430,y:1200,s:1.1,spd:30,m:'worry',brow:-.8})+speedL(t,6,700);return s+thought(290,340,'EXPLICAR?',{size:70,pop:mp(t,.1,.4)})}
function bus(t){let s=townBG(t,{v:1,seed:6,sp:600});const bx=mod(t*520,W+900)-380;s+=GR(`translate(${f(bx)} 1190)`,RC(-300,-300,600,260,'#ffb02a',{rx:30,sw:8})+RC(-300,-130,600,30,'#e8903a',{sw:6})+[0,1,2,3,4].map(i=>RC(-270+i*110,-270,90,90,'#bfe6ff',{rx:10,sw:5})+cz(i+2,t,{x:-225+i*110,y:-186,s:.28,mouth:'smile',eyes:'open',shadow:false})).join('')+wheel(-170,-30,50,t*-10)+wheel(170,-30,50,t*-10)+TX(0,-70,28,'ÔNIBUS','#7a3a00'));
  return s+moto(t,{x:420+Math.sin(t*5)*80,y:1230+Math.sin(t*9)*18,s:1.0,spd:30,rot:Math.sin(t*9)*8,lean:-14,m:'o'})}
function melons(t){let s=townBG(t,{v:2,seed:7,sp:0,shop:1});const k=mp(t,.4,1.5);
  s+=RC(40,880,640,40,'#a8743a',{rx:6,sw:6})+RC(60,920,30,230,'#7a4a2a',{sw:5})+RC(630,920,30,230,'#7a4a2a',{sw:5});for(let i=0;i<8;i++)s+=PA(`M${30+i*84},640 l84,0 l-8,60 l-84,0z`,i%2?'#fff':'#e8503a',{sw:4})+LN(40,640,40,880,'#7a4a2a',7)+LN(680,640,680,880,'#7a4a2a',7);
  for(let r=0;r<3;r++)for(let c=0;c<7-r;c++){const x=110+c*80+r*40,y=850-r*62,fall=k>0&&(c+r)%2===0;const fx=fall?(c-3)*k*120:0,fy=fall?eI(k)*(300+r*40):0;s+=GR(`translate(${f(x+fx)} ${f(y+fy)}) rotate(${f(k*260*(c%2?1:-1))})`,CI(0,0,36,'#2f8f45',{sw:5})+PA('M-28,-8 Q0,-22 28,-8 M-30,10 Q0,-4 30,10','none',{sw:4,sc:'#9ad87a'}))}
  s+=cz(4,t,{x:560,y:1280,s:1.5,mouth:'o',eyes:'open',brow:-1,aL:100,aR:-100});return s+moto(t,{x:lerp(-200,820,mp(t,0,1.7)),y:1210,s:1.05,spd:30,m:'o',lean:-12})}
function runHosp(t){let s=townBG(t,{v:0,seed:8,sp:500})+speedL(t,8,600);s+=rd(t,{x:360,y:1300+Math.sin(t*22)*8,s:1.9,walk:t*22,legs:true,mouth:'o',eyes:'open',brow:-1,tilt:6,talk:false});return s+boxObj(470,1010+Math.sin(t*22)*10,.4,t,{rate:12})}
function hugBox(t){let s=townBG(t,{v:1,seed:9,sp:0});s+=rd(t,{x:360,y:1400,s:2.6,mouth:'sad',eyes:'closed',brow:.5,aL:-35,aR:35,talk:false,tilt:Math.sin(t*3)*2});return s+boxObj(360,1060,.62,t,{rate:6})}
function accept(t){let s=townBG(t,{v:1,seed:1,shop:2,sp:0});return s+rd(t,{x:360,y:1360,s:2.3,mouth:'grin',eyes:'happy',brow:.5,aL:20,aR:-135,tilt:Math.sin(t*6)*3,talk:false})+sparkDust(t,16,'#ffd23a',3,1,60)}
function think(t,ic){let s=townBG(t,{v:0,seed:2,sp:0});s+=rd(t,{x:360,y:1380,s:2.5,mouth:'worry',eyes:'open',brow:-1,aL:-20,aR:20,talk:false});return s+thought(360,330,ic,{size:130,pop:mp(t,.05,.35)})}
function rent(t){let s=homeBG(t);s+=GR(`translate(360 520) rotate(-4) scale(${f(eB(mp(t,.05,.35)))})`,RC(-250,-200,500,400,'#fffdf0',{rx:14,sw:7})+TX(0,-100,66,'ALUGUEL','#c0303a')+TX(0,-30,50,'ATRASADO','#c0303a')+TX(0,80,96,'R$ 900','#222')+TX(0,150,36,'venceu ontem','#888'));return s+rd(t,{x:360,y:1400,s:2.1,mouth:'sad',eyes:'open',brow:-.8,talk:false})}
function bridgeBlocked(t){let s=riverBG(t);s+=RC(-20,830,W+40,130,'#8a7a6a',{sw:6});for(let i=0;i<4;i++)s+=PA(`M${60+i*170},860 l60,0 l-30,70 l-60,0z`,i%2?'#ffd23a':'#222',{sw:3});s+=RC(520,640,130,230,'#ff8a2a',{sw:7})+TX(585,740,30,'OBRA','#fff')+TX(585,780,22,'PROIBIDO','#fff')+PA('M240,830 L270,770 L300,830Z','#ff8a2a',{sw:5})+PA('M400,830 L430,770 L460,830Z','#ff8a2a',{sw:5});
  return s+moto(t,{x:lerp(-150,230,eO(mp(t,0,.9))),y:1150,s:1.0,spd:Math.max(0,22-t*22),m:'worry',brow:-.9})}
function exitQ(t){let s=riverBG(t);s+=RC(-20,830,W+40,60,'#8a7a6a',{sw:6});s+=moto(t,{x:250,y:1190,s:1.2,spd:0,m:'worry',brow:-1,lean:-6,bounce:1.5});return s+GR(`translate(540 520) rotate(${f(Math.sin(t*5)*6)})`,TX(0,0,230,'?',GOLD,{sw:12,sc:OUT}))}
function plank(t,o={}){const cr=o.crack?mp(t,.1,.5):0;let s=riverBG(t);
  s+=RC(-20,780,200,130,'#8a7a6a',{sw:6})+RC(540,780,200,130,'#8a7a6a',{sw:6});
  s+=RC(150,820,420,34,'#c8924a',{rx:6,sw:7})+LN(170,838,550,838,'rgba(90,50,20,.45)',3)+(cr?PA('M360,820 l-14,16 l20,10 l-12,12','none',{sw:6,sc:'#2a1a0a'}):'');
  const mx=o.mx==null?lerp(190,540,mp(t,0,1)):o.mx;
  s+=GR(`translate(0 ${f(Math.sin(t*14)*cr*4)})`,moto(t,{x:mx,y:828,s:.8,spd:8,m:'worry',brow:-1,bounce:1}));return s}
function fallM(t){const k=mp(t,.1,1.3);let s=riverBG(t);s+=RC(-20,780,200,130,'#8a7a6a',{sw:6})+RC(540,780,200,130,'#8a7a6a',{sw:6})+RC(150,820,420,34,'#c8924a',{rx:6,sw:7});
  return s+GR(`translate(${f(lerp(360,520,k))} ${f(lerp(830,1060,eI(k)))}) rotate(${f(k*85)})`,moto(t,{x:0,y:0,s:.8,spd:0,m:'o',brow:-1,bounce:0}))+(k>.85?EL(520,1070,100*(k-.85)/.15,14,'rgba(255,255,255,.6)'):'')}
function copSide(t,txt,o={}){let s=townBG(t,{v:0,seed:3,sp:650});s+=car(230,1230,1.4,t,'#fff')+cp(t,{x:230,y:1090,s:.9,mouth:'open',eyes:'open',brow:-.5,aR:-110,talk:true});s+=rd(t,{x:570,y:1290,s:1.55,walk:t*20,legs:true,mouth:'o',eyes:'open',brow:-1,flip:-1,talk:false});
  return s+speedL(t,6,640)+(txt?bubG(t,txt,o.y||330,o.size||56,{}):'')}
function part2b(t){let s=whoAmI(t);return s+TX(360,170,84,'PARTE 2',RD,{sw:8,sc:'#fff',tf:`rotate(${f(-4+Math.sin(t*10)*2)} 360 170)`})+TX(360,850,38,'QUEM ERA O HOMEM','#fff',{sw:8,sc:'#000'})+TX(360,900,38,'DE JALECO?','#fff',{sw:8,sc:'#000'})}
