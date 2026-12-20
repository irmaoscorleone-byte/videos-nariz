// ===== O pior poder da cidade: scene kit =====
const HERO={skin:SK.tan,hair:'#2b1d2e',hs:'spiky',shirt:'#ff7a45',pants:'#3a4a8a',shoe:'#ffd447',irisC:'#4a3a2a'};
const DAD={skin:SK.tan,hair:'#2a1d2e',hs:'spiky',mus:'#2a1d2e',shirt:'#2f5ad8',pants:'#1e2f7a',shoe:'#e8c25a',irisC:'#4a3a2a'};
const heroF=(t,o={})=>pq(HERO,Object.assign({x:360,y:1130,s:1.9,t,bob:.5,shadow:false},o));
const dadF=(t,o={})=>pq(DAD,Object.assign({x:360,y:1130,s:1.9,t,bob:.5,shadow:false},o));
const cape=(x,y,s,t,col='#e0303a',fl=1)=>GR(`translate(${f(x)} ${f(y)}) scale(${f(s*fl)} ${f(s)})`,PA(`M-46,-240 C-90,-200 ${-120+Math.sin(t*5)*16},-100 ${-110+Math.sin(t*5+1)*20},-30 C-60,-60 60,-60 ${110+Math.sin(t*5+2)*20},-30 C${120+Math.sin(t*5)*16},-100 90,-200 46,-240Z`,col,{sw:5}));
const capeP=(c,o)=>cape(o.x,o.y,o.s||1,o.t||0,c.cape||'#e0303a',o.flip||1)+pq(c,o);
function flame(x,y,s,t){let r='';for(let i=0;i<4;i++){const a=Math.sin(t*14+i*1.7)*.25;r+=PA('M0,0 C-28,-20 -22,-60 0,-90 C22,-60 28,-20 0,0Z',i%2?'#ffd23a':'#ff7a2a',{tf:`translate(${f(x+(i-1.5)*18)} ${f(y)}) rotate(${f(a*40+(i-1.5)*14)}) scale(${f(s*(1-i*.12))})`})}return r+CI(x,y-40*s,70*s,'url(#sunGlow)',{op:.6})}
function snow(t,n=40,col='#fff'){let s='';const r=RND(77);for(let i=0;i<n;i++){const x=mod(r()*W+Math.sin(t*.8+i)*20,W),y=mod(r()*H+t*(80+r()*120),H);s+=CI(x,y,2+r()*3.5,col,{op:.55+r()*.4})}return s}
function cloudsDay(t,y=250,sp=20){let s='';for(let i=0;i<5;i++){const x=mod(i*220-t*sp*(1+i*.2),W+400)-200;s+=cloud(x,y+i*70+Math.sin(i)*30,1.2+i*.15)}return s}
function citySky(t,camx=0,mood='day'){const sky=mood==='dark'?'url(#gStorm)':mood==='frozen'?'url(#gFrost)':'url(#gSky)';
  let s=RC(-20,-20,W+40,H+40,sky);
  if(mood==='day'||mood==='thaw')s+=CI(120,160,110,'url(#sunGlow)')+CI(120,160,50,'#fff3b0');
  s+=(mood==='dark'?'':cloudsDay(t,200,18))+houses(camx,.3,880,.7,3,mood==='dark')+trees(camx,.45,890,.7,4)+houses(camx,.6,905,1,9,mood==='dark')+ground(camx,880,mood==='frozen'?'#dff4ff':'#8fd88a',mood==='frozen'?'#fff':'#fff0cc',t)+trees(camx,.9,905,1,11);
  if(mood==='frozen')s+=RC(-20,-20,W+40,H+40,'rgba(150,215,255,.25)');
  if(mood==='dark')s+=RC(-20,-20,W+40,H+40,'rgba(10,10,40,.35)');
  return s}
