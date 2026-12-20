// ---------- backgrounds & props ----------
function sunburst(t,c1,c2,cx=360,cy=560,n=18){
  let s=RC(-50,-50,W+100,H+100,c1);const rot=t*5*Math.PI/180;
  for(let i=0;i<n;i++){const a0=rot+i*2*Math.PI/n,a1=a0+Math.PI/n,R=1800;
    s+=PA(`M${cx},${cy} L${f(cx+Math.cos(a0)*R)},${f(cy+Math.sin(a0)*R)} L${f(cx+Math.cos(a1)*R)},${f(cy+Math.sin(a1)*R)}Z`,c2,{op:.5})}
  return s}
function linGrad(id,stops,x1=0,y1=0,x2=0,y2=1){return `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`}
const PASTEL=['#f7b7c0','#ffd9a0','#b9e0c8','#b8d4f2','#e4c4f0','#fff0a8'];
const ROOF=['#d9575f','#c9744a','#7a6aa8','#5a8ab0'];

function houses(camx,par,baseY,scale,seed,dark){
  let s='';const r=RND(seed),per=1500;const list=[];let x=0;
  while(x<per){const w=(210+r()*110)*scale,h=(260+r()*140)*scale;list.push({x,w,h,c:PASTEL[Math.floor(r()*6)],rc:ROOF[Math.floor(r()*4)],door:r()>.4});x+=w+30*scale}
  const total=x;
  for(const hs of list)for(let k=-1;k<=1;k++){
    const hx=hs.x+k*total-camx*par;const px=mod(hx+300,total+0)-300;
    if(px>W+200||px+hs.w<-200)continue;
    const y=baseY-hs.h;
    s+=PA(`M${f(px-14)},${f(y)} L${f(px+hs.w/2)},${f(y-hs.h*.42)} L${f(px+hs.w+14)},${f(y)}Z`,hs.rc,{sw:5});
    s+=RC(px,y,hs.w,hs.h,hs.c,{sw:5});
    const cols=hs.w>260?3:2;
    for(let c=0;c<cols;c++){const wx=px+hs.w*(c+.5)/cols-24;
      s+=RC(wx,y+34*scale,48*scale+4,70*scale,'#fdf6e4',{rx:20,sw:4})+RC(wx+(24*scale+2),y+34*scale,0,0,'none')+LN(wx+24*scale+2,y+34*scale,wx+24*scale+2,y+104*scale,OUT,3)}
    if(hs.door)s+=RC(px+hs.w/2-26*scale,baseY-92*scale,52*scale,92*scale,'#a46a52',{rx:22,sw:4});
  }
  return s}
function trees(camx,par,baseY,scale,seed){
  let s='';const r=RND(seed),per=1100;
  for(let i=0;i<4;i++){const x0=r()*per;for(let k=-1;k<=1;k++){const px=mod(x0-camx*par+per*k+200,per+400)-200;
    if(px>W+150||px<-150)continue;
    s+=RC(px-9*scale,baseY-120*scale,18*scale,120*scale,'#9a6a52',{sw:4});
    s+=CI(px,baseY-180*scale,52*scale,'#78c47e',{sw:5})+CI(px-30*scale,baseY-140*scale,38*scale,'#8ad08a',{sw:5})+CI(px+30*scale,baseY-146*scale,38*scale,'#6bb872',{sw:5})}}
  return s}
function ground(camx,y0,c1,c2,t=0){
  let s=RC(-20,y0,W+40,H-y0+20,c1);
  for(let i=0;i<7;i++){const yy=y0+40+i*i*8+i*30;if(yy>H+20)break;
    let d=`M-20,${yy}`;for(let x=-20;x<=W+40;x+=30)d+=` L${x},${f(yy+Math.sin((x+camx*(1+i*.15))/50+i)*7)}`;
    s+=PA(d,'none',{sw:4,sc:c2,op:.55})}
  return s}
function lamp(x,baseY,s=1,on=false,t=0){
  let r=RC(x-7*s,baseY-330*s,14*s,330*s,'#6a5a78',{sw:4})+PA(`M${x},${baseY-330*s} Q${x},${baseY-372*s} ${x+34*s},${baseY-366*s}`,'none',{sw:9*s,sc:'#6a5a78'});
  r+=EL(x+38*s,baseY-358*s,26*s,12*s,on?'#fff3b0':'#d8d0e0',{sw:4});
  return r}
