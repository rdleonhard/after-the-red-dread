'use strict';
let TL,SC,DUR;
function setTL(tl){TL=tl;DUR=tl.duration;SC=Object.fromEntries(tl.scenes.map(s=>[s.name,s]))}
// cue: start of the k-th spoken phrase in line i of a scene (phrases split at the narrator's own pauses)
const K=(s,i,k=0)=>{const l=SC[s].lines[i];return k&&l.gaps[k-1]?l.gaps[k-1][1]:l.t0};
// a point f of the way through line i
const Lt=(s,i,f=0)=>{const l=SC[s].lines[i];return l.t0+f*(l.t1-l.t0)};
const TITLE='The Layers of the Dread',URL_='github.com/rdleonhard/after-the-red-dread',BY='Robert Donald Leonhard, J.D., LL.M.';
const SEAS=[['#2FB4B4','#11708A','#0A3E5C'],['#14607A','#0A3450','#04172A'],['#07263C','#051A2C','#020C18']];
function deepSea(t,d,o={}){const i=d<.5?0:1,f=d<.5?d*2:d*2-1,c=SEAS[i].map((a,k)=>mix(a,SEAS[i+1][k],f));sea(t,{top:c[0],mid:c[1],bot:c[2],rays:lerp(2.1,0,clamp(d*1.5)),...o})}
function surface(t,y=70){g.beginPath();g.moveTo(0,-10);for(let x=0;x<=W+30;x+=30)g.lineTo(x,y+12*Math.sin(x/150+t*1.1)+6*Math.sin(x/61-t*1.6));g.lineTo(W,-10);g.closePath();g.fillStyle='rgba(222,250,246,.30)';g.fill();g.beginPath();for(let x=0;x<=W+30;x+=30)g.lineTo(x,y+12*Math.sin(x/150+t*1.1)+6*Math.sin(x/61-t*1.6));stroke('rgba(235,255,250,.65)',7)}
const CREWC=[C.gold,C.sky,C.orange,C.mint,C.lilac,'#FF9FC0','#B8F27A'],CREWT=['fork','straw','scissors','drill','sieve','tongs','ladle'];
const crewOf=(n,o={})=>Array.from({length:n},(_,i)=>({c:CREWC[i],tool:o.tools?CREWT[i]:null,work:o.work,...(o.each?o.each(i):{})}));

