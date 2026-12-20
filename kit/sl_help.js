// ===== menino que colecionava silencios helpers (prefix sl) =====
const slBoySp={skin:'#e8c098',shirt:'#f0c84a',pants:'#4a6ab0',shoe:'#f4f4f4',
 body:()=>[0,1,2].map(i=>LN(-44,-190+i*28,44,-190+i*28,'#d8a830',6)).join(''),
 hair:()=>PA('M-58,-282 q2,-72 58,-72 q56,0 58,72 q-18,-28 -30,-32 q-14,-18 -28,-6 q-14,-14 -28,6 q-12,4 -30,32Z','#4a2a1a',{sw:6}),
 head:()=>''};
const slBoy=(x,y,s,t,o)=>ckH(x,y,s,t,o||{},slBoySp);
const slManSp={skin:'#d8d4cc',shirt:'#7a7a88',pants:'#6a6a78',shoe:'#1a1a1a',
 body:()=>PA('M-16,-226 L16,-226 L0,-160Z','#f4f4f4',{sw:4})+PA('M-5,-206 L5,-206 L8,-150 L0,-138 L-8,-150Z','#222230',{sw:4})+LN(-50,-226,-50,-110,'rgba(0,0,0,.18)',4)+LN(50,-226,50,-110,'rgba(0,0,0,.18)',4),
 hair:()=>PA('M-58,-282 q2,-72 58,-72 q56,0 58,72 q-18,-28 -30,-32 q-14,-18 -28,-6 q-14,-14 -28,6 q-12,4 -30,32Z','#16161e',{sw:6}),
 head:()=>''};
const slMan=(x,y,s,t,o)=>ckH(x,y,s,t,o||{},slManSp);
const slGrSp={skin:'#e0b898',shirt:'#a0643a',pants:'#4a4a5a',shoe:'#3a2a1a',
 body:()=>[0,1,2].map(i=>CI(0,-196+i*30,6,'#f0d8a0',{sw:3})).join('')+LN(0,-226,0,-100,'rgba(0,0,0,.2)',3),
 hair:()=>PA('M-58,-282 q2,-72 58,-72 q56,0 58,72 q-18,-28 -30,-32 q-14,-18 -28,-6 q-14,-14 -28,6 q-12,4 -30,32Z','#f0f0f4',{sw:6}),
 head:()=>[-1,1].map(d=>CI(d*24,-286,18,'rgba(180,230,255,.25)',{sw:5,sc:'#6a4a2a'})).join('')+LN(-6,-286,6,-286,'#6a4a2a',4)+PA('M-30,-236 q30,26 60,0 q-10,22 -30,24 q-20,-2 -30,-24Z','#f4f4f8',{sw:4})};
const slGr=(x,y,s,t,o)=>ckH(x,y,s,t,o||{},slGrSp);
const slCrSp=[
 {skin:'#e0b090',shirt:'#e86a6a',pants:'#3a4a7a',shoe:'#222',hair:'#2a1a14'},
 {skin:'#c89070',shirt:'#6ac08a',pants:'#5a3a2a',shoe:'#222',hair:'#1a1a1a'},
 {skin:'#f0c8a0',shirt:'#6a8ae8',pants:'#2a2a3a',shoe:'#fff',hair:'#d8a040'},
 {skin:'#a87050',shirt:'#e8c04a',pants:'#4a2a4a',shoe:'#222',hair:'#0a0a0a'},
 {skin:'#e8b890',shirt:'#c070d8',pants:'#3a5a4a',shoe:'#222',hair:'#8a4a2a'}
].map(c=>({skin:c.skin,shirt:c.shirt,pants:c.pants,shoe:c.shoe,body:()=>'',
 hair:()=>PA('M-58,-282 q2,-72 58,-72 q56,0 58,72 q-18,-28 -30,-32 q-14,-18 -28,-6 q-14,-14 -28,6 q-12,4 -30,32Z',c.hair,{sw:6}),head:()=>''}));
