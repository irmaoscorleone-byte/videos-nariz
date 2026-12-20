// ===== O Assalto Perfeito =====
const LEOP={skin:SK.tan,hair:'#2a2a3a',hs:'spiky',shirt:'#5a8ad8',pants:'#3a4a6a',shoe:'#222',irisC:'#3a2a1a'};
const LARAP={skin:SK.brown,hair:'#7a3aa8',hs:'twin',shirt:'#2a2a44',pants:'#444466',shoe:'#fff',irisC:'#3a2a4a'};
const CACOP={skin:SK.dark,hair:'#222',hs:'bald',mus:'#222',shirt:'#a83a3a',pants:'#333',shoe:'#111',irisC:'#222'};
const DUAP={skin:SK.light,hair:'#8a8a9a',hs:'tufts',mus:'#8a8a9a',shirt:'#1a1a22',pants:'#1a1a22',shoe:'#111',gl:true,irisC:'#222'};
const GRDP={skin:SK.tan,hair:'#333',hs:'spiky',shirt:'#2f3f6b',pants:'#222b50',shoe:'#111',hat:'guard',irisC:'#222'};
const STRP={skin:SK.light,hair:'#c8a060',hs:'curly',shirt:'#e8e8f4',pants:'#555',shoe:'#444',irisC:'#3a5a8a'};
const SWTP={skin:SK.tan,hair:'#222',hs:'spiky',shirt:'#1a2a5a',pants:'#14204a',shoe:'#111',hat:'guard',irisC:'#222'};
const mkC=(P,d={})=>(t,o={})=>pq(P,fitL(Object.assign({x:360,y:1110,s:1.9,t,bob:.5,shadow:false,mouth:'flat',eyes:'open'},d,o)));
const leoC=mkC(LEOP),laraC=mkC(LARAP),cacoC=mkC(CACOP,{s:2.1}),duaC=mkC(DUAP),grdC=mkC(GRDP),strC=mkC(STRP),swtC=mkC(SWTP);
const capQ=(x,y,s,col='#2a4a8a')=>GR(`translate(${f(x)} ${f(y-300*s)}) scale(${s})`,PA('M-64,-26 C-64,-92 64,-92 64,-26Z',col,{sw:5})+RC(-4,-34,76,14,col,{rx:6,sw:4}));
const dkq=(c='#05040c')=>RC(-20,-20,W+40,H+40,c);
const AQ=(f2,...a)=>({t})=>f2(t,...a);
const LQ=(z0,z1,cx0,cx1,cy0=0,cy1=0,o={})=>Object.assign({z:[z0,z1],cx:[cx0,cx1],cy:[cy0,cy1]},o);
const sh=(t0,draw,o={})=>SH.push(Object.assign({t0,draw},o));
const fx=(t,type,dur=.2,c='#fff',a=18)=>FX.push({t,type,dur,c,a});
const popE=(t,x,y,e,size=100,a=.1)=>GR(`translate(${x} ${y}) scale(${f(eB(mp(t,a,a+.3)))})`,TX(0,0,size,e,'#fff',{sw:0}));
const mmq=(t)=>p2(Math.floor(t/60))+':'+p2(t%60);
