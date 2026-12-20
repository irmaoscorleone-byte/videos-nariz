function ckH(x,y,s,t,o,sp){const sw=tdWalkSw(t,o),br=Math.sin(t*3)*2,aL=o.aL==null?20:o.aL,aR=o.aR==null?20:o.aR;
 let g=EL(0,0,66,11,'rgba(0,0,0,.2)',{sw:0})+tdLeg(-20,sw,sp.legc||sp.pants,sp.shoe,30,100)+tdLeg(20,-sw,sp.legc||sp.pants,sp.shoe,30,100);
 g+=sp.back?sp.back(br,t):'';
 const eL=tdEnd(-50,-196+br,aL,70,-1),eR=tdEnd(50,-196+br,aR,70,1);
 g+=tdArm(-50,-196+br,aL,70,sp.sleeve||sp.shirt,22,-1)+CI(eL[0],eL[1],14,sp.skin,{sw:5})+RC(-50,-228+br,100,134,sp.shirt,{rx:14,sw:8})+(sp.body?sp.body(br,t):'');
 g+=tdArm(50,-196+br,aR,70,sp.sleeve||sp.shirt,22,1)+CI(eR[0],eR[1],14,sp.skin,{sw:5});
 if(o.spoon)g+=GR(`translate(${f(eR[0])} ${f(eR[1])}) rotate(${f(-40+(o.spoonRot||0))})`,RC(-5,-120,10,130,'#a8703a',{rx:5,sw:6})+EL(0,-130,18,26,'#a8703a',{sw:6})+(o.spoonGlow?CI(0,-130,34+Math.sin(t*8)*4,'rgba(255,230,120,.3)',{sw:0}):''));
 if(o.hold)g+=GR(`translate(${f(eR[0])} ${f(eR[1])})`,o.hold);
 g+=GR(`translate(0 ${f(br)})`,(sp.hairB?sp.hairB():'')+CI(0,-290,56,sp.skin,{sw:8})+(sp.hair?sp.hair():'')+tdEyes(0,-286,22,10,o)+EL(-38,-266,10,6,'rgba(255,100,120,.5)',{sw:0})+EL(38,-266,10,6,'rgba(255,100,120,.5)',{sw:0})+tdMouth(0,-250,o,12)+(sp.head?sp.head(br,t):'')+(o.cry?[-1,1].map(d=>CI(d*24,-268+mod(t*60,40),5,'#7ac8ff',{sw:2})).join(''):''));
 return tdWrap(x,y,s,t,o,g)}
