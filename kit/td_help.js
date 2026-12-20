const tdsv=(t,k)=>Math.sin(t*k);
const tdEyes=(cx,cy,gap,r,o)=>{if(o.eyes==='shut')return PA(`M${cx-gap-r},${cy} q${r},${r*1.2} ${r*2},0`,'none',{sw:5,sc:OUT})+PA(`M${cx+gap-r},${cy} q${r},${r*1.2} ${r*2},0`,'none',{sw:5,sc:OUT});const lk=o.look||0;let e=[-gap,gap].map(dx=>CI(cx+dx,cy,r,'#fff',{sw:4})+CI(cx+dx+lk,cy+1,r*.55,'#1a1a1a',{sw:0})+CI(cx+dx+lk+r*.2,cy-r*.25,r*.2,'#fff',{sw:0})).join('');if(o.brow){const b=o.brow;e+=LN(cx-gap-r,cy-r-6-b*2,cx-gap+r,cy-r-6+b*2,OUT,5)+LN(cx+gap-r,cy-r-6+b*2,cx+gap+r,cy-r-6-b*2,OUT,5)}return e};
const tdMouth=(cx,cy,o,w)=>{const m=o.mouth||'smile';w=w||16;return m==='o'?EL(cx,cy,w*.4,w*.5,'#6a1a1a',{sw:4}):m==='open'?PA(`M${cx-w},${cy-4} q${w},${w*1.4} ${w*2},0Z`,'#6a1a1a',{sw:4}):m==='worry'?PA(`M${cx-w},${cy+6} q${w},${-w*.8} ${w*2},0`,'none',{sw:5,sc:OUT}):m==='flat'?LN(cx-w*.7,cy,cx+w*.7,cy,OUT,5):m==='grin'?PA(`M${cx-w},${cy-6} q${w},${w*1.6} ${w*2},0Z`,'#fff',{sw:4}):PA(`M${cx-w},${cy-2} q${w},${w*.9} ${w*2},0`,'none',{sw:5,sc:OUT})};
const tdEnd=(sx,sy,ang,len,side)=>{const a=ang*Math.PI/180;return [sx+side*Math.sin(a)*len,sy+Math.cos(a)*len]};
const tdArm=(sx,sy,ang,len,col,w,side)=>{const [ex,ey]=tdEnd(sx,sy,ang,len,side);return LN(sx,sy,ex,ey,OUT,w+8)+LN(sx,sy,ex,ey,col,w)+CI(ex,ey,w*.62,col,{sw:5})};
const tdLeg=(lx,sw,col,shoe,w,len)=>GR(`translate(${f(lx+sw*8)} ${f(-Math.max(0,sw)*14)})`,RC(-w/2,-len,w,len-6,col,{rx:w*.4,sw:6})+EL(4,-4,w*.9,12,shoe,{sw:6}));
const tdWrap=(x,y,s,t,o,g)=>GR(`translate(${f(x)} ${f(y-(o.jump?Math.abs(Math.sin(t*4))*o.jump:0))}) scale(${f((o.flip?-1:1)*s)} ${f(s)}) rotate(${o.tilt||0})`,g);
const tdWalkSw=(t,o)=>o.walk?Math.sin(t*9):0;
function tdLupa(ex,ey,t){return LN(ex,ey,ex+26,ey-34,'#5a3a1e',12)+CI(ex+40,ey-58,34,'rgba(180,230,255,.45)',{sw:8,sc:'#d8b84a'})+LN(ex+28,ey-76,ex+46,ey-82,'rgba(255,255,255,.8)',5)}
function tdBear(x,y,s,t,o={}){const sw=tdWalkSw(t,o),br=Math.sin(t*3)*2,aL=o.aL==null?25:o.aL,aR=o.aR==null?25:o.aR;
 let g=EL(0,0,72,12,'rgba(0,0,0,.2)',{sw:0})+tdLeg(-26,sw,'#a8702a','#8a5a1e',36,86)+tdLeg(26,-sw,'#a8702a','#8a5a1e',36,86);
 g+=tdArm(-54,-170+br,aL,66,'#7a5a3a',24,-1);
 g+=EL(0,-130+br,60,68,'#8a6a46',{sw:8})+PA(`M-30,${f(-186+br)} L0,${f(-120+br)} L30,${f(-186+br)}Z`,'#e8c48a',{sw:5})+LN(-58,-100+br,58,-100+br,'#5a3a1e',9)+CI(0,-100+br,9,'#e8c04a',{sw:4})+[0,1].map(i=>CI(-14,-150+i*30+br,5,'#e8c04a',{sw:3})).join('');
 const e=tdEnd(54,-170+br,aR,66,1);
 g+=tdArm(54,-170+br,aR,66,'#7a5a3a',24,1);
 if(o.lupa)g+=tdLupa(e[0],e[1],t);
 g+=GR(`translate(0 ${f(br)})`,CI(-48,-282,22,'#a8702a',{sw:7})+CI(48,-282,22,'#a8702a',{sw:7})+CI(-48,-282,11,'#e8a08a',{sw:0})+CI(48,-282,11,'#e8a08a',{sw:0})+CI(0,-232,62,'#b8803a',{sw:8})+EL(0,-212,30,24,'#f0d4a0',{sw:6})+EL(0,-224,11,8,'#3a2a1a',{sw:4})+tdEyes(0,-244,24,10,o)+tdMouth(0,-200,o,13)+EL(-40,-218,10,6,'rgba(255,100,120,.45)',{sw:0})+EL(40,-218,10,6,'rgba(255,100,120,.45)',{sw:0}));
 if(!o.nohat)g+=GR(`translate(0 ${f(br+(o.hatUp||0))})`,EL(0,-286,82,15,'#5a4a3a',{sw:7})+RC(-44,-336,88,54,'#6a5a48',{rx:16,sw:7})+RC(-44,-304,88,14,'#c0394a',{sw:5}));
 return tdWrap(x,y,s,t,o,g)}
