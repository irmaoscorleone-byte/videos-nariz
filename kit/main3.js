const SHOTS=SH;SHOTS.forEach((s,i)=>{s.start=s.t0;s.end=i<SHOTS.length-1?SHOTS[i+1].t0:TOTAL;s.dur=s.end-s.start});
// captions
const CHK=[];(function(){const Wd=ALIGN.words;let i=0;while(i<Wd.length){const p=Wd[i].p;let j=i;while(j<Wd.length&&Wd[j].p===p)j++;const n=j-i,g=Math.ceil(n/3),base=Math.floor(n/g);let rem=n-base*g,k=i;
  for(let a=0;a<g;a++){const sz=base+(a<rem?1:0);CHK.push({a:Wd[k].t0,b:Wd[k+sz-1].t1,ws:Wd.slice(k,k+sz)});k+=sz}i=j}
  CHK.forEach((c,q)=>{const nx=CHK[q+1];c.end=nx&&nx.a-c.b<.45?nx.a:c.b+.25})})();
window.TL={TOTAL,FX};
const svg=document.getElementById('s');
svg.innerHTML=`<defs>
${linGrad('gSky',[[0,'#4fb8ff'],[1,'#d8f4ff']])}${linGrad('gStorm',[[0,'#0c0f26'],[1,'#3a3f6a']])}${linGrad('gFrost',[[0,'#8fd8f8'],[1,'#e8f8ff']])}${linGrad('gDusk',[[0,'#ff8f6e'],[.55,'#ffcf8a'],[1,'#fdeccb']])}${linGrad('gNight2',[[0,'#04051a'],[.6,'#141844'],[1,'#2a2766']])}<radialGradient id="cyanGlow"><stop offset="0" stop-color="#4ad2ff" stop-opacity=".5"/><stop offset="1" stop-color="#4ad2ff" stop-opacity="0"/></radialGradient><radialGradient id="lensDark" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>${linGrad('gDay',[[0,'#d4dde2'],[1,'#f1ede0']])}
<radialGradient id="moonGlow"><stop offset="0" stop-color="#cfd8ff" stop-opacity=".5"/><stop offset="1" stop-color="#cfd8ff" stop-opacity="0"/></radialGradient>
<radialGradient id="redGlow"><stop offset="0" stop-color="#ff2e3e" stop-opacity=".65"/><stop offset="1" stop-color="#ff2e3e" stop-opacity="0"/></radialGradient>
<radialGradient id="amberGlow"><stop offset="0" stop-color="#ffb04a" stop-opacity=".6"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient>
<radialGradient id="sunGlow"><stop offset="0" stop-color="#fff3b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#ffe27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient>
<radialGradient id="spot2" cx=".5" cy=".55" r=".55"><stop offset=".2" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".78"/></radialGradient>
<filter id="grn" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="7"/><feColorMatrix type="matrix" values="0 0 0 0 .55  0 0 0 0 .5  0 0 0 0 .45  0 0 0 -1.6 1.15"/></filter><radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs><g id="shot"></g><g id="cap"></g>`;
const gShot=document.getElementById('shot'),gCap=document.getElementById('cap');
function caption(T){
  const c=CHK.find(c=>T>=c.a-.03&&T<c.end);if(!c)return'';
  const lt=Math.max(0,T-c.a),txt=c.ws.map(w=>w.w),n=txt.join(' ').length,size=Math.min(50,Math.floor(660/(n*.6)));
  const fd=clamp(lt/.14),ty=(1-eO(fd))*14;
  const parts=c.ws.map((w,i)=>{const nx=c.ws[i+1],act=T>=w.t0&&(!nx||T<nx.t0);return `<tspan fill="${act?'#ffd23a':'#fff'}">${txt[i]}${i<txt.length-1?' ':''}</tspan>`}).join('');
  return `<g opacity="${f(fd)}" transform="translate(0,${f(ty)})"><text x="360" y="1086" font-family="Poppins" font-weight="700" font-size="${size}" text-anchor="middle" stroke="#2a3154" stroke-width="${Math.round(size*.26)}" stroke-linejoin="round" paint-order="stroke" fill="#fff">${parts}</text></g>`}
window.draw=function(T){
  window.CUR_T=T;
  T=Math.min(T,TOTAL-1e-3);
  const sh=SHOTS.find(s=>T>=s.start&&T<s.end)||SHOTS[SHOTS.length-1],t=T-sh.start,d=sh.dur,u=t/d;
  const inner=sh.draw({t,u,d,T});
  let z=sh.z?lerp(sh.z[0],sh.z[1],eIO(u)):1,cx=sh.cx?lerp(sh.cx[0],sh.cx[1],eIO(u)):0,cy=sh.cy?lerp(sh.cy[0],sh.cy[1],eIO(u)):0;
  if(!sh.nopunch)z*=1+.06*(1-eO(t/.2));
  if(sh.pulse){const ph=T*sh.pulse/60;z*=1+.03*Math.pow(Math.max(0,Math.sin(ph*Math.PI*2)),10)}
  let sk=sh.shake?sh.shake*.45:0,inv=false,fl='',gl=0,gry=false;
  for(const e of FX){const q=T-e.t;if(q<0||q>e.dur)continue;
    if(e.type==='shake')sk+=e.a*(1-q/e.dur);
    if(e.type==='invert')inv=true;if(e.type==='gray')gry=true;if(e.type==='glitch')gl=1-q/e.dur;
    if(e.type==='flash')fl+=`<rect width="${W}" height="${H}" fill="${e.c}" opacity="${f(.8*(1-q/e.dur))}"/>`}
  const jx=sk?Math.sin(T*97)*sk:0,jy=sk?Math.cos(T*83)*sk:0;
  let b=0;if(t<.07&&sh.start>0&&!sh.nopunch)b=6*(1-t/.07);
  gShot.setAttribute('transform',`translate(${f(360+cx+jx)},${f(640+cy+jy)}) scale(${f(z)}) translate(-360,-640)`);
  gShot.setAttribute('style',(gry?'filter:grayscale(1) contrast(1.2)':inv?'filter:invert(1)':b>.4?`filter:blur(${f(b)}px)`:'filter:saturate(.8) contrast(1.04) sepia(.1)'));
  let strips='';if(gl>0){const gr2=RND(Math.floor(T*30)*7+3);for(let i=0;i<5;i++){const y=gr2()*H,h=30+gr2()*120,dx=(gr2()-.5)*120*gl;strips+=`<clipPath id="gs${i}"><rect x="-50" y="${f(y)}" width="${W+100}" height="${f(h)}"/></clipPath><g clip-path="url(#gs${i})" transform="translate(${f(dx)} 0)">${inner}</g>`}strips+=`<g opacity=".35" style="mix-blend-mode:screen" transform="translate(${f(8*gl)} 0)">${inner}</g>`}
  gShot.innerHTML=inner+strips+`<rect x="-30" y="-30" width="${W+60}" height="${H+60}" fill="url(#vig)"/>`;
  // grain + fades
  let grain=`<rect width="${W}" height="${H}" filter="url(#grn)" opacity=".30" style="mix-blend-mode:multiply"/>`;
  let dip='';if(T<.25)dip=`<rect width="${W}" height="${H}" fill="#000" opacity="${f(1-T/.25)}"/>`;if(T>TOTAL-.5)dip=`<rect width="${W}" height="${H}" fill="#000" opacity="${f((T-(TOTAL-.5))/.5)}"/>`;
  gCap.innerHTML=grain+fl+(T<73.2?caption(T):'')+dip;
};
