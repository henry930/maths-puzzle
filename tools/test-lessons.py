import sys
from playwright.sync_api import sync_playwright
prefix=sys.argv[1:] 
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':420,'height':800});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/fracwork/');pg.wait_for_timeout(1500)
    r=pg.evaluate("""(pre)=>{const out=[];for(const id of Object.keys(TUTREG)){if(pre.length&&!pre.some(x=>id.startsWith(x)))continue;let bad=0,n=0,err='';for(let k=0;k<50;k++){try{const T=TUTREG[id];const f=T.frames(T.gen());f.frames.forEach(fr=>{n++;const s=JSON.stringify(fr);if(/NaN|undefined|Infinity|\\[object/.test(s)){bad++;if(!err)err=s.slice(0,200);}});}catch(e){bad++;err=String(e);}}out.push([id,bad,n,err]);}
      const miss=[];for(const k of Object.keys(KPL))KPL[k].forEach(t=>{if(!TUTREG[t])miss.push(k+':'+t);});return {out,miss};}""",prefix)
    bad=[x for x in r['out'] if x[1]]
    print(len(r['out']),'lessons checked;',len(bad),'with problems; missing links:',r['miss'])
    for x in bad:print(x)
    print('page errors',errs);b.close()