function tdBunny(x,y,s,t,o={}){const sw=tdWalkSw(t,o),br=Math.sin(t*3)*2,tr=o.tremble?Math.sin(t*40)*3:0,aL=o.aL==null?25:o.aL,aR=o.aR==null?25:o.aR;
 let g=EL(0,0,66,11,'rgba(0,0,0,.2)',{sw:0})+tdLeg(-22,sw,'#e0cce8','#c0394a',28,80)+tdLeg(22,-sw,'#e0cce8','#c0394a',28,80);
 g+=tdArm(-46,-158+br,aL,58,'#e0cce8',20,-1)+tdArm(46,-158+br,aR,58,'#e0cce8',20,1);
 g+=PA(`M-52,-90 L-62,-6 L62,-6 L52,-90 Q0,${f(-190+br)} -52,-90Z`,'#f08aa8',{sw:8})+PA(`M-56,-30 q14,12 28,0 q14,12 28,0 q14,12 28,0`,'none',{sw:4,sc:'#fff'})+RC(-14,-118,28,20,'#fff',{rx:6,sw:4})+CI(-24,-60,9,'#f4e0a0',{sw:3})+CI(26,-46,8,'#8ad0f0',{sw:3});
 g+=GR(`translate(${f(tr)} ${f(br)})`,PA(`M-30,-250 q-40,-110 -10,-160 q40,40 24,150Z`,'#e0cce8',{sw:7})+PA(`M-26,-262 q-26,-70 -8,-110 q18,40 10,100Z`,'#f4a0b8',{sw:0})+PA(`M30,-250 q${f(60+tdsv(t,2)*6)},-60 ${f(76)},-30 q${f(-28)},12 ${f(-50)},30Z`,'#e0cce8',{sw:7})+CI(0,-222,58,'#e0cce8',{sw:8})+EL(0,-206,28,22,'#f4e8f4',{sw:5})+EL(0,-216,9,7,'#f08aa8',{sw:4})+tdEyes(0,-236,22,9,o)+tdMouth(0,-196,o,11)+EL(-38,-208,10,6,'rgba(255,100,120,.5)',{sw:0})+EL(38,-208,10,6,'rgba(255,100,120,.5)',{sw:0})+LN(-24,-206,-62,-212,OUT,3)+LN(24,-206,62,-212,OUT,3)+PA('M-40,-186 l8,-8 l8,8 l8,-8 l8,8','none',{sw:3,sc:'#c0394a'})+CI(40,-262,12,'#8ad0f0',{sw:4}));
 return tdWrap(x,y,s,t,o,g)}
