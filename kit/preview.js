const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:720,height:1280}});
 p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text())});
 await p.goto('file:///home/claude/p59/index.html');await p.evaluate(()=>document.fonts.ready);
 const L=await p.evaluate(()=>SHOTS.map(s=>[s.start,s.dur]));let pts=process.argv.slice(2).map(Number);
 if(!pts.length)pts=L.map(([s,d])=>s+Math.min(d*.55,d-.05));
 let i=0;for(const T of pts){await p.evaluate(T=>window.draw(T),T);await p.screenshot({path:`/home/claude/p59/out/p_${String(i++).padStart(3,'0')}.jpg`,type:'jpeg',quality:82})}
 console.log('shots',L.length,'previewed',i);await b.close()})();
