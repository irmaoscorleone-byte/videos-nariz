const FIXY=(y,s)=>y>1100?[y-140,Math.min(s,1.4)]:[y,s];
const MA=(x,y,s,t,o)=>{const[a,c]=FIXY(y,s);return pdMan(x,a,c,t,o)};
const OM=(x,y,s,t,o)=>{const[a,c]=FIXY(y,s);return ljOld(x,a,c,t,o)};
const DA=(x,y,s,t,o)=>{const[a,c]=FIXY(y,s);return pdDad(x,a,c,t,o)};
const TT=(x,y,sz,txt,c)=>TX(x,y,sz,txt,c||'#ffd23a',{sw:8});
const GLOW=(t,c)=>RC(-20,-20,W+40,H+40,c,{sw:0})+[0,1,2,3,4,5,6,7].map(i=>PA(`M360,700 L${f(360+Math.cos(i*.785+t*.4)*900)},${f(700+Math.sin(i*.785+t*.4)*900)} L${f(360+Math.cos(i*.785+t*.4+.22)*900)},${f(700+Math.sin(i*.785+t*.4+.22)*900)}Z`,'rgba(255,255,255,.12)',{sw:0})).join('');
const JC={r:'rgba(255,120,150,1)',b:'rgba(120,200,255,1)',y:'rgba(255,220,100,1)',g:'rgba(150,255,170,1)',p:'rgba(200,150,255,1)'};
const S={
 walkStreet:t=>ljStreet(t,{shop:0})+MA(lerp(130,330,mp(t,0,3)),1170,1.2,t,{walk:true,mouth:'flat',eyes:'open'})+bigW(t,'UMA RUA QUALQUER','#9ab0ff',215,44),
 shopAppears:t=>ljStreet(t,{shop:mp(t,0,2.2)})+MA(200,1170,1.2,t,{mouth:'o',eyes:'open',look:3,brow:-4})+bigW(t,'E UMA LOJA NOVA!','#ff9ad8',215,46),
 signClose:t=>GLOW(t,'#3a2a5a')+GR('translate(360 700)',RC(-300,-120,600,240,'#1a1030',{rx:16,sw:10})+TX(0,-30,40,'LOJA DE','#ffe27a',{sw:0})+TX(0,50,50,'SEGUNDAS CHANCES','#ff9ad8',{sw:0}))+slNotes(t,5,360,1000)+TT(360,330,40,'A PLACA BRILHAVA','#fff'),
 shopDoor:t=>ljStreet(t,{})+MA(lerp(120,330,mp(t,0,2.5)),1190,1.0,t,{walk:t<2.5,mouth:'o',eyes:'open',look:3,aR:150})+bigW(t,'ENTREI','#ffd23a',215,52),
 oldCounter:t=>ljShop(t,{})+RC(-20,880,W+40,200,'#7a4a2a',{sw:8})+OM(360,1100,1.5,t,{mouth:'smile',eyes:'open'})+bigW(t,'UM VELHINHO DE COLETE','#ffd23a',215,34),
 watchBig:t=>GLOW(t,'#4a3a2a')+ljWatch(360,700,2.0,t,{glow:true})+bigW(t,'UM RELÓGIO ENORME','#ffe27a',215,38),
 oldWalk:t=>ljShop(t,{noShelf:true})+OM(lerp(560,360,mp(t,0,3)),1200,1.3,t,{walk:true,flip:true,mouth:'smile',eyes:'open'})+MA(160,1200,1.2,t,{mouth:'o',eyes:'open',look:1})+bigW(t,'PENDURADO NO PESCOÇO','#ffe27a',215,32),
 oldSpeak:t=>ljShop(t,{noShelf:true})+OM(470,1210,1.4,t,{mouth:'open',eyes:'open',flip:true,aR:100})+MA(190,1200,1.2,t,{mouth:'o',eyes:'open',look:1})+tdBub(400,470,430,110,'COMPRE O QUE NÃO FEZ',26),
 manThinks:t=>ljShop(t,{noShelf:true})+MA(360,1200,1.5,t,{mouth:'o',eyes:'open',look:3,brow:-4})+popE(t,200,600,'❓',90,.1)+popE(t,520,560,'❓',70,.3)+bigW(t,'O QUE NÃO FEZ?','#ffd23a',215,46),
 shelvesJars:t=>ljShop(t,{})+MA(360,1210,1.3,t,{mouth:'o',eyes:'open',look:3,aL:140,aR:140})+bigW(t,'PRATELEIRAS DE FRASCOS','#ff9ad8',215,32),
 jarClose:t=>GLOW(t,'#3a2a5a')+ljJar(360,900,3.2,t,JC.p,'')+pdTag(360,720,1.5,'Segunda chance',16)+bigW(t,'CADA UM COM ETIQUETA','#ffd23a',215,32),
 jarSorry:t=>GLOW(t,'#4a2a3a')+ljJar(360,860,2.8,t,JC.r,'')+pdTag(360,720,1.7,'Pedir desculpa',18)+popE(t,200,500,'🤝',80,.1)+bigW(t,'PEDIR DESCULPA AO IRMÃO','#ff9ab0',215,30),
 jarJob:t=>GLOW(t,'#2a3a5a')+ljJar(360,860,2.8,t,JC.b,'')+pdTag(360,720,1.7,'Emprego em Lisboa',16)+popE(t,520,500,'✈️',90,.1)+bigW(t,'O EMPREGO EM LISBOA','#9ad0ff',215,34),
 jarLove:t=>GLOW(t,'#4a2a3a')+ljJar(360,860,2.8,t,JC.y,'')+pdTag(360,720,1.7,'Eu te amo',22)+popE(t,200,480,'💛',80,.1)+popE(t,520,520,'🚑',80,.3)+bigW(t,'EU TE AMO ANTES DA AMBULÂNCIA','#ffd23a',215,26),
 heartBeat:t=>ljShop(t,{noShelf:true})+MA(360,1200,1.5,t,{mouth:'worry',eyes:'open',brow:-3,jump:Math.sin(t*10)>.8})+TX(360,560,130+Math.sin(t*14)*16,'❤️','#fff',{sw:0})+bigW(t,'MEU CORAÇÃO DISPAROU','#ff9ab0',215,36),
 jarName:t=>GLOW(t,'#3a2a5a')+ljJar(360,860,3.0,t,JC.g,'')+pdTag(360,720,1.7,'MEU NOME',24)+bigW(t,'UM FRASCO COM MEU NOME','#ffd23a',215,32),
 jarPhone:t=>GLOW(t,'#2a2a4a')+ljJar(360,860,3.0,t,JC.p,'')+pdTag(360,720,1.7,'Ter ligado pro pai',16)+popE(t,520,480,'📞',90,.1)+bigW(t,'TER LIGADO PRO MEU PAI','#ffd23a',215,32),
 phoneRing:t=>RC(-20,-20,W+40,H+40,'#2a2a3a',{sw:0})+ljPhone(360,860,2.0,t,{ring:true})+TT(360,330,40,'A ÚLTIMA LIGAÇÃO','#fff'),
 dadPhoto:t=>GLOW(t,'#3a3a5a')+RC(160,420,400,480,'#8a5a2a',{rx:10,sw:10})+RC(190,450,340,420,'#f4e8c0',{sw:5})+GR('translate(360 870)',DA(0,0,.9,t,{mouth:'smile',eyes:'open'}))+bigW(t,'MEU PAI','#ffd23a',215,52),
 manCry:t=>RC(-20,-20,W+40,H+40,'#2a2a3a',{sw:0})+MA(360,1200,1.5,t,{mouth:'worry',eyes:'shut',cry:true})+TX(360,420,100,'🕯️','#fff',{sw:0})+bigW(t,'TRÊS ANOS SEM ELE','#9ab0ff',215,40),
 callLost:t=>RC(-20,-20,W+40,H+40,'#2a2a3a',{sw:0})+ljPhone(360,820,1.8,t,{ring:t<2.5})+TT(360,330,44,'DEIXEI TOCAR','#fff')+(t>2.5?TX(360,1060,52,'CHAMADA PERDIDA','#ff6a6a',{sw:8}):''),
 askPrice:t=>ljShop(t,{noShelf:true})+MA(190,1200,1.2,t,{mouth:'open',eyes:'open',look:1})+OM(480,1210,1.4,t,{mouth:'smile',eyes:'open',flip:true})+tdBub(240,470,400,110,'QUANTO CUSTA?',30),
 oldPrice:t=>ljShop(t,{noShelf:true})+OM(470,1210,1.4,t,{mouth:'open',eyes:'open',flip:true,aR:110})+MA(190,1200,1.2,t,{mouth:'worry',eyes:'open',look:1})+tdBub(400,470,440,110,'SUA PRÓXIMA HORA',28),
 watchTick:t=>GLOW(t,'#4a3a2a')+ljWatch(360,700,2.0,t,{glow:true})+bigW(t,'A SUA PRÓXIMA HORA','#ffe27a',215,38),
 acceptDeal:t=>ljShop(t,{noShelf:true})+OM(520,1210,1.3,t,{mouth:'smile',eyes:'open',flip:true,aL:110})+MA(200,1200,1.3,t,{mouth:'smile',eyes:'open',look:1,aR:110})+bigW(t,'EU ACEITEI','#ffd23a',215,52),
 openJar:t=>GLOW(t,'#6a4a8a')+ljJar(360,900,3.4,t,JC.g,'')+[0,1,2,3,4,5,6,7].map(i=>CI(360+Math.cos(i*.8+t*2)*(120+mod(t*160,200)),620+Math.sin(i*.8+t*2)*(120+mod(t*160,200)),9,'rgba(255,240,170,.9)',{sw:0})).join('')+bigW(t,'ABRI O FRASCO','#fff',215,48),
 lightBurst:t=>GLOW(t,'#f4d878')+CI(360,700,200+mod(t*300,500),'none',{sw:14,sc:'rgba(255,255,255,.7)'})+slNotes(t,7,360,1000)+TX(360,700,160,'✨','#fff',{sw:0}),
 phoneHand:t=>ljShop(t,{noShelf:true})+MA(360,1200,1.5,t,{mouth:'o',eyes:'open',look:3,aR:150})+ljPhone(570,830,1.0,t,{ring:true})+bigW(t,'MEU CELULAR TOCANDO','#ffd23a',215,38),
 dadCalls:t=>GLOW(t,'#f4c898')+DA(360,1210,1.4,t,{mouth:'open',eyes:'open',aR:120})+slVoiceRing(360,700,t)+TX(360,420,100,'📞','#fff',{sw:0})+bigW(t,'ERA ELE','#ffd23a',215,56),
 dadVoice:t=>GLOW(t,'#f4c898')+DA(360,1210,1.4,t,{mouth:'open',eyes:'open',aR:120})+tdBub(360,480,440,110,'FILHO, VOCÊ JANTOU?',26),
 manListen:t=>ljShop(t,{noShelf:true})+MA(240,1200,1.3,t,{mouth:'worry',eyes:'open',cry:true})+tdBub(420,470,420,120,'EU SÓ QUERIA SABER...',24)+slVoiceRing(520,640,t),
 cryTalk:t=>GLOW(t,'#f4d878')+MA(360,1200,1.5,t,{mouth:'grin',eyes:'happy',cry:true,jump:true,aL:140,aR:140})+[0,1,2,3].map(i=>popE(t,150+i*140,600+(i%2)*60,'🥹',70,i*.15)).join('')+bigW(t,'CHOREI, RINDO','#ffd23a',215,52),
 kitchenMem:t=>pdKitchen(t)+MA(250,1200,1.2,t,{mouth:'smile',eyes:'open',look:1})+DA(500,1210,1.4,t,{mouth:'smile',eyes:'open',flip:true,aR:120})+bigW(t,'CONVERSAMOS DE TUDO','#a0643a',215,34),
 watchStop:t=>GLOW(t,'#4a3a2a')+ljWatch(360,700,2.0,t,{glow:true,stop:t>2})+(t>2?TX(360,1040,70,'⏸','#fff',{sw:0}):'')+bigW(t,'ATÉ O RELÓGIO PARAR','#ffe27a',215,34),
 oldWatching:t=>ljShop(t,{noShelf:true})+OM(480,1210,1.4,t,{mouth:'smile',eyes:'open',flip:true})+ljWatch(480,760,.7,t,{stop:true})+MA(200,1200,1.3,t,{mouth:'smile',eyes:'shut',cry:true})+bigW(t,'O TEMPO PAROU','#ffe27a',215,44),
 wakeWalk:t=>ljStreet(t,{shop:Math.max(0,1-mp(t,0,2))})+MA(360,1190,1.3,t,{mouth:'o',eyes:'open',look:3,jump:t<.5})+bigW(t,'ABRI OS OLHOS','#9ab0ff',215,46),
 shopGone:t=>ljStreet(t,{shop:0})+MA(360,1180,1.3,t,{mouth:'flat',eyes:'open',look:1,cry:true})+TT(360,330,40,'A LOJA SUMIU','#9ab0ff'),
 pocketJar:t=>ljStreet(t,{shop:0})+MA(300,1190,1.4,t,{mouth:'o',eyes:'open',aR:100,look:3})+ljJar(520,800,1.0,t,JC.p,'',{glow:false})+bigW(t,'UM FRASCO NO BOLSO','#ffd23a',215,38),
 labelNew:t=>GLOW(t,'#3a2a5a')+pdNote(360,760,2.2,t,{top:'SEGUNDA CHANCE',r:-4})+TX(360,820,60,'Nº 2','#c0394a',{sw:0})+bigW(t,'ETIQUETA NOVA','#ff9ad8',215,46),
 nameTag:t=>RC(-20,-20,W+40,H+40,'#2a1a3a',{sw:0})+ljJar(360,880,3.0,t,JC.p,'')+pdTag(360,720,1.7,'MEU NOME',24)+slNotes(t,5,360,1100)+TT(360,330,42,'COM O MEU NOME','#fff')
};
const PL={0:['walkStreet','shopAppears'],1:['signClose'],2:['shopDoor','oldCounter','watchBig','oldWalk'],3:['oldSpeak','manThinks'],4:['shelvesJars'],5:['jarClose','jarSorry','jarJob','jarLove'],6:['heartBeat','jarName'],7:['jarPhone','phoneRing'],8:['dadPhoto','manCry','callLost'],9:['askPrice','oldPrice','watchTick'],10:['acceptDeal','openJar','lightBurst','phoneHand'],11:['dadCalls','dadVoice','manListen'],12:['cryTalk','kitchenMem','watchStop','oldWatching'],13:['wakeWalk','shopGone'],14:['pocketJar','labelNew','nameTag']};
const ST=[];for(let i=0;i<=14;i++){const a=PHR[i].t0,b=PHR[i+1].t0,L=PL[i],n=Math.max(L.length,Math.round((b-a)/1.3)),m=n/L.length;for(let j=0;j<n;j++){const idx=Math.min(L.length-1,Math.floor(j/m)),first=j===Math.ceil(idx*m-1e-9);ST.push([a+(b-a)*j/n,L[idx],first?0:1,j])}}
ST.forEach(([t0,k,p,j])=>{const sk=['shopAppears','heartBeat','cryTalk','lightBurst'].includes(k)?3:0;if(p)sh(t0,AQ(S[k]),LQ(1.12,1.22,j%2?-40:40,j%2?40:-40,-40,-40,{shake:sk}));else sh(t0,AQ(S[k]),LQ(1+(j%2)*.05,1.2+(j%3)*.06,0,0,0,0,{shake:sk}))});
sh(PHR[15].t0,({t})=>commentK(t),{z:[1,1.1]});
sh(PHR[16].t0,({t})=>cta(t),{z:[1,1.1]});
fx(.17,'flash',.1);fx(PHR[0].t0+1.6,'flash',.3,'#ff9ad8');fx(PHR[6].t0,'flash',.2,'#ff9ab0');fx(PHR[10].t0+2,'flash',.4,'#ffe27a');fx(PHR[11].t0,'flash',.3,'#ffe27a');fx(PHR[13].t0,'glitch',.4);fx(PHR[14].t0+3,'flash',.3,'#ff9ad8');