function tdRobot(x,y,s,t,o={}){const sw=tdWalkSw(t,o),br=Math.sin(t*3)*1.5,aL=o.aL==null?20:o.aL,aR=o.aR==null?20:o.aR,bl=Math.sin(t*6)>0;
 let g=EL(0,0,76,12,'rgba(0,0,0,.2)',{sw:0})+GR(`translate(${f(-28+sw*8)} ${f(-Math.max(0,sw)*14)})`,RC(-14,-80,28,76,'#7a8898',{sw:6})+RC(-26,-18,52,18,'#4a5868',{rx:5,sw:6}))+GR(`translate(${f(28-sw*8)} ${f(-Math.max(0,-sw)*14)})`,RC(-14,-80,28,76,'#7a8898',{sw:6})+RC(-26,-18,52,18,'#4a5868',{rx:5,sw:6}));
 g+=tdArm(-62,-170+br,aL,60,'#9aa8b8',24,-1)+tdArm(62,-170+br,aR,60,'#9aa8b8',24,1);
 g+=RC(-52,-196+br,104,116,'#9aa8b8',{rx:12,sw:8})+RC(-34,-176+br,68,52,'#2a3848',{rx:8,sw:5})+CI(-16,-150+br,8,bl?'#ff4a4a':'#7a2a2a',{sw:3})+CI(4,-150+br,8,bl?'#4aff6a':'#2a7a3a',{sw:3})+CI(24,-150+br,8,'#ffd23a',{sw:3})+LN(-30,-134+br,30,-134+br,'#4aff9a',4)+[0,1,2,3].map(i=>CI(-44+i*29,-92+br,4,'#5a6878',{sw:2})).join('');
 g+=GR(`translate(0 ${f(br)})`,LN(0,-236,0,-278,OUT,8)+CI(0,-282,9,bl?'#ff4a4a':'#ffd23a',{sw:5})+RC(-48,-240,96,60,'#aab8c8',{rx:14,sw:8})+RC(-36,-228,72,26,'#0a1a2a',{rx:8,sw:5})+(o.eyes==='shut'?LN(-26,-215,-10,-215,'#4aff9a',5)+LN(10,-215,26,-215,'#4aff9a',5):CI(-18,-215,9,'#4affd0',{sw:0})+CI(18,-215,9,'#4affd0',{sw:0}))+RC(-22,-196,44,12,'#5a6878',{rx:4,sw:4})+[0,1,2,3].map(i=>LN(-14+i*9,-194,-14+i*9,-186,OUT,3)).join('')+CI(-56,-212,8,'#5a6878',{sw:4})+CI(56,-212,8,'#5a6878',{sw:4}));
 return tdWrap(x,y,s,t,o,g)}
function tdDino(x,y,s,t,o={}){const sw=tdWalkSw(t,o),br=Math.sin(t*3)*2,aL=o.aL==null?30:o.aL,aR=o.aR==null?30:o.aR;
 let g=EL(0,0,80,12,'rgba(0,0,0,.2)',{sw:0});
 g+=PA(`M-40,-110 q-80,${f(10+tdsv(t,4)*10)} -110,-10 q40,-6 70,40Z`,'#5ab04a',{sw:8});
 g+=tdLeg(-26,sw,'#6ac05a','#3a8a3a',38,90)+tdLeg(26,-sw,'#6ac05a','#3a8a3a',38,90);
 g+=EL(0,-140+br,58,70,'#6ac05a',{sw:8})+EL(8,-124+br,36,48,'#e8f0a0',{sw:0})+[0,1,2,3].map(i=>PA(`M${-6},${-190+i*34+br} l-26,-12 l0,24Z`,'#e8903a',{sw:5})).join('');
 g+=tdArm(-50,-150+br,aL,40,'#6ac05a',16,-1)+tdArm(50,-150+br,aR,40,'#6ac05a',16,1);
 g+=GR(`translate(0 ${f(br)})`,PA('M-30,-210 q-10,-60 40,-76 q60,0 70,36 q0,40 -40,44 q-30,0 -70,-4Z','#6ac05a',{sw:8})+[0,1,2].map(i=>PA(`M${-14+i*22},${-282+i*4} l8,-22 l10,22Z`,'#e8903a',{sw:5})).join('')+tdEyes(14,-250,14,8,o)+EL(68,-232,6,4,'#3a6a2a',{sw:0})+(o.mouth==='open'||o.mouth==='o'?PA('M26,-222 q30,30 70,0Z','#6a1a1a',{sw:5})+RC(40,-224,6,8,'#fff',{sw:2})+RC(60,-224,6,8,'#fff',{sw:2}):PA('M28,-222 q32,14 66,-2','none',{sw:5,sc:OUT}))+EL(0,-232,8,5,'rgba(255,100,120,.5)',{sw:0}));
 return tdWrap(x,y,s,t,o,g)}
