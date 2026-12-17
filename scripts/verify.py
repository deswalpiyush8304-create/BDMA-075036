# Independent deterministic verification against Atlas output; no DB access needed.
from collections import defaultdict
seen=set(); n=pts=0
for i in range(6000):
    e=i if i%97==0 and i>0 else i+1
    if e in seen: continue
    seen.add(e)
    if i%101==0 or i%103==0 or i%107==0: continue
    n+=1; pts+=i%31
assert (n,pts)==(5765,86301)
print("Sports:",n,pts)
r=defaultdict(lambda:[0,0,0,0]); p=defaultdict(lambda:[0,0,0,0]); seen=set()
for i in range(10000):
    e=i if i%97==0 and i>0 else i+1
    if e in seen: continue
    seen.add(e)
    if i%101==0 or i%107==0: continue
    prod=['personal','auto','education'][i%3]; risk=['Low','Medium','High'][i//3%3]
    principal=10000+i%91*1000; d=i//9%100<[4,10,22][i//3%3]
    received=int(principal*(.65 if d else [1.19,1.12,1.15][i%3]))
    for a in (r[risk],p[prod]):
        for j,v in enumerate([1,int(d),principal,received]): a[j]+=v
assert dict(r)=={'Low':[3236,139,177702000,201399408],'Medium':[3236,349,177831000,195466498],'High':[3233,752,178011000,184369183]}
assert dict(p)=={'auto':[3234,414,177917000,188656320],'education':[3236,414,178202000,193556839],'personal':[3235,412,177425000,199021930]}
print(dict(r));print(dict(p))
