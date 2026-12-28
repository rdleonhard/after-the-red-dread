"""Checks narration and on-screen words against the brief."""
import re,json
from script import SCENES
s=open('scenes.js').read(); said=[l[0] for _,ls in SCENES for l in ls]; j=' | '.join(said)+' | '+s; ok=True
def t(n,c,d=''):
    global ok; ok&=bool(c); print('PASS' if c else 'FAIL',n,d)
t('no consciousness or mind',not re.search(r'conscious|\bmind\b|sentien',' | '.join(said),re.I)); t('no hype',not re.search(r'baffl|shock|amazing|incredible|breakthrough',j,re.I))
t('no job, employer or firm',not re.search(r'esquire|counsel|attorney|lawyer|LLP',j,re.I)); t('byline exact',"BY='Robert Donald Leonhard, J.D., LL.M.'" in s)
t('introduced once as his conjecture',sum('conjecture' in x for x in said)==1 and "Leonhard's conjecture" in s)
t('no pushback scene','pushback' not in j.lower() and 'Claude' not in j)
P=[x[0] for _,ls in SCENES for x in ls if x[1]=='Published']; t('Published tag only on research lines',all(x.startswith(('Researchers','And animals')) for x in P),len(P))
t('Apothecary and Rosicrewship both named',any('Apothecary' in x for x in said) and any('Rosicrewship' in x for x in said))
t('terms introduced as his',all(any(('Leonhard calls' in x or "Leonhard's" in x) and k in x for x in said) for k in('Apothecary','Pho','Neophyte','escape pod','Alchemist','Rosicrewship','Ros.')))
t('end card',"'An open call to test it.'" in s and "github.com/rdleonhard/after-the-red-dread" in s)
T=json.load(open('timeline.json')); a=[l for z in T['scenes'] for l in z['lines']]; t('captions match narration, in order',[l['cap'] for l in a]==said and all(x['t1']<=y['t0'] for x,y in zip(a,a[1:])))
print('length %.1f s'%T['duration']); print('ALL PASS' if ok else 'PROBLEMS')