const ckSp={
 cida:{skin:'#e8b890',shirt:'#c0394a',pants:'#8a5a6a',shoe:'#4a2a2a',legc:'#e8b890',
  body:()=>PA('M-40,-216 L40,-216 L44,-100 L-44,-100Z','#f4e8c8',{sw:6})+[0,1,2].map(i=>CI(-18+i*18,-170+(i%2)*20,6,'#e87a8a',{sw:2})).join('')+LN(-40,-216,-20,-228,OUT,4)+LN(40,-216,20,-228,OUT,4),
  hair:()=>PA('M-56,-296 q56,-84 112,0 q-36,-30 -56,-32 q-20,2 -56,32Z','#d8d8e0',{sw:6})+CI(0,-352,26,'#d8d8e0',{sw:6}),
  head:()=>[-1,1].map(d=>CI(d*22,-286,17,'rgba(180,230,255,.25)',{sw:5,sc:'#6a4a2a'})).join('')+LN(-5,-286,5,-286,'#6a4a2a',4)},
 neto:{skin:'#e8b890',shirt:'#4aaa6a',pants:'#3a4a8a',shoe:'#f4f4f4',
  hair:()=>PA('M-56,-296 q10,-70 56,-62 q46,-8 56,62 q-20,-26 -30,-18 q-14,-20 -26,-8 q-12,-18 -26,8 q-14,-12 -30,18Z','#2a1a14',{sw:6})+[0,1,2,3].map(i=>PA(`M${-40+i*26},-330 l8,-26 l10,26Z`,'#2a1a14',{sw:5})).join('')},
 rod:{skin:'#f0c8a0',shirt:'#f4f4f4',pants:'#3a3a4a',shoe:'#1a1a1a',
  body:()=>LN(0,-228,0,-100,'rgba(0,0,0,.15)',3)+[0,1,2].map(i=>CI(-12,-200+i*30,6,'#8a8a98',{sw:3})).join('')+PA('M-30,-230 L0,-210 L30,-230 L24,-220 L0,-200 L-24,-220Z','#2a6ac0',{sw:5}),
  hair:()=>PA('M-52,-300 q52,-60 104,0 q-30,-20 -52,-20 q-22,0 -52,20Z','#2a1a14',{sw:6}),
  head:()=>PA('M-4,-258 q-30,-14 -62,10 q20,-14 58,-2Z','#2a1a14',{sw:5})+PA('M4,-258 q30,-14 62,10 q-20,-14 -58,-2Z','#2a1a14',{sw:5})+PA('M-66,-248 q-4,-14 -14,-18','none',{sw:5,sc:'#2a1a14'})+PA('M66,-248 q4,-14 14,-18','none',{sw:5,sc:'#2a1a14'})+RC(-40,-380,80,70,'#fff',{rx:14,sw:7})+EL(0,-382,46,22,'#fff',{sw:7})+RC(-46,-322,92,18,'#f4f4f4',{rx:6,sw:6})},
 j1:{skin:'#d8a880',shirt:'#5a5a6a',pants:'#3a3a4a',shoe:'#1a1a1a',
  body:()=>PA('M-12,-228 L0,-190 L12,-228Z','#f4f4f4',{sw:4})+RC(-6,-200,12,70,'#2a1a3a',{sw:4}),
  hair:()=>PA('M-52,-300 q52,-50 104,0 q-26,-14 -52,-14 q-26,0 -52,14Z','#2a2a2a',{sw:6}),
  head:()=>[-1,1].map(d=>RC(d*22-16,-296,32,22,'rgba(180,230,255,.2)',{rx:6,sw:5,sc:'#1a1a1a'})).join('')+LN(-6,-286,6,-286,'#1a1a1a',4)},
 j2:{skin:'#f0c8a0',shirt:'#8a5a3a',pants:'#3a3a4a',shoe:'#1a1a1a',
  body:()=>PA('M-14,-228 L0,-200 L14,-228Z','#f4f4f4',{sw:4})+PA('M-8,-206 L8,-206 L12,-130 L0,-118 L-12,-130Z','#c0394a',{sw:5}),
  hair:()=>PA('M-56,-296 q56,-70 112,0 q-34,-24 -56,-26 q-22,2 -56,26Z','#8a4a2a',{sw:6})},
 j3:{skin:'#f0c8a0',shirt:'#f08aa8',pants:'#8a5a6a',shoe:'#5a2a3a',legc:'#f0c8a0',
  body:()=>[0,1,2,3,4].map(i=>CI(-26+i*13,-224+Math.abs(i-2)*4,5,'#fff',{sw:3})).join(''),
  hair:()=>CI(0,-336,48,'#f4f4f8',{sw:7})+CI(-46,-310,26,'#f4f4f8',{sw:6})+CI(46,-310,26,'#f4f4f8',{sw:6})+PA('M-54,-296 q54,-60 108,0 q-30,-20 -54,-20 q-24,0 -54,20Z','#f4f4f8',{sw:6}),
  head:()=>[-1,1].map(d=>CI(d*22,-286,15,'rgba(180,230,255,.22)',{sw:5,sc:'#c0394a'})).join('')+LN(-7,-286,7,-286,'#c0394a',4)}
};
const ckCida=(x,y,s,t,o)=>ckH(x,y,s,t,o||{},ckSp.cida),ckNeto=(x,y,s,t,o)=>ckH(x,y,s,t,o||{},ckSp.neto),ckRod=(x,y,s,t,o)=>ckH(x,y,s,t,o||{},ckSp.rod),ckJ1=(x,y,s,t,o)=>ckH(x,y,s,t,o||{},ckSp.j1),ckJ2=(x,y,s,t,o)=>ckH(x,y,s,t,o||{},ckSp.j2),ckJ3=(x,y,s,t,o)=>ckH(x,y,s,t,o||{},ckSp.j3);
function ckPot(x,y,s,t,o={}){let g=GR(`translate(${f(x)} ${f(y)}) scale(${s})`,PA('M-70,-80 L-62,0 L62,0 L70,-80Z','#8a8a98',{sw:8})+RC(-84,-92,168,18,'#aab0bc',{rx:8,sw:7})+RC(-100,-74,30,12,'#5a5a68',{rx:5,sw:5})+RC(70,-74,30,12,'#5a5a68',{rx:5,sw:5})+(o.food?EL(0,-86,64,12,o.food,{sw:0}):''));
 if(o.steam)for(let i=0;i<4;i++){const k=mod(t*.8+i/4,1);g+=CI(x+Math.sin(k*6+i)*20*s,y-100*s-k*140*s,(10+k*20)*s,'rgba(255,255,255,'+f(.6*(1-k))+')',{sw:0})}return g}
