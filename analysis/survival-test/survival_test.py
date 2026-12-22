"""Which White Sea genera survived into the Nama interval, by height above the
sea floor and by surface area relative to volume.  Data: Evans et al. 2022,
PNAS, Dataset S1, tab "Assemblage Comps".  Usage: python3 -I survival_test.py sd01.xlsx"""
import sys,zipfile,re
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
z=zipfile.ZipFile(sys.argv[1]); rows=sheet(z,'xl/worksheets/sheet4.xml')
if '--head' in sys.argv:
    for k,v in rows[0].items(): print(k,'|',v.replace('\n',' '))
    for r in sheet(z,'xl/worksheets/sheet1.xml'): print(r.get('A','')[:400])
    sys.exit()
def block(g,b,mg,feed,life,tier,mx,sav,size=None):
    out={}
    for r in rows[1:]:
        if r.get(g) and r.get(b) in('A','WS','WS_sur','N'):
            out[r[g].strip()]=dict(bin=r[b],morph=r.get(mg,''),feed=r.get(feed),life=r.get(life),tier=r.get(tier),max=r.get(mx),sav=r.get(sav),size=r.get(size) if size else None)
    return out
A=block('A','B','C','D','E','F','H','J'); WS=block('M','N','O','P','Q','R','T','V','U'); N=block('Y','Z','AA','AB','AC','AD','AF','AH')
print('genera: Avalon',len(A),' White Sea',len(WS),' Nama',len(N))
sur={g for g in WS if WS[g]['bin']=='WS_sur'}; print('White Sea genera marked by the authors as surviving into the Nama interval:',len(sur),'of',len(WS),f'({100*(1-len(sur)/len(WS)):.0f}% absent)'); print('  survivors:',', '.join(f"{g} [{WS[g]['morph']}]" for g in sorted(sur)))
def tab(label,key,groups):
    print(f'\n{label}')
    for name,vals in groups:
        gs=[g for g in WS if WS[g][key] in vals]; s=sum(g in sur for g in gs)
        print(f'  {name:28s} {s:2d} of {len(gs):2d} survived' + (f' ({100*s/len(gs):.0f}%)' if gs else ''))
    print('  not scored:',sum(WS[g][key] is None for g in WS))
tab('By height above the sea floor (ecological tier)','tier',[('lower',('1',)),('middle',('2',)),('upper',('3',))])
tab('By surface area relative to volume','sav',[('low',('1',)),('intermediate',('2',)),('high',('3',))])
tab('By life habit','life',[('mobile',('1',)),('pelagic',('2',)),('sessile',('3',)),('sessile, attached',('4',))])
tab('By feeding mode','feed',[('mat grazer',('1',)),('osmotroph',('2',)),('scavenger',('3',)),('suspension feeder',('4',))])
tab('By largest size','size',[('small',('1',)),('medium',('2',)),('large',('3',))])
print('\nHeight and surface area together (genera scored for both)')
cells={}
for g in WS:
    t,s=WS[g]['tier'],WS[g]['sav']
    if t is None or s is None: continue
    k=('raised' if t in('2','3') else 'on the floor','high' if s=='3' else 'not high'); cells.setdefault(k,[]).append(g)
for k in sorted(cells):
    gs=cells[k]; s=[g for g in gs if g in sur]; print(f'  {k[0]:13s} surface {k[1]:9s}: {len(s)} of {len(gs)} survived   {", ".join(sorted(s))}')
def two(k1,k2,label):
    a=cells.get(k1,[]); b=cells.get(k2,[]); sa=sum(g in sur for g in a); sb=sum(g in sur for g in b)
    if a and b: print(f'  {label}: {sa}/{len(a)} vs {sb}/{len(b)}, Fisher exact P = {fisher(sa,len(a)-sa,sb,len(b)-sb):.3f}')
two(('raised','high'),('on the floor','high'),'height, among high surface')
two(('raised','not high'),('on the floor','not high'),'height, among not-high surface')
two(('raised','high'),('raised','not high'),'surface, among raised')
two(('on the floor','high'),('on the floor','not high'),'surface, among on the floor')

print('\nAttached and raised versus everything else (all genera scored for tier)')
r=[g for g in WS if WS[g]['tier'] in('2','3')]; f=[g for g in WS if WS[g]['tier']=='1']
sr=sum(g in sur for g in r); sf=sum(g in sur for g in f)
print(f'  raised {sr}/{len(r)}  on the floor {sf}/{len(f)}  Fisher exact P = {fisher(sr,len(r)-sr,sf,len(f)-sf):.4f}')
h=[g for g in WS if WS[g]['sav']=='3']; l=[g for g in WS if WS[g]['sav'] in('1','2')]
sh=sum(g in sur for g in h); sl=sum(g in sur for g in l)
print(f'  high surface {sh}/{len(h)}  lower surface {sl}/{len(l)}  Fisher exact P = {fisher(sh,len(h)-sh,sl,len(l)-sl):.4f}')
m=[g for g in WS if WS[g]['life']=='1']; s=[g for g in WS if WS[g]['life'] in('3','4')]
sm=sum(g in sur for g in m); ss_=sum(g in sur for g in s)
print(f'  mobile {sm}/{len(m)}  sessile {ss_}/{len(s)}  Fisher exact P = {fisher(sm,len(m)-sm,ss_,len(s)-ss_):.4f}')
print('  mobile survivors:',[g for g in m if g in sur])
print('  floor-level survivors:',[(g,WS[g]["morph"],WS[g]["sav"]) for g in f if g in sur])
print('  raised genera lost:',[(g,WS[g]["morph"],WS[g]["sav"]) for g in r if g not in sur])
