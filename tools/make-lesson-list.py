# python3 tools/make-lesson-list.py  (needs the local server on :8765) -> data/lesson-list.md
from playwright.sync_api import sync_playwright
import json
spec=json.load(open('data/gcse-spec.json'))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto('http://localhost:8765/fracwork/');pg.wait_for_timeout(1500)
    L=pg.evaluate("()=>{const o={};for(const k in KPL)o[k]=KPL[k].filter(t=>TUTREG[t]).map(t=>TUTREG[t].name);return o}");b.close()
out=["# Lesson checklist: every knowledge point","","Each knowledge point has one or more animated, narrated lessons (random numbers each time). Review a point in the game: open a question, tap 🎓 Learn the maths.",""]
n=0;pts=0
for a in spec['areas']:
    out+=["## "+a['name'],""]
    for t in a['topics']:
        out+=["### "+t['name'],""]
        for q in t['points']:
            ls=L.get(q['id'],[]);n+=len(ls);pts+=1
            out.append(f"- {'✅' if ls else '❌'} {q['name']} — {'; '.join(ls) if ls else 'no lesson'}")
        out.append("")
out.append(f"{n} lessons linked to {pts} points.")
open('data/lesson-list.md','w').write("\n".join(out)+"\n")
print(n,pts)
