// Sound cues, taken from the same narration cues that drive the pictures. -> sfx.json
import fs from'fs';import vm from'vm';const D=new URL('.',import.meta.url).pathname;
const src=['lib.js','cast.js','scenes.js'].map(f=>fs.readFileSync(D+f,'utf8').replace("'use strict';",'')).join('\n');
const ctx={Math,console,out:null,tl:JSON.parse(fs.readFileSync(D+'timeline.json'))};vm.createContext(ctx);
vm.runInContext(src+`
setTL(tl);const E=[],a=(t,k,v=1,p=0,n=0)=>E.push({t:+t.toFixed(3),k,v,p,n});            // time, kind, volume, pan, pitch step
TL.scenes.slice(1).forEach(s=>a(s.t0-.5,'wave',1));
{a(K('title',0)-.35,'pop',1);a(K('title',1)-.1,'plink',.6,0,2);[.8,1.4,2.0].forEach((t,i)=>a(t,'bubble',.5,.6,i))}
{const s='up';a(Lt(s,0,.3),'grow',.6);a(K(s,1,1),'bloom',.7);a(Lt(s,2),'sub',.7);for(let i=0;i<3;i++)a(Lt(s,3,.1)+i*.16,'pop',.6,(i-1)*.5,i);a(Lt(s,3,.25),'tink',.5);
 for(let i=0;i<4;i++)a(Lt(s,4)+i*.75,'plink',.6,-.3,i*2);a(K(s,5,1),'fall',.8,.4,3);a(K(s,5,1)+2.2,'plop',.5,.4);a(Lt(s,6,.45),'plink',.5,.4,1);a(Lt(s,7,.1),'grow',.7,-.3);a(Lt(s,7,.62),'pop',.9,-.3,4)}
{const s='crew',h=Lt(s,1,.12);for(let i=0;i<4;i++){a(h+i*.75-.5,'swish',.4,i%2?.5:-.5,i);a(h+i*.75,'tick',.9,0,i%2);a(h+i*.75+.05,'fall',.5,0,6-i)}a(Lt(s,2,.1),'wobble',.6);a(Lt(s,2,.1)+1.2,'thud',.6);a(Lt(s,3)-.3,'bloom',.8);for(let i=0;i<4;i++)a(Lt(s,3)+.2+i*.2,'knock',.4,(i-1.5)*.3,i)}
{const s='loop';for(let i=0;i<6;i++)a(Lt(s,0,.45)+i*.5,'drip',.4,Math.sin(i*2)*.5,i);a(Lt(s,1,.42),'pop',.9);for(let i=0;i<4;i++)a(Lt(s,1,.42)+.15+i*.12,'tick',.5,0,i%2);a(Lt(s,1,.82),'fall',.9,-.3,4);a(Lt(s,1,.82)+.2,'swish',.6,-.4);a(Lt(s,2,.35),'plink',.7,-.4,3);
 a(Lt(s,3,.05),'grow',.8);a(Lt(s,3,.05)+1.2,'bloom',.7);a(Lt(s,3,.62),'swish',.6,-.7);a(Lt(s,3,.62)+.9,'pop',1,0,5);a(Lt(s,3,.62)+1.0,'plink',.7,0,6)}
const head=(s,i)=>{a(SC[s].t0+.5,'plink',.5,-.2,i);a(K(s,0,1)-.12,'pop',1,-.2,i*2);a(K(s,0,1),'bloom',.5)};
const leave=(s,i)=>{a(Lt(s,i)-.1,'pop',.6,.6,2);for(let k=0;k<8;k++)a(Lt(s,i,.3)+k*.3,'tick',.35,.5+k*.05,k%2);a(Lt(s,i,.3)+.2,'swish',.4,.7)};
{const s='far',h=Lt(s,2,.42);head(s,0);for(let i=0;i<3;i++)a(h-.9+i*.14,'swish',.35,.5,i);a(h,'knock',1,.3);a(h+.05,'fall',.7,.3,5);a(Lt(s,3)+.2,'swish',.6,-.7);a(Lt(s,3)+1.5,'pop',1,.3,4);a(Lt(s,3)+1.6,'ding',.7);for(let i=0;i<6;i++)a(Lt(s,4,.2)+i*.5,'drip',.35,.3,i);leave(s,5)}
{const s='near',j=Lt(s,1,.5);head(s,1);a(SC.near.t0+1.8,'squeak',.3,.3,1);a(SC.near.t0+2.3,'squeak',.3,.4,3);for(let i=0;i<4;i++)a(j-.9+i*.12,'swish',.35,.4,i);a(j,'paper',.9,.3);a(j+.3,'paper',.6,.3);a(Lt(s,2),'fall',.6,.3,2);a(K(s,2,1),'wobble',.7,-.3);a(K(s,2,1)+1.2,'wobble',.5,-.3);
 a(Lt(s,3,.3),'pop',1,.3,5);a(Lt(s,3,.3)+.1,'squeak',.4,.3,4);a(Lt(s,3,.3)+.35,'squeak',.4,.3,6);a(Lt(s,3,.3)+.6,'plink',.6,.3,7);leave(s,4)}
{const s='contact',b=K(s,1,0)+.2,tau=Lt(s,2,.3),st=Lt(s,3,.3);head(s,2);for(let i=0;i<6;i++)a(b+i*.45,'tick',.8,Math.sin(i*2)*.5,i%2);a(b,'rumble',.5);for(let i=0;i<6;i++)a(tau+i*.12,'drip',.6,(i-2.5)*.25,i);for(let i=0;i<8;i++)a(st+i*.28,'knock',.4,i%2?.3:-.3,i%5);a(st+2.3,'plink',.7,0,5);a(Lt(s,4),'bloom',.9);a(Lt(s,4)+.4,'tink',.6);leave(s,5)}
{const s='bite',h=Lt(s,3,.62);head(s,3);for(let i=0;i<5;i++)a(K(s,1,1)+i*.22,'tick',.8,0,i%2);a(K(s,1,1),'sub',.6);a(Lt(s,2,.12),'paper',.9,.3);for(let i=1;i<4;i++)a(Lt(s,2,.12)+(K(s,2,1)-Lt(s,2,.12))+(Lt(s,2,1)-K(s,2,1))*i/4,'plink',.6,.3,i*2);
 a(Lt(s,3)-.4,'pop',.6,.4,1);a(h-1.0,'fall',.9,.3,6);a(h,'thud',.9,.3);a(h+.05,'paper',.9,.3);a(h+.3,'wobble',.6,-.3);leave(s,4)}
{const s='summit',E=Lt(s,1,.78);a(SC.summit.t0+.2,'grow',.9);a(E,'plop',1);for(let i=0;i<14;i++)a(E+.4+i*.55,'knock',.3,0,i%4);a(Lt(s,2,.2),'pop',1,-.5,3);a(Lt(s,2,.2)+.1,'bloom',.9);a(Lt(s,2,.66),'pop',.9,.5,5);for(let i=0;i<7;i++)a(Lt(s,3,.45)+i*.16,'plink',.45,(i-3)*.2,i);for(let i=0;i<8;i++)a(Lt(s,4)-.2+i*.25,'drip',.45,Math.sin(i*2)*.6,i);a(Lt(s,4)+.6,'ding',.7)}
{const s='turn',stop=Lt(s,1,.1);for(let t=SC.turn.t0+.6,i=0;t<stop;t+=.4,i++){a(t,'swish',.35,(i%3-1)*.6,i%4);a(t+.9,'pop',.5,0,i%6)}for(let j=0;j<3;j++)a(Lt(s,1,.55)+j*.16,'squeak',.4,(j-1)*.6,j);a(Lt(s,2,.2),'fall',.7,.2,5);a(Lt(s,2,.5),'plop',1);a(Lt(s,2,.5)+.1,'bloom',1);a(Lt(s,3),'swish',.8);a(Lt(s,3),'grow',.7);
 for(let i=0;i<6;i++)a(Lt(s,3)+1.0+i*.16,'pop',.6,(i-2.5)*.3,i);a(Lt(s,3,.82),'plink',.9,.5,7);a(Lt(s,4)-.1,'ding',.9,.6);a(Lt(s,4)+.1,'bloom',.8,.6)}
{const s='tree';a(SC.tree.t0+.1,'grow',.6);for(let i=0;i<4;i++){a(Lt(s,1)+i*.45,'grow',.35,.6);a(Lt(s,1)+i*.45+1.0,'plink',.5,.6,i*2)}a(Lt(s,1,.55)+1.3,'bloom',.9,.6);for(let i=0;i<4;i++)a(Lt(s,2)-.1+i*.3,'pop',.6,-.3,i*2);for(let i=0;i<3;i++)a(K(s,3,1)-.1+i*.12,'pop',.7,.6,4+i);a(K(s,3,1)+.5,'plink',.8,.6,7)}
{const s=SC.end.t0;a(s+.45,'pop',.8,0,0);a(s+1.3,'plink',.8,0,4);a(s+1.35,'bloom',.6);a(s+.8,'bubble',.5,.6,1)}
out=E.sort((x,y)=>x.t-y.t)`,ctx);
fs.writeFileSync(D+'sfx.json',JSON.stringify({events:ctx.out,scenes:ctx.tl.scenes.map(s=>[s.name,s.t0,s.t1])}));console.log(ctx.out.length,'sound cues');
