"""Original score and effects, synthesised from scratch, ducked under the voice. -> ../mix.wav"""
import json, os, wave, numpy as np
H=os.path.dirname(os.path.abspath(__file__)); SR=44100
J=json.load(open(H+'/sfx.json')); SC={n:(a,b) for n,a,b in J['scenes']}
voice=np.load(H+'/../wav/voice.npy').astype(np.float64); N=len(voice)
rs=np.random.RandomState(4)
def size(m):
    best=1<<int(np.ceil(np.log2(m)))
    for a in(9,15,25,27,45,75,81,125,135,225):
        k=a*(1<<max(0,int(np.ceil(np.log2(m/a))))); best=min(best,k) if k>=m else best
    return best
def filt(x,lo=None,hi=None,o=2):
    n=size(x.shape[-1]+4096); X=np.fft.rfft(x,n); f=np.fft.rfftfreq(n,1/SR)+1e-9; G=np.ones_like(f)
    if lo: G=G/np.sqrt(1+(lo/f)**(2*o))
    if hi: G=G/np.sqrt(1+(f/hi)**(2*o))
    return np.fft.irfft(X*G,n)[...,:x.shape[-1]]
def conv(x,ir):
    n=size(len(x)+len(ir)); return np.fft.irfft(np.fft.rfft(x,n)*np.fft.rfft(ir,n),n)[:len(x)]
def put(bus,t,x,v=1,pan=0):
    i=int(t*SR); 
    if i<0: x=x[-i:]; i=0
    m=min(len(x),N-i)
    if m<=0: return
    a=(pan+1)*np.pi/4; bus[0,i:i+m]+=x[:m]*v*np.cos(a)*1.2; bus[1,i:i+m]+=x[:m]*v*np.sin(a)*1.2
