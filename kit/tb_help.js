// ===== banda fantasma helpers (prefix tb) =====
const tbHair=c=>PA('M-58,-282 q2,-72 58,-72 q56,0 58,72 q-18,-28 -30,-32 q-14,-18 -28,-6 q-14,-14 -28,6 q-12,4 -30,32Z',c,{sw:6});
const tbTechSp={skin:'#e0b090',shirt:'#3a3a5a',pants:'#2a2a3a',shoe:'#1a1a1a',
 body:()=>RC(-30,-170,60,40,'#2a2a44',{rx:6,sw:4})+LN(-18,-228,-18,-196,'#e8e8f0',4)+LN(18,-228,18,-196,'#e8e8f0',4),
 hair:()=>tbHair('#3a2a1a'),
 head:()=>PA('M-64,-282 q64,-90 128,0','none',{sw:9,sc:'#2a2a2a'})+CI(-64,-272,16,'#c0394a',{sw:5})+CI(64,-272,16,'#c0394a',{sw:5})};
const tbTech=(x,y,s,t,o)=>ckH(x,y,s,t,o||{},tbTechSp);
const tbGhSp=[
 {shirt:'#7aa0d0',pants:'#5a7aa8',hair:'#aac8f0',extra:()=>PA('M-44,-340 q44,-44 88,0 q-22,12 -44,10 q-22,2 -44,-10Z','#aac8f0',{sw:5})},
 {shirt:'#d0a070',pants:'#7a6a8a',hair:'#8aa0c8',extra:()=>''},
 {shirt:'#8ac0a0',pants:'#5a7a8a',hair:'#c0d4f0',extra:()=>''},
 {shirt:'#c0a0d0',pants:'#6a6a9a',hair:'#9ab0d8',extra:()=>[-1,1].map(d=>CI(d*22,-286,17,'rgba(255,255,255,.2)',{sw:5,sc:'#3a4a7a'})).join('')}
].map(c=>({skin:'#aad4f4',shirt:c.shirt,pants:c.pants,shoe:'#6a8ab8',body:()=>PA('M-14,-228 L0,-180 L14,-228Z','#e8f4ff',{sw:4}),hair:()=>tbHair(c.hair)+c.extra(),head:()=>''}));
function tbGh(i,x,y,s,t,o={}){const[a,c]=FIXY(y,s);const op=o.op==null?.72:o.op;return GR(`translate(${f(x)} ${f(a)})`,CI(0,-160*c,170*c,'rgba(120,190,255,'+f(.22*op)+')',{sw:0}),{})+`<g opacity="${f(op)}">${ckH(x,a,c,t,o,tbGhSp[i%4])}</g>`}
function tbGuitar(x,y,s,r,col='#c0394a'){return GR(`translate(${f(x)} ${f(y)}) rotate(${r}) scale(${f(s)})`,LN(0,-40,0,-250,'#6a4a2a',16)+RC(-10,-290,20,50,'#3a2a1a',{rx:4,sw:5})+EL(0,10,52,64,col,{sw:7})+EL(0,50,40,44,col,{sw:7})+CI(0,24,16,'#2a1a1a',{sw:4})+LN(-6,-250,-6,40,'#ddd',2)+LN(6,-250,6,40,'#ddd',2))}
function tbBass(x,y,s,r){return tbGuitar(x,y,s*1.1,r,'#3a6ab0')}
function tbDrums(x,y,s,t,o={}){const hit=o.play?Math.abs(Math.sin(t*9)):0;return GR(`translate(${f(x)} ${f(y)}) scale(${f(s)})`,EL(0,-60,110,90,'#f4f0e0',{sw:8})+EL(0,-60,60,48,'#c0394a',{sw:6})+EL(-130,-130,60,40,'#e8c04a',{sw:6})+EL(130,-130,60,40,'#e8c04a',{sw:6})+EL(-60,-170,48,22,'#3a6ab0',{sw:6})+EL(60,-170,48,22,'#3a6ab0',{sw:6})+LN(-130,-130,-130,-10,'#888',7)+LN(130,-130,130,-10,'#888',7)+EL(0,-110+hit*8,60,18,'#f4f4f4',{sw:5})+(o.sticks!==false?LN(-70,-230+hit*40,-20,-150,'#e8c890',8)+LN(70,-230+(1-hit)*40,20,-150,'#e8c890',8):''))}
function tbPiano(x,y,s,t,o={}){let k='';for(let i=0;i<9;i++)k+=RC(-135+i*30,-100,28,80,'#fff',{sw:3});for(let i=0;i<8;i++)if(i!==2&&i!==6)k+=RC(-120+i*30,-100,18,48,'#1a1a1a',{sw:2});return GR(`translate(${f(x)} ${f(y)}) scale(${f(s)})`,RC(-150,-260,300,170,'#4a2a1a',{rx:10,sw:8})+RC(-150,-110,300,100,'#5a3a2a',{rx:8,sw:8})+k+RC(-140,-10,24,60,'#4a2a1a',{sw:6})+RC(116,-10,24,60,'#4a2a1a',{sw:6})+(o.play?RC(-135+Math.floor((t*4)%8)*30,-100,28,70,'rgba(255,220,100,.6)',{sw:0}):''))}
function tbMic(x,y,s){return GR(`translate(${f(x)} ${f(y)}) scale(${f(s)})`,LN(0,0,0,-250,'#555',8)+CI(0,-262,18,'#888',{sw:6})+RC(-50,-4,100,10,'#444',{rx:4,sw:4}))}
function tbBeams(t,col='rgba(255,240,200,.25)'){let s='';[[200,0],[360,0],[520,0]].forEach(([x],i)=>{const a=Math.sin(t*1.2+i)*40;s+=PA(`M${x-20},-20 L${x+20},-20 L${x+150+a},1000 L${x-150+a},1000Z`,col,{sw:0})});return s}
function tbStage(t,o={}){let s=RC(-20,-20,W+40,H+40,o.lit===false?'#0a0610':'#2a0a14',{sw:0});
 s+=RC(-20,-20,150,1000,'#8a1a2a',{sw:7})+RC(590,-20,150,1000,'#8a1a2a',{sw:7});for(let i=0;i<4;i++){s+=LN(14+i*30,0,14+i*30,960,'rgba(0,0,0,.25)',5)+LN(600+i*30,0,600+i*30,960,'rgba(0,0,0,.25)',5)}
 s+=RC(-20,-20,W+40,120,'#6a0a1a',{sw:6})+RC(130,100,460,860,o.lit===false?'#120a1a':'#3a1a2a',{sw:0});
 s+=RC(-20,940,W+40,400,'#7a4a2a',{sw:0});for(let i=0;i<8;i++)s+=LN(i*100,940,i*100-60,1300,'rgba(0,0,0,.3)',4);s+=RC(-20,934,W+40,14,'#4a2a10',{sw:5});
 if(o.lit!==false)s+=tbBeams(t);
 if(o.mist)s+=tbMist(t);
 return s}