const slCr=(i,x,y,s,t,o)=>ckH(x,y,s,t,o||{},slCrSp[((i%5)+5)%5]);
function slSky(t,m='day'){const c={day:['#bfe4f4','#f4ecc8'],dusk:['#f4b890','#8a6ab0'],night:['#14183c','#2a2a5a'],grey:['#aab0bc','#c8ccd4']}[m];
 let s=RC(-20,-20,W+40,H+40,c[0],{sw:0})+RC(-20,420,W+40,H,c[1],{sw:0,op:.5});
 if(m==='night')s+=tdStars(t,24,4)+CI(560,200,48,'#f4f0d0',{sw:0});
 else if(m==='day'||m==='grey')s+=CI(120,190,50,m==='day'?'#fff2a0':'#eee',{sw:0,op:.9});
 for(let i=0;i<3;i++){const x=mod(i*300+t*(14+i*6),W+300)-150,y=130+i*110;s+=EL(x,y,90,30,m==='night'?'rgba(60,60,110,.6)':'rgba(255,255,255,.85)',{sw:0})+EL(x+50,y+10,70,24,m==='night'?'rgba(60,60,110,.6)':'rgba(255,255,255,.85)',{sw:0})}
 return s}
function slWaves(x,y,t,col,n=3,r0=40,gap=34){let s='';for(let i=0;i<n;i++){const r=r0+((t*80+i*gap)%(n*gap));s+=`<path d="M${f(x-r*.8)},${f(y-r*.6)} Q${f(x-r*1.1)},${f(y)} ${f(x-r*.8)},${f(y+r*.6)}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round" opacity="${f(1-r/(r0+n*gap))}"/>`+`<path d="M${f(x+r*.8)},${f(y-r*.6)} Q${f(x+r*1.1)},${f(y)} ${f(x+r*.8)},${f(y+r*.6)}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round" opacity="${f(1-r/(r0+n*gap))}"/>`}return s}
function slCity(t,o={}){let s=slSky(t,o.sky||'day');
 const cols=o.mute?['#9aa0ac','#a8aeb8','#8a909c']:['#e89a8a','#8ac0e8','#f0d070'];
 for(let k=0;k<2;k++){const sc=k?1:.7,off=mod(t*(k?24:10),360);for(let i=-1;i<4;i++){const x=i*180-off*(k?1:.5)+(k?0:90),h=360+((i+9)%4)*70;s+=RC(x,1000-h*sc-(k?0:60),150*sc+30,h*sc+60,cols[(i+9+k)%3],{sw:7})+[0,1,2].map(r=>[0,1].map(c=>RC(x+22+c*52*sc,1000-h*sc+30+r*74*sc-(k?0:60),26*sc+10,36*sc+10,o.sky==='night'?'#ffe9a0':'#f4f4ff',{sw:4})).join('')).join('')}}
 s+=RC(-20,980,W+40,360,o.mute?'#8a8a94':'#6a6a78',{sw:0})+RC(-20,980,W+40,16,'#d8d8e0',{sw:5});
 for(let i=0;i<8;i++)s+=RC(mod(i*140-t*(o.mute?0:160),W+140)-70,1100,70,12,'#f4f4f4',{sw:0,op:.8});
 if(o.noisy){s+=slWaves(120,640,t,'#ff7a5a',3)+slWaves(600,560,t,'#ffd23a',3)+popE(t,120,520,'📢',70,.1)+popE(t,600,450,'📻',70,.2)+TX(360,760+Math.sin(t*10)*6,48,'BUUUM! 🚗',o.sky==='night'?'#ffd23a':'#e04040',{sw:6})}
 if(o.mute){s+=RC(-20,-20,W+40,H+40,'rgba(120,130,150,.25)',{sw:0})+TX(360,640,150,'🔇','#fff',{sw:0,op:.8})}
 return s}