def box(x,w):                                   # centred moving average
    c=np.cumsum(np.concatenate([np.zeros(w//2+1),x,np.zeros(w-w//2)])); return (c[w:]-c[:-w])[:len(x)]/w
from functools import lru_cache
T=lambda d:np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
# ---------- music ----------
BPM=96; B=60/BPM; BAR=4*B; mus=np.zeros((2,N)); wet=np.zeros((2,N)); duckable=np.zeros((2,N))
CH=[[45,57,61,64,68],[42,57,61,64,66],[50,57,61,64,66],[40,56,59,64,66]]                 # A maj7, F#min7, D maj9, E add9
DK=[[42,54,57,61,64],[47,54,57,62,64],[50,57,61,64,66],[49,56,59,61,64]]                 # the pushback, darker
def scene(t):
    for n,(a,b) in SC.items():
        if a<=t<b: return n
    return 'end'
LV=dict(title=(1,.8,.0,.0),up=(1,.6,.3,.0),crew=(1,.5,.4,.0),loop=(.9,1,.9,.7),far=(.9,.8,.6,.4),near=(.9,.8,.6,.4),contact=(.9,1,.8,.6),bite=(1,.6,.7,.3),summit=(.9,1,.9,.8),turn=(.9,1,.9,.8),tree=(1,.7,.4,.0),end=(1,1,.8,.6))
PAT=[0,3,1,5,2,4,3,1, 2,0,4,3,5,1,2,4]
def pad(ms,d):
    t=T(d+1.6); e=np.minimum(1,t/1.1)*np.clip((d+1.6-t)/1.6,0,1); L=np.zeros_like(t); R=np.zeros_like(t)
    for m in ms:
        for dt,s in((-.06,0),(.05,1),(0,2)):
            f=hz(m+dt); w=sum(np.sin(2*np.pi*f*k*t+rs.rand()*6.28)/k**1.9 for k in range(1,6))
            if s!=1: L+=w
            if s!=0: R+=w
    m=.82+.18*np.sin(2*np.pi*.23*t); return L*e*m,R*e*m
@lru_cache(None)
def pluck(m,d=.9):
    t=T(d); f=hz(m); return (np.sin(2*np.pi*f*t+1.5*np.exp(-t*16)*np.sin(2*np.pi*f*2.0*t))+.22*np.sin(2*np.pi*f*3*t)*np.exp(-t*12))*np.exp(-t*5.2)*np.minimum(1,t/.004)
@lru_cache(None)
def bass(m,d):
    t=T(d); f=hz(m); return np.tanh(1.5*(np.sin(2*np.pi*f*t)+.25*np.sin(4*np.pi*f*t)))*np.minimum(1,t/.012)*np.clip((d-t)/.09,0,1)*np.exp(-t*1.1)
def kick():
    t=T(.32); return np.sin(2*np.pi*(46*t+34*(1-np.exp(-t*30))/30*3))*np.exp(-t*11)*np.minimum(1,t/.003)
def hat(d=.05): t=T(d+.03); return filt(rs.randn(len(t)),6500,14000)*np.exp(-t/(d*.32))*np.minimum(1,t/.002)
def clack(): t=T(.09); return (np.sin(2*np.pi*1180*t)+.5*np.sin(2*np.pi*1730*t))*np.exp(-t*70)
K_,C_=kick(),clack()
nb=int(np.ceil(N/SR/BAR)); endt=N/SR
for b in range(nb):
    t0=b*BAR; s=scene(t0+BAR*.4); p,a,bs,pc=LV[s]; ch=(DK if s=='bite' else CH)[b%4]
    last=t0+BAR>endt-2.4
    if last and t0>endt-2.4: break
    if last: ch=CH[0]; pc=0
    L,R=pad([m if i else m+12 for i,m in enumerate(ch)],BAR if not last else 1.6); i=int(t0*SR); m=min(len(L),N-i); mus[0,i:i+m]+=.034*p*L[:m]; mus[1,i:i+m]+=.034*p*R[:m]
    if bs and not last:
        r=ch[0]-12 if ch[0]>42 else ch[0]
        for q,d in((0,1.35),(1.5,.45),(2.5,1.2)): put(mus,t0+q*B,bass(r+(7 if q==1.5 and b%2 else 0),d*B),.17*bs)
    ext=ch[1:]+[ch[1]+12,ch[2]+12]
    for k in range(8):
        if last: 
            if k<5: put(wet,t0+k*B/2,pluck(ext[k%6]+12,1.4),.10,(k-2)*.25)
            continue
        if a<.6 and (k*3+b)%4: continue
        if (b*5+k*3)%7==6: continue
        put(wet,t0+k*B/2+(.018 if k%2 else 0),pluck(ext[PAT[(k+8*(b%2))%16]%6]+12),.082*a*(1 if k%2==0 else .72),.45*np.sin(k*1.7+b))
    if pc and not last:
        for q in(0,2): put(mus,t0+q*B,K_,.30*pc)
        if b%4==3: put(mus,t0+3.5*B,K_,.18*pc)
        for k in range(8): put(mus,t0+k*B/2+(.018 if k%2 else 0),hat(.05 if k%2 else .03),(.055 if k%2 else .028)*pc,.3)
        for q in(1,3): put(mus,t0+q*B,C_,.035*pc,-.25)
# echo and a soft hall
D=int(.75*B*SR); 
for g,k in((.38,1),(.17,2),(.08,3)):
    e=np.roll(wet,k*D,axis=1); e[:,:k*D]=0; mus+=filt(e[::-1] if k%2 else e,300,3800)*g
mus+=wet
tt=T(1.9); IR=[filt(rs.randn(len(tt))*np.exp(-tt*3.4),250,5200)*.02 for _ in(0,1)]
mus=mus+.32*np.stack([conv(mus[c],IR[c]) for c in(0,1)])
# ---------- effects ----------
fx=np.zeros((2,N)); SCALE=[69,73,76,78,81,85,88,90,93]
def sweep(d,f0,f1,q=1.):
    t=T(d); f=f0*(f1/f0)**(t/d); return np.sin(2*np.pi*np.cumsum(f)/SR)
def noise(d,lo,hi,a=.4,p=1.6):
    t=T(d); u=t/d; return filt(rs.randn(len(t)),lo,hi)*np.sin(np.pi*u**a)**p
def mk(k,n):
    st=2**(SCALE[n%9]/12-69/12)
    if k=='pop': t=T(.13); return .34*sweep(.13,300*st,760*st)*np.exp(-t*30)*np.minimum(1,t/.003)
    if k=='plop': t=T(.4); return .5*sweep(.4,330,85)*np.exp(-t*9)*np.minimum(1,t/.004)
    if k=='drip': t=T(.16); return .26*sweep(.16,620*st,1250*st)*np.exp(-t*26)*np.minimum(1,t/.003)
    if k=='bubble':
        x=np.zeros(int(.42*SR))
        for i in range(3): 
            t=T(.11); s=.2*sweep(.11,(420+90*i)*st,(840+150*i)*st)*np.exp(-t*30)*np.minimum(1,t/.004); j=int(i*.12*SR); x[j:j+len(s)]+=s
        return x
    if k=='swish': return .55*noise(.5,500*st,2600*st,.7)
    if k=='wave':
        x=.62*noise(1.25,260,1900,.8); 
        for i in range(9): 
            t=T(.09); s=.10*sweep(.09,500+90*i,1000+160*i)*np.exp(-t*34); j=int((.25+i*.085)*SR); x[j:j+len(s)]+=s
        return x
    if k=='plink': t=T(1.3); f=hz(SCALE[n%9]); return .17*(np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*9)+.2*np.sin(4*np.pi*f*t))*np.exp(-t*4.4)*np.minimum(1,t/.003)
    if k=='bloom':
        x=np.zeros(int(2.4*SR))
        for i,m in enumerate([57,64,69,73,76,81]): t=T(2.0); s=.075*np.sin(2*np.pi*hz(m)*t)*np.exp(-t*2.1)*np.minimum(1,t/.02); j=int(i*.055*SR); x[j:j+len(s)]+=s
        return x
    if k=='tink': t=T(.5); return .10*(np.sin(2*np.pi*2350*t)+.6*np.sin(2*np.pi*3610*t))*np.exp(-t*15)
    if k=='ding': t=T(1.6); return .16*(np.sin(2*np.pi*1174.7*t)+.5*np.sin(2*np.pi*2820*t)*np.exp(-t*4))*np.exp(-t*3.2)
    if k=='snip': 
        x=np.zeros(int(.16*SR)); 
        for j,v in((0,.7),(.06,1)): t=T(.045); s=v*.42*filt(rs.randn(len(t)),2600,8200)*np.exp(-t*85); i=int(j*SR); x[i:i+len(s)]+=s
        return x
    if k=='drill': t=T(.9); return .075*filt(np.sign(np.sin(2*np.pi*(150*t+18*t*t)))*(1+.5*np.sin(2*np.pi*27*t)),180,1300)*np.sin(np.pi*t/.9)**.6
    if k=='knock': t=T(.16); return .4*np.sin(2*np.pi*(190+22*n)*t)*np.exp(-t*34)*np.minimum(1,t/.002)
    if k=='squeak': t=T(.2); return .22*sweep(.2,500*st,640*st)*np.sin(np.pi*t/.2)
    if k=='wobble': t=T(1.1); return .32*np.sin(2*np.pi*np.cumsum(150+55*np.sin(2*np.pi*5.2*t)*np.exp(-t*1.4))/SR)*np.exp(-t*2.4)*np.minimum(1,t/.01)
    if k=='grow': t=T(1.5); return .13*sweep(1.5,130,392)*np.sin(np.pi*t/1.5)*(1+.4*np.sin(2*np.pi*9*t))
    if k=='rumble': return .85*noise(1.7,35,150,.6)
    if k=='burn':
        t=T(3.8); x=.55*noise(3.8,70,650,.5,1.); 
        for _ in range(60): j=int((.4+rs.rand()*2.9)*SR); s=.10*rs.rand()*filt(rs.randn(500),1800,7000)*np.exp(-np.arange(500)/60); x[j:j+500]+=s
        return x
    if k=='tick': t=T(.05); return .20*np.sin(2*np.pi*(1500 if n else 1150)*t)*np.exp(-t*110)
    if k=='patter':
        x=np.zeros(int(.6*SR)); 
        for i in range(6): t=T(.03); s=.17*np.sin(2*np.pi*(820+60*(i%3))*t)*np.exp(-t*140); j=int(i*.085*SR); x[j:j+len(s)]+=s
        return x
    if k=='fall': t=T(.55); return .17*sweep(.55,hz(SCALE[n%9]-12),hz(SCALE[n%9]-22))*np.exp(-t*5)*np.minimum(1,t/.01)
    if k=='thud': t=T(.6); return .55*sweep(.6,110,48)*np.exp(-t*7)*np.minimum(1,t/.004)
    if k=='sub': t=T(1.5); return .10*filt(np.sin(2*np.pi*92*t)+.6*np.sin(2*np.pi*138*t),60,900)*(1+.6*np.sin(2*np.pi*13*t))*np.sin(np.pi*t/1.5)
    if k=='paper': return .5*noise(.4,1800,7500,.5)
    raise KeyError(k)
for e in J['events']: put(fx,e['t'],mk(e['k'],e['n']),e['v'],e['p'])
fx=fx+.55*np.stack([conv(fx[c],IR[c]) for c in(0,1)])
# ---------- voice: trim the rumble, even the level, a touch of room ----------
v=filt(voice,85); v=v+.22*filt(voice,2600,7500)
w=int(.06*SR); lev=np.sqrt(np.maximum(box(v*v,w),0))+1e-6; ref=np.percentile(lev[lev>.02],70); g=np.clip((ref/np.maximum(lev,ref*.35))**.45,.6,1.5); v=v*box(g,w)
rm=T(.35); v=v/np.max(np.abs(v))*.80; V=np.stack([v+.10*conv(v,filt(rs.randn(len(rm))*np.exp(-rm*16),300,4500)*.03) for _ in(0,1)])
# ---------- duck, sum, limit ----------
act=(box(np.abs(voice),2205)>.006).astype(float); k=int(.30*SR); act=box(box(act,k//2),k//2)
mus/=np.sqrt(np.mean(mus**2)); mus*=.050; fx*=.62
mix=V+mus*(1-.55*act)+fx*(1-.38*act)
fi=np.minimum(1,np.arange(N)/SR/.5)*np.clip((N-np.arange(N))/SR/1.4,0,1); mix*=fi
r=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9); on=act>.9
print('voice vs music while speaking: %.1f dB   voice vs effects: %.1f dB'%(r(V[:,on])-r((mus*(1-.55*act))[:,on]),r(V[:,on])-r((fx*(1-.38*act))[:,on])))
a=(np.clip(np.tanh(mix*.95)/.95,-1,1)*.89*32767).astype('<i2').T
with wave.open(H+'/../mix.wav','wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes(a.tobytes())
