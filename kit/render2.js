const {chromium}=require('playwright');const {spawn}=require('child_process');const fs=require('fs');
const [wi,wn]=process.argv.slice(2).map(Number);const FPS=30,TOTF=Math.round(73.60*FPS),SEG=361;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:720,height:1280}});
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file:///home/claude/p59/index.html');await p.evaluate(()=>document.fonts.ready);
 const n=Math.ceil(TOTF/SEG);
 for(let i=0;i<n;i++){if(i%wn!==wi)continue;const a=i*SEG,e=Math.min(TOTF,a+SEG);
  const tmp=`/home/claude/p59/out/seg_${String(i).padStart(2,'0')}.tmp.mp4`,fin=tmp.replace('.tmp','');
  const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r',String(FPS),'-f','mp4',tmp]);
  const done=new Promise(r=>ff.on('close',r));ff.stderr.on('data',d=>console.log(String(d)));
  for(let k=a;k<e;k++){await p.evaluate(T=>window.draw(T),k/FPS);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();const code=await done;if(code===0)fs.renameSync(tmp,fin);console.log('seg',i,e-a,'frames',code)}
 await b.close()})();