// ================= the mountain: the whole sea in one picture =================
const BY0=870,BH=150,BX0=220,BX1=1380,AX=[330,520,700,890,1070,1260];
const bandY=i=>[BY0-BH*(i+1),BY0-BH*i],shelfY=i=>i<4?BY0-BH*i-55:215;
function twig(x,y,h,k,col,n=3){if(k<=0)return;line([[x,y],[x,y-h*.45*Math.min(1,k*2)]],col,9);for(let i=0;i<n;i++){const f=clamp(k*2-1-i*.15),a=-Math.PI/2+(i-(n-1)/2)*(1.5/n),by=y-h*.45,ex=x+Math.cos(a)*h*.62*f,ey=by+Math.sin(a)*h*.62*f;if(f<=0)continue;line([[x,by],[ex,ey]],col,7);circ(ex,ey,8*f+3,col)}}
function mountain(t,o={}){deepSea(t,o.depth??.42,{rays:.6});surface(t,64);const ba=o.bands||[1,1,1,1];
  for(let i=0;i<4;i++){const[y0,y1]=bandY(i),a=ba[i];if(a<=0)continue;alpha(a,()=>{rr(BX0,y0+5,BX1-BX0,BH-10,26,rgba(PO[i].c,.10+.05*i));stroke(rgba(PO[i].c,.55),3);rain(t,i,BX0+30,BX1-30,y0+12,y1-12,13,.62,1,i+2)})}
  floor(955,'#08263C',1,'#164660');
  alpha(o.shelves??1,()=>{for(let i=0;i<5;i++){const y=shelfY(i);rr(1420,y,560,24,12,'#1B4A63');stroke('#2F7896',4)}});
  alpha(o.algae??1,()=>AX.forEach((x,i)=>redAlga(t,x,58,150+30*Math.sin(i*2.3),{ph:i*1.9,glow:.7})));
  if(o.apo>0)AX.forEach((x,i)=>{if(i%2)return;apoth(t,x+78,150+16*Math.sin(i),.55*pop(o.apo,i*.08,.5),{ph:i,flask:PO[(i/2|0)%4].c,flip:i%4===2})});
}
// ================= 1 title =================
function s_title(t){mountain(t,{bands:[.55,.55,.55,.55],shelves:.5});climber(t,800,905,.7,{crew:crewOf(3),ly:-1});
  const a=pop(t,K('title',0)-.35,.6);at(W/2,410,.7+.3*a,0,()=>label(TITLE,0,0,120,C.ink,a));
  label("Leonhard's conjecture",W/2,545,66,C.gold,ramp(t,K('title',1)-.15,.5));label(BY,W/2,640,36,'#D5E6EE',ramp(t,K('title',1)+.5,.7));
}
// ================= 2 looking up =================
function s_up(t){const s='up',z=lerp(1.9,1,ramp(t,Lt(s,0,.3),2.6));g.save();g.translate(800,985);g.scale(z,z);g.translate(-800,-985);
  const ba=[0,1,2,3].map(i=>ramp(t,Lt(s,4)+i*.75,.6)*(.55+.15*i));
  mountain(t,{bands:ba,algae:ramp(t,Lt(s,0,.6),1),apo:t-Lt(s,3,.1),shelves:ramp(t,Lt(s,5),1)});
  const food=env(t,K(s,1,1),Lt(s,2),.4,.5),bad=env(t,Lt(s,2),Lt(s,3),.3,.6);if(food>0)glow(800,150,640,C.gold,.34*food);if(bad>0)glow(800,150,700,RED,.42*bad);
  label('the Apothecary',800,305,74,REDL,env(t,Lt(s,3,.25),Lt(s,4)-.1,.4,.4));
  // the ones who wait
  const st=ramp(t,K(s,5,1)-.1,2.4),jy=lerp(690,925,st);jelly(t,1150+40*Math.sin(t*.7)*(1-st),jy,.9,{still:st>.3,closed:st>.5,ph:1});sponge(t,1290,958,.62,{closed:t>K(s,5,1)});
  label('the Pho',1215,760,76,'#BFDDF7',env(t,Lt(s,6,.45),Lt(s,7)-.1,.35,.4));
  const up=ramp(t,Lt(s,7,.1),2.2);climber(t,640,lerp(905,800,up),.75,{crew:crewOf(3),ly:-1,glow:.3*up});
  label('the Neophyte',640,640,76,C.gold,pop(t,Lt(s,7,.62),.45));
  g.restore()}