function flyHero(t,y=520,col='#e0303a',dir=1){const x=lerp(dir>0?-150:870,dir>0?870:-150,eIO(mp(t,0,1.2)));
  return citySky(t,t*80)+GR(`translate(${f(x)} ${f(y+Math.sin(t*5)*14)}) rotate(${dir>0?-82:82})`,cape(0,0,1.1,t,col)+pq(DAD,{x:0,y:0,s:1.1,t,legs:true,mouth:'grin',shadow:false,aL:150,aR:-20}))+[0,1,2,3].map(i=>LN(x-dir*(120+i*60),y+i*20-30,x-dir*(260+i*60),y+i*20-30,'rgba(255,255,255,.6)',6)).join('')}
function liftCar(t){const up=eO(mp(t,0,.7));let s=citySky(t,0)+RC(-20,1000,W+40,300,'#4a4a5a')+LN(0,1130,W,1130,'#fff',8);
  const cy=lerp(1000,640,up);s+=GR(`translate(360 ${f(cy)})`,RC(-170,-70,340,90,'#e0303a',{rx:30,sw:6})+RC(-100,-130,200,70,'#ff8a8a',{rx:26,sw:6})+CI(-100,20,38,'#2a2a3a',{sw:6})+CI(100,20,38,'#2a2a3a',{sw:6})+RC(-80,-122,70,50,'#bfe6ff',{rx:10})+RC(10,-122,70,50,'#bfe6ff',{rx:10}));
  return s+capeP(DAD,{x:360,y:1140,s:1.4,t,aL:160,aR:-160,mouth:'open',brow:.8,shadow:true})}
function fireHero(t,o={}){return citySky(t,0)+capeP(DAD,{x:360,y:1130,s:1.5,t,aL:90,aR:-90,mouth:'grin',shadow:true})+flame(360-1.5*100,820,1.6,t)+flame(360+1.5*100,820,1.6,t+1)}
function cakeShot(t){let s=bgG('#ffd9ec','sunGlow',.6)+RC(150,760,420,230,'#f59ac0',{rx:30,sw:7})+RC(150,740,420,60,'#fff',{rx:30,sw:7})+RC(150,650,420,110,'#ffd9ec',{rx:26,sw:7});
  for(let i=0;i<12;i++){const x=185+i*32;s+=RC(x-5,590,10,60,['#4ad2ff','#ffd23a','#7aff9a'][i%3],{rx:4,sw:3})+flame(x,590,.22,t+i)}
  return s+TX(360,500,160,'12','#fff',{sw:14,sc:'#c0306a',tf:`rotate(${f(Math.sin(t*4)*4)} 360 500)`})+sparkDust(t,20,'#fff',3,1,60)}
function auraKid(t){const k=eO(mp(t,0,.8));let s=RC(-20,-20,W+40,H+40,'#14102e');
  for(let i=0;i<18;i++){const a=i*Math.PI/9+t*.6;s+=PA(`M360,640 L${f(360+Math.cos(a-.08)*900)},${f(640+Math.sin(a-.08)*900)} L${f(360+Math.cos(a+.08)*900)},${f(640+Math.sin(a+.08)*900)}Z`,'rgba(255,230,120,'+f(.25*k)+')')}
  return s+CI(360,640,360*k,'url(#sunGlow)')+pq(Object.assign({},HERO,{hs:'spiky'}),{x:360,y:1130+(1-k)*40,s:1.6,t,mouth:'open',eyes:'open',aL:150,aR:-150,brow:.8,shadow:false,lift:k*60})+(k>.7?CI(360,640,420+Math.sin(t*20)*10,'none',{sw:10,sc:'#fff',op:.5}):'')}
function strongPunch(t){const hit=mp(t,.5,.6);let s=citySky(t,0)+iceMonster({x:560,y:1060,s:.85,t,mood:'roar'})+capeP(DAD,{x:200+eO(mp(t,0,.5))*140,y:1100,s:1.4,t,aL:-100,aR:-100,mouth:'grit',brow:.8,shadow:true});
  return s+(t>.5?TX(430,520,120,'CRACK!','#ffd23a',{sw:12,sc:'#7a2a00',tf:`rotate(-10 430 520) scale(${f(eB(mp(t,.5,.7)))})`})+CI(430,760,40+hit*160,'none',{sw:14*(1-hit*.5),sc:'#fff',op:1-hit}):'')}
