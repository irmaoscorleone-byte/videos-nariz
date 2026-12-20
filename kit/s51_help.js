const MX=(a,b,k)=>{const h=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=h(a),B=h(b);return '#'+A.map((v,i)=>('0'+Math.round(v+(B[i]-v)*k).toString(16)).slice(-2)).join('')};
const TOW=['#f4f0ea','#e6dccb','#d8ccb8'];
function bigW(t,txt,col='#fff',y=220,size=64){const k=eB(mp(t,0,.25));return GR(`translate(360 ${Math.max(y,215)}) scale(${f(k)})`,TX(0,0,size,txt,col,{sw:7}))}
function sparksK(t,x,y,n=10){let s='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2+i,q=mod(t*2.5+i*.13,1),d=q*80;s+=LN(x+Math.cos(a)*d*.4,y+Math.sin(a)*d*.4,x+Math.cos(a)*d,y+Math.sin(a)*d,'#ffd23a',4-q*3)}return s}