function tdSoldier(x,y,s,t,o={}){const sw=tdWalkSw(t,o),br=Math.sin(t*3)*1.5,aL=o.aL==null?15:o.aL,aR=o.aR==null?15:o.aR;
 let g=EL(0,0,66,11,'rgba(0,0,0,.2)',{sw:0})+tdLeg(-20,sw,'#2a4a9a','#1a1a1a',30,88)+tdLeg(20,-sw,'#2a4a9a','#1a1a1a',30,88);
 if(o.tied){g+=RC(-70,-210,140,30,'#6a4a2a',{rx:6,sw:6})}
 g+=tdArm(-52,-170+br,o.tied?-5:aL,60,'#c0392b',22,-1)+tdArm(52,-170+br,o.tied?-5:aR,60,'#c0392b',22,1);
 g+=RC(-48,-196+br,96,112,'#c0392b',{rx:10,sw:8})+LN(0,-196+br,0,-84+br,'#e8c04a',5)+[0,1,2,3].map(i=>CI(-18,-180+i*26+br,6,'#e8c04a',{sw:3})).join('')+PA(`M-48,${f(-196+br)} L-48,${f(-150+br)} L48,${f(-186+br)} L48,${f(-196+br)}Z`,'#e8c04a',{sw:4,op:.9});
 if(o.tied)g+=LN(-54,-170+br,54,-130+br,'#c8a060',11)+LN(-54,-136+br,54,-170+br,'#c8a060',11);
 g+=GR(`translate(0 ${f(br)})`,CI(0,-236,48,'#f0c8a0',{sw:7})+RC(-46,-300,92,60,'#1a1a2a',{rx:8,sw:7})+RC(-52,-246,104,12,'#1a1a2a',{rx:4,sw:6})+CI(0,-278,9,'#e8c04a',{sw:3})+LN(-20,-300,-20,-312,'#e8c04a',8)+tdEyes(0,-232,18,8,o)+PA('M-26,-212 q26,16 52,0 q-26,-8 -52,0Z','#4a2a1a',{sw:4})+(o.tape?RC(-24,-208,48,18,'#c8c8d0',{rx:3,sw:5})+LN(-12,-206,-12,-192,'#8a8a98',2):tdMouth(0,-196,Object.assign({},o,{mouth:o.mouth||'flat'}),11)));
 if(o.tied)g+=LN(-48,-210+br,52,-200+br,'#c8a060',9);
 return tdWrap(x,y,s,t,o,g)}