function speedFreeze(t){const x=lerp(-100,560,eO(mp(t,0,1.1))),fr=mp(t,.9,1.3);let s=citySky(t,0)+iceMonster({x:620,y:1060,s:.8,t,mood:'roar'});
  for(let i=0;i<6;i++)s+=LN(x-80-i*70,820+i*40,x-300-i*70,820+i*40,'rgba(255,230,60,'+f(.7-i*.1)+')',10);
  s+=capeP(DAD,{x,y:1100,s:1.3,t,aL:-60,aR:50,walk:t*30,mouth:'o',shadow:true});
  return s+iceBlock(x,1100,200*1.3,360*1.3,fr)}
function iceBlock(x,by,w,h,k,o={}){if(k<=0)return'';const hh=h*k;return GR(`translate(${f(x)} ${f(by)})`,PA(`M${-w/2},0 L${-w/2+10},${-hh} L${-w/4},${-hh-20*k} L0,${-hh-6} L${w/4},${-hh-26*k} L${w/2-10},${-hh} L${w/2},0Z`,'rgba(150,220,255,.72)',{sw:6,sc:'#e8fbff'})+PA(`M${-w/2+20},${-hh*.2} L${-w/2+30},${-hh*.85}`,'none',{sw:9,sc:'rgba(255,255,255,.7)'})+PA(`M${w/4},${-hh*.3} L${w/4+8},${-hh*.7}`,'none',{sw:6,sc:'rgba(255,255,255,.6)'})+(o.drip?[0,1,2].map(i=>{const q=mod(o.t*1.2+i/3,1);return EL(-w/3+i*w/3,-hh*.4+q*hh*.6,5,8+q*8,'#bfe6ff',{op:1-q})}).join(''):''))}
function iceMonster(o){const O=Object.assign({x:360,y:1100,s:1,t:0,mood:'roar',k:0},o),t=O.t,roar=O.mood==='roar'?Math.abs(Math.sin(t*5))*10:0,mk=O.mood==='melt'?O.k:0;
  const sy=1-mk*.85,eyeC=O.mood==='melt'?'#ffb04a':'#bff6ff';
  let b=PA('M-180,0 L-150,-330 L-90,-470 L90,-470 L150,-330 L180,0Z','#8fd8f8',{sw:8,sc:'#3b6a9a'})+PA('M-90,-470 L0,-300 L-60,0 L-180,0 L-150,-330Z','#6cbfe8')+PA('M90,-470 L150,-330 L180,0 L60,0 L0,-300Z','#b8ecff')+
   PA('M-150,-330 L-260,-300 L-300,-120 L-230,-80 L-180,-230Z','#8fd8f8',{sw:7,sc:'#3b6a9a'})+PA('M150,-330 L260,-300 L300,-120 L230,-80 L180,-230Z','#8fd8f8',{sw:7,sc:'#3b6a9a'})+
   PA('M-110,-470 L-170,-600 L-110,-540 L-80,-640 L-40,-540Z','#d8f6ff',{sw:5,sc:'#3b6a9a'})+PA('M110,-470 L170,-600 L110,-540 L80,-640 L40,-540Z','#d8f6ff',{sw:5,sc:'#3b6a9a'})+
   GR(`translate(0 ${-roar})`,PA('M-80,-470 L-100,-590 L-40,-640 L40,-640 L100,-590 L80,-470Z','#a8e4fa',{sw:8,sc:'#3b6a9a'})+EL(-38,-570,18,12,eyeC)+EL(38,-570,18,12,eyeC)+CI(-38,-570,50,'url(#cyanGlow)',{op:.7})+CI(38,-570,50,'url(#cyanGlow)',{op:.7})+PA(`M-40,-520 L40,-520 L30,${-500+roar*2} L-30,${-500+roar*2}Z`,'#10305a')+PA('M-30,-520 L-20,-505 L-10,-520 L0,-505 L10,-520 L20,-505 L30,-520','#fff'))+
   PA('M-150,-40 L-150,0 L-60,0 L-60,-40Z','#6cbfe8')+PA('M60,-40 L60,0 L150,0 L150,-40Z','#6cbfe8');
  const out=GR(`translate(${f(O.x)} ${f(O.y)}) scale(${f(O.s)} ${f(O.s*sy)})`,b);
  return (mk>0?EL(O.x,O.y+10,200*O.s*(1+mk*1.5),30*O.s*(1+mk),'rgba(120,200,255,.7)'):'')+out+(O.mood==='melt'?[0,1,2,3,4].map(i=>{const q=mod(O.t*1.5+i/5,1);return EL(O.x-150*O.s+i*75*O.s,O.y-300*O.s*sy+q*300*O.s*sy,6,10,'#bfe6ff',{op:1-q})}).join(''):'')}