// ================= 3 who the poison is aimed at =================
function tintSea(t,i,d){deepSea(t,d??[.7,.58,.46,.34][i],{rays:.5+.3*i});g.fillStyle=rgba(PO[i].c,.07);g.fillRect(0,0,W,H);const q=g.createLinearGradient(0,0,0,520);q.addColorStop(0,rgba(RED,.10+.08*i));q.addColorStop(1,rgba(RED,0));g.fillStyle=q;g.fillRect(0,0,W,520)}
function s_crew(t){const s='crew';tintSea(t,0,.62);rain(t,0,150,1770,-20,930,26,1.15,ramp(t,SC.crew.t0,1),4);rain(t,1,150,1770,-20,930,12,1.1,ramp(t,SC.crew.t0+1,1),5);
  const hit=Lt(s,1,.12),dead=i=>t>hit+i*.75,all=ramp(t,Lt(s,2,.1),1.6),back_=ramp(t,Lt(s,3)-.35,.6);
  const fl=env(t,hit-.1,hit+3,.1,.5);
  alpha(1-back_,()=>climber(t,860,600+110*all,2.5,{crew:crewOf(4,{each:i=>({dead:dead(i)})}),rot:.5*all,grey:.75*all,closed:all>.4,arms:1-all,ly:t<hit?-.4:.5,lx:0}));
  for(let i=0;i<4;i++){const k=clamp((t-(hit+i*.75-.6))/.6);if(k>0&&k<1){const p=SLOT[i];ptl(i%2,lerp(860+(i%2?500:-500),860+p[0]*2.5,ease(k)),lerp(120,600+p[1]*2.5,ease(k)),1.5,t*4,1)}if(dead(i)&&t<hit+i*.75+.35){const p=SLOT[i];glow(860+p[0]*2.5,600+p[1]*2.5,110,PO[i%2].c,.7*(1-(t-hit-i*.75)/.35))}}
  alpha(back_,()=>climber(t,860,600,2.5,{crew:crewOf(4,{tools:1,work:1}),glow:.35,ly:-.5}));
  label('its crew',1400,470,92,C.gold,env(t,K(s,1,1)-.1,Lt(s,2)-.1,.35,.4));
  const a=env(t,K(s,1,1),Lt(s,2)-.1,.35,.4);alpha(a,()=>line([[1250,500],[1010,610]],C.gold,6));
}
// ================= 4 how the climb works =================
function s_loop(t){const s='loop',X=980,Y=560;tintSea(t,1,.6);rain(t,0,150,1770,-20,930,20,1.1,1,7);
  const tox=ramp(t,Lt(s,0,.45),Lt(s,1,.1)-Lt(s,0,.45)),board=Lt(s,1,.42),bail=Lt(s,1,.82),P=[560,790],again=Lt(s,3,.05),join=Lt(s,3,.62);
  const inPod=ramp(t,board,.7),drop=ramp(t,bail,1.5),gone=ramp(t,bail+.2,2.6);
  // the old body: soaks, then is left behind
  if(gone<1)climber(t,X+140*gone,Y+260*gone,2.0,{crew:crewOf(4,{tools:1,work:1,each:i=>({k:1-clamp(inPod*4-i*.6)})}),tox,tint:PO[0].c,grey:gone,a:1-gone,rot:.6*gone,closed:tox>.8||gone>0,arms:1-gone,ly:.2});
  for(let i=0;i<7;i++){const u=((t*.45+i/7)%1),a=i/7*TAU+1;if(t<bail&&t>Lt(s,0,.4))ptl(0,X+Math.cos(a)*lerp(430,60,u),Y+Math.sin(a)*lerp(330,50,u),1.1*(1-u*.6),t*3+i,Math.min(1,u*5)*(1-u))}
  // the pod
  const re=ramp(t,again,1.4),px=lerp(X,P[0],ease(drop)),py=lerp(Y+40,P[1],ease(drop))-Math.sin(drop*Math.PI)*-60;
  const cx=lerp(P[0],X,ease(re)),cy=lerp(P[1],Y,ease(re));
  if(re>0)climber(t,cx,cy,2.0*back(re),{crew:crewOf(5,{tools:1,each:i=>({k:i<4?clamp(re*3-1.2-i*.2):ramp(t,join+.9,.4),glow:i===4?.5*env(t,join+.9,join+2.6,.3,.6):0})}),glow:.3*re,ly:-.4,happy:t>join+1.2});
  pod(t,re>0?cx:px,re>0?cy+30:py,1.25*pop(t,board,.5)*(1-ramp(t,again+.5,.6)),{ly:drop>0&&re<=0?.6:0});
  label('the escape pod',P[0]+20,P[1]-150,74,C.gold,env(t,Lt(s,2,.35),again,.35,.4));
  // one new specialist
  const j=ramp(t,join,1.0);if(j>0&&t<join+1.1)bact(t,lerp(-120,X-40,ease(j)),lerp(300,Y+20,ease(j))-Math.sin(j*Math.PI)*90,1.0*(1-.6*ramp(t,join+.7,.4)),CREWC[4],{tool:CREWT[4],ph:2,glow:.5});
}
// ================= the four layers =================
const NUM=['one','two','three','four'],CX=700,CY=640,CS=2.0,Q=[1215,520];
function gauge(t,lv,a=1){alpha(a,()=>{const x=96,y1=880,h=118;rr(x-32,y1-4*h-70,64,4*h+84,32,'rgba(4,20,34,.62)');for(let i=0;i<4;i++)rr(x-18,y1-h*(i+1)+4,36,h-8,12,rgba(PO[i].c,Math.floor(lv)===i?.95:.32));circ(x,y1-4*h-34,17,RED);stroke(REDD,4);const my=y1-h*lv;circ(x+50,my,14,'#F2FCFF');stroke(C.navy,4);line([[x+24,my],[x+34,my]],'#F2FCFF',6)})}
function header(t,s,i){const a=ramp(t,SC[s].t0+.5,.4),b=pop(t,K(s,0,1)-.12,.45);label('Layer '+NUM[i],760,92,54,C.muted,a);at(760,176,.8+.2*b,0,()=>label(PO[i].n,0,0,i===2?76:94,PO[i].c,clamp(b)))}
function shelf(){rr(1500,846,560,30,15,'#1B4A63');stroke('#2F7896',5)}
function leaver(t,s,i,kind,item){const go=Lt(s,i,.3),a=ramp(t,Lt(s,1),.7),k=clamp((t-go)/3.4),x=lerp(1640,2110,k*k),hop=pop(t,Lt(s,i)-.1,.4);shelf();walker(t,x,846,1.2,kind,{walk:t>go,a,ph:kind});if(hop>0&&item)alpha(a,()=>at(x+6,846-160-6*Math.sin(t*3),hop,0,item))}
function bubble(r){circ(Q[0],Q[1],r,'rgba(4,20,34,.72)');stroke('rgba(244,248,250,.85)',6);const a=Math.atan2(Q[1]-CY,Q[0]-CX-120);line([[CX+150,CY-10],[Q[0]-Math.cos(a)*r,Q[1]-Math.sin(a)*r]],'rgba(244,248,250,.6)',5)}
function layerBase(t,s,i){tintSea(t,i);rain(t,i,150,1500,210,920,22,1.05,1,i+11);gauge(t,i+.5,ramp(t,SC[s].t0+.4,.5));header(t,s,i)}
// ---- 5 far field
function s_far(t){const s='far';layerBase(t,s,0);const hit=Lt(s,2,.42),rec=Lt(s,3,0),arr=rec+1.5,ok=t>arr;
  climber(t,CX,CY,CS,{crew:[{c:C.gold,dead:t>hit},{c:C.sky},{c:C.orange},{c:C.mint,k:ramp(t,arr,.5),glow:.5*env(t,arr,arr+2,.3,.6)}],ly:-.3,lx:.5,closed:t>hit&&t<hit+.5});
  const qa=ramp(t,Lt(s,1,.5),.6);alpha(qa,()=>{bubble(175);
    const old=1-ramp(t,arr-.5,.5);alpha(old,()=>bact(t,Q[0]-20,Q[1]+62,1.25,t>hit?GREY:C.gold,{closed:t>hit,ph:1,bob:t>hit?0:1,speed:t>hit?.1:1}));
    const j=ramp(t,rec+.2,1.3);if(j>0)bact(t,lerp(-140,Q[0]-20,ease(j)),lerp(360,Q[1]+62,ease(j))-Math.sin(j*Math.PI)*120,1.25,C.mint,{ph:2,glow:ok?.45:0,tool:null});
    gear(Q[0]+24,Q[1]-62,56,t>hit&&!ok?hit*1.6:t*1.6,t>hit&&!ok?GREY:C.gold,'B12');
    for(let i=0;i<3;i++){const k=clamp((t-(hit-1.0+i*.14))/.9);if(k>0&&k<1)ptl(0,lerp(Q[0]+420,Q[0]+24,ease(k)),lerp(Q[1]-430+i*90,Q[1]-62,ease(k)),1.6,t*5+i,1)}
    if(t>hit&&t<hit+.4)glow(Q[0]+24,Q[1]-62,150,PO[0].c,.8*(1-(t-hit)/.4));
    if(ok)for(let i=0;i<5;i++){const u=((t*.6+i/5)%1),a=i/5*TAU+t*.1;ptl(0,Q[0]-20+Math.cos(a)*lerp(230,30,u),Q[1]+62+Math.sin(a)*lerp(200,20,u),1.4*(1-u*.8),t*3+i,Math.min(1,u*5)*(1-u*.7))}});
  leaver(t,s,5,0,()=>gear(0,0,38,t,C.gold,'B12'));
}
// ---- 6 near field
function s_near(t){const s='near';layerBase(t,s,1);const jam=Lt(s,1,.5),quiet=Lt(s,2,0),loud=Lt(s,3,.3),wob=env(t,K(s,2,1)-.1,loud,.6,.7);
  climber(t,CX+70*Math.sin(t*.9)*wob,CY+20*Math.sin(t*1.7)*wob,CS,{crew:crewOf(4,{each:i=>({closed:t>quiet&&t<loud})}),rot:.36*Math.sin(t*1.5)*wob,lx:wob?Math.sin(t*5):.4,ly:-.2,happy:t>loud+.6});
  alpha(ramp(t,SC.near.t0+1.6,.6),()=>{bubble(185);
    bact(t,Q[0]-88,Q[1]+70,1.05,C.gold,{ph:1,lx:.6,ly:-.5});bact(t,Q[0]+88,Q[1]+70,1.05,C.sky,{ph:2,flip:1,lx:.6,ly:-.5});
    const m=t<jam?0:t<loud?1:2,k=t<quiet?1:t<loud?1-ramp(t,quiet,1.0):pop(t,loud,.45);talk(Q[0],Q[1]-52,1.25*k*(m===2?1.15:1),m,t);
    for(let i=0;i<4;i++){const u=clamp((t-(jam-.95+i*.12))/.85);if(u>0&&u<1)ptl(1,lerp(Q[0]-380+i*250,Q[0]-30+i*20,ease(u)),lerp(Q[1]-470,Q[1]-55,ease(u)),1.5,t*4+i,1)}
    if(t>jam&&t<loud)for(let i=0;i<3;i++)ptl(1,Q[0]-70+i*70+8*Math.sin(t*3+i),Q[1]-140-10*Math.sin(t*2+i*2),1.2,t+i*2,.9*k)});
  leaver(t,s,4,2,()=>talk(0,0,.72,2,t));
}
// ---- 7 contact
function s_contact(t){const s='contact';layerBase(t,s,2);const b0=K(s,1,0)+.2,tau=Lt(s,2,.3),st=Lt(s,3,.3),fin=Lt(s,4,0);
  const burn=env(t,b0,tau+.6,.2,.8),sk=ramp(t,st,2.4),orb=i=>{const a=i/6*TAU+t*.35;return[CX+Math.cos(a)*300,CY-20+Math.sin(a)*290]};
  climber(t,CX,CY,CS*(1+.04*ramp(t,fin,1)),{crew:crewOf(5),burn:burn*(.5+.5*Math.sin(t*11)),closed:burn>.5,stitch:sk,stitchc:t>fin?mix('#FFD98A','#FFFFFF',.3+.3*Math.sin(t*6)):'#FFD98A',glow:t>fin?.3:0,glowc:PO[2].c,happy:t>fin+.5,ly:-.2});
  for(let i=0;i<8;i++){const u=((t*.7+i/8)%1),a=i/8*TAU+2,tgt=t>tau+.4?orb(i%6):[CX+Math.cos(a)*150,CY+Math.sin(a)*190];ptl(2,lerp(CX+Math.cos(a)*620,tgt[0],ease(u)),lerp(CY+Math.sin(a)*520,tgt[1],ease(u)),1.5*(1-.5*u),t*4+i,Math.min(1,u*6)*(u>.9?(1-u)*10:1))}
  for(let i=0;i<6;i++){const p=orb(i);crumb(3,p[0],p[1],1.5*pop(t,tau+i*.12,.4),0,1)}
  label('taurine',1215,400,84,C.sky,env(t,tau+.3,st+.2,.35,.4));label('collagen',1215,400,84,'#FFD98A',env(t,st+.5,Lt(s,5)-.1,.35,.4));
  leaver(t,s,5,1,null);
}
// ---- 8 the bite
function s_bite(t){const s='bite';tintSea(t,3);[[150,1.2],[320,3],[1190,4.4],[1360,.4],[1530,2.2]].forEach(([x,ph],i)=>redAlga(t,x,-14,190+30*Math.sin(i*2),{ph,glow:.6}));
  rain(t,3,150,1500,210,920,22,1.05,1,14);gauge(t,3.5,ramp(t,SC[s].t0+.4,.5));header(t,s,3);
  const ner=env(t,K(s,1,1),Lt(s,2),.2,.5),mp=Lt(s,2,.12),hitT=Lt(s,3,.62),scr=ramp(t,hitT,.5),k=clamp((t-K(s,2,1))/(Lt(s,2,1)-K(s,2,1)));
  climber(t,CX,CY,CS,{crew:crewOf(6),nerve:Math.max(ner*(.55+.45*Math.sin(t*26)),scr*.5*(.5+.5*Math.sin(t*20))),lx:scr?Math.sin(t*8):.5,ly:scr?0:-.4,closed:ner>.6});
  mapCard(t,Q[0],Q[1]+10,1.05*pop(t,mp,.5),k,{scr,shake:env(t,hitT,hitT+.9,.05,.6)});
  const ap=ramp(t,Lt(s,3)-.4,.6);apoth(t,Q[0]+20,205,.9*ap,{ph:1,flip:1,rot:-.5,flask:t<hitT-1.0?PO[3].c:null,ly:.8});
  const f=clamp((t-(hitT-1.0))/1.0);if(f>0&&f<1)ptl(3,Q[0]-40,lerp(240,Q[1],f*f),3.2,t*7,1);if(t>hitT&&t<hitT+.5)glow(Q[0],Q[1],260,PO[3].c,.8*(1-(t-hitT)/.5));
  leaver(t,s,4,3,()=>mapCard(t,0,0,.36,1,{scr:1}));
}
// ================= 9 the summit =================
function s_summit(t){const s='summit',S0=SC.summit.t0,E=Lt(s,1,.78),eat=.34*ramp(t,E,11),o={eat,ph:.6};deepSea(t,.12);surface(t,64);
  [[250,250,1.1],[520,300,3.1],[1400,290,4.4],[1680,240,2.2]].forEach(([x,L,ph])=>redAlga(t,x,50,L,{ph,glow:.6}));
  redAlga(t,960,46,500,{...o,eyes:1,w:92,rim:9,ly:1,er:11,closed:t>E&&Math.sin(t*5)>.2});
  const tip=algaTip(t,960,46,500,o),k=ramp(t,S0+.2,E-S0-.3),cs=1.85,x=lerp(960,tip[0],k),y=lerp(1330,tip[1]+92*cs+16,k),on=t>E;
  const glowK=ramp(t,Lt(s,3,.45),.6),meal=ramp(t,Lt(s,4)-.2,.5);
  if(meal>0)for(let i=0;i<16;i++){const u=((t*.55+i/16)%1),a=i/16*TAU+i;ptl(i%4,lerp(x+Math.cos(a)*720,x,ease(u)),lerp(y-190+Math.sin(a)*520,y-175,ease(u)),1.4*(1-.6*u),t*3+i,meal*Math.min(1,u*5)*(1-u*u))}
  climber(t,x+(on?5*Math.sin(t*13):0),y,cs,{crew:crewOf(7,{tools:t>Lt(s,3,.4),work:1,each:i=>({glow:.4*glowK})}),bob:0,arms:on?2.2:1,reach:on?70:58,ly:-1,happy:on&&t>Lt(s,2),glow:.25+.25*glowK,stitch:1});
  apoth(t,880,170,.62,{ph:1,ly:1,lx:.4});apoth(t,1050,200,.62,{ph:2,flip:1,ly:1,lx:.4});
  const a=pop(t,Lt(s,2,.2),.5);at(430,650,.8+.2*a,0,()=>label('the Alchemist',0,0,92,C.gold,clamp(a)));
  const b=pop(t,Lt(s,2,.66),.5);at(1500,760,.8+.2*b,0,()=>label('the Rosicrewship',0,0,70,C.mint,clamp(b)));alpha(clamp(b)*(1-ramp(t,Lt(s,4),.5)),()=>line([[1290,740],[x+150,y+40]],C.mint,5));
}
// ================= 10 the turn =================
const KIDS=[[330,0],[590,2],[850,1],[1110,3],[1370,5],[1630,4]];
function s_turn(t){const s='turn',stop=Lt(s,1,.1),unk=Lt(s,2,.2),eatU=Lt(s,2,.5),ros=Lt(s,3,0),k=ramp(t,ros,1.6),AP=[[620,235],[1020,215],[1420,235]];deepSea(t,lerp(.16,.4,k));
  alpha(1-k,()=>{surface(t,64);[560,960,1360].forEach((x,i)=>redAlga(t,x,50,170,{ph:i*2,glow:.6}));
    AP.forEach(([x,y],j)=>{apoth(t,x,y,.8,{ph:j*1.4,flip:j===2,ly:.8,lx:t>stop?Math.sin(t*2+j)*.8:.3,flask:t<stop?PO[(Math.floor(t/1.2)+j)%4].c:null});label('?',x+10,y-78,70,REDL,pop(t,Lt(s,1,.55)+j*.16,.4)*(1-ramp(t,unk+.4,.4)))})});
  const ax=960,ay=lerp(650,330,k),as=lerp(1.9,1.15,k),mouth=[ax,ay-92*as-30];
  if(t<stop+.9)AP.forEach(([x,y],j)=>{for(let n=0;n<2;n++){const T=t-j*.4-n*.6,c=Math.floor(T/1.2),u=(T/1.2)%1;if(u<0||c*1.2+j*.4+n*.6>stop-.2)continue;const f=clamp(u/.75);if(f>=1)continue;flask(lerp(x+50,mouth[0],f),lerp(y,mouth[1],f)-Math.sin(f*Math.PI)*90,.95,PO[(c+j+n*2)%4].c,f*5*(j-1||1))}});
  const uf=clamp((t-unk)/(eatU-unk));if(uf>0&&uf<1)flask(lerp(1070,mouth[0],uf),lerp(215,mouth[1],uf*uf),1.5,GREY,uf*3,1);
  const got=ramp(t,eatU,1.2);if(t>eatU&&t<eatU+.6)glow(ax,ay,330,C.gold,.7*(1-(t-eatU)/.6));
  if(k>0)KIDS.forEach(([x,kind],i)=>{const f=ramp(t,ros+.5+i*.16,.8);if(f<=0)return;g.beginPath();g.moveTo(ax,ay+124*as);g.bezierCurveTo(ax,ay+124*as+170,lerp(ax,x,f),640,lerp(ax,x,f),lerp(ay+124*as,700,f));stroke(rgba(C.gold,.8),8)});
  climber(t,ax,ay,as*(1+.1*got),{crew:crewOf(7,{tools:1,work:t<stop+1}),stitch:got,glow:.2+.3*got,ly:k?.4:-.8,happy:t>stop+.5,arms:t<stop+.9?1.8:1});
  if(k>0)KIDS.forEach(([x,kind],i)=>{const f=pop(t,ros+1.0+i*.16,.5),me=kind===4?ramp(t,Lt(s,4)-.1,.4):0;if(me>0){glow(x,740,230,C.gold,.65*me);circ(x,745,118+6*Math.sin(t*4));g.save();g.setLineDash([16,14]);stroke(rgba(C.gold,me),6);g.restore()}if(kind===5){if(f>0)fish(t,x,775+6*Math.sin(t*2),.6*f,0)}else walker(t,x,820-18*me*Math.abs(Math.sin(t*4)),1.15*f,kind,{col:WK[i%5],ph:i,flip:x<960})});
  label('the Ros',1560,360,112,C.gold,pop(t,Lt(s,3,.82),.5));
}
// ================= 11 the whole mountain =================
function s_tree(t){const s='tree',z=lerp(1.45,1,ramp(t,SC.tree.t0+.1,2.4));g.save();g.translate(1100,330);g.scale(z,z);g.translate(-1100,-330);mountain(t,{});
  sponge(t,1500,958,.55,{closed:1});jelly(t,1660,925,.7,{still:1,closed:1});
  const names=ramp(t,Lt(s,2)-.1,.5);
  for(let i=0;i<4;i++){const y=shelfY(i),gr=ramp(t,Lt(s,1)+i*.45,1.3);walker(t,1520,y,.5*pop(t,Lt(s,0,.5)+i*.15,.4),[0,2,1,3][i],{ph:i});twig(1700+i*36,y,96,gr,WK[[0,2,1,3][i]]);
    const[y0,y1]=bandY(i);label(PO[i].n,800,(y0+y1)/2,i===2?46:54,PO[i].c,ramp(t,Lt(s,2)-.1+i*.3,.4))}
  const top=ramp(t,Lt(s,1,.55),1.5),who=ramp(t,K(s,3,1)-.1,.5),y=shelfY(4);glow(1640,y-60,260,C.gold,.25*top+.3*who);
  twig(1760,y,128,top,C.gold,5);climber(t,1560,y-52,.42,{crew:crewOf(5),bob:0,stitch:1,happy:1,glow:.4*who});
  if(who>0)[[1455,y-150,0],[1640,y-170,1],[1500,y-60,2]].forEach(([x,yy,i])=>bact(t,x,yy,.5*pop(t,K(s,3,1)-.1+i*.12,.4),CREWC[i],{tool:CREWT[i],ph:i,flip:i===1,work:1}));
  g.restore()}
