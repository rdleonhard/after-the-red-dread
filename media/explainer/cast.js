'use strict';
// ---------- cast for this film: red algae, the Apothecary, the climber and its crew, the escape pod, the ones who tap out ----------
const RED='#E8485E',REDD='#9E2140',REDL='#FF9AA2';RIM[RED]=REDD;
const GREY='#8395A1';RIM[GREY]='#56656F';
// the four poisons, lowest layer first
const PO=[{n:'Bromoform',c:'#7FE3C4'},{n:'Furanones',c:'#C3AEFF'},{n:'Peroxide and reactive bromine',c:'#FF9A52'},{n:'Kainic acid',c:'#FF5FA8'}];
function happy(x,y,gap,r){for(const s of[-1,1]){g.beginPath();g.arc(x+s*gap/2,y+r*.5,r*1.05,Math.PI+.2,TAU-.2);stroke(C.navy,r*.62)}}
const oval=(rx,ry,n=40)=>Array.from({length:n},(_,i)=>{const a=i/n*TAU;return[Math.cos(a)*rx,Math.sin(a)*ry]});

// a red alga hanging from the surface. L = length, o.eat 0..1 eaten from the tip
function redAlga(t,x,y,L,o={}){const ph=o.ph||0,w0=o.w||L*.17,e=1-(o.eat||0),n=22;at(x,y,1,0,()=>{
  if(o.glow!==0)glow(0,L*.5,L*.75,RED,.22*(o.glow??1));
  const mid=u=>[(L*.10*Math.sin(t*.8+ph)+L*.05*Math.sin(t*1.3+ph*2+u*3))*u*u,L*u],wd=u=>w0*Math.pow(Math.sin(Math.PI*clamp(.06+.94*u/Math.max(e,.05)*.97,0,1)),.6);
  const Lp=[],Rp=[];for(let i=0;i<=n;i++){const u=i/n*e,m=mid(u),w=i===n?(e<1?wd(u)*.9:0):wd(u)*(1+.06*Math.sin(u*14+t*1.2+ph));Lp.push([m[0]-w,m[1]]);Rp.push([m[0]+w,m[1]])}
  g.beginPath();Lp.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));Rp.reverse().forEach(p=>g.lineTo(p[0],p[1]));g.closePath();
  const q=g.createLinearGradient(0,0,0,L);q.addColorStop(0,REDD);q.addColorStop(.35,RED);q.addColorStop(1,REDL);g.fillStyle=q;g.fill();stroke(REDD,o.rim||7);
  g.beginPath();for(let i=0;i<=n;i++){const m=mid(i/n*e*.93);i?g.lineTo(m[0],m[1]):g.moveTo(m[0],m[1])}stroke(rgba(REDD,.55),o.rim?o.rim*.6:4);
  if(o.eyes){const m=mid(.3*e+.02),r=o.er||w0*.13;eyes(m[0],m[1],r*5,r,t,{ph,lx:o.lx,ly:o.ly??.6,closed:o.closed})}})}
const algaTip=(t,x,y,L,o={})=>{const e=1-(o.eat||0),ph=o.ph||0;return[x+(L*.10*Math.sin(t*.8+ph)+L*.05*Math.sin(t*1.3+ph*2+e*3))*e*e,y+L*e]};
function flask(x,y,s,col,rot=0,q=0){if(s<=.01)return;at(x,y,s,rot,()=>{circ(0,10,19,col);stroke(C.ink,4.5);rr(-7,-24,14,20,3,'rgba(244,248,250,.3)');stroke(C.ink,4.5);line([[-10,-24],[10,-24]],C.ink,6);circ(-7,5,4.5,'rgba(255,255,255,.65)');if(q)text('?',0,13,26,C.navy,800)})}
// one of the Apothecary: a crimson bacterium with a flask
function apoth(t,x,y,s,o={}){bact(t,x,y,s,RED,o);if(o.flask)flask(x+(o.flip?-1:1)*62*s,y-10*s+4*Math.sin(t*2.1+(o.ph||0)*3)*s,s*.95*(o.fk??1),o.flask,(o.flip?-1:1)*.3)}