function tdDoll(x,y,s,t,o={}){const sw=tdWalkSw(t,o),br=Math.sin(t*3)*1.5,aL=o.aL==null?18:o.aL,aR=o.aR==null?18:o.aR;
 let g=EL(0,0,64,11,'rgba(0,0,0,.2)',{sw:0})+tdLeg(-18,sw,'#f4ecf0','#2a1a2a',24,84)+tdLeg(18,-sw,'#f4ecf0','#2a1a2a',24,84);
 g+=tdArm(-44,-168+br,aL,56,'#f8ece4',18,-1)+tdArm(44,-168+br,aR,56,'#f8ece4',18,1);
 g+=PA(`M-36,${f(-186+br)} L36,${f(-186+br)} L74,-30 L58,-14 L40,-30 L24,-12 L8,-32 L-10,-10 L-26,-30 L-44,-12 L-58,-28 L-74,-30Z`,'#e8e0f0',{sw:8})+PA('M-30,-110 L-12,-90 L-24,-60','none',{sw:3,sc:'#8a7a9a'})+RC(-36,-130+br,72,12,'#c0394a',{sw:5})+PA(`M-70,-40 l-12,22 l24,-6Z`,'#e8e0f0',{sw:0});
 g+=GR(`translate(0 ${f(br)})`,[-1,1].map(d=>CI(d*52,-214,22,'#2a1a2a',{sw:6})+CI(d*58,-186,18,'#2a1a2a',{sw:6})).join('')+CI(0,-232,52,'#f8ece4',{sw:7})+PA('M-52,-244 q52,-70 104,0 q-30,-26 -52,-28 q-22,2 -52,28Z','#2a1a2a',{sw:6})+PA('M-30,-286 l14,-16 l12,10 l12,-10 l14,16 l-26,10Z','#c0394a',{sw:5})+tdEyes(0,-232,20,9,Object.assign({brow:-2},o))+EL(-34,-212,10,6,'rgba(255,100,120,.5)',{sw:0})+EL(34,-212,10,6,'rgba(255,100,120,.5)',{sw:0})+tdMouth(0,-198,o,10)+PA('M24,-270 l-8,18 l10,10 l-6,16','none',{sw:3,sc:'#8a7a8a'}));
 return tdWrap(x,y,s,t,o,g)}
function tdLia(x,y,s,t,o={}){const br=Math.sin(t*3)*2,aL=o.aL==null?20:o.aL,aR=o.aR==null?20:o.aR;
 let g=EL(0,0,66,11,'rgba(0,0,0,.2)',{sw:0})+tdLeg(-20,0,'#f0b890','#e87aa8',30,100)+tdLeg(20,0,'#f0b890','#e87aa8',30,100);
 g+=tdArm(-50,-196+br,aL,70,'#8a6ac0',22,-1)+tdArm(50,-196+br,aR,70,'#8a6ac0',22,1);
 g+=RC(-50,-228+br,100,130,'#8a6ac0',{rx:14,sw:8})+[0,1,2].map(i=>CI(-20+i*20,-170+br,6,'#ffd23a',{sw:3})).join('')+RC(-50,-110+br,100,24,'#6a4aa0',{sw:6});
 g+=GR(`translate(0 ${f(br)})`,[-1,1].map(d=>PA(`M${d*50},-300 q${d*50},30 ${d*30},90 q${d*-20},-20 ${d*-34},-60Z`,'#5a3a1e',{sw:7})).join('')+CI(0,-290,56,'#f0b890',{sw:8})+PA('M-58,-296 q58,-86 116,0 q-40,-34 -58,-36 q-18,2 -58,36Z','#5a3a1e',{sw:7})+tdEyes(0,-286,22,10,o)+EL(-38,-266,10,6,'rgba(255,100,120,.5)',{sw:0})+EL(38,-266,10,6,'rgba(255,100,120,.5)',{sw:0})+tdMouth(0,-250,o,12));
 return tdWrap(x,y,s,t,o,g)}