function slRoom(t,o={}){let s=RC(-20,-20,W+40,H+40,o.night?'#2a2a5a':'#f4e0c0',{sw:0});
 for(let i=0;i<10;i++)s+=RC(i*76-10,0,38,900,o.night?'#32326a':'#f0d4a8',{sw:0,op:.7});
 s+=RC(-20,900,W+40,400,o.night?'#4a3a3a':'#a07048',{sw:0})+RC(-20,892,W+40,18,'#6a4a2a',{sw:5});
 s+=RC(470,300,200,220,o.night?'#1a1e48':'#bfe4f4',{rx:10,sw:10})+(o.night?[0,1,2,3].map(i=>CI(500+i*45,340+(i%2)*70,3,'#fff',{sw:0})).join('')+CI(610,360,22,'#f4f0d0',{sw:0}):CI(610,360,24,'#fff2a0',{sw:0}))+LN(570,300,570,520,OUT,8)+LN(470,410,670,410,OUT,8);
 if(!o.noShelf){for(let r=0;r<3;r++){const y=300+r*190;s+=RC(20,y+120,420,16,'#8a5a2a',{rx:4,sw:6});for(let c=0;c<8;c++)s+=slJar(52+c*50,y+118,.5,t+c*.3+r,{glow:o.glow,label:o.labels?'#'+(r*8+c+1):''})}}
 return s}
function slJar(x,y,s,t,o={}){const gl=o.glow?CI(0,-70,56+Math.sin(t*3)*5,'rgba(255,240,150,.35)',{sw:0}):'';
 return GR(`translate(${f(x)} ${f(y)}) scale(${f(s)})`,gl+RC(-40,-120,80,120,o.fill||'rgba(200,235,255,.55)',{rx:18,sw:8})+RC(-30,-146,60,34,'#c8924a',{rx:8,sw:7})+(o.dark?RC(-32,-110,64,100,'rgba(20,20,40,.6)',{rx:12,sw:0}):'')+(o.inside||'')+(o.label?RC(-30,-82,60,34,'#fffbe8',{rx:5,sw:4})+TX(0,-58,22,o.label,'#3a2a1a',{sw:0}):''))}
function slBox(x,y,s,t,o={}){return GR(`translate(${f(x)} ${f(y)}) scale(${f(s)})`,(o.glow?CI(0,-40,120+Math.sin(t*6)*10,'rgba(160,80,255,.35)',{sw:0}):'')+RC(-70,-80,140,80,'#121218',{rx:8,sw:8})+(o.open?PA('M-70,-80 L-60,-150 L70,-150 L70,-80Z','#1c1c26',{sw:8})+EL(0,-80,60,10,'#6a2aaa',{sw:0}):RC(-70,-100,140,24,'#1c1c26',{rx:6,sw:8}))+CI(0,-52,8,'#c8a040',{sw:3}))}
function slNote(x,y,t,i,col='#ffd23a',sz=70){const k=(t*.6+i*.23)%1;return TX(x+Math.sin(t*3+i)*26,y-k*260,sz,['♪','♫','♬'][i%3],col,{sw:4,op:1-k})}
function slNotes(t,n=7,cx=360,cy=900){let s='';for(let i=0;i<n;i++)s+=slNote(cx-240+i*80,cy,t,i,['#ffd23a','#ff8ab0','#7ad8ff','#a0f08a'][i%4],64+i%3*10);return s}
function slSilWorld(t){let s='';for(let i=0;i<6;i++)s+=TX(60+i*110,420+(i%2)*60,36,'· · ·','#fff',{sw:0,op:.6});return s}
function slHallDoor(t,o={}){return RC(-20,-20,W+40,H+40,'#d8c4a0',{sw:0})+RC(120,200,480,800,'#8a5a3a',{rx:14,sw:12})+RC(160,240,180,340,'#a0703f',{rx:8,sw:7})+RC(380,240,180,340,'#a0703f',{rx:8,sw:7})+CI(540,640,16,'#e8c04a',{sw:6})+TX(360,150,32,'🏠','#fff',{sw:0,op:0})+RC(-20,1000,W+40,300,'#6a4a2a',{sw:0})+(o.open?RC(160,220,400,780,'#2a1e18',{rx:10,sw:0,op:.9}):'')}
function slSmoke(x,y,t,n=6){let s='';for(let i=0;i<n;i++){const k=(t*.5+i/n)%1;s+=CI(x+Math.sin(k*8+i)*40,y-k*320,24+k*50,'rgba(220,220,230,.55)',{sw:0,op:1-k})}return s}
function slVoiceRing(x,y,t){let s='';for(let i=0;i<4;i++){const k=(t*.8+i*.25)%1;s+=CI(x,y,30+k*220,'none',{sw:7,sc:'rgba(255,230,140,'+f(1-k)+')'})}return s}
function slBed(x,y,s){return GR(`translate(${x} ${y}) scale(${s})`,RC(-170,-110,340,80,'#5a8ad0',{rx:14,sw:8})+RC(-170,-170,80,70,'#f4f4f4',{rx:16,sw:7})+RC(-170,-30,18,50,'#6a4a2a',{sw:6})+RC(152,-30,18,50,'#6a4a2a',{sw:6}))}

