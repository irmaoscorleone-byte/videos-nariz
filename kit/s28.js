// ===== estilo v2 (referência): cenário detalhado, paleta suave =====
const WIN=['#ffd88a','#ffc66a','#fff0b8'];
function houseG(x,gy,w,h,wall,roof,seed,lit){const r=RND(seed*7+3);let g=RC(x,gy-h,w,h,wall,{sw:4});
  g+=PA(`M${x-10},${gy-h} L${x+w/2},${gy-h-w*.42} L${x+w+10},${gy-h}Z`,roof,{sw:4});
  const cols=Math.max(1,Math.floor(w/54)),rows=Math.max(1,Math.floor((h-40)/64));
  for(let a=0;a<cols;a++)for(let b=0;b<rows;b++){const wx=x+14+a*((w-28)/cols)+((w-28)/cols-34)/2,wy=gy-h+18+b*64,on=r()<lit;
    g+=RC(wx,wy,34,44,on?WIN[Math.floor(r()*3)]:'#3a4272',{rx:4,sw:3.5})+LN(wx+17,wy,wx+17,wy+44,OUT,2.5)+LN(wx,wy+22,wx+34,wy+22,OUT,2.5)}
  return g}
function lampG(x,gy,t){return RC(x-4,gy-250,8,250,'#3a4060',{sw:3})+RC(x-22,gy-272,44,26,'#ffe9a8',{rx:8,sw:3.5})+CI(x,gy-258,95,'url(#amberGlow)',{op:.55+.08*Math.sin(t*3+x)})}
function townBG(t,o={}){const sp=o.sp||0,gy=o.gy||1010;
  let s=RC(-20,-20,W+40,H+40,'#34376a')+RC(-20,-20,W+40,520,'#2e3164')+RC(-20,300,W+40,300,'#4b4a82',{op:.55})+RC(-20,520,W+40,500,'#6a5f8e',{op:.5});
  s+=CI(570,190,62,'#f0eaff',{op:.95})+CI(570,190,130,'url(#moonGlow)',{op:.55});
  for(let i=0;i<26;i++){const r=RND(i+21);s+=CI(r()*W,r()*360,1.6,'#fff',{op:.25+.5*Math.abs(Math.sin(t*1.6+i))})}
  // torre ao fundo
  s+=PA(`M300,${gy-100} L318,120 L342,40 L378,40 L402,120 L420,${gy-100}Z`,'#4a3f7a',{sw:4})+PA('M330,40 L360,-40 L390,40Z','#3a3068',{sw:4});for(let i=0;i<9;i++)s+=RC(354,130+i*64,12,32,'#ffd88a',{rx:5,op:.85});
  // camada longe
  const ox2=mod(t*sp*.25,W+260);for(let k=-1;k<2;k++){const base=k*(W+260)-ox2;const hs=[[0,150,230,'#5a5a98','#6a4a7a'],[190,130,190,'#6a6aa8','#7a5a8a'],[360,160,260,'#5c5ca0','#6a4a7a'],[560,140,210,'#6e6eae','#7a5a8a']];
    hs.forEach((q,i)=>s+=houseG(base+q[0]+i*60-60,gy-30,q[1],q[2],q[3],q[4],i+k*9+1,.5))}
  // camada perto
  const ox=mod(t*sp*.6,W+380);for(let k=-1;k<2;k++){const base=k*(W+380)-ox;const hs=[[20,210,330,'#d9a0a0','#8a4a68'],[300,190,270,'#9a9ad8','#5a4a8e'],[560,220,350,'#e8b890','#8a4a68']];
    hs.forEach((q,i)=>s+=houseG(base+q[0],gy,q[1],q[2],q[3],q[4],i+k*5+40,.7))}
  const lx=mod(t*sp,W+400);for(let k=-1;k<2;k++)s+=lampG(k*(W+400)+330-lx,gy+10,t);
  // calçada de ladrilho + rua
  s+=RC(-20,gy,W+40,H-gy+40,'#6a6a98')+RC(-20,gy,W+40,26,'#8a8ab8',{sw:4});
  for(let r=0;r<4;r++){const y=gy+26+r*28;s+=LN(-20,y,W+20,y,'rgba(42,49,84,.45)',3);const off=mod(t*sp*.9,70);for(let c=-1;c<12;c++)s+=LN(c*70-off+(r%2?35:0),y,c*70-off+(r%2?35:0),y+28,'rgba(42,49,84,.45)',3)}
  s+=RC(-20,gy+140,W+40,H,'#4a4878')+RC(-20,gy+140,W+40,6,'#2a3154');
  for(let i=0;i<7;i++)s+=RC(mod(i*150-t*sp*1.2,W+300)-150,gy+230,90,12,'#e8d08a',{rx:6,op:.8});
  return s}