function tdCat(x,y,s,t,o={}){const br=Math.sin(t*2)*3,tl=Math.sin(t*2.2)*20;
 let g=EL(0,0,120,14,'rgba(0,0,0,.2)',{sw:0})+PA(`M100,-40 q${f(70+tl)},-30 ${f(60+tl)},-100`,'none',{sw:24,sc:OUT})+PA(`M100,-40 q${f(70+tl)},-30 ${f(60+tl)},-100`,'none',{sw:14,sc:'#e8903a'});
 g+=EL(0,-66+br,116,64,'#e8903a',{sw:9})+[0,1,2].map(i=>PA(`M${-60+i*50},${-120+br} q8,22 0,40`,'none',{sw:7,sc:'#b8602a'})).join('')+EL(-70,-8,34,16,'#f4c08a',{sw:7})+EL(-20,-8,34,16,'#f4c08a',{sw:7})+EL(60,-8,34,16,'#f4c08a',{sw:7});
 g+=GR(`translate(0 ${f(br)})`,PA('M-130,-90 l-14,-60 l44,22Z','#e8903a',{sw:7})+PA('M-80,-100 l10,-60 l36,36Z','#e8903a',{sw:7})+CI(-92,-70,50,'#e8903a',{sw:9})+EL(-88,-56,22,16,'#f8e0c0',{sw:5})+EL(-90,-66,7,5,'#e86a8a',{sw:3})+(o.eyes==='open'?CI(-110,-84,9,'#ffe27a',{sw:4})+LN(-110,-92,-110,-76,OUT,4)+CI(-76,-84,9,'#ffe27a',{sw:4})+LN(-76,-92,-76,-76,OUT,4):PA('M-120,-82 q10,10 20,0','none',{sw:5,sc:OUT})+PA('M-86,-82 q10,10 20,0','none',{sw:5,sc:OUT}))+LN(-70,-60,-30,-66,OUT,3)+LN(-70,-54,-30,-52,OUT,3));
 if(o.zzz)for(let i=0;i<3;i++){const k=mod(t*.6+i/3,1);g+=TX(-80+k*50,-150-k*110,26+i*8,'Z','#fff',{sw:5,op:1-k})}
 return tdWrap(x,y,s,t,o,g)}
function tdStars(t,n,seed){let s='';for(let i=0;i<n;i++)s+=CI((i*97+(seed||0)*31)%700+10,(i*53)%400+20,2+i%2,'#fff',{sw:0,op:.4+.5*Math.sin(t*3+i)});return s}
function tdRoom(t,o={}){const m=o.mode||'night',wall={night:'#3a3a78',dawn:'#e8b890',day:'#f4d8a8',dark:'#16162e'}[m],flo={night:'#5a3a2a',dawn:'#b8845a',day:'#c89a6a',dark:'#2a1a1a'}[m],sk={night:'#0a1030',dawn:'#f4c08a',day:'#9ad8f4',dark:'#05050f'}[m];
 let s=RC(-20,-20,W+40,H+40,wall,{sw:0});for(let i=0;i<9;i++)s+=RC(i*90-10,0,36,980,'rgba(255,255,255,.06)',{sw:0});
 s+=RC(440,150,220,310,sk,{sw:9});
 if(m==='night'||m==='dark'){s+=CI(570,250,38,'#f4f0c8',{sw:5})+CI(584,242,32,sk,{sw:0});for(let i=0;i<8;i++)s+=CI(460+(i*37)%180,180+(i*53)%260,2,'#fff',{sw:0,op:.5+.4*Math.sin(t*3+i)})}else s+=CI(600,230,36,'#fff3a0',{sw:6});
 s+=LN(550,150,550,460,OUT,7)+LN(440,305,660,305,OUT,7)+PA('M440,150 q40,100 10,320 l-30,0 l0,-320Z','#c0394a',{sw:7})+PA('M660,150 q-40,100 -10,320 l30,0 l0,-320Z','#c0394a',{sw:7});
 s+=RC(-20,980,W+40,420,flo,{sw:0});for(let i=0;i<9;i++)s+=LN(i*90-30,980,i*110-130,1300,'rgba(0,0,0,.18)',4);s+=LN(-20,980,W+20,980,OUT,8);
 s+=EL(360,1160,330,80,'#c0394a',{sw:8})+EL(360,1160,250,54,'#e8a03a',{sw:0})+EL(360,1160,160,32,'#4a9ac0',{sw:0,op:.7});
 if(!o.nobed){s+=RC(-30,770,300,215,'#8a5a3a',{sw:8})+RC(-30,740,300,64,'#6a4aa0',{rx:10,sw:7})+RC(-14,700,90,60,'#f4f4f8',{rx:14,sw:6});
  s+=o.liaAwake?'':PA('M10,740 q60,-50 130,0 q40,10 100,4 l0,50 l-230,0Z','#e8a0c8',{sw:7})+CI(40,724,26,'#f0b890',{sw:6})+PA('M14,722 q26,-36 56,0Z','#5a3a1e',{sw:5})+(m==='night'?TX(150,690-mod(t*20,40),30,'Z','#fff',{sw:5,op:.7}):'')}
 if(!o.nodresser){s+=RC(470,720,230,262,'#a8703a',{sw:8})+[0,1,2].map(i=>RC(486,736+i*80,198,66,'#c88a4a',{rx:6,sw:6})+CI(585,769+i*80,8,'#e8c04a',{sw:4})).join('')+RC(460,700,250,24,'#8a5a2a',{rx:6,sw:7})}
 if(o.clock!=null){const a=o.clock;s+=GR('translate(210 330)',CI(0,0,66,'#fff8e0',{sw:9})+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>LN(Math.sin(i*Math.PI/6)*52,-Math.cos(i*Math.PI/6)*52,Math.sin(i*Math.PI/6)*60,-Math.cos(i*Math.PI/6)*60,OUT,4)).join('')+LN(0,0,Math.sin(a*Math.PI/6)*34,-Math.cos(a*Math.PI/6)*34,OUT,8)+LN(0,0,0,-50,OUT,5)+CI(0,0,6,OUT,{sw:0}))}
 if(o.shelf)s+=RC(40,520,330,18,'#8a5a2a',{sw:7})+RC(70,450,40,70,'#4a9ac0',{sw:5})+RC(120,470,40,50,'#e8a03a',{sw:5})+RC(240,440,70,80,'#c0394a',{sw:5});
 if(o.box)s+=RC(70,900,170,100,'#4a9ac0',{rx:8,sw:8})+RC(60,886,190,26,'#3a7a9a',{rx:6,sw:7})+TX(155,962,22,'BRINQUEDOS','#fff',{sw:0});
 if(m==='night')s+=RC(-20,-20,W+40,H+40,'rgba(10,10,60,.12)',{sw:0});
 return s}
