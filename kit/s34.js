// ===== v4: cenários por local, com movimento =====
function cloudG(x,y,s){return GR(`translate(${f(x)} ${f(y)}) scale(${s})`,CI(-40,10,34,'#fff',{sw:4})+CI(0,-8,44,'#fff',{sw:4})+CI(44,8,36,'#fff',{sw:4})+RC(-70,10,150,34,'#fff',{rx:17,sw:0})+PA('M-72,42 L82,42','none',{sw:0}))}
function clouds(t,n=4,y0=120,sp=18){let s='';for(let i=0;i<n;i++){const r=RND(i*3+5);s+=cloudG(mod(r()*900+t*sp*(.6+r()),900)-90,y0+r()*160,.8+r()*.7)}return s}
function skyBase(t,c1='#9fd8d4',c2='#e8f4dc'){return RC(-20,-20,W+40,H+40,c1)+RC(-20,420,W+40,H,c2,{op:.55})+CI(570,190,64,'#ffe27a')+CI(570,190,140,'url(#sunGlow)',{op:.5})}
function crowdBack(t,n,y,s,seed,dir=1,sp=60){let o='';for(let i=0;i<n;i++){const r=RND(seed+i*7);const x=mod(r()*(W+300)+t*sp*dir*(.6+r()*.8),W+300)-150;o+=cz(seed+i,t,{x,y,s,walk:t*8+i*2,legs:true,mouth:'smile',eyes:'open',brow:0,flip:dir})}return o}
function plazaBG(t,o={}){let s=townBG(t,{v:3,notower:true,sp:o.sp==null?70:o.sp,seed:o.seed||0,shop:o.shop});s+=clouds(t,3,80,16)
  s+=GR('translate(360 960)',EL(0,40,190,40,'#9ad0e8',{sw:6})+RC(-26,-120,52,160,'#e8dcc0',{sw:6})+EL(0,-124,86,22,'#e8dcc0',{sw:6}));for(let i=0;i<7;i++){const a=i/7*Math.PI*2+t*2;s+=CI(360+Math.cos(a)*50,820-Math.abs(Math.sin(t*6+i))*60,7,'#bfe8ff',{op:.8})}
  return s+(o.crowd===false?'':crowdBack(t,o.n||4,1010,.6,o.seed||11,1,50))}
function bakeryBG(t){let s=RC(-20,-20,W+40,H+40,'#f2d8b0');for(let r=0;r<8;r++)s+=LN(-20,r*70,W+20,r*70,'rgba(120,70,30,.12)',3);
  s+=RC(40,160,640,24,'#a8743a',{sw:5})+RC(40,360,640,24,'#a8743a',{sw:5})+RC(40,560,640,24,'#a8743a',{sw:5});for(let r=0;r<3;r++)for(let c=0;c<6;c++){const x=90+c*105;s+=EL(x,152+r*200,38,18,r%2?'#e8b060':'#d9984a',{sw:4})+LN(x-16,146+r*200,x-6,158+r*200,'#a8743a',3)}
  s+=RC(470,60,180,220,'#bfe6ff',{rx:10,sw:6,op:.9})+LN(560,60,560,280,OUT,4)+CI(560,170,40,'#ffe27a',{op:.4});
  s+=GR(`translate(360 ${f(56+Math.sin(t*2)*4)})`,LN(0,-60,0,0,OUT,4)+PA('M-40,0 L40,0 L26,-34 L-26,-34Z','#e8503a',{sw:4})+CI(0,8,70,'url(#amberGlow)',{op:.5}));
  s+=RC(-20,980,W+40,320,'#e8d0a0')+RC(-20,980,W+40,10,'#a8743a');for(let c=0;c<10;c++)s+=RC(c*80-20+(c%2)*0,990,80,40,c%2?'#fff':'#e8d0a0',{op:.5});
  s+=cz(3,t,{x:140+Math.sin(t*1.5)*40,y:1000,s:1.1,mouth:'smile',eyes:'open',aL:90+Math.sin(t*5)*30,aR:-40,shadow:false});
  s+=RC(40,840,640,180,'#a8743a',{rx:10,sw:6})+RC(60,860,600,60,'#bfe6ff',{rx:8,op:.6,sw:4})+EL(200,850,50,22,'#d9984a',{sw:4})+EL(360,850,50,22,'#e8b060',{sw:4})+EL(520,850,50,22,'#d9984a',{sw:4});return s}