function monsterRise(t){const k=eO(mp(t,0,1.6));return RC(-20,-20,W+40,H+40,'url(#gStorm)')+skyline(900,t,.5,'#14183a')+GR(`translate(0 ${f((1-k)*500)})`,iceMonster({x:360,y:1000,s:1.5,t,mood:'roar'}))+RC(-20,900,W+40,400,'#10142a')+(k<1?CI(360,900,200+k*300,'none',{sw:6,sc:'rgba(255,255,255,.5)',op:1-k}):'')+snow(t,50)}
function monsterCity(t){return citySky(t,0,'dark')+iceMonster({x:360,y:1000,s:1.2,t,mood:'roar'})+[0,1,2,3,4,5].map(i=>{const m=crowdMember(70+i),x=(i%2?-1:1)*(120+i*60)+360+t*(i%2?-1:1)*60;return pq(m,{x,y:1090+(i%2)*40,s:.8,t,walk:t*12+i,flip:i%2?-1:1,mouth:'o',brow:-1,aL:140,aR:-140,shadow:true})}).join('')+snow(t,40)}
function heroesCharge(t){let s=citySky(t,0,'dark');const cs=[CH.tuca,CH.guard,CH.baker,CH.mayor,DAD];
  cs.forEach((c,i)=>{const x=100+i*125,y=1000+((i%2)*70)+(1-eO(mp(t,i*.05,.9)))*-100;s+=cape(x,y,1.0,t,['#e0303a','#2a8aff','#33d17a','#ffb04a','#c08be0'][i])+pq(Object.assign({},c,{shirt:['#e0303a','#2a8aff','#33d17a','#ffb04a','#c08be0'][i]}),{x,y,s:1.0,t,walk:t*14+i,mouth:'grit',brow:.8,shadow:true})});
  return s+iceMonster({x:360,y:700,s:.5,t,mood:'roar'})+LN(0,1160,W,1160,'rgba(255,255,255,.3)',4)}
function frozenRow(t,n=5){let s=citySky(t,0,'frozen')+snow(t,60);const cs=[CH.tuca,CH.guard,CH.baker,CH.mayor,DAD];
  for(let i=0;i<n;i++){const x=90+i*135,y=1080+(i%2)*40,k=eO(mp(t,i*.12,i*.12+.4));s+=pq(cs[i],{x,y,s:.95,t:0,mouth:'o',eyes:'closed',brow:-.8,aL:100,aR:-100,bob:0,shadow:true})+iceBlock(x,y+10,190,330,k)}
  return s}
function dadFall(t){const k=eIO(mp(t,0,1.0)),ice=mp(t,.7,1.5);return citySky(t,0,'dark')+snow(t,40)+GR(`translate(360 1080) rotate(${f(k*82)}) translate(-360 -1080)`,capeP(DAD,{x:360,y:1080,s:1.5,t:0,mouth:'o',brow:-1,aL:100,aR:-100,shadow:true}))+iceBlock(360+k*180,1080+k*20,300,480*(1-k*.4),ice)}
function dadStatue(t){return citySky(t,0,'frozen')+snow(t,50)+GR('translate(360 1090) rotate(80) translate(-360 -1090)',capeP(DAD,{x:360,y:1090,s:1.5,t:0,mouth:'o',eyes:'closed',brow:-1,bob:0,shadow:false}))+iceBlock(540,1090,320,260,1,{drip:0,t})+RC(-20,1090,W+40,300,'rgba(220,245,255,.5)')}
function cityFrozen(t,o={}){const cam=o.cam!=null?o.cam:t*50;let s=citySky(t,cam,'frozen')+snow(t,70);
  for(let i=0;i<5;i++){const m=crowdMember(40+i),x=mod(i*210-cam*1.3,W+300)-80,y=1070+(i%2)*40;s+=pq(m,{x,y,s:.9,t:0,mouth:'o',eyes:'closed',brow:-.6,bob:0,shadow:true})+iceBlock(x,y+8,160,300,1)}
  return s+(o.me?pq(HERO,{x:360,y:1130,s:1.3,t,walk:o.walk?t*5:null,mouth:'flat',shadow:true}):'')+(o.glow?CI(360,900,260,'url(#sunGlow)',{op:.5}):'')}
