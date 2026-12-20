// ===== padaria helpers (prefix pd) =====
const pdHair=c=>PA('M-58,-282 q2,-72 58,-72 q56,0 58,72 q-18,-28 -30,-32 q-14,-18 -28,-6 q-14,-14 -28,6 q-12,4 -30,32Z',c,{sw:6});
const pdManSp={skin:'#e0b090',shirt:'#8ab0e0',pants:'#8ab0e0',shoe:'#d89aa8',
 body:()=>[0,1,2,3].map(i=>LN(-44,-210+i*32,44,-210+i*32,'#f4f4ff',6)).join('')+CI(0,-196,5,'#fff',{sw:2}),
 hair:()=>pdHair('#4a2a1a')+PA('M-6,-350 q10,-24 22,-6 q-8,8 -14,8Z','#4a2a1a',{sw:4}),head:()=>''};
const pdMan=(x,y,s,t,o)=>ckH(x,y,s,t,o||{},pdManSp);
const pdLadySp={skin:'#e8b890',shirt:'#f4f0e8',pants:'#8a6a4a',shoe:'#4a2a1a',
 body:()=>RC(-40,-206,80,106,'#fff',{rx:8,sw:6})+RC(-40,-206,80,18,'#e8a0b0',{sw:4})+CI(0,-150,8,'#e8a0b0',{sw:3}),
 hair:()=>PA('M-62,-294 q62,-96 124,0 q-30,-16 -62,-16 q-32,0 -62,16Z','#fff',{sw:6})+RC(-62,-300,124,20,'#f4f4f4',{rx:8,sw:6})+PA('M-58,-282 q-6,22 2,36 q6,-16 4,-30Z','#c8c8d0',{sw:4})+PA('M58,-282 q6,22 -2,36 q-6,-16 -4,-30Z','#c8c8d0',{sw:4}),
 head:()=>''};
const pdLady=(x,y,s,t,o)=>ckH(x,y,s,t,o||{},pdLadySp);
const pdDadSp={skin:'#d8a880',shirt:'#a0643a',pants:'#3a3a4a',shoe:'#2a1a1a',
 body:()=>[0,1,2].map(i=>LN(-44,-210+i*34,44,-210+i*34,'rgba(60,20,0,.35)',5)).join('')+[0,1,2].map(i=>LN(-30+i*30,-226,-30+i*30,-100,'rgba(60,20,0,.35)',5)).join(''),
 hair:()=>pdHair('#3a2a1a'),
 head:()=>PA('M-26,-248 q26,14 52,0 q-12,-12 -26,-10 q-14,-2 -26,10Z','#3a2a1a',{sw:4})};
const pdDad=(x,y,s,t,o)=>ckH(x,y,s,t,o||{},pdDadSp);
const pdKidSp=Object.assign({},pdManSp,{shirt:'#f0c84a',pants:'#4a6ab0',shoe:'#fff',body:()=>''});
const pdKid=(x,y,s,t,o)=>ckH(x,y,s,t,o||{},pdKidSp);
function pdSteam(x,y,t,n=5,col='rgba(255,255,255,.7)'){let s='';for(let i=0;i<n;i++){const k=(t*.6+i/n)%1;s+=CI(x+Math.sin(k*7+i*2)*22,y-k*150,10+k*16,col,{sw:0,op:1-k})}return s}
function pdBread(x,y,s,t,kind,o={}){let g=(o.glow?CI(0,-30,120+Math.sin(t*4)*8,'rgba(255,220,130,.4)',{sw:0}):'');
 if(kind==='braid')g+=EL(0,0,110,48,'#d89a4a',{sw:8})+[-3,-2,-1,0,1,2,3].map(i=>PA(`M${i*26-12},-40 q22,40 0,80`,'none',{sw:5,sc:'#a86a2a'})).join('');
 else if(kind==='round')g+=CI(0,0,80,'#d89a4a',{sw:8})+[-1,0,1].map(i=>PA(`M${-50+i*50},-56 q20,56 0,112`,'none',{sw:5,sc:'#a86a2a'})).join('')+CI(0,-20,50,'rgba(255,230,170,.35)',{sw:0});
 else if(kind==='heart')g+=PA('M0,70 C-130,-10 -80,-90 0,-30 C80,-90 130,-10 0,70Z','#d8704a',{sw:8})+PA('M-50,-30 q20,-24 40,-6','none',{sw:5,sc:'#f4c8a0'});
 else if(kind==='baguette')g+=RC(-120,-26,240,52,'#d89a4a',{rx:26,sw:8})+[-2,-1,0,1,2].map(i=>LN(i*40-10,-22,i*40+10,22,'#a86a2a',5)).join('');
 else g+=EL(0,0,50,36,'#d89a4a',{sw:7})+LN(-20,-10,20,-10,'#a86a2a',4);
 return GR(`translate(${f(x)} ${f(y)}) rotate(${o.r||0}) scale(${f(s)})`,g)+(o.steam?pdSteam(x,y-40*s,t,4):'')}