function slClock(x,y,r,t,spd=1){return CI(x,y,r,'#fffbe8',{sw:10})+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>LN(x+Math.cos(i*.5236)*r*.82,y+Math.sin(i*.5236)*r*.82,x+Math.cos(i*.5236)*r*.94,y+Math.sin(i*.5236)*r*.94,'#2a2a3a',5)).join('')+LN(x,y,x+Math.cos(t*spd*6)*r*.8,y+Math.sin(t*spd*6)*r*.8,'#2a2a3a',7)+LN(x,y,x+Math.cos(t*spd*.5)*r*.5,y+Math.sin(t*spd*.5)*r*.5,'#c0394a',9)+CI(x,y,8,'#2a2a3a',{sw:0})}
function slCar(x,y,s,c){return GR(`translate(${f(x)} ${f(y)}) scale(${f(s)})`,RC(-110,-70,220,60,c,{rx:16,sw:8})+PA('M-60,-70 L-34,-120 L50,-120 L76,-70Z',c,{sw:8})+RC(-30,-110,30,34,'#bfe4f4',{sw:4})+RC(8,-110,30,34,'#bfe4f4',{sw:4})+CI(-60,-10,24,'#2a2a2a',{sw:7})+CI(60,-10,24,'#2a2a2a',{sw:7}))}
function slLib(t){let s=RC(-20,-20,W+40,H+40,'#a07848',{sw:0})+RC(-20,980,W+40,320,'#6a4a2a',{sw:0});for(let r=0;r<4;r++){s+=RC(-10,260+r*190,W+20,16,'#5a3a1a',{sw:5});for(let i=0;i<22;i++)s+=RC(i*34-6,150+r*190+(i%3)*8,26,110-(i%3)*8,['#c0394a','#3a6ab0','#4aa06a','#e8c04a','#8a4aaa'][(i+r)%5],{sw:4})}return s+RC(40,860,300,22,'#8a5a2a',{rx:4,sw:6})+RC(60,882,20,100,'#6a4a2a',{sw:5})+RC(300,882,20,100,'#6a4a2a',{sw:5})}
function slCrowd(t,mode,y=1160,sc=.95){const xs=[100,230,360,490,620];let g='';xs.forEach((x,i)=>{const o={mouth:mode==='mute'?'o':mode==='scared'?'worry':'grin',eyes:'open',walk:mode==='walk',jump:mode==='happy'&&((t*3+i)%1<.5),brow:mode==='scared'?-4:0,cry:mode==='cry'};g+=slCr(i,x+(mode==='walk'?Math.sin(t+i)*20:0),y-(i%2)*10,sc,t+i*.4,o)});return g}

function slSnow(t){let s='';for(let i=0;i<46;i++){const x=(i*97)%W+Math.sin(t*1.5+i)*20,y=mod(i*61+t*(90+(i%5)*20),H);s+=CI(x,y,3+i%4,'#fff',{sw:0,op:.9})}return s}