function meAlone(t){const s=cityFrozen(t,{cam:0});return s+RC(-20,-20,W+40,H+40,'rgba(20,50,90,.28)')+CI(360,900,300,'url(#amberGlow)',{op:.5})+pq(HERO,{x:360,y:1150,s:1.5,t,mouth:'flat',brow:-.4,shadow:true})}
function absorb(t){let s=RC(-20,-20,W+40,H+40,'#0e1430')+CI(360,640,420,'url(#amberGlow)',{op:.4+.1*Math.sin(t*8)});
  for(let i=0;i<40;i++){const a=i*2.4,q=mod(t*.7+i/40,1),r=(1-q)*620+40;s+=CI(360+Math.cos(a+q*2)*r,640+Math.sin(a+q*2)*r,6+q*5,i%2?'#ff9a3a':'#ffd23a',{op:.4+q*.6})+CI(360+Math.cos(a+q*2)*r,640+Math.sin(a+q*2)*r,16,'url(#sunGlow)',{op:.3})}
  return s+pq(HERO,{x:360,y:1250,s:1.5,t,mouth:'flat',eyes:'closed',aL:70,aR:-70,shadow:false,front:CI(0,-170,30+Math.sin(t*10)*6,'url(#sunGlow)')+CI(0,-170,12,'#fff')})}
function coreGlow(t){const k=eO(mp(t,0,1.8));let s=RC(-20,-20,W+40,H+40,'#0b0e22')+GR('translate(360 700)',PA('M-60,-420 Q-150,-380 -170,-200 L-200,180 L-60,180 L-50,420 L50,420 L60,180 L200,180 L170,-200 Q150,-380 60,-420Z','rgba(80,100,160,.5)',{sw:6,sc:'#6a80c0'})+CI(0,-300,70,'rgba(80,100,160,.5)',{sw:6,sc:'#6a80c0'})+CI(0,-100,40+k*140,'url(#sunGlow)')+CI(0,-100,18+k*40,'#fff3b0')+CI(0,-100,30+k*100+Math.sin(t*9)*6,'none',{sw:4,sc:'#ffb04a',op:.6}));
  return s+TX(360,230,64,'CALOR GUARDADO','rgba(255,255,255,.6)')+TX(360,1020,100,Math.round(k*100)+'%','#ffd23a',{sw:8,sc:'#6a3a10'})}
function sunBurst(t){const k=eO(mp(t,0,1.2));let s=RC(-20,-20,W+40,H+40,'#1a1030')+CI(360,700,1200*k,'url(#sunGlow)');
  for(let i=0;i<24;i++){const a=i*Math.PI/12+t*.5;s+=PA(`M360,700 L${f(360+Math.cos(a-.06)*1400)},${f(700+Math.sin(a-.06)*1400)} L${f(360+Math.cos(a+.06)*1400)},${f(700+Math.sin(a+.06)*1400)}Z`,'rgba(255,240,170,'+f(.35*k)+')')}
  return s+CI(360,700,150+k*80,'#fff3b0')+pq({skin:'#2a1a10',hair:'#2a1a10',hs:'spiky',shirt:'#2a1a10',pants:'#2a1a10',shoe:'#2a1a10'},{x:360,y:1260,s:1.7,t,eyes:'closed',aL:120,aR:-120,cheek:false,shadow:false})+sparkDust(t,30,'#fff',9,1,160)}