function pdTag(x,y,s,txt,fs=22){return GR(`translate(${f(x)} ${f(y)}) scale(${f(s)})`,RC(-110,-26,220,52,'#fffbe8',{rx:8,sw:5})+CI(-96,0,6,'#888',{sw:2})+TX(6,8,fs,txt,'#3a2a1a',{sw:0}))}
function pdNight(t,o={}){let s=slSky(t,'night')+RC(-20,420,W+40,700,'#1a1a30',{sw:0,op:.6});
 for(let i=0;i<3;i++)s+=RC(-60+i*260,480+(i%2)*60,200,540,['#3a3a50','#33334a','#3a3a50'][i],{sw:7})+[0,1,2].map(r=>[0,1].map(c=>RC(-30+i*260+c*80,540+(i%2)*60+r*120,42,60,(i+r+c)%4===0?'#ffe9a0':'#1a1a2a',{sw:4})).join('')).join('');
 s+=RC(-20,1000,W+40,300,'#2a2a38',{sw:0})+RC(-20,990,W+40,16,'#4a4a58',{sw:5});
 for(let i=0;i<3;i++){const x=120+i*240;s+=RC(x-6,700,12,300,'#3a3a48',{sw:5})+CI(x,690,22,'#ffe9a0',{sw:5})+CI(x,690,90+Math.sin(t*2+i)*6,'rgba(255,230,150,.18)',{sw:0})}
 for(let i=0;i<6;i++)s+=EL(mod(i*160+t*20,W+300)-100,960+(i%3)*20,180,26,'rgba(200,210,230,.18)',{sw:0});
 return s}
function pdLot(t,o={}){let s=slSky(t,'night')+RC(-20,420,W+40,700,'#1a1a30',{sw:0,op:.6})+RC(-20,980,W+40,320,'#2a3a2a',{sw:0});
 for(let i=0;i<14;i++)s+=RC(i*56-10,820,16,170,'#5a4a3a',{sw:4})+LN(i*56-10,850,i*56+46,850,'#5a4a3a',5);
 for(let i=0;i<16;i++)s+=PA(`M${i*50},1080 q4,-50 12,-70 q2,40 8,70Z`,'#3a5a3a',{sw:3});
 for(let i=0;i<5;i++)s+=EL(mod(i*200+t*16,W+300)-100,900+(i%3)*30,180,26,'rgba(200,210,230,.18)',{sw:0});
 if(o.bakery)s+=GR(`translate(0 0)`,pdBakeryBG(t,o.bakery));
 return s}
function pdBakeryBG(t,a){return `<g opacity="${f(a)}">`+PA('M100,560 L360,440 L620,560Z','#8a4a3a',{sw:8})+RC(120,560,480,440,'#e8c890',{sw:8})+RC(150,640,200,200,'#ffd870',{rx:8,sw:8})+RC(400,700,160,300,'#8a5a3a',{rx:8,sw:8})+PA('M120,600 L600,600 L580,650 L140,650Z','#c0394a',{sw:7})+CI(360,1000,180,'rgba(255,220,120,.25)',{sw:0})+'</g>'}
function pdFront(t,o={}){let s=slSky(t,'night')+RC(-20,420,W+40,700,'#1a1a30',{sw:0,op:.5})+RC(-20,1000,W+40,300,'#4a3a3a',{sw:0})+CI(360,760,360,'rgba(255,220,120,.22)',{sw:0});
 s+=RC(60,420,600,580,'#e8c890',{sw:9})+RC(40,400,640,50,'#8a4a3a',{sw:8});
 for(let i=0;i<8;i++)s+=PA(`M${60+i*75},460 L${60+i*75+75},460 L${60+i*75+75},520 Q${60+i*75+37},550 ${60+i*75},520Z`,i%2?'#fff':'#c0394a',{sw:5});
 s+=RC(100,600,230,240,'#ffe27a',{rx:10,sw:9})+LN(215,600,215,840,OUT,7)+LN(100,720,330,720,OUT,7)+RC(380,600,180,400,'#8a5a3a',{rx:10,sw:9})+CI(420,800,10,'#e8c04a',{sw:3})+RC(400,640,140,120,'#ffe27a',{rx:8,sw:6})
 +GR(`translate(580 600) rotate(${f(Math.sin(t*3)*8)})`,LN(0,0,0,50,'#c8a030',5)+PA('M-16,50 q16,-30 32,0Z','#e8c04a',{sw:4}));
 s+=GR(`translate(${W/2} 380)`,RC(-200,-34,400,68,'#f4e8c0',{rx:8,sw:7})+TX(0,-4,22,'ABERTA SÓ PRA QUEM','#6a3a1a',{sw:0})+TX(0,22,22,'ESTÁ COM SAUDADE','#6a3a1a',{sw:0}));
 s+=RC(540,330,50,100,'#6a3a2a',{sw:6})+pdSteam(565,330,t,5,'rgba(255,255,255,.6)');
 return s}