function ckStove(x,y,s,t,o={}){return GR(`translate(${f(x)} ${f(y)}) scale(${s})`,RC(-130,-200,260,200,'#cfd4dc',{rx:10,sw:9})+RC(-130,-214,260,30,'#8a8a98',{rx:6,sw:8})+[0,1,2].map(i=>CI(-70+i*70,-120,18,'#5a5a68',{sw:5})).join('')+RC(-100,-90,200,60,'#9aa0ac',{rx:6,sw:6})+[0,1,2].map(i=>CI(-70+i*70,-190,10,o.fire?'#ff8a1a':'#5a5a68',{sw:4})).join(''))+(o.fire?[0,1,2].map(i=>PA(`M${x-70*s+i*70*s-10},${y-206*s} q${f(10+Math.sin(t*14+i)*4)},${f(-40*s)} 10,${f(-60*s-Math.sin(t*10+i)*10)} q${f(-4)},${f(30*s)} ${f(-10)},${f(60*s)}Z`,'#ff8a1a',{sw:5})).join(''):'')}
function ckBox(x,y,s,t,o={}){return GR(`translate(${f(x)} ${f(y)}) scale(${s})`,RC(-90,-120,180,120,'#c8883a',{sw:8})+RC(-100,-140,200,34,'#a8682a',{rx:5,sw:7})+TX(0,-40,80,'?','#fff',{sw:8})+(o.open?PA('M-100,-140 L-120,-210 L-20,-220 L0,-140Z','#a8682a',{sw:7}):''))}
function ckPine(x,y,s){return GR(`translate(${f(x)} ${f(y)}) scale(${s})`,EL(0,-40,40,54,'#f4c82a',{sw:7})+PA('M-30,-84 l-14,-40 l20,16 l10,-44 l10,44 l20,-16 l-14,40Z','#4aaa4a',{sw:6})+[0,1,2].map(i=>LN(-26+i*26,-70,-20+i*26,-10,'rgba(0,0,0,.2)',3)).join(''))}
function ckPep(x,y,s){return GR(`translate(${f(x)} ${f(y)}) scale(${s})`,PA('M-34,-60 q-6,-50 34,-50 q40,0 34,50 q-10,50 -34,50 q-24,0 -34,-50Z','#7a2aa8',{sw:7})+RC(-5,-120,10,24,'#4aaa4a',{rx:4,sw:5})+EL(-14,-74,6,14,'rgba(255,255,255,.35)',{sw:0}))}
function ckCan(x,y,s){return GR(`translate(${f(x)} ${f(y)}) scale(${s})`,RC(-40,-60,80,60,'#aab0bc',{rx:8,sw:7})+RC(-40,-44,80,28,'#e8602a',{sw:5})+TX(0,-22,18,'SARDINHA','#fff',{sw:0})+EL(0,-60,40,8,'#cfd4dc',{sw:5}))}
function ckTrophy(x,y,s,t){return GR(`translate(${f(x)} ${f(y)}) scale(${s})`,RC(-30,-20,60,20,'#8a5a2a',{sw:6})+RC(-8,-60,16,40,'#e8c04a',{sw:6})+PA('M-36,-130 L36,-130 q0,60 -36,70 q-36,-10 -36,-70Z','#ffd23a',{sw:7})+PA('M-36,-120 q-30,0 -26,30 q4,16 28,12','none',{sw:6,sc:'#e8c04a'})+PA('M36,-120 q30,0 26,30 q-4,16 -28,12','none',{sw:6,sc:'#e8c04a'})+EL(-14,-100,6,16,'rgba(255,255,255,.5)',{sw:0}))}
function ckCrowd(t,y,rows,seed){let s='';const cols=['#e8b890','#c8885a','#f0c8a0','#8a5a3a','#f4d8b8'],sh=['#c0394a','#2a6ac0','#4aaa6a','#e8a03a','#8a4aa8','#f08aa8'];for(let r=0;r<rows;r++)for(let i=0;i<9;i++){const x=i*86-10+(r%2)*40,yy=y+r*60,b=Math.sin(t*(3+(i+r)%3)+i*2)*(((i*7+r*3+(seed||0))%4)>1?10:2);s+=EL(x,yy+b+46,34,26,sh[(i+r*2)%6],{sw:5})+CI(x,yy+b,26,cols[(i*3+r)%5],{sw:5})+CI(x-8,yy+b-4,3,OUT,{sw:0})+CI(x+8,yy+b-4,3,OUT,{sw:0})+PA(`M${x-8},${yy+b+10} q8,${((i+r)%3)*3+4} 16,0`,'none',{sw:3,sc:OUT})}return s}
function ckArena(t,o={}){let s=RC(-20,-20,W+40,H+40,'#3a4a7a',{sw:0});for(let i=0;i<8;i++)s+=RC(i*100-20,0,40,720,'rgba(255,255,255,.05)',{sw:0});
 s+=RC(60,70,600,120,'#c0394a',{rx:12,sw:10})+TX(360,118,34,'CAMPEONATO NACIONAL','#fff',{sw:0})+TX(360,160,26,'DE CULINÁRIA','#ffd23a',{sw:0});
 s+=ckCrowd(t,300,o.rows||4,o.seed);
 for(let i=0;i<3;i++)s+=PA(`M${120+i*240},-20 L${60+i*240},560 L${180+i*240},560Z`,'rgba(255,240,180,.09)',{sw:0});
 s+=RC(-20,780,W+40,520,'#b8884a',{sw:0});for(let i=0;i<9;i++)s+=LN(i*90-30,780,i*120-150,1300,'rgba(0,0,0,.15)',4);s+=LN(-20,780,W+20,780,OUT,8);
 if(!o.nostation){s+=ckStove(130,980,.9,t,{})+ckStove(360,980,.9,t,{})+ckStove(590,980,.9,t,{})}
 s+=GR('translate(620 600)',RC(-40,-60,80,60,'#2a2a3a',{rx:8,sw:7})+CI(-6,-30,20,'#5a6a8a',{sw:5})+RC(40,-50,30,30,'#c0394a',{sw:5})+TX(30,-70,16,'TV','#fff',{sw:0}));
 return s}
