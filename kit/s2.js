function stamps(t){const a=eO(mp(t,0,.3)),b=eB(mp(t,.5,.8));return blk('#0b0e22')+CI(360,640,480,'url(#cyanGlow)',{op:.5})+
  GR(`translate(${f(lerp(-200,360,a))} 400)`,TX(0,0,130,'03:11','#9aa6d0')+TX(0,56,30,'mensagem recebida','#5a6490'))+
  LN(260,640,460,640,'#fff',8)+PA('M440,610 L480,640 L440,670','none',{sw:8,sc:'#fff',x:'stroke-linecap="round"'})+
  GR(`translate(360 ${f(900)}) scale(${f(b)})`,TX(0,0,150,'03:14',RD,{sw:0})+TX(0,60,30,'batidas na porta',RD,{op:.8}))}
function splitCompare(t,part){const hood=part==='hoodie';let s=RC(-20,-20,W+40,H+40,'#101433');
  const mk=(x,dbl)=>pq(dbl?DBL:ME,{x,y:hood?1180:1240,s:hood?1.55:2.3,t,mouth:'flat',brow:dbl?.6:-.3,bob:.5,shadow:false,lx:0,ly:0});
  const hl=eB(mp(t,.2,.5));
  s+=`<clipPath id="spL"><rect x="0" y="0" width="358" height="${H}"/></clipPath><clipPath id="spR"><rect x="362" y="0" width="358" height="${H}"/></clipPath>`+
   `<g clip-path="url(#spL)">${RC(0,0,360,H,'#1b2050')}${mk(180,0)}</g><g clip-path="url(#spR)">${RC(360,0,360,H,'#2a1a48')}${mk(540,1)}</g>`+RC(358,0,4,H,'#fff');
  const ring=(x,y,r)=>CI(x,y,r*hl,'none',{sw:7,sc:'#ffd23a',op:.95});
  if(hood)s+=ring(180,800,120)+ring(540,800,120)+GR(`translate(360 ${f(190)}) scale(${f(eB(mp(t,.3,.6)))})`,TX(0,0,76,'MESMO MOLETOM','#ffd23a',{sw:10,sc:'#000'}));
  else s+=ring(180,610,125)+ring(540,610,125)+GR(`translate(360 ${f(190)}) scale(${f(eB(mp(t,.3,.6)))})`,TX(0,0,76,'MESMO CABELO','#ffd23a',{sw:10,sc:'#000'}));
  s+=TX(180,1230,34,'EU','#fff',{sw:7,sc:'#000'})+TX(540,1230,34,'ELE','#fff',{sw:7,sc:'#000'});
  return s}
function scratchClose(t){let s=blk('#0a0710')+CI(360,620,520,'url(#redGlow)',{op:.3});
  const blood=[[-20,-284],[-12,-300],[54,-288],[58,-278]].map(([x,y],i)=>{const q=mod(t*.5+i*.27,1);return EL(x,y+q*26*(1+i%2),3.2,5+q*6,'#a8141f')}).join('');
  s+=GR(`translate(360 1740) scale(3.4)`,pq(DBL,{x:0,y:0,s:1,t,mouth:'flat',brow:1,lx:Math.sin(t*2)*.6,ly:0,shadow:false,eyes:'open',bob:.5,cheek:false}).replace(/^<g transform="[^"]*"/,'<g transform="translate(0,0)"')+GR('translate(0 0)',blood));
  return s}
function letters(t){const w='BOLINHA';let s=RC(-20,-20,W+40,H+40,'#04120c')+CI(360,640,520,'rgba(51,209,122,.18)')+TX(360,380,44,'RESPOSTA','rgba(255,255,255,.5)');
  [...w].forEach((c,i)=>{const q=eB(mp(t,i*.085,i*.085+.2));s+=GR(`translate(${f(88+i*91)} 700) scale(${f(q)})`,TX(0,0,130,c,'#33d17a',{sw:10,sc:'#000'}))});
  const k=eB(mp(t,.7,1.0));return s+GR(`translate(360 980) scale(${f(k)})`,CI(0,0,90,'#33d17a',{sw:8,sc:'#fff'})+PA('M-42,2 L-12,34 L44,-30','none',{sw:18,sc:'#fff'}))}
