import json
f=lambda t:'%02d:%02d:%02d,%03d'%(t//3600,t//60%60,t%60,round(t%1*1000)%1000)
L=[l for z in json.load(open('timeline.json'))['scenes'] for l in z['lines']]
open('../../the-layers-of-the-dread.srt','w').write('\n'.join(f"{i+1}\n{f(l['t0'])} --> {f(l['t1']+.3)}\n{l['cap']}\n" for i,l in enumerate(L)))