function sign(x,y,s,t,txt1='PROIBIDO',txt2='OLHAR PRO CÉU',flipU=0,c1='#e0414f'){
  // post + board; flipU 0..1 swaps to new sign
  const sx=Math.cos(flipU*Math.PI),show2=flipU>.5;
  const t1=show2?'OLHE':txt1,t2=show2?'PRO CÉU':txt2,col=show2?'#3aa56a':c1;
  const board=RC(-150,-110,300,200,'#fff7e6',{rx:26,sw:7})+RC(-134,-94,268,168,'none',{rx:18,sw:5,sc:col})+
    TX(0,-30,50,t1,col)+TX(0,20,34,t2,'#3b2d42')+
    (show2?PA(starPath(0,-74,18,8),'#ffd447',{sw:4}):
      (CI(0,-74,0,'none')+PA('M-26,-74 Q0,-96 26,-74 Q0,-52 -26,-74Z','#fff',{sw:4})+CI(0,-74,8,'#3b2d42')+LN(-30,-92,30,-56,col,7)));
  return GR(`translate(${x},${y}) scale(${s})`,RC(-10,80,20,340,'#8a6a58',{sw:5})+GR(`scale(${f(Math.max(.02,Math.abs(sx)))},1)`,board))}
function rain(t,n=150,op=.5){
  let s='';const r=RND(7);
  for(let i=0;i<n;i++){const x=r()*(W+200)-100,sp=1100+r()*500,y=mod(r()*H*1.3+t*sp,H*1.3)-100;
    s+=LN(x-y*.12,y,x-y*.12-9,y+34,'rgba(210,225,255,.55)',2.5)}
  return GR('translate(0,0)',s,{op})}
function vignette(){return `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#vig)"/>`}

// night sky with stars. starFn(i,star)->{a,r,face}
function starfield(t,o={}){
  const N=o.n||110,r=RND(o.seed||21);let s='';
  const stars=[];for(let i=0;i<N;i++)stars.push({x:r()*W,y:r()*H*(o.h||.85),r:2+r()*5,ph:r()*6});
  for(const [i,st] of stars.entries()){
    const m=o.fn?o.fn(i,st,t):{a:.5+.4*Math.sin(t*2+st.ph),k:1};
    if(m.a<=0.02)continue;
    s+=sparkle(st.x,st.y,st.r*(m.k||1)*2.4,'#fff7c8',t*10+st.ph,{op:clamp(m.a)})}
  return s}
function skyGrad(id,a,b,c){return linGrad(id,[[0,a],[.55,b],[1,c]])}
function skyRect(id,y=0,h=H){return RC(-20,y,W+40,h,`url(#${id})`)}
function skyline(y0,t,lit=.7,col='#1a1638',par=0,seed=5){
  const r=RND(seed);let s='',x=-20;
  while(x<W+40){const w=60+r()*70,h=80+r()*200;s+=RC(x,y0-h,w,h+400,col);
    for(let wy=y0-h+16;wy<y0-6;wy+=26)for(let wx=x+10;wx<x+w-14;wx+=22)if(r()<lit)s+=RC(wx,wy,10,14,'#ffd980',{op:.85});
    x+=w+r()*10}
  return s}
function magnifier(x,y,s,t,inner,rot=-18){
  const sw=Math.sin(t*2.2)*5;
  return GR(`translate(${x},${y}) rotate(${rot+sw}) scale(${s})`,
    RC(-24,140,48,200,'#d8d0c0',{rx:22,sw:6})+RC(-22,150,44,16,'#f2b632',{sw:5})+
    CI(0,0,160,'#f2b632',{sw:7})+CI(0,0,138,'#1d2447',{sw:6})+inner+
    PA('M-110,-70 Q-70,-120 -10,-128','none',{sw:12,sc:'rgba(255,255,255,.28)'}))}