function wallBG(c='#3a3466',o={}){let s=RC(-20,-20,W+40,H+40,c);
  for(let r=0;r<24;r++){const y=r*56;s+=LN(-20,y,W+20,y,'rgba(20,16,50,.35)',3);for(let k=0;k<8;k++){const x=k*100+(r%2?50:0);s+=LN(x,y,x,y+56,'rgba(20,16,50,.35)',3)}}
  s+=RC(-20,1000,W+40,300,'#5a4a6a')+RC(-20,1000,W+40,10,'#2a3154');for(let k=0;k<12;k++)s+=LN(k*70-10,1010,k*70-40,1290,'rgba(20,16,50,.4)',3);
  s+=LN(360,-20,360,150,OUT,5)+PA('M280,150 L440,150 L400,100 L320,100Z','#ffcf6a',{sw:5})+CI(360,160,12,'#fff3b0')+PA('M320,160 L400,160 L640,1000 L80,1000Z','rgba(255,225,150,.10)')+CI(360,520,520,'url(#amberGlow)',{op:.22});
  return s}
function nroad(t,o={}){return townBG(t,o)}
function helm(){return PA('M-68,-318 C-70,-392 70,-392 68,-318 L60,-300 C30,-312 -30,-312 -60,-300Z','#e8503a',{sw:5})+PA('M-46,-352 C-30,-372 -10,-376 10,-374','none',{sw:7,sc:'rgba(255,255,255,.55)'})+LN(-62,-298,-52,-250,OUT,5)+LN(62,-298,52,-250,OUT,5)+PA('M-52,-250 Q0,-228 52,-250','none',{sw:5})}
function boxObj(x,y,s,t,o={}){const bl=Math.sin(t*(o.rate||8))>0;return GR(`translate(${f(x)} ${f(y)}) scale(${f(s)}) rotate(${f(o.rot||0)})`,
  CI(0,0,270,bl?'url(#redGlow)':'url(#cyanGlow)',{op:.45})+PA('M-60,-100 Q-60,-150 0,-150 Q60,-150 60,-100','none',{sw:11,sc:OUT})+PA('M-60,-100 Q-60,-146 0,-146 Q60,-146 60,-100','none',{sw:5,sc:'#aab6d0'})+
  RC(-160,-100,320,210,'#dfe8f6',{rx:22,sw:8})+RC(-160,-100,320,70,'#bccae4',{rx:22,sw:8})+PA('M-140,-40 L140,-40','none',{sw:5})+RC(-112,-70,40,30,'#8aa0c8',{rx:6,sw:4})+RC(72,-70,40,30,'#8aa0c8',{rx:6,sw:4})+
  CI(0,35,38,'#fff',{sw:6})+PA('M-8,12 h16 v14 h14 v16 h-14 v14 h-16 v-14 h-14 v-16 h14z',RD,{sw:3})+RC(-135,70,86,30,'#05070f',{rx:6,sw:3})+TX(-92,93,22,o.disp||'',bl?RD:'#a03040')+CI(112,84,11,bl?RD:'#5a1a2a',{sw:3})+PA('M-132,-92 L-100,-92','none',{sw:5,sc:'rgba(255,255,255,.6)'}))}
function moto(t,o={}){const x=o.x==null?360:o.x,y=o.y==null?1060:o.y,s=o.s||1,rot=t*(o.spd||14);
  let g=EL(0,62,230,16,'rgba(20,20,50,.28)')+wheel(-125,0,64,-rot)+wheel(125,0,64,-rot)+PA('M-125,0 L-45,-95 L55,-105 L125,0 L55,-50 L-45,-40Z','#e8503a',{sw:7})+RC(-80,-128,160,44,'#b8402e',{rx:20,sw:7})+PA('M80,-92 L140,-96 L150,-60 L100,-50Z','#e8503a',{sw:6})+CI(150,-78,16,'#fff3b0',{sw:4})+CI(168,-78,48,'url(#sunGlow)',{op:.55})+
    LN(95,-104,128,-170,OUT,10)+LN(108,-170,152,-170,OUT,11)+PA('M-125,-8 L-190,10 L-185,22 L-120,14','#aab',{sw:4});
  g+=RC(-200,-258,124,104,'#ffcf3a',{rx:14,sw:7})+PA('M-190,-246 L-86,-246','none',{sw:5,sc:'rgba(255,255,255,.5)'})+TX(-138,-190,22,'ENTREGA','#b8402e');
  if(o.rider!==false)g+=rd(t,{x:10,y:-80,s:.66,mouth:o.m||'smile',eyes:'open',brow:-.3,aL:70,aR:70,talk:o.talk!==false});
  return GR(`translate(${f(x)} ${f(y)}) scale(${f(s)}) rotate(${f(o.rot||0)})`,g)}
