'use strict';
// ---------- palette, maths ----------
const W=1920,H=1080,TAU=Math.PI*2;
const C={ink:'#F4F8FA',muted:'#A9C4D2',navy:'#07243A',deep:'#041726',pink:'#FFA6B7',pinkL:'#FFD0D8',pinkD:'#EC7F98',pinkDD:'#C75A7A',
 gold:'#FFC145',mint:'#4ADBB5',orange:'#FF8152',sky:'#74CBFF',lilac:'#C3AEFF',shale:'#1A2430',bone:'#F3E9D6',coral0:'#22607C',coral1:'#2F7896'};
const RIM={[C.gold]:'#D8922A',[C.mint]:'#1FA085',[C.orange]:'#CF5530',[C.sky]:'#3E93CC',[C.lilac]:'#8F78D6',[C.pink]:C.pinkD};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,f)=>a+(b-a)*f;
const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const ramp=(t,t0,d)=>ease((t-t0)/d);
const back=x=>{x=clamp(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};   // pop with overshoot
const pop=(t,t0,d=.45)=>t<=t0?0:back((t-t0)/d);
const env=(t,a,b,fi=.5,fo=.5)=>ramp(t,a,fi)*(1-ramp(t,b-fo,fo));
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let x=Math.imul(s^s>>>15,1|s);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296};
function rgba(h,a){const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`}
function mix(a,b,f){const p=parseInt(a.slice(1),16),q=parseInt(b.slice(1),16);const m=s=>Math.round(lerp(p>>s&255,q>>s&255,f));return'#'+((1<<24)+(m(16)<<16)+(m(8)<<8)+m(0)).toString(16).slice(1)}
let g;                                                   // the 2D context in use
const setG=c=>{g=c;g.lineCap='round';g.lineJoin='round'};
function at(x,y,s,r,fn){g.save();g.translate(x,y);if(r)g.rotate(r);if(s!==1){if(Array.isArray(s))g.scale(s[0],s[1]);else g.scale(s,s)}fn();g.restore()}
function alpha(a,fn){if(a<=.003)return;g.save();g.globalAlpha*=clamp(a);fn();g.restore()}
const circ=(x,y,r,f)=>{if(r<=0)return;g.beginPath();g.arc(x,y,r,0,TAU);if(f){g.fillStyle=f;g.fill()}};
const ell=(x,y,a,b,f,r=0)=>{g.beginPath();g.ellipse(x,y,Math.max(0,a),Math.max(0,b),r,0,TAU);if(f){g.fillStyle=f;g.fill()}};
const stroke=(c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke()};
const line=(pts,c,w)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));stroke(c,w)};
const rr=(x,y,w,h,r,f)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}};
function glow(x,y,r,col,a=.5){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,rgba(col,a));q.addColorStop(.5,rgba(col,a*.32));q.addColorStop(1,rgba(col,0));g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
function smooth(p){const n=p.length;g.beginPath();g.moveTo((p[n-1][0]+p[0][0])/2,(p[n-1][1]+p[0][1])/2);for(let i=0;i<n;i++){const q=p[(i+1)%n];g.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+q[0])/2,(p[i][1]+q[1])/2)}g.closePath()}
const F=(w,s)=>`${w} ${s}px "Avenir Next", "Avenir", sans-serif`;
function text(s,x,y,size,col=C.ink,weight=700,al='center',a=1){alpha(a,()=>{g.font=F(weight,size);g.textAlign=al;g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y)})}
function label(s,x,y,size,col,a){alpha(a,()=>{g.save();g.shadowColor='rgba(3,16,28,.85)';g.shadowBlur=22;text(s,x,y,size,col,800);g.restore()})}

// ---------- the sea ----------
const _p=rng(3),MOTES=Array.from({length:90},()=>({x:_p()*W,y:_p()*H,z:.3+_p()*.9,r:1.2+_p()*2.6,p:_p()*TAU,a:.1+_p()*.25}));
function sea(t,o={}){
  const q=g.createLinearGradient(0,0,0,H),top=o.top||'#14607A',mid=o.mid||'#0A3450',bot=o.bot||'#04172A';
  q.addColorStop(0,top);q.addColorStop(.5,mid);q.addColorStop(1,bot);g.fillStyle=q;g.fillRect(0,0,W,H);
  if(o.rays!==0)for(let i=0;i<6;i++){const x=150+i*330+40*Math.sin(t*.13+i*1.9),w=90+30*Math.sin(t*.21+i),a=(o.rays??1)*(.05+.025*Math.sin(t*.35+i*2.1));
    const r=g.createLinearGradient(0,0,0,820);r.addColorStop(0,`rgba(170,235,245,${a})`);r.addColorStop(1,'rgba(170,235,245,0)');
    g.fillStyle=r;g.beginPath();g.moveTo(x-w*.4,-10);g.lineTo(x+w*.6,-10);g.lineTo(x+w*1.5-160,840);g.lineTo(x-w*1.4-160,840);g.fill()}
  const cx=o.cx||0,cy=o.cy||0;
  for(const m of MOTES){const x=(((m.x-cx*m.z*.5+t*9*m.z)%W)+W)%W,y=(((m.y-cy*m.z*.5-t*5*m.z+8*Math.sin(t*.5+m.p))%H)+H)%H;circ(x,y,m.r*m.z,`rgba(195,232,242,${m.a})`)}
}
const floorY=(x,b,k)=>b+22*Math.sin(x/230+k)+11*Math.sin(x/83+k*2.3);
function floor(b=930,col='#0C3148',k=0,edge='#1A4C66'){g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g.lineTo(x,floorY(x,b,k));g.lineTo(W,H);g.closePath();g.fillStyle=col;g.fill();
  g.beginPath();for(let x=0;x<=W+20;x+=20)x?g.lineTo(x,floorY(x,b,k)):g.moveTo(x,floorY(x,b,k));stroke(edge,6)}
function bubbles(t,x,y,n,seed,h=500,spread=60){const r=rng(seed);for(let i=0;i<n;i++){const p=r(),s=r(),q=r(),f=((t*(.16+.12*s)+p)%1);
  const bx=x+(q-.5)*spread*2+14*Math.sin(t*2+i*2),by=y-f*h,rad=(4+9*s)*(0.6+.4*f);alpha((1-f)*.6*Math.min(1,f*8),()=>{circ(bx,by,rad);stroke('#BDEBF5',2.5);circ(bx-rad*.35,by-rad*.35,rad*.2,'#E8FBFF')})}}

// ---------- eyes ----------
function eyes(x,y,gap,r,t,o={}){ // two dots, never a mouth
  const ph=o.ph||0,c=((t+ph*1.7)%(3.6+ph%1.3)),bl=o.closed?0:(c<.13?Math.abs(c-.065)/.065:1),lx=(o.lx||0)*r*.7,ly=(o.ly||0)*r*.7;
  for(const s of[-1,1]){const ex=x+s*gap/2+lx,ey=y+ly;
    if(bl<.25){g.beginPath();g.arc(ex,ey-r*.3,r*.9,.25,Math.PI-.25);stroke(C.navy,r*.55)}
    else{ell(ex,ey,r*.92,r*1.12*bl,C.navy);circ(ex+r*.3,ey-r*.38,r*.28*bl,'#FFFFFF')}}
}
// ---------- the mass: a soft pink blob made of cells ----------
const HEX=[];for(let j=-9;j<=9;j++)for(let i=-14;i<=14;i++)HEX.push([i+(j&1?.5:0),j*.866]);
function cellsIn(t,rx,ry,sp,a=1){const q=rng(11);for(const[hx,hy]of HEX){const j1=q(),j2=q(),j3=q(),x=hx*sp+(j1-.5)*12,y=hy*sp+(j2-.5)*12;if((x/rx)**2+(y/ry)**2>1.12)continue;
  const r=sp*(.40+.09*j3),dx=2.5*Math.sin(t*.8+j1*9),dy=2.5*Math.cos(t*.7+j2*9);
  circ(x+dx,y+dy,r,`rgba(255,214,221,${.5*a})`);circ(x+dx-r*.14,y+dy+r*.12,r*.34,`rgba(214,96,130,${.42*a})`)}}
function blobPts(rx,ry,t,wob=1,n=30){const p=[];for(let i=0;i<n;i++){const th=i/n*TAU,k=1+wob*(.045*Math.sin(3*th+t*.7)+.016*Math.sin(5*th-t*.55+1)+.034*Math.sin(2*th+t*.4+2));
  let y=Math.sin(th)*ry*k;if(y>0)y*=.86;p.push([Math.cos(th)*rx*k,y])}return p}
function mass(t,x,y,rx,ry,o={}){at(x,y,[o.sx||1,o.sy||1],o.rot||0,()=>{
  if(o.glow!==0)glow(0,0,rx*1.5,C.pink,.24*(o.glow??1));
  const p=blobPts(rx,ry,o.still?0:t,o.wob??1);
  smooth(p);const q=g.createLinearGradient(0,-ry,0,ry);q.addColorStop(0,'#FFB9C6');q.addColorStop(1,'#F28BA2');g.fillStyle=q;g.fill();
  g.save();g.clip();cellsIn(o.still?0:t,rx,ry,o.sp||64);
  const s=g.createLinearGradient(0,ry*.1,0,ry);s.addColorStop(0,'rgba(190,70,110,0)');s.addColorStop(1,'rgba(190,70,110,.35)');g.fillStyle=s;g.fillRect(-rx*1.2,0,rx*2.4,ry*1.2);
  ell(-rx*.38,-ry*.72,rx*.3,ry*.10,'rgba(255,255,255,.42)',-.16);g.restore();
  smooth(p);stroke(C.pinkD,o.rim||8);
  if(o.eyes!==0)alpha(o.eyes??1,()=>{const er=o.er||ry*.085;eyes(0,-ry*.12,er*5.4,er,t,{lx:o.lx,ly:o.ly,closed:o.closed,ph:o.ph??.4});
    for(const s of[-1,1])ell(s*er*4.4,-ry*.12+er*1.9,er*1.05,er*.6,'rgba(236,92,128,.35)')})})}
// The mass seen close up, as rolling country. hill(x) is the skyline.
const hill=x=>640-150*Math.exp(-(((x-960)/620)**2))+34*Math.sin(x/260)+15*Math.sin(x/97+1);
const _h=rng(23),HC=[];for(let j=0;j<11;j++)for(let i=-14;i<46;i++)HC.push([i*78+(j&1?39:0)+(_h()-.5)*16,j*66+(_h()-.5)*14,27+_h()*9,_h()*TAU]);
function land(t,x0,x1,o={}){const top=x=>hill(x)+4*Math.sin(t*1.1+x/140);
  const path=()=>{g.beginPath();g.moveTo(x0,1700);for(let x=x0;x<=x1;x+=24)g.lineTo(x,top(x));g.lineTo(x1,1700);g.closePath()};
  path();const q=g.createLinearGradient(0,480,0,1250);q.addColorStop(0,'#FFB9C6');q.addColorStop(.55,'#F590A6');q.addColorStop(1,'#C75A7A');g.fillStyle=q;g.fill();
  g.save();g.clip();for(const[x,j,r,p]of HC){if(x<x0-60||x>x1+60)continue;const y=top(x)+44+j,a=clamp(1-j/760);circ(x+2*Math.sin(t*.8+p),y+2*Math.cos(t*.7+p),r,`rgba(255,214,221,${.48*a})`);circ(x-r*.14,y+r*.12,r*.34,`rgba(214,96,130,${.4*a})`)}g.restore();
  g.beginPath();for(let x=x0;x<=x1;x+=24)x>x0?g.lineTo(x,top(x)):g.moveTo(x,top(x));stroke(C.pinkL,9);
  if(o.eyes!==0){eyes(960,top(960)+150,150,25,t,{lx:o.lx,ly:o.ly,closed:o.closed,ph:.4});for(const s of[-1,1])ell(960+s*122,top(960)+200,28,15,'rgba(236,92,128,.35)')}}
function cell(t,x,y,r,o={}){at(x,y,o.s??1,o.rot||0,()=>{if(o.glow)glow(0,0,r*2.4,o.col||C.pink,.3);circ(0,0,r,o.col||C.pink);stroke(o.rim||C.pinkD,r*.14);ell(-r*.3,-r*.5,r*.3,r*.13,'rgba(255,255,255,.5)',-.5);
  if(o.nuc){circ(0,-r*.06,r*.56,'#F2809B');stroke('#D65F82',r*.07)}eyes(0,-r*.08,r*.66,r*.13,t,{ph:o.ph||1,lx:o.lx,ly:o.ly,closed:o.closed})})}

// ---------- tools ----------
const TOOLS=['fork','drill','scissors','straw','saw','ladle','tongs','sieve'];
const TCOL={fork:C.gold,drill:C.mint,scissors:C.orange,straw:C.sky,saw:C.gold,ladle:C.mint,tongs:C.orange,sieve:C.sky};
function tool(n,x,y,s,r=0,t=0){at(x,y,s,r,()=>{const w=C.ink,k='#C9DCE6',h='#2C6A88';
  switch(n){
  case'fork':line([[0,30],[0,-14]],w,8);g.beginPath();g.moveTo(-14,-46);g.lineTo(-14,-26);g.quadraticCurveTo(-14,-12,0,-12);g.quadraticCurveTo(14,-12,14,-26);g.lineTo(14,-46);stroke(w,7);line([[0,-46],[0,-14]],w,7);break;
  case'drill':{rr(-15,-2,30,30,9,h);rr(-9,-14,18,14,5,k);g.beginPath();g.moveTo(-10,-14);g.lineTo(10,-14);g.lineTo(0,-56);g.closePath();g.fillStyle=w;g.fill();stroke(w,4);
    for(let i=0;i<3;i++){const f=((i/3+t*2.2)%1),yy=-16-34*f,hw=9*(1-f);line([[-hw,yy],[hw,yy-6]],'#7FA3B5',4)}break}
  case'scissors':{const o=.32+.24*Math.sin(t*7);for(const q of[-1,1]){g.save();g.rotate(q*o);line([[0,4],[0,-46]],q>0?k:w,8);circ(q*3,20,11);stroke(C.orange,7);g.restore()}circ(0,0,4,h);break}
  case'straw':line([[0,34],[0,-22],[17,-44]],w,10);for(let i=0;i<3;i++)line([[-3,24-i*18],[3,18-i*18]],C.sky,5);break;
  case'saw':{g.beginPath();g.moveTo(-11,12);for(let i=0;i<6;i++){g.lineTo(-19,8-i*10);g.lineTo(-9,3-i*10)}g.lineTo(5,-54);g.lineTo(11,12);g.closePath();g.fillStyle=w;g.fill();rr(-13,10,26,24,9,h);break}
  case'ladle':line([[8,-50],[8,4]],w,8);g.beginPath();g.arc(-6,8,19,0,Math.PI);g.closePath();g.fillStyle=w;g.fill();stroke(w,4);break;
  case'tongs':{const o=.16+.12*Math.sin(t*5);for(const q of[-1,1]){g.save();g.translate(0,28);g.rotate(q*o);line([[0,0],[q*5,-40],[0,-72]],q>0?k:w,8);g.restore()}break}
  case'hammer':line([[0,34],[0,-26]],'#E9C48A',9);rr(-24,-46,48,24,7,w);stroke(k,4);break;
  case'case':line([[-10,-2],[-10,-14],[10,-14],[10,-2]],w,6);rr(-30,-2,60,42,9,'#C98A4B');stroke('#8E5A2B',5);line([[-14,0],[-14,38]],'#8E5A2B',4);line([[14,0],[14,38]],'#8E5A2B',4);break;
  case'plank':rr(-58,-14,116,20,6,'#E9C48A');stroke('#B98A4A',5);break;
  case'sieve':line([[0,34],[0,2]],w,8);circ(0,-22,22,'rgba(244,248,250,.22)');stroke(w,7);for(const q of[-8,2,12])line([[q-2,-34],[q-2,-10]],k,3);line([[-15,-22],[15,-22]],k,3);break;
  }})}
// ---------- bacteria ----------
function bact(t,x,y,s,col,o={}){if(s<=.01)return;const ph=o.ph||0,f=o.flip?-1:1,bob=o.bob===0?0:4*Math.sin(t*2.1+ph*3);at(x,y+bob*s,[s*f,s],(o.rot||0)*f+.05*Math.sin(t*1.7+ph*2),()=>{
  const rim=RIM[col]||C.navy,sp=o.speed||1;
  for(const q of[-1,0,1]){g.beginPath();for(let i=0;i<=12;i++){const u=i/12,xx=-36-u*46,yy=q*9*(1+u*.9)+Math.sin(u*7-t*9*sp+ph+q)*7*u;i?g.lineTo(xx,yy):g.moveTo(xx,yy)}stroke(rim,4.5)}
  if(o.glow)glow(0,0,90,col,o.glow);
  rr(-44,-25,88,50,25,col);stroke(rim,5);rr(-30,-17,38,8,4,'rgba(255,255,255,.45)');circ(-24,6,4.5,rgba(rim,.55));circ(-10,11,3.5,rgba(rim,.55));
  eyes(22,-4,17,4.6,t,{ph:ph+.7,lx:o.lx??.3,ly:o.ly||0,closed:o.closed});
  if(o.hat){g.beginPath();g.arc(12,-22,20,Math.PI,TAU);g.closePath();g.fillStyle='#FFE27A';g.fill();stroke('#D8A02A',4);line([[-12,-22],[40,-22]],'#D8A02A',6)}
  if(o.tool){const k=o.tk??1;alpha(Math.min(1,k*3),()=>{const swing=(o.work||0)*.35*Math.sin(t*8+ph);line([[38,6],[53,2]],rim,6);tool(o.tool,58,-8,.8*k,.3+swing,t+ph)})}
})}
// ---------- leftovers ----------
function crumb(kind,x,y,s,r=0,a=1){if(s<=.01)return;alpha(a,()=>at(x,y,s,r,()=>{switch(kind){
  case 0:circ(0,0,15,'#FFE3A6');stroke('#E2B45E',4);circ(-5,-5,4,'#FFF6DE');break;                       // soft crumb  -> fork
  case 1:g.beginPath();for(let i=0;i<6;i++){const q=i/6*TAU;g.lineTo(18*Math.cos(q),18*Math.sin(q))}g.closePath();g.fillStyle='#A9EBD6';g.fill();stroke('#4FB79B',5);break; // hard lump -> drill
  case 2:g.beginPath();g.moveTo(-26,0);g.bezierCurveTo(-13,-18,-6,16,8,0);g.quadraticCurveTo(16,-10,26,0);stroke('#CF6A45',11);stroke('#FFB495',6);break;               // strand -> scissors
  case 3:g.beginPath();g.moveTo(0,-19);g.quadraticCurveTo(17,4,0,16);g.quadraticCurveTo(-17,4,0,-19);g.fillStyle='#BFE8FF';g.fill();stroke('#5FB0DE',4);break;             // drop -> straw
}}))}
// ---------- steroid: four fused rings ----------
const RINGS=(()=>{const R=46,q=Math.sqrt(3)*R,ring=(cx,cy,r,n,rot)=>Array.from({length:n},(_,k)=>[cx+r*Math.cos(rot+TAU*k/n),cy+r*Math.sin(rot+TAU*k/n)]);
  const a=[ring(0,0,R,6,Math.PI/6),ring(q,0,R,6,Math.PI/6),ring(1.5*q,-1.5*R,R,6,Math.PI/6)];
  // five-sided ring sharing the right edge of ring three
  const x0=2*q,y0=-1.5*R,h=R/2,rad=h/Math.sin(Math.PI/5),ap=h/Math.tan(Math.PI/5);a.push(ring(x0+ap,y0,rad,5,Math.PI/5+Math.PI-0*1));
  const ps=a.flat(),mx=(Math.min(...ps.map(p=>p[0]))+Math.max(...ps.map(p=>p[0])))/2,my=(Math.min(...ps.map(p=>p[1]))+Math.max(...ps.map(p=>p[1])))/2;return a.map(r=>r.map(p=>[p[0]-mx,p[1]-my]))})();
function steroid(x,y,s,o={}){if(s<=.01)return;at(x,y,s,o.rot||0,()=>{if(o.glow!==0)glow(0,0,230,C.sky,.42);RINGS.forEach((r,i)=>{const sp=(o.split||[0,0,0,0])[i],dir=[[-1,.5],[-.35,1],[.35,-1],[1,-.4]][i];
  g.save();g.translate(dir[0]*sp*95,dir[1]*sp*80);const c=r.reduce((m,p)=>[m[0]+p[0]/r.length,m[1]+p[1]/r.length],[0,0]);g.translate(c[0],c[1]);g.rotate(sp*(i%2?.7:-.7));g.translate(-c[0],-c[1]);
  g.beginPath();r.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle='rgba(116,203,255,.22)';g.fill();stroke(o.col||C.sky,13);r.forEach(p=>circ(p[0],p[1],9,'#DDF3FF'));g.restore()})})}

// ---------- the family tree of genes: a branching coral ----------
const CORAL=(()=>{const tips=8,T=[];const l1=[[-105,-190],[105,-190]],l2=[[-265,-300],[-80,-345],[80,-345],[265,-300]];
  for(let i=0;i<tips;i++){const a=lerp(-2.86,-.28,i/(tips-1));T.push([Math.cos(a)*500,-190+Math.sin(a)*370])}
  const segs=[],add=(a,b,w,i0,i1,k)=>segs.push({a,b,w,i0,i1,k});
  add([0,0],[0,-95],46,0,7,0);l1.forEach((p,i)=>add([0,-95],p,36,i*4,i*4+3,1));l2.forEach((p,i)=>add(l1[i>>1],p,27,i*2,i*2+1,2));T.forEach((p,i)=>add(l2[i>>1],p,20,i,i,3));return{T,segs}})();
function segPath(s,f=1){const[ax,ay]=s.a,[bx,by]=s.b,cx=lerp(ax,bx,.12),cy=lerp(ay,by,.62);const n=14;g.beginPath();for(let i=0;i<=n;i++){const u=i/n*f,v=1-u;const x=v*v*ax+2*u*v*cx+u*u*bx,y=v*v*ay+2*u*v*cy+u*u*by;i?g.lineTo(x,y):g.moveTo(x,y)}}
// lit: array of {i, f(0..1), col}; grow 0..1
function coral(t,x,y,s,o={}){at(x,y,s,0,()=>{const gr=o.grow??1,lit=o.lit||[],hide=o.hide||[];
  g.save();g.rotate(.012*Math.sin(t*.7));
  const segF=k=>clamp(gr*4-k);
  for(const[pass,c,dw]of[[0,'#123F57',12],[1,C.coral0,0]])for(const q of CORAL.segs){const f=segF(q.k);if(f<=0)continue;segPath(q,f);stroke(c,q.w+dw)}
  for(const q of CORAL.segs){const f=segF(q.k);if(f<1)continue;segPath(q,1);stroke(rgba(C.coral1,.6),q.w*.32)}
  for(const l of lit){if(l.f<=0)continue;const path=CORAL.segs.filter(q=>q.i0<=l.i&&q.i1>=l.i);path.forEach(q=>{const f=clamp(l.f*4-q.k);if(f<=0)return;segPath(q,f);g.save();const cc=q.k<2&&!l.q?'#FFEBC2':l.col;g.shadowColor=cc;g.shadowBlur=30;stroke(cc,q.w*(q.k==3?.8:.5));g.restore();if(q.k==3){segPath(q,f);stroke('rgba(255,255,255,.55)',q.w*.18)}})}
  CORAL.T.forEach((p,i)=>{if(segF(3)<1&&gr<1)return;const l=lit.find(q=>q.i===i),on=l?clamp(l.f*4-3):0,k=o.r||34;
    if(on>0)glow(p[0],p[1],k*3.4,l.col,.5*on);circ(p[0],p[1],k,mix('#123F57',l?l.col:C.coral0,on));stroke(on>.5?'#FFFFFF':C.coral1,on>.5?5:4);
    if(on>.2&&l.tool)tool(l.tool,p[0],p[1]+4,.62*back((on-.2)/.8),0,t);if(on>.2&&l.q)text('?',p[0],p[1]+3,k*1.3,C.navy,800)});
  g.restore()})}
const tipXY=(x,y,s,i)=>[x+CORAL.T[i][0]*s,y+CORAL.T[i][1]*s];

// ---------- small sea animals ----------
function sheller(t,x,y,s,o={}){if(s<=.01)return;at(x,y-Math.abs(Math.sin(t*5+(o.ph||0)))*5*s,[s*(o.flip?-1:1),s],0,()=>{const c=o.col||'#9CD6E8',d='#4C93B0'; // a round-backed little animal with a banded shell
  for(let i=0;i<4;i++){const lx=-34+i*21;line([[lx,14],[lx+7*Math.sin(t*10+i*1.6+(o.ph||0)),33]],d,6)}
  for(const q of[0,10]){g.beginPath();g.moveTo(44,-8);g.quadraticCurveTo(66,-34-q,82,-26-q+4*Math.sin(t*3+q));stroke(d,4)}
  g.beginPath();g.ellipse(0,10,54,44,0,Math.PI,TAU);g.quadraticCurveTo(58,22,44,22);g.lineTo(-46,22);g.quadraticCurveTo(-58,20,-54,10);g.closePath();g.fillStyle=c;g.fill();stroke(d,5);
  for(const q of[-26,-4]){g.beginPath();g.ellipse(q,14,12,42,0,Math.PI*1.08,Math.PI*1.72);stroke(d,4)}
  eyes(34,2,15,4.4,t,{ph:o.ph||0,lx:.3})})}
function shell(x,y,s,r=0,a=1){if(s<=.01)return;alpha(a,()=>at(x,y,s,r,()=>{const d='#4C93B0';g.beginPath();g.ellipse(0,10,54,46,0,Math.PI,TAU);g.quadraticCurveTo(58,24,42,22);g.quadraticCurveTo(0,8,-42,22);g.quadraticCurveTo(-58,24,-54,10);g.closePath();g.fillStyle='#A9DDEC';g.fill();stroke(d,5);
  for(const q of[-26,-2,22]){g.beginPath();g.ellipse(q,14,12,42-Math.abs(q)*.25,0,Math.PI*1.06,Math.PI*1.66);stroke(d,4)}ell(-22,-20,13,5,'rgba(255,255,255,.6)',-.6)}))}
function fish(t,x,y,s,bone){at(x,y,s,0,()=>{ // resting; bone 0..1 fades body to a tidy fishbone
  alpha(1-bone,()=>{ell(0,0,92,46,'#7FC0D8');stroke('#3F87A5',6);g.beginPath();g.moveTo(-84,0);g.lineTo(-134,-36);g.quadraticCurveTo(-116,0,-134,36);g.closePath();g.fillStyle='#7FC0D8';g.fill();stroke('#3F87A5',6);g.beginPath();g.arc(24,0,34,-1.1,1.1);stroke('#3F87A5',5);
    g.beginPath();g.arc(56,-10,8,.25,Math.PI-.25);stroke(C.navy,5)});
  alpha(bone,()=>{line([[-104,0],[44,0]],C.bone,9);for(let i=0;i<5;i++){const X=-66+i*24,h=16+9*Math.sin((i+1)/6*Math.PI);line([[X-6,-h],[X,0],[X-6,h]],C.bone,7)}g.beginPath();g.moveTo(-104,0);g.lineTo(-134,-28);g.moveTo(-104,0);g.lineTo(-134,28);stroke(C.bone,8);
    ell(68,0,30,27,C.bone);g.beginPath();g.arc(74,-6,7,.25,Math.PI-.25);stroke(C.navy,5)})})}
function alga(t,x,y,s,o={}){if(s<=.01)return;at(x,y,s,.12*Math.sin(t+(o.ph||0)),()=>{const c=o.col||'#7ADB6E';if(o.glow)glow(0,0,64,c,.35);circ(0,0,27,c);stroke(o.rim||'#3E9E4C',5);ell(-9,-13,8,4,'rgba(255,255,255,.5)',-.5);eyes(0,-1,17,4,t,{ph:o.ph,closed:o.closed})})}
// Claude's pushback is carried by an inspection lamp: a small round submersible. Not a logo.
function sub(t,x,y,s,o={}){const b=5*Math.sin(t*1.5);
  if(o.aim){const[ax,ay]=o.aim,a=Math.atan2(ay-(y+b),ax-x),L=Math.hypot(ax-x,ay-y),w=o.w||170;g.save();g.translate(x,y+b);g.rotate(a);const q=g.createLinearGradient(40*s,0,L+w,0);q.addColorStop(0,'rgba(226,214,255,.40)');q.addColorStop(.75,'rgba(226,214,255,.16)');q.addColorStop(1,'rgba(226,214,255,0)');g.fillStyle=q;g.beginPath();g.moveTo(45*s,-12*s);g.lineTo(L+w,-w);g.lineTo(L+w,w);g.lineTo(45*s,12*s);g.closePath();g.fill();g.restore()}
  at(x,y+b,s,0,()=>{const f=o.flip?-1:1;g.scale(f,1);rr(-66,-8,24,16,6,'#8F78D6');for(const q of[-1,1])ell(-72,q*(8+10*Math.abs(Math.sin(t*9))),6,14,'#E4DAFF');
    circ(0,0,50,C.lilac);stroke('#8F78D6',7);rr(-14,-66,28,18,8,'#8F78D6');circ(8,-2,31,'#EAF6FF');stroke('#8F78D6',5);eyes(12,-2,21,5.4,t,{ph:.9,lx:o.lx??.5,ly:o.ly??.3});ell(-22,-30,12,5,'rgba(255,255,255,.55)',-.7);
    rr(40,14,22,20,7,'#8F78D6');circ(64,24,8,'#FFFBE8')})}

// ---------- chrome: tags, captions ----------
const TAG={Conjecture:C.orange,Published:C.sky,Untested:'#FFFFFF'};
function chip(kind,a){alpha(a,()=>{const c=TAG[kind],w=268,h=62,x=W-70-w,y=56+(1-a)*-14;rr(x,y,w,h,31,'rgba(4,20,34,.78)');
  if(kind==='Published'){g.fillStyle=c;g.fill()}else{g.save();if(kind==='Untested')g.setLineDash([13,11]);stroke(c,4);g.restore()}
  const ink=kind==='Published'?C.navy:c,ix=x+38,iy=y+h/2;
  if(kind==='Published'){rr(ix-10,iy-13,20,26,4);stroke(ink,3.5);line([[ix-4,iy-4],[ix+4,iy-4]],ink,3);line([[ix-4,iy+4],[ix+4,iy+4]],ink,3)}
  else if(kind==='Conjecture'){circ(ix,iy-4,10);stroke(ink,3.5);line([[ix-4,iy+11],[ix+4,iy+11]],ink,3.5)}
  else text('?',ix,iy+2,34,ink,800);
  text(kind,x+64,iy+2,30,ink,700,'left')})}
function wrap(s,size,max){g.font=F(600,size);if(g.measureText(s).width<=max)return[s];const w=s.split(' ');let best=null;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),b=w.slice(i).join(' '),m=Math.max(g.measureText(a).width,g.measureText(b).width);if(!best||m<best[0])best=[m,[a,b]]}return best[1]}
function caption(s,a=1){alpha(a,()=>{const z=40,L=wrap(s,z,1180),lh=52,w=Math.max(...L.map(q=>g.measureText(q).width))+64,h=L.length*lh+26,y=1040-h;rr(W/2-w/2,y,w,h,20,'rgba(3,14,24,.80)');L.forEach((q,i)=>text(q,W/2,y+13+lh*(i+.5)+2,z,'#FFFFFF',600))})}