function monsterClose(t,mood){const k=mood==='roar'?1:0;return RC(-20,-20,W+40,H+40,'url(#gStorm)')+iceMonster({x:360,y:1400,s:2.0,t,mood:'roar'})+(mood==='roar'?`<g opacity="${f(.5+.5*Math.sin(t*30))}">${RC(0,0,W,H,'rgba(255,200,100,.25)')}</g>`:'')+snow(t,40)}
function monsterMelt(t){const k=eIO(mp(t,0,2.0));return citySky(t,0,'dark').replace('','')+RC(-20,-20,W+40,H+40,`rgba(255,200,100,${f(.35*k)})`)+iceMonster({x:360,y:1080,s:1.3,t,mood:'melt',k})+CI(360,700,300*k,'url(#sunGlow)',{op:.6})}
function thaw(t){const k=mp(t,0,2.2);let s=citySky(t,t*40,k>.5?'thaw':'frozen')+RC(-20,-20,W+40,H+40,`rgba(255,230,160,${f(.35*k)})`)+CI(360,300,500*k,'url(#sunGlow)');
  for(let i=0;i<5;i++){const m=crowdMember(40+i),x=mod(i*210-t*60,W+300)-80,y=1070+(i%2)*40;s+=pq(m,{x,y,s:.9,t,mouth:'smile',eyes:'open',bob:1,shadow:true})+iceBlock(x,y+8,160,300,1-k,{drip:1,t})}
  s+=RC(-20,1080,W+40,300,'rgba(120,200,255,'+f(.4*k)+')');
  if(k>.6)for(let i=0;i<5;i++)s+=PA(`M-20,${420+i*16} Q360,${200+i*16} 740,${420+i*16}`,'none',{sw:14,sc:['#ff4a4a','#ffb04a','#ffe84a','#4ad27a','#4a8aff'][i],op:.5*(k-.6)/.4});
  return s+sparkDust(t,20,'#fff3b0',5,1,80)}
function wetHeroes(t){let s=citySky(t,0,'thaw')+RC(-20,1050,W+40,300,'rgba(120,200,255,.35)');const cs=[CH.tuca,CH.guard,CH.baker,CH.mayor,DAD];
  cs.forEach((c,i)=>{const x=90+i*135,y=1080+(i%2)*40;s+=pq(c,{x:x+Math.sin(t*40+i)*5,y,s:.95,t,mouth:'o',eyes:'open',brow:-.6,aL:30,aR:-30,shadow:true})+[0,1,2].map(j=>{const q=mod(t*1.3+j/3+i*.2,1);return EL(x-30+j*30,y-300+q*260,4,7,'#8fd8ff',{op:1-q})}).join('')});
  return s}
function shock(t){return citySky(t,0,'thaw')+RC(-20,-20,W+40,H+40,'rgba(10,20,40,.35)')}
function heroesStare(t){let s=RC(-20,-20,W+40,H+40,'#1c2a4a');const cs=[CH.tuca,CH.guard,CH.baker,CH.mayor,DAD,CH.lia];
  for(let i=0;i<6;i++){const cx=130+(i%2)*460,cy=200+Math.floor(i/2)*370,q=eB(mp(t,i*.07,i*.07+.3));
    s+=`<clipPath id="hs${i}"><rect x="${cx-130}" y="${cy-150}" width="260" height="300" rx="26"/></clipPath>`+RC(cx-130,cy-150,260,300,'#2c3f66',{rx:26,sw:5,sc:'#0a1a30'})+`<g clip-path="url(#hs${i})">${pq(cs[i],{x:cx,y:cy+250,s:1.0*(.6+.4*q),t,mouth:'o',brow:-.4,lx:cx<360?1:-1,ly:0,shadow:false})}</g>`}
  return s+RC(-20,-20,W+40,H+40,'rgba(120,200,255,.12)')+TX(360,640,120,'?','#fff',{sw:10,sc:'#000',op:.8})}
