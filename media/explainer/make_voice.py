import subprocess, wave, json, os, hashlib, numpy as np
from concurrent.futures import ThreadPoolExecutor
from script import SCENES, SAY_NAME, END_CARD
HERE=os.path.dirname(os.path.abspath(__file__)); WAV=os.path.join(HERE,'..','wav')
SR=44100; VOICE='Daniel'; RATE='184'; LEAD=1.6
def rd(fn):
    w=wave.open(fn); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768; w.close(); return a
def trim(a):
    on=np.where(np.abs(a)>0.004)[0]; return a[max(0,on[0]-300):on[-1]+1800]
def spoken(cap):
    for k,v in SAY_NAME.items(): cap=cap.replace(k,v)
    return cap.replace('. ','. [[slnc 260]] ').replace('? ','? [[slnc 260]] ')
def record(cap):
    sp=spoken(cap); fn=f"{WAV}/{hashlib.md5((VOICE+RATE+sp).encode()).hexdigest()[:12]}.wav"
    if not os.path.exists(fn):
        subprocess.run(['say','-v',VOICE,'-r',RATE,'-o',fn,f'--data-format=LEI16@{SR}',sp],check=True)
    return fn
caps=[l[0] for s in SCENES for l in s[1]]
with ThreadPoolExecutor(6) as ex: FILES=dict(zip(caps,ex.map(record,caps)))   # cached, six at a time
t=LEAD; out=[np.zeros(int(LEAD*SR),np.float32)]; tl=[]
for si,(name,lines) in enumerate(SCENES):
    s0=0 if si==0 else tl[-1]['t1']; items=[]
    for i,(cap,tag,pause) in enumerate(lines):
        fn=FILES[cap]
        a=trim(rd(fn)); d=len(a)/SR
        # silence runs, used to time sentence-level cues inside a line
        env=np.convolve(np.abs(a),np.ones(441)/441,'same')<0.004; runs=[];k=0
        while k<len(env):
            if env[k]:
                j=k
                while j<len(env) and env[j]: j+=1
                if (j-k)/SR>.12 and k>0 and j<len(env): runs.append([round(t+k/SR,3),round(t+j/SR,3)])
                k=j
            else: k+=1
        items.append(dict(cap=cap,tag=tag,t0=round(t,3),t1=round(t+d,3),gaps=runs))
        out+= [a,np.zeros(int(pause*SR),np.float32)]; t+=d+pause
    tl.append(dict(name=name,t0=round(s0,3),t1=round(t-(.75 if si<len(SCENES)-1 else 0),3),lines=items))
out.append(np.zeros(int(END_CARD*SR),np.float32)); t+=END_CARD
tl.append(dict(name='end',t0=tl[-1]['t1'],t1=round(t,3),lines=[]))
v=np.concatenate(out); np.save(f'{WAV}/voice.npy',v)
json.dump(dict(duration=round(len(v)/SR,3),scenes=tl),open(f'{HERE}/timeline.json','w'),indent=1)
print('total',round(len(v)/SR,1),'words',sum(len(l[0].split()) for s in SCENES for l in s[1]))
for s in tl: print(s['name'],s['t0'],s['t1']); [print('   ',l['t0'],l['t1'],l['gaps'],l['cap'][:50]) for l in s['lines']]
