// ---------- helpers ----------
const W=720,H=1280,OUT='#2a3154';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const lerp=(a,b,t)=>a+(b-a)*t;
const mp=(t,a,b)=>clamp((t-a)/(b-a));
const eIO=t=>{t=clamp(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
const eO=t=>{t=clamp(t);return 1-Math.pow(1-t,3)};
const eI=t=>{t=clamp(t);return t*t*t};
const eB=t=>{t=clamp(t);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)};
const pop=(t,d=.4)=>t<=0?0:eB(t/d);
const RND=seed=>{let s=Math.floor(seed)%2147483647;if(s<=0)s+=2147483646;return()=>(s=s*16807%2147483647)/2147483647};
const f=n=>Math.round(n*100)/100;
const mod=(a,b)=>((a%b)+b)%b;
const at=o=>{let s='';
  if(o.sw)s+=` stroke="${o.sc||OUT}" stroke-width="${o.sw}" stroke-linejoin="round" stroke-linecap="round"`;
  if(o.op!=null)s+=` opacity="${f(o.op)}"`;
  if(o.tf)s+=` transform="${o.tf}"`;
  if(o.x)s+=' '+o.x;
  return s};
const RC=(x,y,w,h,fill,o={})=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"${o.rx!=null?` rx="${o.rx}"`:''} fill="${fill}"${at(o)}/>`;
const CI=(x,y,r,fill,o={})=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(Math.max(0,r))}" fill="${fill}"${at(o)}/>`;
const EL=(x,y,rx,ry,fill,o={})=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(Math.max(0,rx))}" ry="${f(Math.max(0,ry))}" fill="${fill}"${at(o)}/>`;
const PA=(d,fill,o={})=>`<path d="${d}" fill="${fill}"${at(o)}/>`;
const LN=(x1,y1,x2,y2,sc,sw,o={})=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${sc}" stroke-width="${sw}" stroke-linecap="round"${o.op!=null?` opacity="${f(o.op)}"`:''}/>`;
const GR=(tf,inner,o={})=>`<g transform="${tf}"${o.op!=null?` opacity="${f(o.op)}"`:''}${o.x?' '+o.x:''}>${inner}</g>`;
const TX=(x,y,size,str,fill,o={})=>(window.NOTITLE&&o.sw>=9&&size>=44)?'':`<text x="${f(x)}" y="${f(y)}" font-family="Poppins" font-weight="700" font-size="${size}" text-anchor="${o.an||'middle'}" fill="${fill}"${o.sw?` stroke="${o.sc||OUT}" stroke-width="${o.sw}" paint-order="stroke" stroke-linejoin="round"`:''}${o.op!=null?` opacity="${o.op}"`:''}${o.tf?` transform="${o.tf}"`:''}>${str}</text>`;
const starPath=(cx,cy,R,r,n=5,rot=-Math.PI/2)=>{let d='';for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n,rr=i%2?r:R;d+=(i?'L':'M')+f(cx+Math.cos(a)*rr)+','+f(cy+Math.sin(a)*rr)}return d+'Z'};
const sparkle=(cx,cy,r,fill='#fff',rot=0,o={})=>PA(starPath(cx,cy,r,r*.2,4,rot-Math.PI/2),fill,o);
const ring=(x,y,r,t,col='#ffe27a')=>CI(x,y,r*(1+.04*Math.sin(t*6)),'none',{sw:9,sc:col,op:.95})+CI(x,y,r*(1+.04*Math.sin(t*6))+12,'none',{sw:3,sc:col,op:.5});