function alleyBG(t,o={}){let s=RC(-20,-20,W+40,H+40,'#8a8294')+RC(-20,-20,W+40,500,'#a8a0b0');const sp=o.sp==null?60:o.sp;
  for(let k=-1;k<3;k++){const x=k*360-mod(t*sp,360);s+=RC(x,200,340,800,k%2?'#c8a890':'#b89a98',{sw:5})+RC(x+40,320,70,90,'#5a5a78',{sw:4})+RC(x+200,520,70,90,'#5a5a78',{sw:4})+RC(x+120,760,100,240,'#6a4a3a',{sw:4})+RC(x+20,600,60,40,'#8a6a5a',{sw:3})+LN(x+30,220,x+30,260,'#555',4)}
  s+=LN(-20,300,W+20,380,'#555',4);for(let i=0;i<5;i++){const x=60+i*140;s+=GR(`translate(${x} ${f(300+i*14)}) rotate(${f(Math.sin(t*2+i)*8)})`,RC(-22,0,44,70,['#e8503a','#6ad878','#ffd23a','#6a9ae8','#e87ab8'][i],{rx:4,sw:3}))}
  s+=RC(-20,1000,W+40,300,'#7a7684')+EL(200,1100,70,14,'#6a8aa8',{op:.7})+EL(520,1180,90,16,'#6a8aa8',{op:.7});const cx=mod(t*80,W+200)-100;s+=GR(`translate(${f(cx)} 1000)`,EL(0,-24,38,22,'#e8a060',{sw:4})+CI(34,-34,16,'#e8a060',{sw:4})+PA('M-36,-30 q-30,-10 -34,-40','none',{sw:7,sc:'#e8a060'}));s+=RC(500,880,90,120,'#6a6a7a',{rx:8,sw:5})+RC(490,870,110,18,'#8a8a9a',{rx:6,sw:4});return s}
function bedroomBG(t){let s=RC(-20,-20,W+40,H+40,'#2e2a58');for(let c=0;c<9;c++)s+=RC(c*84-20,-20,42,900,'rgba(255,255,255,.04)');
  s+=RC(60,150,250,330,'#1a1a44',{rx:10,sw:6})+LN(185,150,185,480,OUT,5)+LN(60,315,310,315,OUT,5)+CI(220,260,36,'#f0eaff')+CI(220,260,80,'url(#moonGlow)',{op:.5});for(let i=0;i<6;i++)s+=CI(90+(i*53)%200,190+(i*71)%260,2.4,'#fff',{op:.4+.5*Math.abs(Math.sin(t*2+i))});
  s+=PA(`M40,140 Q${f(90+Math.sin(t*1.4)*16)},300 50,500 L110,500 Q${f(140+Math.sin(t*1.4)*16)},300 110,140Z`,'#e87a9a',{sw:4})+PA(`M330,140 Q${f(280+Math.sin(t*1.4+1)*16)},300 320,500 L260,500 Q${f(240+Math.sin(t*1.4+1)*16)},300 260,140Z`,'#e87a9a',{sw:4});
  s+=RC(-20,880,W+40,420,'#6a4a3a')+RC(-20,870,W+40,14,'#4a3020',{sw:3});s+=RC(380,700,310,200,'#7a5a3a',{rx:12,sw:6})+RC(395,640,280,110,'#fff',{rx:20,sw:5})+RC(395,720,280,170,'#6ac88a',{rx:14,sw:5});
  s+=RC(450,460,40,90,'#c8a070',{sw:4})+GR('translate(470 450)',PA('M-40,0 L40,0 L26,-60 L-26,-60Z','#ffd88a',{sw:5})+CI(0,-30,110,'url(#amberGlow)',{op:.5+.1*Math.sin(t*3)}));s+=RC(-20,-20,W+40,H+40,'rgba(10,10,40,.18)');return s}
function pharmBG(t){let s=RC(-20,-20,W+40,H+40,'#d8ece6');for(let c=0;c<9;c++)s+=LN(c*84,0,c*84,980,'rgba(42,49,84,.08)',3);
  for(let r=0;r<4;r++){const y=160+r*190;s+=RC(20,y,680,18,'#8a6a4a',{sw:4});for(let c=0;c<11;c++){const x=40+c*60;s+=RC(x,y-70,34,70,['#e8503a','#6a9ae8','#ffd23a','#6ad878','#e87ab8'][(c+r)%5],{rx:6,sw:3})+RC(x+6,y-84,22,14,'#fff',{rx:3,sw:3})}}
  const on=Math.sin(t*4)>-.3;s+=GR('translate(360 70)',RC(-80,-50,160,100,'#fff',{rx:14,sw:6})+PA('M-12,-34 h24 v22 h22 v24 h-22 v22 h-24 v-22 h-22 v-24 h22z',on?'#2ac85a':'#1a7a3a',{sw:3}));
  s+=RC(-20,980,W+40,320,'#e8e0d0')+RC(-20,980,W+40,10,'#8a6a4a');for(let c=0;c<10;c++)s+=RC(c*80-20,990,80,40,c%2?'#fff':'#d8d0c0',{op:.6});s+=RC(60,860,600,130,'#a8743a',{rx:10,sw:6});
  s+=cz(5,t,{x:mod(t*40,500)+100,y:880,s:.9,mouth:'smile',walk:t*6,legs:false,shadow:false});return s}