function tdFloorView(t,o={}){let s=RC(-20,-20,W+40,H+40,o.dark?'#1a1228':'#2a2250',{sw:0});for(let i=0;i<8;i++)s+=RC(i*100-20,0,40,900,'rgba(255,255,255,.05)',{sw:0});s+=RC(-20,860,W+40,540,'#5a3a2a',{sw:0});for(let i=0;i<8;i++)s+=LN(i*100,860,i*130-100,1300,'rgba(0,0,0,.2)',4);s+=LN(-20,860,W+20,860,OUT,8);s+=RC(500,380,220,480,'#7a4a2a',{sw:9})+RC(520,400,80,440,'#8a5a3a',{sw:6})+RC(612,400,80,440,'#8a5a3a',{sw:6})+CI(606,640,10,'#e8c04a',{sw:4});s+=CI(120,300,34,'#f4f0c8',{sw:5})+tdStars(t,12,3);return s}
function tdHall(t,o={}){const dk=o.dark;let s=RC(-20,-20,W+40,H+40,dk?'#14142e':'#5a4a7a',{sw:0});s+=PA('M-20,-20 L300,300 L420,300 L740,-20Z',dk?'#1a1a38':'#6a5a8a',{sw:0})+PA('M-20,1300 L300,820 L420,820 L740,1300Z',dk?'#2a1a14':'#7a5a3a',{sw:0})+PA('M-20,-20 L300,300 L300,820 L-20,1300Z',dk?'#1e1e40':'#5a4a80',{sw:8})+PA('M740,-20 L420,300 L420,820 L740,1300Z',dk?'#1e1e40':'#5a4a80',{sw:8})+RC(300,300,120,520,dk?'#0a0a1a':'#3a2a5a',{sw:8});
 for(let i=0;i<4;i++){const z=i/4,xx=-20+z*250,yy=100+z*210;s+=RC(xx+10,yy+30+z*40,50-z*20,260-z*100,'#8a5a3a',{sw:7})}
 s+=PA('M290,820 L430,820 L700,1300 L20,1300Z','#c0394a',{sw:8})+PA('M310,830 L410,830 L560,1300 L160,1300Z','#e8a03a',{sw:0,op:.8});
 for(let i=0;i<5;i++){const y=900+i*84;s+=LN(180+(i*10),y,540-(i*10),y,'rgba(0,0,0,.2)',4)}
 s+=CI(360,160,28,'#ffe27a',{sw:6,op:.9+Math.sin(t*9)*.1})+LN(360,-20,360,132,OUT,5);
 return s}