// ---------- people ----------
const SK={light:'#f3c4a0',tan:'#e2a77c',brown:'#b9784f',dark:'#8a5238'};
const CH={
  lia:{skin:SK.brown,hair:'#2a1d2e',hs:'twin',shirt:'#ff7f6e',pants:'#3d5a9e',shoe:'#ffd447',irisC:'#7a4a2a'},
  mayor:{skin:SK.light,hair:'#e9e6ef',hs:'tufts',shirt:'#6b4f9e',pants:'#3f3a55',shoe:'#4a3a5a',mus:'#cfcbd8',gl:true,irisC:'#5a7fa5'},
  baker:{skin:SK.tan,hair:'#6a3d2a',hs:'bun',hat:'chef',shirt:'#fff7ea',pants:'#8a6fb0',shoe:'#e8808e'},
  guard:{skin:SK.dark,hair:'#2a1d2e',hs:'bald',hat:'guard',shirt:'#4a6bb0',pants:'#2f3f6b',shoe:'#2a2a3a',mus:'#2a1d2e'},
  tuca:{skin:SK.light,hair:'#c8602a',hs:'spiky',shirt:'#7fcf8a',pants:'#e0b86a',shoe:'#e8808e'}
};
const CROWD_SHIRT=['#ff7f6e','#ffd447','#7fcf8a','#55b3bf','#c08be0','#f59ac0','#6fa0e8','#f2a65a'];
const CROWD_PANTS=['#3d5a9e','#d8c28c','#8a6fb0','#5a7a6a','#9a6a5a'];
const CROWD_HAIR=['#2a1d2e','#5b3b2e','#c8602a','#e8c25a','#3a2a22','#7a5a4a'];
function crowdMember(i){const r=RND(i*977+13);const pick=a=>a[Math.floor(r()*a.length)];
  return{skin:pick([SK.light,SK.tan,SK.brown,SK.dark]),hair:pick(CROWD_HAIR),hs:pick(['spiky','bun','curly','spiky','twin']),shirt:pick(CROWD_SHIRT),pants:pick(CROWD_PANTS),shoe:pick(['#e8808e','#4a3a5a','#ffd447']),seed:r()*10}}

