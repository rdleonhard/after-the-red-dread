// node render.mjs stills out_prefix t1,t2,...        -> PNGs
// node render.mjs video out.mp4 [fps] [workers] [t0] [t1]   -> silent H.264, rendered in parallel segments
import http from 'http';import fs from 'fs';import path from 'path';import os from 'os';import{spawn,execFileSync}from'child_process';
const HERE=path.dirname(new URL(import.meta.url).pathname),FF=process.env.FFMPEG||execFileSync('python3',['-c','import imageio_ffmpeg as f;print(f.get_ffmpeg_exe())']).toString().trim();
const mode=process.argv[2],post={};
const srv=http.createServer((q,r)=>{if(q.method==='POST'){const b=[];q.on('data',d=>b.push(d));q.on('end',async()=>{await post.fn(q.url,Buffer.concat(b));r.end()});return}
  const f=path.join(HERE,path.basename(q.url.split('?')[0]));if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',f.endsWith('.js')?'text/javascript':f.endsWith('.json')?'application/json':'text/html');r.end(fs.readFileSync(f))});
await new Promise(r=>srv.listen(0,'127.0.0.1',r));const base=`http://127.0.0.1:${srv.address().port}`;
const prof=fs.mkdtempSync(path.join(os.tmpdir(),'gf-'));
const ch=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port=0',`--user-data-dir=${prof}`,'--no-first-run','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','about:blank'],{stdio:['ignore','ignore','pipe']});
const ws=await new Promise(r=>{let s='';ch.stderr.on('data',d=>{s+=d;const m=s.match(/ws:\/\/\S+/);if(m)r(m[0])})});const port=new URL(ws).port;
async function page(){const j=await(await fetch(`http://127.0.0.1:${port}/json/new?${base}/page.html`,{method:'PUT'})).json();const s=new WebSocket(j.webSocketDebuggerUrl);await new Promise(r=>s.onopen=r);let id=0;const w={};
  s.onmessage=e=>{const m=JSON.parse(e.data);if(m.id)w[m.id]?.(m)};const send=(method,params)=>new Promise(r=>{w[++id]=r;s.send(JSON.stringify({id,method,params}))});
  const ev=async x=>{const m=await send('Runtime.evaluate',{expression:x,awaitPromise:true,returnByValue:true});if(m.result?.exceptionDetails)throw Error(m.result.exceptionDetails.exception?.description||'page error');return m.result.result.value};
  for(let i=0;i<100;i++){try{if(await ev('typeof ready!=="undefined"&&ready.then(()=>1)'))break}catch{}await new Promise(r=>setTimeout(r,60))}ev.close=()=>fetch(`http://127.0.0.1:${port}/json/close/${j.id}`).catch(()=>{});return ev}
const done=()=>{ch.kill();srv.close();setTimeout(()=>{fs.rmSync(prof,{recursive:true,force:true,maxRetries:5,retryDelay:200});process.exit()},300)};
try{
if(mode==='stills'){const[,, ,pre,ts]=process.argv;const T=ts.split(',').map(Number);post.fn=(u,b)=>fs.writeFileSync(`${pre}_${u.split('/').pop()}.jpg`,b);const n=Math.min(4,T.length),P=await Promise.all(Array.from({length:n},page));
  await Promise.all(P.map(async(ev,k)=>{for(let i=k;i<T.length;i+=n)await ev(`shot(${T[i]},'/s/${String(i).padStart(3,'0')}','image/jpeg',.9)`)}))}
else if(mode==='fast'){ // node render.mjs fast segdir lane lanes [fps] : 4-second segments, resumable; join.sh puts them together
  const dir=process.argv[3],lane=+process.argv[4],lanes=+process.argv[5],fps=+(process.argv[6]||60),dur=JSON.parse(fs.readFileSync(HERE+'/timeline.json')).duration,N=Math.round(dur*fps),S=fps*4,t0=Date.now();fs.mkdirSync(dir,{recursive:true});
  ch.on('exit',c=>{console.error('browser exited early',c);process.exit(3)});post.fn=(u,b)=>{const f=`${dir}/${u.split('/').pop()}.h264`;fs.writeFileSync(f+'.part',b);fs.renameSync(f+'.part',f)};
  let more=0,n=0,ev=null;for(let k=0;k*S<N;k++){if(k%lanes!==lane)continue;const id=String(k).padStart(3,'0');if(fs.existsSync(`${dir}/${id}.h264`))continue;if(n>=S*5){more=1;break}ev=await page();
    const a=k*S,b=Math.min(N,a+S),got=await Promise.race([ev(`enc('${id}',${a},${b},${fps})`),new Promise((_,r)=>setTimeout(()=>r(Error('segment '+id+' timed out')),60000))]);if(got!==b-a)throw Error(`segment ${id}: ${got} of ${b-a}`);n+=got;ev.close()}
  ch.removeAllListeners('exit');if(more)process.exitCode=75;console.log(`lane ${lane}: ${n} frames in ${((Date.now()-t0)/1000).toFixed(1)}s`)}
else{const out=process.argv[3],fps=+(process.argv[4]||30),N=+(process.argv[5]||5),dur=JSON.parse(fs.readFileSync(HERE+'/timeline.json')).duration,A=Math.round((process.argv[6]||0)*fps),B=Math.round((process.argv[7]||dur)*fps),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'gfseg-'));
  const M=N*3,segs=Array.from({length:M},(_,k)=>[A+Math.round((B-A)*k/M),A+Math.round((B-A)*(k+1)/M)]),enc=[],t0=Date.now();
  post.fn=async(u,b)=>{const[, ,k,i]=u.split('/'),e=enc[k];e.buf.set(+i,b);while(e.buf.has(e.next)){const x=e.buf.get(e.next);e.buf.delete(e.next++);if(!e.p.stdin.write(x))await new Promise(r=>e.p.stdin.once('drain',r))}};
  let nx=0;const P=await Promise.all(Array.from({length:N},page));
  await Promise.all(P.map(async ev=>{while(nx<M){const k=nx++,[a,b]=segs[k];const p=spawn(FF,['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate',fps,'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf','17','-threads','2','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv',`${tmp}/${String(k).padStart(3,'0')}.mp4`],{stdio:['pipe','inherit','inherit']});
    enc[k]={p,buf:new Map(),next:a};const fin=new Promise(r=>p.on('close',r));await ev(`run(${k},${a},${b},1,${fps})`);p.stdin.end();if(await fin)throw Error('ffmpeg failed on segment '+k)}}));
  fs.writeFileSync(tmp+'/l.txt',segs.map((_,k)=>`file '${tmp}/${String(k).padStart(3,'0')}.mp4'`).join('\n'));execFileSync(FF,['-v','error','-y','-f','concat','-safe','0','-i',tmp+'/l.txt','-c','copy',out]);fs.rmSync(tmp,{recursive:true});console.log(`${B-A} frames in ${((Date.now()-t0)/1000).toFixed(1)}s`)}
}catch(e){console.error(String(e));process.exitCode=1}done();