// ---------- the climber: a soft vase with a ring of short arms round the opening on top ----------
const SLOT=[[-24,2],[26,14],[-20,46],[24,58],[2,84],[2,28],[-34,74]];
function climber(t,x,y,s,o={}){if(s<=.01)return;const ph=o.ph||0,a=o.a??1,tox=o.tox||0,dead=o.grey||0,base=mix(mix('#BFE9F2',o.tint||'#BFE9F2',tox*.75),'#7C8B96',dead),rim=o.burn?mix('#F2FCFF','#FF8A3D',o.burn):mix('#F2FCFF','#93A3AD',dead);
  at(x,y+(o.bob===0?0:6*Math.sin(t*1.3+ph)*s),s,(o.rot||0)+.03*Math.sin(t*1.1+ph),()=>{alpha(a,()=>{
    if(o.glow)glow(0,10,210,o.glowc||C.gold,o.glow);
    // arms round the opening
    for(let i=0;i<5;i++){const bx=-44+i*22,sw=o.arms??1;g.beginPath();for(let k=0;k<=8;k++){const u=k/8,xx=bx*(1+u*.55)+Math.sin(u*4+t*2.2+i*1.3+ph)*9*u*sw,yy=-92-u*(o.reach||58);k?g.lineTo(xx,yy):g.moveTo(xx,yy)}stroke(rgba(base,.9),13);stroke(rim,3.5)}
    const body=()=>{g.beginPath();g.moveTo(-50,-92);g.bezierCurveTo(-86,-40,-84,70,-44,104);g.quadraticCurveTo(0,124,44,104);g.bezierCurveTo(84,70,86,-40,50,-92);g.closePath()};
    body();g.fillStyle=rgba(base,.50);g.fill();
    (o.crew||[]).forEach((c,i)=>{const p=SLOT[i%SLOT.length],k=c.k??1;if(k<=0)return;bact(t,p[0],p[1],.36*Math.min(1,k),c.dead?GREY:c.c,{ph:i*1.7+ph,flip:i%2,closed:c.dead||c.closed,tool:c.tool,work:c.work,glow:c.glow,bob:c.dead?0:1,speed:c.dead?.1:1,lx:.2})});
    if(o.stitch>0){g.save();body();g.clip();alpha(o.stitch,()=>{const n=7,col=o.stitchc||'#FFD98A';for(let i=-n;i<=n;i++){const k=clamp(o.stitch*2.2-Math.abs(i)/n);if(k<=0)continue;line([[i*30-60*k,-100],[i*30+110*k-60*k,-100+190*k]],rgba(col,.75),4);line([[i*30+60*k,-100],[i*30-110*k+60*k,-100+190*k]],rgba(col,.75),4)}});g.restore()}
    body();stroke(rim,o.stitch>0?lerp(6,10,o.stitch):6);
    ell(0,-92,50,13,rgba(C.navy,.55));stroke(rim,5);ell(-48,-30,9,30,'rgba(255,255,255,.4)',.12);
    if(o.nerve>0){alpha(o.nerve,()=>{for(const q of[-1,1]){g.beginPath();g.moveTo(q*62,-40);for(let k=1;k<=6;k++)g.lineTo(q*(62-(k%2?16:-2))+4*Math.sin(t*40+k),-40+k*22);g.save();g.shadowColor='#FFF2A8';g.shadowBlur=18;stroke('#FFF2A8',5);g.restore()}})}
    const er=9.5,ey=-52;if(o.eyes!==0){if(o.happy)happy(0,ey,er*5.4,er);else eyes(0,ey,er*5.4,er,t,{ph:ph+.4,lx:o.lx,ly:o.ly,closed:o.closed});for(const q of[-1,1])ell(q*er*4.3,ey+er*2,er*1.05,er*.6,'rgba(120,190,215,.45)')}
  })})}
// the escape pod: an egg with the crew looking out
function pod(t,x,y,s,o={}){if(s<=.01)return;at(x,y,s,(o.rot||0)+.1*Math.sin(t*2+1),()=>{glow(0,0,120,C.gold,.4);ell(0,0,40,50,'#FFF1C9');stroke('#D8A02A',6);ell(-13,-24,10,6,'rgba(255,255,255,.8)',-.5);
  circ(0,6,22,'#11506C');stroke('#D8A02A',4);eyes(0,6,17,4.6,t,{ph:.3,lx:o.lx,ly:o.ly})})}

// ---------- the ones who wait: a jelly and a sponge ----------
function jelly(t,x,y,s,o={}){if(s<=.01)return;at(x,y,s,o.rot||0,()=>{alpha(o.a??.9,()=>{const c=o.col||'#9CC8F0',p=o.still?0:Math.sin(t*2.4+(o.ph||0));
  for(let i=0;i<5;i++){g.beginPath();for(let k=0;k<=8;k++){const u=k/8,xx=-40+i*20+Math.sin(u*5+t*2+i)*7*u,yy=6+u*70;k?g.lineTo(xx,yy):g.moveTo(xx,yy)}stroke(rgba(c,.8),6)}
  g.beginPath();g.ellipse(0,8,58+4*p,52-4*p,0,Math.PI,TAU);g.quadraticCurveTo(0,26,-58-4*p,8);g.closePath();g.fillStyle=rgba(c,.75);g.fill();stroke('#E4F4FF',5);ell(-22,-24,14,6,'rgba(255,255,255,.55)',-.5);
  eyes(0,-10,34,6.5,t,{ph:o.ph,closed:o.closed,ly:o.ly})})})}