function stageBG(t){let s=RC(-20,-20,W+40,H+40,'#3a1a3a');for(let i=0;i<3;i++){const a=Math.sin(t*1.5+i*2)*.4;s+=PA(`M${180+i*180},0 L${f(180+i*180+Math.sin(a)*500-90)},1000 L${f(180+i*180+Math.sin(a)*500+90)},1000Z`,'rgba(255,240,180,.18)')}
  s+=PA('M-20,-20 L200,-20 Q120,300 60,1000 L-20,1000Z','#c8303a',{sw:5})+PA('M740,-20 L520,-20 Q600,300 660,1000 L740,1000Z','#c8303a',{sw:5})+RC(-20,980,W+40,320,'#7a4a2a')+RC(-20,970,W+40,14,'#4a2a1a');
  for(let i=0;i<9;i++)s+=cz(i+20,t,{x:40+i*84,y:1290,s:.7,mouth:'grin',eyes:'happy',aL:i%2?100:0,aR:i%2?0:-100,lift:Math.abs(Math.sin(t*6+i))*10,shadow:false});return s}
function mirrorBG(t){let s=RC(-20,-20,W+40,H+40,'#a8d8e0');for(let r=0;r<18;r++)s+=LN(-20,r*70,W+20,r*70,'rgba(42,49,84,.2)',3);for(let c=0;c<11;c++)s+=LN(c*70,0,c*70,1300,'rgba(42,49,84,.2)',3);
  s+=RC(110,160,500,620,'#e8f6ff',{rx:30,sw:9})+PA(`M${f(150+Math.sin(t*.8)*40)},200 L${f(260+Math.sin(t*.8)*40)},200 L170,760 L120,760Z`,'rgba(255,255,255,.35)')+RC(80,860,560,60,'#fff',{rx:10,sw:6})+RC(-20,980,W+40,320,'#7ab8c8');return s}
function bankExtBG(t){let s=skyBase(t,'#a8d8e8','#f4ecd0')+clouds(t,3,90,14);
  s+=RC(-20,980,W+40,320,'#e8d8b8')+RC(40,300,640,680,'#f4e4c0',{sw:7})+PA('M20,300 L360,130 L700,300Z','#c8a040',{sw:7})+CI(360,230,46,'#fff',{sw:6})+LN(360,230,360+Math.sin(t*.5)*30,205,OUT,5)+LN(360,230,380,236,OUT,5);
  for(let i=0;i<5;i++)s+=RC(90+i*118,340,52,520,'#fff',{rx:8,sw:5});for(let i=0;i<4;i++)s+=RC(40,860+i*28,640,28,'#d8c8a0',{sw:4});s+=RC(310,720,100,140,'#5a3a1a',{rx:10,sw:5});
  for(let i=0;i<4;i++){const q=mod(t*.12+i*.25,1);s+=cz(i+30,t,{x:60+q*600,y:1010+(i%2)*60,s:.75-(i%2)*.1,walk:t*8+i,legs:true,mouth:'smile',eyes:'open',shadow:false})}
  s+=GR(`translate(${f(150+Math.sin(t*3)*6)} 150) skewY(${f(Math.sin(t*3)*4)})`,LN(0,0,0,-110,OUT,5)+PA('M0,-110 L110,-90 L0,-60Z','#e8503a',{sw:4}));return s}
function officeBG(t){let s=RC(-20,-20,W+40,H+40,'#4a3626');for(let c=0;c<7;c++)s+=RC(c*110-20,-20,56,1000,'rgba(0,0,0,.14)');
  s+=RC(420,140,240,330,'#3a4a6a',{rx:12,sw:7});for(let i=0;i<14;i++){const x=440+(i*47)%200,q=mod(t*1.2+i*.37,1);s+=LN(x,150+q*300,x-6,170+q*300,'#9ac0e8',3)}
  s+=GR('translate(150 250)',CI(0,0,80,'#f4e4c0',{sw:7})+LN(0,0,0+Math.sin(t*2)*0+30*Math.sin(t*1.1),-50,OUT,5)+LN(0,0,40,10,OUT,5));s+=RC(-20,1000,W+40,300,'#6a4a2a')+RC(40,850,640,150,'#7a5430',{rx:8,sw:7});
  for(let i=0;i<8;i++)s+=coinG(100+i*70,846-(i%3)*10,22,t,{flat:1,glow:false});s+=GR('translate(580 780)',RC(-8,-80,16,80,'#c8a070',{sw:4})+PA('M-50,-80 L50,-80 L30,-130 L-30,-130Z','#2a8a5a',{sw:5})+CI(0,-90,80,'url(#amberGlow)',{op:.4}));return s}