function ckStage(t,o={}){let s=RC(-20,-20,W+40,H+40,'#2a1a4a',{sw:0});s+=PA('M-20,-20 L200,-20 Q120,300 -20,420Z','#c0394a',{sw:8})+PA('M740,-20 L520,-20 Q600,300 740,420Z','#c0394a',{sw:8});for(let i=0;i<3;i++)s+=PA(`M${120+i*240},-20 L${40+i*240},700 L${200+i*240},700Z`,'rgba(255,240,180,.12)',{sw:0});
 s+=RC(-20,820,W+40,480,'#7a4a2a',{sw:0})+LN(-20,820,W+20,820,OUT,8)+RC(200,840,320,180,'#e8c04a',{sw:9})+TX(360,930,60,'1º','#8a5a1a',{sw:0});
 for(let i=0;i<30;i++){const x=(i*97+t*40)%760-20,y=(i*61+t*120)%1200,c=['#ffd23a','#ff4a6a','#4aa8ff','#4aff9a'][i%4];s+=RC(x,y,12,18,c,{sw:0})}
 return s}
function ckKitchen(t,o={}){let s=RC(-20,-20,W+40,H+40,o.dawn?'#f4c898':'#f4e0b0',{sw:0});for(let i=0;i<9;i++)for(let j=0;j<8;j++)s+=RC(i*90-20,j*90,86,86,(i+j)%2?'rgba(255,255,255,.18)':'rgba(0,0,0,.04)',{sw:0});
 s+=RC(430,140,220,300,o.dawn?'#f8b878':'#9ad8f4',{sw:9})+LN(540,140,540,440,OUT,7)+LN(430,290,650,290,OUT,7)+CI(560,330,30,'#fff3a0',{sw:5,op:.9})+PA('M430,140 q40,100 10,300 l-30,0 l0,-300Z','#e8a03a',{sw:7});
 s+=RC(30,160,360,16,'#8a5a2a',{sw:7})+[0,1,2,3,4,5].map(i=>ckTrophy(70+i*58,180,.38,t)).join('')+TX(210,120,30,'300 TROFÉUS','#8a5a1a',{sw:0});
 s+=RC(-20,860,W+40,440,'#b8884a',{sw:0})+LN(-20,860,W+20,860,OUT,8)+RC(30,560,230,300,'#cfd4dc',{rx:10,sw:9})+[0,1].map(i=>CI(100+i*90,620,22,'#5a5a68',{sw:5})).join('')+ckPot(145,560,.7,t,{steam:true});
 s+=[0,1,2].map(i=>LN(40+i*80,400,40+i*80,470,OUT,4)+CI(40+i*80,490,26,'#aab0bc',{sw:6})).join('')+LN(20,400,260,400,OUT,6);
 s+=GR('translate(330 520)',RC(-30,-70,60,100,'#c0394a',{rx:12,sw:7})+CI(0,-30,18,'#f4e8c8',{sw:5})+PA('M-34,-70 q34,-30 68,0','none',{sw:8,sc:OUT})+PA('M-30,-60 q-30,40 -10,90','none',{sw:4,sc:'#2a2a2a'}));
 return s}