function hairParts(P){
  const h=P.hair,k={sw:5};
  const cap='M-65,-4 C-70,-62 -30,-76 0,-76 C30,-76 70,-62 65,-4 C50,-30 22,-40 0,-38 C-22,-40 -50,-30 -65,-4Z';
  switch(P.hs){
    case 'spiky':return{deco:PA('M-18,-70 L-8,-106 L6,-72Z',h,k)+PA('M0,-72 L18,-112 L28,-66Z',h,k)+PA('M-36,-62 L-38,-94 L-16,-68Z',h,k),cap:PA(cap,h,k)};
    case 'twin':return{deco:CI(-50,-64,27,h,k)+CI(50,-64,27,h,k)+PA(starPath(-50,-64,10,4.5),'#ffd447',{sw:3})+PA(starPath(50,-64,10,4.5),'#ffd447',{sw:3}),cap:PA(cap,h,k)};
    case 'bun':return{deco:CI(0,-90,25,h,k),cap:PA(cap,h,k)};
    case 'curly':{let s='';for(let i=-3;i<=3;i++)s+=CI(i*21,-60+Math.abs(i)*7,24,h,k);return{deco:s,cap:''}}
    case 'tufts':return{deco:'',cap:CI(-62,-8,22,h,k)+CI(62,-8,22,h,k)+PA('M-10,-64 Q0,-84 10,-64',h,{sw:4,x:'fill="none"'})};
    default:return{deco:'',cap:''};
  }
}
function hatPart(P){
  if(P.hat==='beanie')return PA('M-62,-58 a62,58 0 0 1 124,0Z','#2a6ac0',{sw:6})+RC(-68,-64,136,26,'#1a4a98',{rx:8,sw:5})+CI(0,-124,17,'#f4f4f4',{sw:5})+LN(-30,-70,-34,-110,'rgba(255,255,255,.25)',5)+LN(10,-72,12,-112,'rgba(255,255,255,.25)',5);
  if(P.hat==='chef')return CI(-34,-76,28,'#fff',{sw:5})+CI(34,-76,28,'#fff',{sw:5})+CI(0,-92,32,'#fff',{sw:5})+RC(-54,-60,108,26,'#fff',{rx:6,sw:5});
  if(P.hat==='guard')return EL(0,-38,76,11,'#222b50',{sw:5})+PA('M-62,-38 C-62,-92 62,-92 62,-38Z','#2f3f6b',{sw:5})+PA(starPath(0,-62,12,5),'#ffd447',{sw:3});
  return'';
}
function mouthSVG(m){
  const k={sw:5,x:'fill="none"'};
  switch(m){
    case 'open':return PA('M-21,22 Q0,62 21,22 Z','#8c2f3e',{sw:5})+EL(0,42,10,6,'#e9707f');
    case 'grin':return PA('M-25,20 Q0,58 25,20 Z','#fff',{sw:5})+PA('M-22,31 Q0,42 22,31',  'none',{sw:3});
    case 'sad':return PA('M-14,38 Q0,26 14,38',  'none',{sw:5});
    case 'o':return EL(0,34,8,11,'#7a2d3a',{sw:5});
    case 'flat':return PA('M-12,32 L12,32','none',{sw:5});
    case 'grit':return RC(-22,22,44,20,'#fff',{rx:6,sw:5})+LN(-11,22,-11,42,OUT,3)+LN(0,22,0,42,OUT,3)+LN(11,22,11,42,OUT,3);
    case 'smirk':return PA('M-16,30 Q4,40 20,22','none',{sw:5});
    case 'worry':return PA('M-15,34 Q-7,27 0,34 T15,34','none',{sw:5});
    default:return PA('M-17,26 Q0,42 17,26','none',{sw:5});
  }
}
function person(o){
  const P=Object.assign({x:0,y:0,s:1,skin:SK.tan,hair:'#5b3b2e',hs:'spiky',shirt:'#55b3bf',pants:'#d8c28c',shoe:'#e8808e',tilt:0,lx:0,ly:0,mouth:'smile',brow:0,aL:8,aR:-8,walk:null,t:0,flip:1,back:false,eyes:'open',bob:1,seed:0,mus:null,gl:false,hat:null,talk:false,irisC:'#5a7fc5',shadow:true,front:'',legs:true,lift:0,cheek:true},o);
  const t=P.t;let vv=0;
  if(P.talk&&typeof VOICE!=='undefined'){const fi=Math.floor((window.CUR_T||0)*30);vv=VOICE[fi]||0;P.mouth=vv>.55?'open':vv>.22?'o':(P.mouth==='open'||P.mouth==='o'?'smile':P.mouth);P.aR+=Math.sin(t*6)*14*Math.min(1,vv);P.aL+=Math.sin(t*5+1)*10*Math.min(1,vv)}
  let bob=Math.sin(t*3.1+P.seed)*3*P.bob,lL=0,lR=0,aLs=P.aL,aRs=P.aR;
  if(P.walk!==null){const sn=Math.sin(P.walk);lL=sn*24;lR=-lL;aLs=P.aL+sn*26;aRs=P.aR-sn*26;bob=-Math.abs(sn)*9}
  const blink=P.eyes==='closed'||P.eyes==='happy'?false:((t+P.seed*1.7)%3.6)<0.11;
  const leg=(sx,a)=>GR(`translate(${sx*22},-124) rotate(${f(a)})`,RC(-13,0,26,118,P.pants,{rx:13,sw:5})+EL(sx*3+5,114,25,12,P.shoe,{sw:5}));
  const arm=(sx,a)=>GR(`translate(${sx*54},-228) rotate(${f(a)})`,RC(-13,-6,26,102,P.shirt,{rx:13,sw:5})+CI(0,98,13,P.skin,{sw:5})+PA('M-5,8 L-5,58','none',{sw:5,sc:'rgba(255,255,255,.4)'}));
  const torso=RC(-48,-252,96,138,P.shirt,{rx:42,sw:5})+PA('M-33,-226 Q-37,-190 -33,-160','none',{sw:7,sc:'rgba(255,255,255,.38)'});
  const hp=hairParts(P);
  let faceInner='';
  if(!P.back){
    const fx=P.lx*5,fy=P.ly*7;let face='';
    for(const sx of[-1,1]){
      const ex=sx*27;
      if(blink||P.eyes==='closed')face+=PA(`M${ex-14},-2 Q${ex},8 ${ex+14},-2`,'none',{sw:5});
      else if(P.eyes==='happy')face+=PA(`M${ex-14},2 Q${ex},-16 ${ex+14},2`,'none',{sw:5});
      else{const ix=ex+P.lx*5,iy=-2+P.ly*7;
        face+=EL(ex,-2,20,23,'#fff',{sw:4.5})+CI(ix,iy,13.5,P.irisC,{sw:2,sc:'#1d2440'})+CI(ix,iy,7,'#141a30')+CI(ix+5,iy-5,4.6,'#fff')+CI(ix-4,iy+5,2.2,'#fff',{op:.8});}
      const bi=-37+P.brow*7,bo=-37-P.brow*3,ix2=ex-sx*15,ox=ex+sx*16;
      face+=PA(`M${ix2},${bi} L${ox},${bo}`,'none',{sw:7});
    }
    if(P.cheek)face+=EL(-42,16,10,7,'#ff7a8a',{op:.4})+EL(42,16,10,7,'#ff7a8a',{op:.4});
    if(P.gl)face+=CI(-25,-2,22,'none',{sw:4})+CI(25,-2,22,'none',{sw:4})+LN(-3,-2,3,-2,OUT,4);
    if(P.mus)face+=PA('M-24,22 Q-12,8 0,20 Q12,8 24,22 Q12,30 0,24 Q-12,30 -24,22Z',P.mus,{sw:4});
    face+=GR(`translate(0,${P.mus?6:0})`,mouthSVG(P.mouth));
    faceInner=GR(`translate(${f(fx)},${f(fy)})`,face);
  }
  const pony=P.hs==='pony'?PA('M50,-40 C100,-62 124,2 96,54 C84,22 70,2 50,-6Z',P.hair,{sw:5}):'';
  const head=GR(`translate(0,${f(-300+bob-P.lift*0)}) rotate(${f(P.tilt)} 0 62)`,
    pony+EL(-63,6,13,15,P.skin,{sw:5})+EL(63,6,13,15,P.skin,{sw:5})+
    (P.back?CI(0,0,66,P.hair,{sw:6}):CI(0,0,64,P.skin,{sw:6}))+
    hp.deco+(P.back?'':hp.cap)+(P.hat?hatPart(P):'')+faceInner);
  const body=(P.legs?leg(-1,lL)+leg(1,lR):'')+torso+arm(-1,aLs)+arm(1,aRs)+head+P.front;
  return GR(`translate(${f(P.x)},${f(P.y-P.lift)}) scale(${f(P.s*P.flip)},${f(P.s)})`,(P.shadow?EL(0,6,62,13,'rgba(0,0,0,.16)'):'')+body);
}
// bust only (for close-ups): same as person but drawn larger/cropped by caller