function sponge(t,x,y,s,o={}){if(s<=.01)return;at(x,y,s,0,()=>{const c='#E8C27A',d='#A8793A';smooth(oval(1,1,24).map(([a,b],i)=>[a*(58+7*Math.sin(i*2.1))*(1-.25*b),b*78-70]));g.fillStyle=c;g.fill();stroke(d,6);
  [[-22,-104,9],[18,-112,7],[30,-40,8],[-30,-34,7],[2,-20,6]].forEach(([a,b,r])=>circ(a,b,r,rgba(d,.7)));ell(0,-140,26,9,rgba(d,.8));eyes(0,-72,34,7,t,{ph:1.2,closed:o.closed,ly:o.ly})})}

// ---------- the ones who tap out: plain small animals, never named ----------
const WK=['#8FD3C8','#B9A7F0','#F0B27A','#F29AC0','#FFD98A'];
function walker(t,x,y,s,kind,o={}){if(s<=.01)return;const c=o.col||WK[kind%5],d=mix(c,C.navy,.45),mv=o.walk?1:0,ph=o.ph||0;at(x,y-Math.abs(Math.sin(t*6+ph))*5*s*mv,[s*(o.flip?-1:1),s],0,()=>{alpha(o.a??1,()=>{
  if(o.glow)glow(0,-30,150,c,o.glow);
  if(kind===0){for(let i=4;i>=0;i--){const xx=-64+i*26,yy=-22+6*Math.sin(t*6*mv+i*1.1+ph);circ(xx,yy,i===4?26:21,c);stroke(d,5)}eyes(46,-26,16,4.6,t,{ph,lx:.4})}
  else if(kind===1){for(let i=0;i<4;i++){const lx=-34+i*21;line([[lx,-6],[lx+7*Math.sin(t*10*mv+i*1.6),12]],d,6)}g.beginPath();g.ellipse(0,-10,56,48,0,Math.PI,TAU);g.quadraticCurveTo(60,2,44,2);g.lineTo(-46,2);g.quadraticCurveTo(-60,0,-56,-10);g.closePath();g.fillStyle=c;g.fill();stroke(d,6);for(const q of[-26,-4,18]){g.beginPath();g.ellipse(q,-6,12,44,0,Math.PI*1.08,Math.PI*1.72);stroke(d,4)}eyes(34,-20,15,4.6,t,{ph,lx:.4})}
  else if(kind===2){for(let i=0;i<6;i++){const lx=-50+i*20;line([[lx,-8],[lx+9*Math.sin(t*11*mv+i*1.9),14]],d,5)}rr(-62,-48,124,46,23,c);stroke(d,6);for(const q of[-28,0,28])line([[q,-46],[q,-6]],rgba(d,.5),4);eyes(40,-28,15,4.6,t,{ph,lx:.4});for(const q of[0,9]){g.beginPath();g.moveTo(56,-40);g.quadraticCurveTo(76,-64-q,90,-58-q);stroke(d,4)}}
  else if(kind===3){g.beginPath();for(let i=0;i<10;i++){const a=i/10*TAU-Math.PI/2+.06*Math.sin(t*5*mv+i),r=i%2?30:62;g.lineTo(Math.cos(a)*r,-34+Math.sin(a)*r)}g.closePath();g.fillStyle=c;g.fill();stroke(d,6);eyes(0,-34,20,5,t,{ph,lx:.4})}
  else{rr(-26,-64,52,66,22,c);stroke(d,6);circ(0,-92,30,c);stroke(d,6);line([[-26,-44],[-44,-18+6*Math.sin(t*6*mv)]],d,7);line([[26,-44],[44,-18-6*Math.sin(t*6*mv)]],d,7);for(const q of[-12,12])line([[q,2],[q+5*Math.sin(t*8*mv+q),22]],d,8);eyes(4,-94,22,5.2,t,{ph,lx:.3})}
  })})}

