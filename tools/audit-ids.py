# ID audit: regenerates every question of every level twice (different Math.random/Date) and fingerprints the WHOLE question.
# Run a local server (python3 -m http.server 8765), then: python3 tools/audit-ids.py && python3 tools/audit-ids-compare.py  (expects 0 violations)
import json,re,sys
from playwright.sync_api import sync_playwright
src=open('dashboard/index.html').read()
glev=json.loads(re.search(r"const GLEV=(\{.*?\});",src,re.S).group(1))
JS="""async ([id,n])=>{const out={};window.__b=[];addEventListener('message',e=>{if(e.data&&e.data.pz==='bank')window.__b.push(e.data)});
for(let lv=1;lv<=n;lv++){window.__b.length=0;try{openGame(id,lv,true);}catch(e){out[lv]='ERR '+e;continue;}await new Promise(r=>setTimeout(r,25));const m=window.__b.filter(x=>x.lv===lv).pop();out[lv]=m?m.items:null;}return out;}"""
def run(b,tag):
    out={}
    for g in sorted(glev):
        c=b.new_context(viewport={'width':390,'height':800});pg=c.new_page()
        seedjs="Math.random=(function(s){return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}})(777);Date.now=(o=>()=>o()+86400000*3)(Date.now);" if tag!='A' else ''
        pg.add_init_script(seedjs)
        try:
            pg.goto('http://localhost:8765/%s/?bank=1&audit=1&preview=all'%g);pg.wait_for_timeout(1000)
            out[g]=pg.evaluate(JS,[g,len(glev[g])])
        except Exception as ex:
            out[g]='ERR '+str(ex)[:80]
        print(tag,g,flush=True)
        c.close()
    return out
with sync_playwright() as p:
    b=p.chromium.launch()
    A=run(b,'A');B=run(b,'B')
json.dump(A,open('/tmp/auditA.json','w'));json.dump(B,open('/tmp/auditB.json','w'))