function tbMist(t){let s='';for(let i=0;i<9;i++){const x=mod(i*130+t*30,W+200)-100,y=760+(i%3)*90+Math.sin(t*1.3+i)*20;s+=EL(x,y,150,50,'rgba(120,190,255,.28)',{sw:0})}return s}
function tbSeats(t,o={}){let s=RC(-20,-20,W+40,H+40,'#1a0a14',{sw:0})+RC(100,160,520,420,'#3a1a2a',{sw:0})+RC(60,100,120,520,'#8a1a2a',{sw:6})+RC(540,100,120,520,'#8a1a2a',{sw:6})+(o.lit?tbBeams(t,'rgba(255,240,200,.2)'):'')+RC(-20,580,W+40,60,'#6a3a1a',{sw:0});
 for(let r=0;r<4;r++)for(let c=0;c<7;c++){const y=680+r*140,x=30+c*100+(r%2)*20;s+=RC(x,y,84,100,r===3&&c===3?'#d84a5a':'#8a1a2a',{rx:14,sw:6})+RC(x+8,y+50,68,40,'#a82a3a',{rx:8,sw:4})}
 return s}
function tbBooth(t,o={}){let s=RC(-20,-20,W+40,H+40,'#2a2a3a',{sw:0})+RC(60,160,600,330,'#101028',{sw:10})+RC(70,170,580,310,o.lit===false?'#1a0a1a':'#5a1a2a',{sw:0});
 s+=RC(250,300,220,120,o.lit===false?'#2a1a2a':'#7a4a2a',{sw:5})+[0,1,2,3].map(i=>CI(280+i*54,290,10,'#888',{sw:3})).join('')+(o.lit!==false?PA('M300,170 L420,170 L520,470 L200,470Z','rgba(255,240,200,.25)',{sw:0}):'');
 s+=RC(-20,980,W+40,320,'#3a2a2a',{sw:0})+RC(-20,640,W+40,100,'#4a4a5a',{sw:8});
 for(let i=0;i<8;i++){s+=RC(40+i*82,660,40,70,'#2a2a34',{rx:5,sw:4})+RC(46+i*82,670+Math.sin(t*2+i*1.3)*12+12,28,16,['#e84a4a','#ffd23a','#7aff9a','#7ad8ff'][i%4],{rx:4,sw:3})}
 for(let i=0;i<6;i++)s+=CI(70+i*110,780,22,'#2a2a34',{sw:6})+LN(70+i*110,780,70+i*110+Math.cos(t+i)*14,780+Math.sin(t+i)*14,'#fff',4);
 s+=CI(620,590,30,o.lit===false?'#444':'#ffe27a',{sw:6})+[0,1,2,3,4].map(i=>CI(60+i*30,610+i%2*8,8,(Math.sin(t*5+i)>0?'#7aff9a':'#2a6a3a'),{sw:2})).join('');
 return s}