function dadRise(t){const k=eO(mp(t,0,1.2));return citySky(t,0,'thaw')+RC(-20,1060,W+40,300,'rgba(120,200,255,.3)')+capeP(DAD,{x:360,y:1120+(1-k)*120,s:1.6,t,mouth:'o',eyes:'open',brow:-.7,tilt:(1-k)*30,aL:20,aR:-20,shadow:true})}
function dadWeak(t,o={}){return bgG('#3a4a6a','cyanGlow',.35)+capeP(DAD,Object.assign({x:360,y:1130,s:1.9,t,mouth:'sad',brow:-.8,eyes:'open',lx:.3,front:tears(t)},o))}
function shadowSky(t,k=1){let s=RC(-20,-20,W+40,H+40,'url(#gStorm)')+RC(-20,-20,W+40,H+40,'rgba(10,0,30,.3)')+cloudsDay(t,300,10).replace(/#fff/g,'#3a3f6a');
  const e=eO(mp(t,0,1.2))*k;s+=GR(`translate(360 ${f(520+(1-e)*120)}) scale(${f(1.2*e+.2)})`,PA('M-220,420 Q-200,-120 0,-220 Q200,-120 220,420Z','#05040e',{op:.95})+PA('M-120,-60 Q0,-200 120,-60 Q0,-20 -120,-60Z','#000')+[-1,1].map(q=>EL(q*50,-100,24,12,'#ff2e3e')+CI(q*50,-100,56,'url(#redGlow)',{op:.7})).join(''));
  return s+snow(t,30)}
function shadowOrb(t){let s=shadowSky(t+2);s+=GR('translate(360 1000)',CI(0,0,100,'url(#cyanGlow)')+PA('M0,-70 L40,0 L0,70 L-40,0Z','#bff6ff',{sw:5,sc:'#fff'})+PA('M-30,-380 Q-180,-200 -40,-80','none',{sw:14,sc:'#05040e'}));return s}
function eyesDark2(t){let s=RC(-20,-20,W+40,H+40,'#05040e');for(const x of[-1,1])s+=EL(360+x*90,620,60,26,'#ff2e3e')+CI(360+x*90,620,150,'url(#redGlow)',{op:.7})+EL(360+x*90,620,8,22,'#000');return s+(Math.sin(t*14)>.97?RC(0,560,W,120,'#05040e'):'')}
function rankBoard(t,o={}){let s=RC(-20,-20,W+40,H+40,'#1a1f4a')+RC(30,110,660,1060,'#232a66',{rx:30,sw:8,sc:'#4a56b0'})+TX(360,200,64,'RANKING DE PODER','#ffd23a',{sw:8,sc:'#000'});
  const rows=[['SUPER FORÇA','9.800'],['VOO SUPERSÔNICO','9.200'],['CONTROLE DO FOGO','8.700'],['INVISIBILIDADE','7.400'],['RAIO','6.900'],['TELECINESE','5.200'],[o.last||'AQUECEDOR','0,5']];
  rows.forEach((r,i)=>{const q=eB(mp(t,i*.12,i*.12+.3)),y=280+i*125,last=i===6;s+=GR(`translate(${f((1-q)*-500)} 0)`,RC(60,y,600,100,last?'#7a2a3a':'#2f3a88',{rx:20,sw:5,sc:last?'#ff6a78':'#6a7ae0'})+TX(100,y+64,36,String(i+1)+'.','#fff',{an:'start'})+TX(170,y+64,34,r[0],'#fff',{an:'start'})+TX(630,y+64,38,r[1],last?'#ff9aa8':GOLD,{an:'end'}))});
  return s+(o.arrow?TX(360,1230,60,'▲ VOCÊ?','#fff',{op:.6+.4*Math.sin(t*8)}):'')}
function pairs(t){let s=RC(-20,-20,W+40,H+40,'#d8f0ff')+RC(-20,980,W+40,300,'#9ad0a0');
  for(let i=0;i<3;i++){const x=120+i*160,y=1080,m1=crowdMember(80+i*2),m2=crowdMember(81+i*2);s+=pq(m1,{x,y,s:.8,t,mouth:'smile',eyes:'happy',aL:-70,aR:100,shadow:true})+pq(m2,{x:x+80,y,s:.8,t,mouth:'smile',eyes:'happy',aL:70,aR:-100,flip:-1,shadow:true})}
  return s+pq(HERO,{x:600+Math.sin(t*2)*6,y:1100,s:1.0,t,mouth:'sad',brow:-.7,lx:-1,shadow:true})+GR('translate(600 700)',TX(0,0,60,'?','#ff6a78',{sw:6,sc:'#fff'}))}
function laughKids(t){let s=RC(-20,-20,W+40,H+40,'#d8f0ff')+RC(-20,980,W+40,300,'#9ad0a0');
  for(let i=0;i<5;i++){const m=crowdMember(90+i),x=100+i*130,y=1080+(i%2)*30;s+=pq(m,{x,y,s:.85,t,mouth:'grin',eyes:'happy',aL:-130,aR:60,tilt:Math.sin(t*14+i)*8,shadow:true})+TX(x,y-330*.85-20+Math.sin(t*14+i)*8,42,'HA!','#e0303a',{sw:6,sc:'#fff',op:eO(mp(t,i*.08,i*.08+.2))})}
  return s+pq(HERO,{x:360,y:1250,s:1.1,t,mouth:'sad',brow:-.7,shadow:false})}
function coffee(t,o={}){const steam=o.cold?0:1;let s=bgG('#ffe9c8','sunGlow',.6)+RC(-20,980,W+40,300,'#c9a066');
  s+=GR('translate(360 760)',RC(-130,-130,260,230,'#fff',{rx:28,sw:8})+RC(130,-80,80,120,'none',{sw:18,sc:'#fff',x:'rx="40"'})+RC(-110,-120,220,50,'#5a3420',{rx:20})+TX(0,70,44,o.txt||'MORNO','#e0303a',{op:o.txt===''?0:1}));
  for(let i=0;i<3;i++){const q=mod(t*.8+i/3,1);s+=PA(`M${-50+i*50},-140 q-20,-50 0,-90 t0,-90`,'none',{sw:10,sc:'rgba(255,255,255,'+f(.8*(1-q)*steam)+')',tf:`translate(360 ${f(760-q*60)})`})}
  return s+(o.x?GR('translate(360 640)',LN(-200,-200,200,200,RD,26)+LN(200,-200,-200,200,RD,26)):'')}
function handGlow(t){const k=eO(mp(t,0,1.2));return bgG('#1a1030','sunGlow',.3)+GR('translate(360 900)',RC(-120,0,240,400,SK.tan,{rx:90,sw:7})+EL(0,-10,130,60,SK.tan,{sw:7}))+CI(360,760,40+k*110+Math.sin(t*12)*6,'url(#sunGlow)',{op:.5+.4*k})+CI(360,760,10+k*14,'#fff')+sparkDust(t,16,'#fff3b0',4,1,60)}
function dadPoster(t){let s=citySky(t,0)+GR('translate(360 620)',RC(-290,-480,580,900,'#2f5ad8',{rx:24,sw:10,sc:'#fff'})+TX(0,-390,72,'HERÓI Nº 1',GOLD,{sw:8,sc:'#000'}))+capeP(DAD,{x:360,y:1000,s:1.5,t,aL:160,aR:-50,mouth:'grin',brow:.5,shadow:false});
  for(let i=0;i<6;i++)s+=TX(70+i*110,1180+Math.sin(t*8+i)*8,50,'★',GOLD,{sw:4,sc:'#fff'});return s}
function reporter(t){return citySky(t,0)+pq(CH.baker,{x:150,y:1120,s:1.3,t,mouth:'open',aL:140,aR:-30,shadow:true,front:RC(70,-310,26,60,'#333',{rx:8,sw:4})})+capeP(DAD,{x:540,y:1120,s:1.4,t,mouth:'grin',brow:.4,shadow:true})+TX(360,330,58,'E O SEU FILHO?','#fff',{sw:10,sc:'#e0303a',tf:`rotate(-4 360 330)`,op:eO(mp(t,.3,.6))})+GR('translate(540 620)',CI(0,0,0,'none'))}