function pdInside(t,o={}){let s=RC(-20,-20,W+40,H+40,'#f0d8a8',{sw:0});for(let i=0;i<10;i++)s+=RC(i*76-10,0,38,900,'#e8c890',{sw:0,op:.6});
 s+=RC(-20,980,W+40,320,'#6a4a2a',{sw:0});for(let i=0;i<9;i++)s+=RC(i*90-20,980,45,320,'rgba(0,0,0,.12)',{sw:0});
 for(let i=0;i<3;i++){const x=120+i*240;s+=LN(x,0,x,120,'#555',4)+PA(`M${x-40},120 L${x+40},120 L${x+24},160 L${x-24},160Z`,'#e8c04a',{sw:5})+CI(x,170,70,'rgba(255,230,150,.2)',{sw:0})}
 if(!o.noShelf){for(let r=0;r<3;r++){const y=300+r*170;s+=RC(20,y+110,680,14,'#8a5a2a',{rx:4,sw:6});for(let c=0;c<6;c++)s+=pdBread(70+c*112,y+80,.42,t,['braid','round','heart','baguette','roll','round'][(c+r)%6])}}
 return s}
function pdCase(t,o={}){let s=RC(60,700,600,300,'rgba(200,235,255,.35)',{rx:14,sw:10})+RC(60,990,600,40,'#8a5a2a',{sw:7});return s+pdBread(180,880,.8,t,'braid',{glow:o.k==='braid'})+pdBread(360,880,.8,t,'round',{glow:o.k==='round'})+pdBread(540,880,.8,t,'heart',{glow:o.k==='heart'})+pdTag(180,950,.8,'Domingo na vó',20)+pdTag(360,950,.8,'1º dia de chuva',20)+pdTag(540,950,.8,'Voz do papai',20)}
function pdKitchen(t){let s=RC(-20,-20,W+40,H+40,'#f4d890',{sw:0});for(let i=0;i<10;i++)s+=RC(i*76-10,0,38,900,'#eac878',{sw:0,op:.7});
 s+=RC(-20,980,W+40,320,'#a07048',{sw:0})+RC(60,300,220,260,'#bfe4f4',{rx:10,sw:9})+LN(170,300,170,560,OUT,7)+LN(60,430,280,430,OUT,7)
 +RC(420,340,220,150,'#7a4a2a',{rx:10,sw:8})+CI(500,415,44,'#ddd',{sw:6})+CI(580,415,24,'#ddd',{sw:5})+LN(450,330,430,290,'#444',5)+slNotes(t,3,520,330)
 +RC(120,760,480,24,'#8a5a2a',{sw:7})+RC(150,784,20,200,'#6a4a2a',{sw:5})+RC(550,784,20,200,'#6a4a2a',{sw:5})+CI(260,750,40,'#fff',{sw:5})+CI(460,750,40,'#fff',{sw:5})+pdSteam(260,730,t,4)+RC(-20,-20,W+40,H+40,'rgba(255,200,100,.12)',{sw:0});
 return s}
function pdNote(x,y,s,t,o={}){return GR(`translate(${f(x)} ${f(y)}) rotate(${o.r||-6}) scale(${f(s)})`,RC(-140,-100,280,200,'#f4e8c0',{rx:6,sw:6})+TX(0,-56,24,o.top||'PÃO TRANÇADO','#6a4a2a',{sw:0})+LN(-110,-30,110,-30,'#c8b080',3)+PA('M-100,10 q20,-20 40,0 t40,0 t40,0 t40,0','none',{sw:4,sc:'#5a3a1a'})+PA('M-100,50 q16,-18 32,0 t32,0 t32,0 t32,0','none',{sw:4,sc:'#5a3a1a'}))}