// ================= end card =================
function s_end(t){const T=t-SC.end.t0;mountain(t,{bands:[.5,.5,.5,.5],shelves:.4});climber(t,300,890,.8,{crew:crewOf(5,{tools:1}),happy:1,stitch:1,ly:-.5});
  [[1500,2],[1690,4]].forEach(([x,kd],i)=>walker(t,x,952,.8*pop(T,.4+i*.2,.5),kd,{ph:i,flip:1}));
  const a=pop(T,.45,.6);at(W/2,330,.8+.2*a,0,()=>label('An open call to test it.',0,0,126,C.ink,a));
  const b=pop(T,1.3,.5);alpha(clamp(b),()=>at(W/2,494,.85+.15*b,0,()=>{g.font=F(700,52);const w=g.measureText(URL_).width+110;rr(-w/2,-54,w,108,54,C.gold);text(URL_,0,3,52,C.navy,700)}));
  label(BY,W/2,632,38,'#D5E6EE',ramp(T,2.0,.7));
}
const FN={title:s_title,up:s_up,crew:s_crew,loop:s_loop,far:s_far,near:s_near,contact:s_contact,bite:s_bite,summit:s_summit,turn:s_turn,tree:s_tree,end:s_end};
const WIPE=.95;
function waveClip(f){const y=lerp(H+90,-90,f);return()=>{g.beginPath();g.moveTo(-40,H+10);for(let x=-40;x<=W+40;x+=40)g.lineTo(x,y+34*Math.sin(x/170+f*7)+16*Math.sin(x/71-f*5));g.lineTo(W+40,H+10);g.closePath()}}
function draw(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
  const i=TL.scenes.findIndex((s,n)=>t<s.t1||n===TL.scenes.length-1),s=TL.scenes[i],nx=TL.scenes[i+1],pv=TL.scenes[i-1];
  const paint=n=>{g.save();FN[n](t);g.restore()};
  let a=s.name,b=null,f=0;
  if(nx&&t>nx.t0-WIPE/2){a=s.name;b=nx.name;f=ease((t-nx.t0+WIPE/2)/WIPE)}
  else if(pv&&t<s.t0+WIPE/2){a=pv.name;b=s.name;f=ease((t-s.t0+WIPE/2)/WIPE)}
  paint(a);
  if(b){g.save();waveClip(f)();g.clip();paint(b);g.restore();const wy=lerp(H+90,-90,f);g.beginPath();for(let x=-40;x<=W+40;x+=40)g.lineTo(x,wy+34*Math.sin(x/170+f*7)+16*Math.sin(x/71-f*5));stroke('rgba(210,240,248,.9)',14);
    const q=rng(7);for(let k=0;k<26;k++){const x=q()*W,yy=lerp(H+90,-90,f)+34*Math.sin(x/170+f*7)-10-q()*120*Math.sin(f*Math.PI);circ(x,yy,5+q()*13);stroke('rgba(220,245,252,.8)',4)}}
  // tag and caption for the line being spoken
  const all=TL.scenes.flatMap(z=>z.lines);
  const runs=[];for(const z of TL.scenes)z.lines.forEach((l,i)=>{const r=runs[runs.length-1];if(r&&r.tag===l.tag&&l.t0-r.t1<2.6){r.t1=l.t1;r.sc=z.t1}else runs.push({tag:l.tag,t0:i?l.t0:z.t0+.42,t1:l.t1,sc:z.t1})})
  runs.forEach((r,n)=>{const nx=runs[n+1],end=Math.min(r.sc-.05,nx&&nx.t0-r.t1<2.6?nx.t0-.08:r.t1+.9);if(r.tag)chip(r.tag,Math.min(ramp(t,r.t0-.1,.28),1-ramp(t,end-.2,.2)))});
  all.forEach((l,n)=>{const e=Math.min(l.t1+.35,(all[n+1]?.t0??1e9)-.02);if(t>=l.t0-.06&&t<e)caption(l.cap,Math.min(ramp(t,l.t0-.06,.12),1-ramp(t,e-.1,.1)))});
  const fi=ramp(t,0,.7),fo=1-ramp(t,DUR-.9,.85),k=Math.min(fi,fo);if(k<1){g.fillStyle=`rgba(2,10,18,${1-k})`;g.fillRect(0,0,W,H)}
}
