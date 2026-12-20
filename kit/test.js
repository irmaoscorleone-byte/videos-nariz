const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:720,height:1280}});
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file:///home/claude/p59/index.html');await p.evaluate(()=>document.fonts.ready);
 const exprs=process.argv.slice(2);let i=0;
 for(const e of exprs){await p.evaluate(x=>{window.CUR_T=3;document.getElementById('shot').innerHTML=eval(x)},e);await p.screenshot({path:`/home/claude/p59/out/t_${i++}.jpg`,type:'jpeg',quality:80})}
 await b.close()})();
