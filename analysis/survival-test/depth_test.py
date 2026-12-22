"""Survival of White Sea genera by the water depth they lived in.
Data: Evans et al. 2022, PNAS, Dataset S1, tabs "Raw Data" and "Assemblage Comps".
Usage: python3 -I depth_test.py sd01.xlsx [--kimberella]"""
import sys,zipfile,re,collections
from math import comb
from xml.etree import ElementTree as ET
NS={'m':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
def sheet(z,n):
    ss=[''.join(x.text or '' for x in si.iter('{%s}t'%NS['m'])) for si in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('m:si',NS)]
    rows=[]
    for r in ET.fromstring(z.read(n)).iter('{%s}row'%NS['m']):
        row={}
        for c in r.findall('m:c',NS):
            v=c.find('m:v',NS)
            if v is None: continue
            row[re.match(r'[A-Z]+',c.get('r')).group(0)]=ss[int(v.text)] if c.get('t')=='s' else v.text
        rows.append(row)
    return rows
def fisher(a,b,c,d):
    n=a+b+c+d; r1=a+b; c1=a+c
    p0=comb(r1,a)*comb(n-r1,c1-a)/comb(n,c1); tot=0
    for x in range(max(0,c1-(n-r1)),min(r1,c1)+1):
        p=comb(r1,x)*comb(n-r1,c1-x)/comb(n,c1)
        if p<=p0*(1+1e-9): tot+=p
    return tot
z=zipfile.ZipFile(sys.argv[1]); raw=sheet(z,'xl/worksheets/sheet2.xml'); comp=sheet(z,'xl/worksheets/sheet4.xml')
if '--kimberella' in sys.argv:
    for r in raw[1:]:
        if r.get('A','').strip()=='Kimberella': print(' | '.join(str(r.get(c,'')).replace('\n',' ')[:60] for c in 'BCDEFGIJS'))
    sys.exit()
status={r['M'].strip():r['N'] for r in comp[1:] if r.get('M') and r.get('N') in('WS','WS_sur')}
life={r['M'].strip():r.get('Q') for r in comp[1:] if r.get('M')}
print('time bins in raw data:',collections.Counter(r.get('G') for r in raw[1:]))
print('environments in raw data:',collections.Counter(r.get('I','').strip() for r in raw[1:]))
ORDER=['shoreface','inner shelf','middle shelf','outer shelf','slope and deep basin']
env=collections.defaultdict(set)
for r in raw[1:]:
    g=r.get('A','').strip(); e=r.get('I','').strip().lower()
    if g in status and r.get('G','').strip().startswith('WS') and e: env[g].add(e)
print('White Sea genera with a recorded environment:',len(env),'of',len(status)); print('unmatched:',sorted(set(status)-set(env)))
names=sorted({e for s in env.values() for e in s}); print('environment names used:',names)
def tab(title,groups):
    print('\n'+title)
    for nm,gs in groups:
        s=sum(status[g]=='WS_sur' for g in gs); print(f'  {nm:38s} {s:2d} of {len(gs):2d} survived' + (f' ({100*s/len(gs):.0f}%)' if gs else ''))
tab('By each environment a genus is recorded in (a genus can count in several)',[(e,[g for g in env if e in env[g]]) for e in names])
def cmp(a,b,la,lb):
    sa=sum(status[g]=='WS_sur' for g in a); sb=sum(status[g]=='WS_sur' for g in b)
    print(f'  {la} {sa}/{len(a)} vs {lb} {sb}/{len(b)}: Fisher exact P = {fisher(sa,len(a)-sa,sb,len(b)-sb):.4f}')
only=lambda e:[g for g in env if env[g]=={e}]
shallow=[g for g in env if 'nearshore' in env[g]]; notsh=[g for g in env if 'nearshore' not in env[g]]
tab('By shallowest environment recorded',[('reaches the nearshore',shallow),('inner shelf at shallowest',[g for g in notsh if 'inner shelf' in env[g]]),('middle shelf or deeper only',[g for g in notsh if 'inner shelf' not in env[g]])])
tab('Genera recorded in one environment only',[(e+' only',only(e)) for e in names])
print('\nComparisons')
cmp(shallow,notsh,'reaches the nearshore','does not')
cmp(only('nearshore'),[g for g in env if env[g]!={'nearshore'}],'nearshore only','all others')
print('  nearshore-only survivors:',[g for g in only('nearshore') if status[g]=='WS_sur'])
mob=[g for g in env if life.get(g)=='1']; print('  mobile genera by shallowest environment:',collections.Counter('nearshore' if 'nearshore' in env[g] else 'inner shelf' if 'inner shelf' in env[g] else 'deeper' for g in mob))
print('  genera scored as living in open water:',[(g,status[g]) for g in status if life.get(g)=='2'])
print('  Kimberella records:',[(r.get('B'),r.get('E'),r.get('G'),r.get('I')) for r in raw[1:] if r.get('A','').strip()=='Kimberella'])