function vaultBG(t){const sp=t*140;let s=RC(-20,-20,W+40,H+40,'#2a2038');
  s+=PA('M-20,-20 L260,330 L460,330 L740,-20Z','#3a2c4c',{sw:0})+PA('M-20,1300 L260,640 L460,640 L740,1300Z','#4a3a5c',{sw:0})+PA('M-20,-20 L260,330 L260,640 L-20,1300Z','#34284a',{sw:0})+PA('M740,-20 L460,330 L460,640 L740,1300Z','#34284a',{sw:0})+RC(260,330,200,310,'#1a1228');
  for(let i=0;i<8;i++){const q=mod(i/8+sp/1400,1),k=Math.pow(q,2.2),y=330-k*350,x0=260-k*280,x1=460+k*280,yy=640+k*660;s+=LN(x0,330+k*0,x1,330,'rgba(0,0,0,0)',1)+LN(260-k*300,330-k*350,260-k*300,640+k*660,'rgba(255,255,255,.06)',3);s+=GR(`translate(360 ${f(330-k*340)})`,CI(0,0,22+k*60,'url(#amberGlow)',{op:.8}))+LN(260-k*280,330+(640-330)*0+k*0,460+k*280,330,'rgba(0,0,0,0)',0)}
  for(let side=-1;side<=1;side+=2)for(let i=0;i<6;i++){const q=mod(i/6+sp/1400,1),k=Math.pow(q,2.2),cx=360+side*(110+k*420),y=640+k*600;s+=GR(`translate(${f(cx)} ${f(y)}) scale(${f(.3+k*1.7)})`,EL(0,0,90,50,'#c8a040',{sw:4})+[0,1,2].map(j=>coinG(-40+j*40,-34,24,t,{flat:1,glow:false})).join(''))}
  s+=CI(360,490,220,'url(#sunGlow)',{op:.18});return s}
function nurseryBG(t){let s=RC(-20,-20,W+40,H+40,'#fbe4ec');for(let r=0;r<10;r++)for(let c=0;c<7;c++)s+=CI(60+c*110+(r%2?55:0),60+r*130,6,'#fff',{op:.7});
  s+=RC(-20,900,W+40,400,'#e8c8a0')+RC(-20,890,W+40,12,'#a8743a');s+=GR(`translate(360 130) rotate(${f(Math.sin(t*1.5)*3)})`,LN(0,-150,0,0,OUT,5)+[0,1,2,3].map(i=>{const a=t*1.4+i*Math.PI/2;return GR(`translate(${f(Math.cos(a)*120)} ${f(60+Math.sin(a)*14)})`,LN(0,-60,0,0,OUT,3)+PA(starPath(0,20,28,12,5),['#ffd23a','#9ad8ff','#ffb0d0','#a8e8a0'][i],{sw:4}))}).join(''));
  s+=RC(150,640,420,50,'#fff',{rx:12,sw:7});for(let i=0;i<9;i++)s+=LN(160+i*50,650,160+i*50,900,'#c8a070',8);s+=RC(130,880,460,34,'#c8a070',{rx:10,sw:6})+RC(150,720,420,120,'#a8d8f0',{rx:20,sw:6});return s}
function skyRays(t,k=1){let s=skyBase(t,'#8cc8e8','#fff4c8');for(let i=0;i<9;i++){const a=i/9*Math.PI*2+t*.3;s+=PA(`M360,300 L${f(360+Math.cos(a)*1100)},${f(300+Math.sin(a)*1100)} L${f(360+Math.cos(a+.18)*1100)},${f(300+Math.sin(a+.18)*1100)}Z`,'rgba(255,240,170,.28)')}return s+clouds(t,5,200,30)}
function coinRain(t,n=14,x0=0,x1=W,sp=1,y0=-60,y1=1100){let s='';for(let i=0;i<n;i++){const r=RND(i+31);r();const q=mod(t*.55*sp+i*.6180339,1);s+=coinG(x0+r()*(x1-x0),y0+q*(y1-y0),18+r()*10,t,{ph:i,sp:3+r()*4})}return s}
