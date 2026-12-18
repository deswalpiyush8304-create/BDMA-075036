from collections import defaultdict, Counter
from pathlib import Path
import csv, json
root=Path(__file__).resolve().parents[1]
def load(path):
    # Raw CSV is a readable projection: quoted numeric strings are restored using original deterministic row rule.
    with open(root/path,newline='') as f:
        rows=list(csv.DictReader(f))
    return rows
p=load('assignment1/data/raw/performances.csv')
l=load('assignment2/data/raw/loans.csv')
players={int(r['_id']):int(r['teamId']) for r in load('assignment1/data/raw/players.csv')}
matches={int(r['_id']):int(r['home']) for r in load('assignment1/data/raw/matches.csv')}
def clean(rows, kind):
    seen=set(); accepted=[]; rejected=[]
    for src in sorted(rows,key=lambda r:int(r['_id'])):
        r=src.copy(); id=int(r['_id']); key='eventId' if kind==1 else 'loanId'; num='points' if kind==1 else 'principal'; k=int(r[key]); reason=None
        if k in seen: reason='duplicate business ID'
        else:
            seen.add(k)
            v=r[num]
            if v=='null': reason='null numeric value'
            elif int(v)<(0 if kind==1 else 1): reason='invalid numeric value'
            elif kind==1 and int(r['matchId']) not in matches: reason='invalid match reference'
            elif kind==1 and players.get(int(r['playerId']))!=matches[int(r['matchId'])]: reason='invalid player relationship'
        if reason: rejected.append({'_id':id,'reason':reason}); continue
        r[num]=int(r[num]); r['_id']=id
        if kind==1: r['role']=r['role'].strip()
        else:
            r['product']=r['product'].strip().lower(); r['received']=int(r['received']); r['defaulted']=r['defaulted']=='true'
        accepted.append(r)
    return accepted,rejected
p,pr=clean(p,1); l,lr=clean(l,2)
assert (len(p),sum(x['points'] for x in p),sum(x['_id'] for x in p))==(5765,86301,17293563)
assert (len(l),sum(x['principal'] for x in l),sum(x['received'] for x in l),sum(x['defaulted'] for x in l),sum(x['_id'] for x in l))==(9705,533544000,581235089,1240,48527323)
for rows in (pr,lr): print(Counter(r['reason'] for r in rows))
for key in ('risk','product'):
    groups=defaultdict(lambda:[0,0,0,0])
    for r in l:
        for i,v in enumerate((1,r['defaulted'],r['principal'],r['received'])): groups[r[key]][i]+=v
    print(key,dict(groups))
print('Atlas aggregates reconciled')
