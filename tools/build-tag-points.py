# python3 tools/build-tag-points.py  (local server on :8765) -> data/tag-points.json
# For every game with question tags: tag -> the knowledge points of the ordinary (non-boss) levels where the tag appears.
# Used at run time so a question in a boss/mix level opens the lessons for its own tags.
from playwright.sync_api import sync_playwright
import json,re
MIX=re.compile(r'boss|mix|everything|anything|challenge|review|final|mixed',re.I)
out={}
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto('http://localhost:8765/fracwork/');pg.wait_for_timeout(1500)
    rows=pg.evaluate("""()=>{const r={};for(const g of REG){if(!KPM.map[g.id])continue;const a=[];g.levels.forEach((n,i)=>{let lm=null;try{lm=levelMeta(g,i+1)}catch(e){}
      if(!lm)return;a.push({sk:kpSkill(g,i+1),tags:(lm.tags||[]).concat(lm.sometimes||[]),pts:kpPoints(g.id,kpSkill(g,i+1))});});if(a.length)r[g.id]=a;}return r}""")
    b.close()
n=0
for g,lv in rows.items():
    cnt={}
    for l in lv:
        if MIX.search(l['sk']) or not l['pts'] or len(l['pts'])>3:continue
        for t in set(l['tags']):
            for q in l['pts']:cnt.setdefault(t,{}).setdefault(q,0);cnt[t][q]+=1
    res={}
    for t,d in cnt.items():
        top=sorted(d.items(),key=lambda x:-x[1])[:3];tot=sum(d.values())
        res[t]=[[q,round(c/tot,2)] for q,c in top]
    if res:out[g]=res;n+=len(res)
json.dump(out,open('data/tag-points.json','w'),separators=(',',':'))
print(len(out),'games',n,'tags')