function tbOutside(t){let s=slSky(t,'night')+RC(40,380,640,640,'#5a3a4a',{sw:8})+PA('M20,390 L360,260 L700,390Z','#3a1a2a',{sw:8})+RC(130,520,460,90,'#1a1a2a',{rx:8,sw:8})+TX(360,590,56,'TEATRO','#ffd23a',{sw:0});
 for(let i=0;i<12;i++)s+=CI(140+i*40,640,7,(Math.sin(t*4+i*.9)>0?'#ffe27a':'#6a5a2a'),{sw:2});
 s+=RC(240,700,240,320,'#2a1a1a',{rx:10,sw:8})+LN(360,700,360,1020,OUT,6)+CI(330,860,8,'#e8c04a',{sw:3})+CI(390,860,8,'#e8c04a',{sw:3})+RC(-20,1020,W+40,280,'#4a4a58',{sw:0})+RC(-20,1010,W+40,16,'#6a6a78',{sw:5});
 return s}
function tbBase(t){let s=RC(-20,-20,W+40,H+40,'#3a2a2a',{sw:0});for(let r=0;r<12;r++)for(let c=0;c<7;c++)s+=RC(c*110-(r%2)*55,r*80,106,76,r%2?'#5a3a32':'#4a2a26',{sw:3});
 s+=RC(-20,1000,W+40,300,'#2a1a1a',{sw:0})+LN(360,-20,360+Math.sin(t*2)*30,320,'#222',4)+CI(360+Math.sin(t*2)*30,330,26,'#ffe27a',{sw:5})+CI(360+Math.sin(t*2)*30,330,120,'rgba(255,230,130,.2)',{sw:0});
 for(let i=0;i<4;i++)s+=RC(60+i*160,840-(i%2)*70,130,130+(i%2)*70,'#8a6a3a',{sw:6})+LN(60+i*160,880-(i%2)*70,190+i*160,880-(i%2)*70,'#6a4a1a',4);
 return s}
function tbTrunk(x,y,s,t,o={}){return GR(`translate(${f(x)} ${f(y)}) scale(${f(s)})`,RC(-130,-110,260,110,'#3a2a1a',{rx:10,sw:8})+PA('M-130,-110 q130,-90 260,0Z','#2a1a0a',{sw:8})+RC(-14,-90,28,36,'#c8a030',{rx:4,sw:4})+[0,1,2].map(i=>EL(-80+i*70,-96,24,10,'rgba(0,0,0,.5)',{sw:0})).join('')+(o.open?RC(-100,-130,200,16,'#e8c890',{sw:0,op:0}):''))}
function tbFire(t,x,y,s){let g='';for(let i=0;i<5;i++){const h=90+Math.sin(t*9+i*2)*24;g+=PA(`M${-90+i*45},0 Q${-90+i*45-24},${-h*.6} ${-90+i*45},${-h} Q${-90+i*45+24},${-h*.6} ${-90+i*45+18},0Z`,['#ff7a2a','#ffb03a','#ffe27a','#ff5a2a','#ffb03a'][i],{sw:4})}return GR(`translate(${f(x)} ${f(y)}) scale(${f(s)})`,g)}
function tbSticks(x,y,s,t,o={}){return GR(`translate(${f(x)} ${f(y)}) scale(${f(s)})`,(o.glow?CI(0,0,150,'rgba(255,200,120,.35)',{sw:0}):'')+GR('rotate(-25)',RC(-90,-10,180,20,'#6a4a2a',{rx:10,sw:7})+RC(-90,-10,40,20,'#2a1a0a',{rx:8,sw:0,op:.7})+TX(20,8,16,'R. M.','#ffe0a0',{sw:0}))+GR('rotate(15) translate(0 40)',RC(-90,-10,180,20,'#6a4a2a',{rx:10,sw:7})+RC(-90,-10,40,20,'#2a1a0a',{rx:8,sw:0,op:.7})))}
function tbPlaque(t,o={}){return RC(-20,-20,W+40,H+40,'#5a3a3a',{sw:0})+[0,1,2,3,4,5,6].map(i=>RC(0,i*190,W,8,'#4a2a2a',{sw:0})).join('')+RC(110,300,500,640,'#c8a030',{rx:14,sw:12})+RC(130,320,460,600,'#a88020',{rx:8,sw:5})+TX(360,420,50,'TEATRO ÂNGELO','#3a2a0a',{sw:0})+TX(360,500,64,'DEZ 1966','#3a2a0a',{sw:0})+['RAUL MENDES','TONINHO','LÉO','NINO'].map((n,i)=>TX(360,620+i*70,40,n,'#3a2a0a',{sw:0})).join('')+TX(360,880,24,'SEMPRE NO PALCO','#3a2a0a',{sw:0})}
function tbNoteSm(x,y,s,t){return GR(`translate(${f(x)} ${f(y)}) rotate(-8) scale(${f(s)})`,RC(-120,-90,240,180,'#f4e8c0',{rx:6,sw:6})+LN(-120,-30,120,-30,'#c8b080',4)+LN(-120,30,120,30,'#c8b080',4)+LN(0,-90,0,90,'#c8b080',3)+TX(0,10,42,'?','#6a4a2a',{sw:0}))}