function tdStairs(t,o={}){let s=RC(-20,-20,W+40,H+40,'#14142e',{sw:0});for(let i=0;i<8;i++){const y=1100-i*110,x=-20+i*40;s+=RC(x,y,W+40-i*80,110,i%2?'#6a4a2a':'#7a5a3a',{sw:7})+RC(x,y+84,W+40-i*80,26,'#4a2a1a',{sw:0})}
 s+=RC(560,200,80,900,'#4a2a1a',{sw:8});for(let i=0;i<6;i++)s+=RC(570,220+i*140,60,14,'#8a5a3a',{sw:4});s+=CI(120,160,30,'#ffe27a',{sw:6,op:.7});s+=PA('M-20,300 L260,100 L-20,100Z','rgba(255,255,255,.12)',{sw:0});return s}
function tdAttic(t,o={}){const fl=Math.sin(t*14)*.1+Math.sin(t*9)*.08;let s=RC(-20,-20,W+40,H+40,'#2a1e3a',{sw:0});s+=PA('M-20,320 L360,-20 L740,320 L740,1300 L-20,1300Z','#3a2a4a',{sw:8});for(let i=0;i<6;i++)s+=LN(360,-20,-20+i*150,320,'#5a3a2a',14);s+=LN(-20,320,740,320,'#5a3a2a',22);
 s+=CI(360,200,70,'#1a2a5a',{sw:10})+CI(380,190,40,'#f4f0c8',{sw:4,op:.9})+LN(290,200,430,200,OUT,6)+LN(360,130,360,270,OUT,6);
 s+=RC(-20,980,W+40,320,'#5a3a2a',{sw:0});for(let i=0;i<8;i++)s+=LN(i*100-20,980,i*130-130,1300,'rgba(0,0,0,.25)',4);s+=LN(-20,980,W+20,980,OUT,8);
 s+=RC(30,780,150,200,'#8a6a3a',{sw:8})+RC(60,730,110,60,'#a8803a',{sw:7})+RC(560,820,140,160,'#7a5a3a',{sw:8})+RC(590,760,90,70,'#8a6a3a',{sw:7});
 s+=PA('M-20,-20 L180,-20 L-20,180Z','rgba(255,255,255,.18)',{sw:0})+LN(-10,10,100,100,'rgba(255,255,255,.4)',3)+LN(30,-10,110,60,'rgba(255,255,255,.4)',3);
 if(o.candle!==false){s+=CI(360,820,260+fl*80,'rgba(255,200,90,.16)',{sw:0})+RC(580,860,30,70,'#f4ecd0',{sw:6})+PA(`M595,860 q${f(-12+fl*20)},-40 0,-60 q${f(12+fl*20)},30 0,60Z`,'#ffb22a',{sw:5})+CI(595,830,60+fl*30,'rgba(255,200,90,.2)',{sw:0})}
 return s}
function tdNote(t,txt,sz,rot){return GR(`translate(360 700) rotate(${rot||-4+Math.sin(t*2)*1})`,RC(-250,-200,500,400,'#f8ecc8',{rx:8,sw:9})+LN(-230,-160,230,-160,'rgba(0,0,0,.08)',3)+txt.split('|').map((l,i,a)=>TX(0,-80+i*64-(a.length-1)*20,sz||38,l,'#3a2a1a',{sw:0})).join('')+PA('M-250,-200 l50,-30 l60,30','none',{sw:0}))}
function tdBub(x,y,w,h,txt,fs){return bubl(x,y,w,h,txt,fs||24)}
function tdWool(x1,y1,x2,y2){return PA(`M${x1},${y1} q${(x2-x1)/3},${-40} ${(x2-x1)/2},${(y2-y1)/2} t${(x2-x1)/2},${(y2-y1)/2}`,'none',{sw:9,sc:'#c0394a'})}
function tdTapeEnd(t){return ''}