const rd=(t,o={})=>kk(t,Object.assign({front:helm(),talk:true},o));
const dkk=(c)=>wallBG(c||'#3a3466');
function hospFront(t){const k=Math.max(0,40-t*14);let s=townBG(t,{sp:0});
  s+=RC(60,320,600,690,'#f2eadf',{sw:6})+RC(40,290,640,50,'#d65a5a',{rx:10,sw:6})+TX(360,330,34,'HOSPITAL','#fff')+RC(300,780,120,230,'#9fd8f5',{rx:12,sw:6})+LN(360,780,360,1010,OUT,4)+RC(240,1010,240,22,'#bbb',{sw:4});
  for(let i=0;i<4;i++)for(let j=0;j<3;j++)s+=RC(100+i*140,400+j*120,84,76,j===1&&i===2?'#ffe8a8':'#a8d4ee',{rx:8,sw:4});
  s+=CI(360,230,48,'#fff',{sw:5})+PA('M346,200 h28 v22 h22 v28 h-22 v22 h-28 v-22 h-22 v-28 h22z',RD,{sw:3});
  const px=lerp(-100,200,eO(mp(t,0,1)));s+=rd(t,{x:px,y:1290,s:1.7,walk:t*18,legs:true,mouth:'o',eyes:'open',brow:-1,aL:-60,aR:60,talk:false})+boxObj(px+170,1090,.42,t,{rate:12});
  return s+RC(160,90,400,110,'#0a0c1c',{rx:18,sw:7,sc:RD})+TX(360,172,78,'00:'+String(Math.max(0,40-Math.floor(t*10))).padStart(2,'0'),RD)}
function riverBG(t){let s=townBG(t,{gy:800,sp:0});s+=RC(-20,800,W+40,H,'#2e5a96')+RC(-20,800,W+40,14,'#8fb8e8',{op:.6});
  for(let i=0;i<9;i++){const y=840+i*52,x=mod(i*130+t*40*(i%2?1:-1),W+200)-100;s+=LN(x,y,x+90,y,'rgba(255,255,255,.28)',5)}
  for(let i=0;i<5;i++)s+=RC(40+i*150,806,44,70,'rgba(255,216,138,.18)',{rx:6});return s}
function hospBG(t){let s=RC(-20,-20,W+40,H+40,'#cfe8e4')+RC(-20,-20,W+40,120,'#e8f4f0')+RC(-20,760,W+40,540,'#d8e6ec');
  for(let c=0;c<12;c++)s+=LN(c*64,760,c*64-60,1300,'rgba(42,49,84,.18)',3);for(let r=0;r<6;r++)s+=LN(-20,800+r*r*14+r*30,W+20,800+r*r*14+r*30,'rgba(42,49,84,.18)',3);
  s+=RC(-20,744,W+40,16,'#9ab8c4',{sw:4})+RC(70,220,200,300,'#a8d4ee',{rx:10,sw:6})+LN(170,220,170,520,OUT,5)+LN(70,370,270,370,OUT,5)+RC(450,250,180,110,'#fff',{rx:8,sw:5})+PA('M525,275 h30 v22 h22 v28 h-22 v22 h-30 v-22 h-22 v-28 h22z',RD,{sw:3});
  s+=PA('M270,-20 L450,-20 L420,40 L300,40Z','#fff',{sw:4,op:.9})+CI(360,60,140,'url(#sunGlow)',{op:.25});return s}
function homeBG(t){let s=RC(-20,-20,W+40,H+40,'#f0d2b8');for(let c=0;c<9;c++)s+=RC(c*84-20,-20,42,1000,'rgba(200,130,120,.16)');
  s+=RC(-20,860,W+40,440,'#b98a5a')+RC(-20,846,W+40,18,'#7a5530',{sw:4});for(let r=0;r<5;r++)s+=LN(-20,900+r*70,W+20,900+r*70,'rgba(60,35,20,.3)',3);
  s+=RC(420,200,230,300,'#a8d4ee',{rx:10,sw:6})+LN(535,200,535,500,OUT,5)+LN(420,350,650,350,OUT,5)+PA('M400,190 Q440,330 410,520 L470,520 Q440,330 470,190Z','#e87a9a',{sw:4})+PA('M670,190 Q630,330 660,520 L600,520 Q630,330 600,190Z','#e87a9a',{sw:4})+RC(60,260,190,150,'#fff7e8',{rx:6,sw:5})+CI(155,335,50,'#ffd88a',{sw:4})+CI(360,50,260,'url(#sunGlow)',{op:.2});return s}
