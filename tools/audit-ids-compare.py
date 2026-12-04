import json,collections
A=json.load(open('/tmp/auditA.json'));B=json.load(open('/tmp/auditB.json'))
tot=0;noitems=[];bad=collections.defaultdict(list);err=[];noh=[]
for g in sorted(A):
    if isinstance(A[g],str):err.append((g,A[g]));continue
    byid={}
    nq=0
    for lv,items in A[g].items():
        if items is None or isinstance(items,str):noitems.append((g,lv));continue
        itB={ (i['qid']):i for i in (B[g].get(lv) or [])}
        for i in items:
            nq+=1
            if 'err' in i:bad[g].append(('ERR',lv,i['qid'],i['err']));continue
            if i.get('h') is None:noh.append(g);continue
            # same level, 2 runs
            j=itB.get(i['qid'])
            if j is None or j.get('h')!=i['h']:bad[g].append(('RUNDIFF',lv,i['qid'],i['eq'][:60],(j or {}).get('eq','')[:60]))
            # same id across levels
            k=i['qid']
            if k in byid and byid[k][0]!=i['h']:bad[g].append(('LVDIFF',lv,k,byid[k][1],i['eq'][:60]))
            byid.setdefault(k,(i['h'],i['eq'][:60]))
    tot+=nq
    print(g,'questions',nq,'violations',len(bad[g]))
print('total',tot);print('no-bank levels',len(noitems),collections.Counter(g for g,l in noitems))
print('errs',err)
for g,v in bad.items():
    print('==',g,len(v));[print('  ',x) for x in v[:4]]