function bigEye(t,openK,iris='#7a4a2a',stars=0){
  const o=clamp(openK);const ex=360,ey=640,w=330,h=170*o;
  let s=PA(`M${ex-w},${ey} Q${ex},${ey-h*2.0} ${ex+w},${ey} Q${ex},${ey+h*1.6} ${ex-w},${ey}Z`,'#fff',{sw:7});
  const clip=`<clipPath id="eyeclip"><path d="M${ex-w},${ey} Q${ex},${ey-h*2.0} ${ex+w},${ey} Q${ex},${ey+h*1.6} ${ex-w},${ey}Z"/></clipPath>`;
  let inner=CI(ex,ey,142,iris,{sw:6})+CI(ex,ey,100,'rgba(0,0,0,.18)')+CI(ex,ey,58+stars*14,'#1d1a2b');
  for(let i=0;i<24;i++){const a=i*Math.PI/12;inner+=LN(ex+Math.cos(a)*62,ey+Math.sin(a)*62,ex+Math.cos(a)*136,ey+Math.sin(a)*136,'rgba(255,255,255,.12)',3)}
  inner+=CI(ex+44,ey-48,26,'#fff')+CI(ex-40,ey+38,11,'#fff');
  for(let i=0;i<stars*7;i++){const rr=RND(i+3);inner+=sparkle(ex-60+rr()*120,ey-50+rr()*100,6+rr()*9,'#fff2b0',t*8+i)}
  s+=clip+`<g clip-path="url(#eyeclip)">${inner}</g>`;
  s+=PA(`M${ex-w-14},${ey+6} Q${ex},${ey-h*2.0-10} ${ex+w+14},${ey+6}`,'none',{sw:16});
  return s}
function ladder(scroll,x0=190,x1=530){
  let s=RC(x0,-40,26,H+80,'#9a6a52',{sw:5})+RC(x1,-40,26,H+80,'#9a6a52',{sw:5});
  for(let y=-200;y<H+200;y+=120){const yy=mod(y+scroll,H+240)-120;s+=RC(x0+20,yy,x1-x0-14,22,'#b98466',{rx:10,sw:5})}
  return s}
function paper(x,y,w,h,rot,inner,s=1){return GR(`translate(${x},${y}) rotate(${rot}) scale(${s})`,RC(-w/2-14,-h/2-14,w+28,h+28,'#d6455a',{rx:26,sw:6})+RC(-w/2,-h/2,w,h,'#fff4dc',{rx:18,sw:4})+inner)}
function cloud(x,y,s,fill='#fff'){return GR(`translate(${x},${y}) scale(${s})`,CI(-50,10,40,fill,{sw:5})+CI(0,-10,56,fill,{sw:5})+CI(55,10,42,fill,{sw:5})+RC(-72,8,150,44,fill,{rx:22})+EL(0,50,92,6,'rgba(0,0,0,0)'))}
function prohibit(x,y,r,s=1){return GR(`translate(${x},${y}) scale(${s})`,CI(0,0,r,'none',{sw:30,sc:'#e0414f'})+LN(-r*.72,-r*.72,r*.72,r*.72,'#e0414f',30))}
function starChar(cx,cy,R,a,wake,t,o={}){ // star with face; wake 0 sleepy/dim .. 1 bright
  const col=wake>.5?'#ffe066':'#9d93c9';
  let s='';
  if(wake>.4)s+=CI(cx,cy,R*(2.2+.2*Math.sin(t*5)),'url(#glow)',{op:wake});
  s+=PA(starPath(cx,cy,R,R*.5,5,-Math.PI/2+(o.rot||0)),col,{sw:5,op:a});
  const ey=cy+R*.05,dx=R*.26;
  if(wake<.5){for(const sx of[-1,1])s+=PA(`M${cx+sx*dx-9},${ey} Q${cx+sx*dx},${ey+8} ${cx+sx*dx+9},${ey}`,'none',{sw:4,op:a});s+=EL(cx,ey+R*.3,5,3,'#6a5a98',{op:a})}
  else{for(const sx of[-1,1]){s+=EL(cx+sx*dx,ey,8,10,'#fff',{sw:3})+CI(cx+sx*dx,ey+1,4.5,'#1d1a2b')}
    s+=PA(`M${cx-10},${ey+R*.28} Q${cx},${ey+R*.46} ${cx+10},${ey+R*.28}`,'none',{sw:4})}
  return s}
function dots(t,n,col,seed=1,speed=.3,spread=1){let s='';const r=RND(seed);for(let i=0;i<n;i++){const x=r()*W,y=mod(r()*H-t*speed*60*(.4+r()),H),rr=1.5+r()*3;s+=CI(x,y,rr,col,{op:.4+.4*Math.sin(t*2+i)})}return s}