// ---------- bird (Pipo) ----------
function bird(o){
  const B=Object.assign({x:0,y:0,s:1,t:0,walk:null,fly:null,flip:1,down:0,sad:false},o);
  const w=B.walk!==null?Math.sin(B.walk):0,fl=B.fly!==null?Math.sin(B.fly):0;
  const hy=B.down*10+(B.walk!==null?Math.abs(w)*-3:0),hx=B.walk!==null?w*4:0;
  const wing=B.fly!==null?-40+fl*55:Math.sin(B.t*2)*4;
  let legs='';
  if(B.fly===null)legs=LN(-4,-8,-4+w*9,4,'#ff9a3c',5)+LN(8,-8,8-w*9,4,'#ff9a3c',5);
  else legs=LN(-4,-8,-12,2,'#ff9a3c',4)+LN(8,-8,0,2,'#ff9a3c',4);
  const body=PA('M-30,-30 L-60,-44 L-52,-24 L-62,-14 L-28,-14Z','#7f98b3',{sw:4})+
    EL(0,-28,34,26,'#9fb4c9',{sw:5})+EL(8,-20,22,15,'#e3ecf4')+
    GR(`translate(-6,-34) rotate(${f(wing)})`,PA('M0,0 Q-40,-8 -50,14 Q-20,22 8,12Z','#7f98b3',{sw:4}))+
    GR(`translate(${f(hx)},${f(hy)})`,CI(22,-54,17,'#9fb4c9',{sw:5})+CI(29,-57,5.5,'#fff')+CI(30.5,-57,2.8,'#1d1a2b')+PA('M36,-52 L56,-46 L36,-42Z','#ffbf3c',{sw:4})+(B.sad?'':EL(14,-48,5,3,'#ff7a8a',{op:.5})));
  return GR(`translate(${f(B.x)},${f(B.y)}) scale(${f(B.s*B.flip)},${f(B.s)})`,(B.fly===null?EL(0,6,40,8,'rgba(0,0,0,.14)'):'')+legs+body);
}