// ---------- small props ----------
function gear(x,y,r,rot,col,lab){at(x,y,1,rot,()=>{g.beginPath();for(let i=0;i<16;i++){const a=i/16*TAU,k=i%2?1:.78;g.lineTo(Math.cos(a-.1)*r*k,Math.sin(a-.1)*r*k);g.lineTo(Math.cos(a+.1)*r*k,Math.sin(a+.1)*r*k)}g.closePath();g.fillStyle=col;g.fill();stroke(mix(col,C.navy,.4),r*.09);circ(0,0,r*.5,mix(col,'#FFFFFF',.35))});if(lab)text(lab,x,y+2,r*.42,C.navy,800)}
function talk(x,y,s,mode,t,col=C.ink){if(s<=.01)return;at(x,y,s,0,()=>{g.beginPath();g.roundRect(-52,-36,104,62,24);g.moveTo(-18,24);g.lineTo(-28,46);g.lineTo(2,26);g.fillStyle=mode===2?'#FFE9A8':'rgba(244,248,250,.92)';g.fill();
  if(mode===1){g.save();g.beginPath();g.roundRect(-46,-30,92,50,18);g.clip();const q=rng(Math.floor(t*14)+3);for(let i=0;i<26;i++)line([[-46+q()*92,-30+q()*50],[-46+q()*92,-30+q()*50]],rgba(C.navy,.25+q()*.5),3);g.restore()}
  else for(const q of[-22,0,22])circ(q,-5+(mode===2?4*Math.sin(t*8+q):0),mode===2?9:7,C.navy)})}
function mapCard(t,x,y,s,k,o={}){if(s<=.01)return;at(x+(o.shake||0)*8*Math.sin(t*40),y,s,(o.rot||0)+.02*Math.sin(t*1.3),()=>{rr(-110,-140,220,280,14,'#F3E9D6');stroke('#B98A4A',6);const P=[[-60,100],[30,60],[-40,0],[50,-50],[0,-110]],sc=o.scr||0;
  if(sc<1)alpha(1-sc,()=>{g.save();g.setLineDash([10,12]);g.beginPath();P.forEach((p,i)=>{if(i/(P.length-1)<=k+.01)i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});stroke('#8E5A2B',6);g.restore();P.forEach((p,i)=>{if(i&&i<4&&k>=i/4)circ(p[0],p[1],12,[C.mint,C.gold,C.orange][i-1]);if(i&&i<4&&k>=i/4)stroke('#8E5A2B',4)});if(k>=1)text('▲',0,-112,30,'#C0392B',800)});
  if(sc>0)alpha(sc,()=>{const q=rng(5);g.beginPath();for(let i=0;i<22;i++){const X=-80+q()*160,Y=-110+q()*220;i?g.lineTo(X,Y):g.moveTo(X,Y)}stroke(rgba(PO[3].c,.8),5);text('?',0,14,150,'#8E5A2B',800)})})}
// one particle of each poison
function ptl(kind,x,y,s,r=0,a=1){if(s<=.01||a<=.01)return;const c=PO[kind].c;alpha(a,()=>at(x,y,s,r,()=>{
  if(kind===0){line([[0,0],[-13,11]],rgba(c,.8),4);line([[0,0],[13,11]],rgba(c,.8),4);line([[0,0],[0,-16]],rgba(c,.8),4);circ(0,0,7,'#E9FFF7');for(const[p,q]of[[-13,11],[13,11],[0,-16]])circ(p,q,8.5,c)}
  else if(kind===1){g.beginPath();for(let i=0;i<5;i++){const q=i/5*TAU-Math.PI/2;g.lineTo(13*Math.cos(q),13*Math.sin(q))}g.closePath();stroke(c,5);circ(0,-13,5,'#F1EAFF');line([[11,9],[24,16]],c,5);circ(26,17,6,c)}
  else if(kind===2){g.beginPath();for(let i=0;i<8;i++){const q=i/8*TAU,R=i%2?6:19;g.lineTo(R*Math.cos(q),R*Math.sin(q))}g.closePath();g.fillStyle=c;g.fill();circ(0,0,5,'#FFF3D6')}
  else{g.beginPath();g.moveTo(0,-19);g.lineTo(11,0);g.lineTo(0,19);g.lineTo(-11,0);g.closePath();g.fillStyle=c;g.fill();stroke('#FFD3E8',3)}}))}
// a field of one poison drifting down through a box
function rain(t,kind,x0,x1,y0,y1,n,s=1,a=1,seed=1){const q=rng(seed*31+kind);for(let i=0;i<n;i++){const X=q(),Y=q(),v=q(),p=q(),h=y1-y0,y=y0+(((Y*h+t*(22+30*v))%h)+h)%h,f=Math.min(1,(y-y0)/40,(y1-y)/40);ptl(kind,lerp(x0,x1,X)+14*Math.sin(t*.8+p*9),y,s*(.7+.5*v),t*(.3+v*.6)*(p>.5?1:-1)+p*6,a*clamp(f)*(.55+.4*p))}}
