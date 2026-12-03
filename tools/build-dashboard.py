#!/usr/bin/env python3
"""Builds dashboard/index.html from tools/dashboard-template.html.
Stamps in the Supabase url/key (src/config.js) and the game id -> name list (read from the built site).
Run after build.py:  python3 tools/build-dashboard.py"""
import re,json,os
from playwright.sync_api import sync_playwright
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cfg=open(os.path.join(root,'src/config.js')).read()
m=re.search(r"url:'([^']*)',key:'([^']*)'",cfg)
CFG={'url':m.group(1),'key':m.group(2)}
import http.server,threading,functools
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=root)
H.log_message=lambda *a,**k:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);port=srv.server_address[1]
threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto(f'http://127.0.0.1:{port}/index.html');pg.wait_for_timeout(1200)
    games=pg.evaluate("Object.fromEntries(REG.map(g=>[g.id,g.name]))")
    levs=pg.evaluate("Object.fromEntries(REG.map(g=>[g.id,g.levels]))");b.close()
srv.shutdown()
t=open(os.path.join(root,'tools/dashboard-template.html')).read()
bank=set()
with sync_playwright() as p2:
    br=p2.chromium.launch();pg2=br.new_page()
    pg2.add_init_script("addEventListener('message',e=>{if(e.data&&e.data.pz==='bank')window.__bank=e.data.items.length})")
    srv2=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);port2=srv2.server_address[1];threading.Thread(target=srv2.serve_forever,daemon=True).start()
    for g,lv in levs.items():
        for l in (1,2):
            try:
                pg2.goto(f'http://127.0.0.1:{port2}/{g}/?bank=1&preview=all#{l}');pg2.wait_for_timeout(900)
                if pg2.evaluate("window.__bank||0")>0: bank.add(g);break
            except Exception: pass
    br.close();srv2.shutdown()
glev={k:v for k,v in levs.items() if k in bank}
exjs=open(os.path.join(root,'tools/dash-exercises.js')).read()
qrjs=open(os.path.join(root,'tools/vendor/qrcode.js')).read()
t=t.replace('__CFG__',json.dumps(CFG)).replace('__GAMES__',json.dumps(games,ensure_ascii=False)).replace('__GLEV__',json.dumps(glev,ensure_ascii=False)).replace('/*__EXJS__*/',exjs).replace('__QR__',qrjs)
os.makedirs(os.path.join(root,'dashboard'),exist_ok=True)
open(os.path.join(root,'dashboard/index.html'),'w').write(t)
e=open(os.path.join(root,'tools/exercise-template.html')).read().replace('__CFG__',json.dumps(CFG))
os.makedirs(os.path.join(root,'exercise'),exist_ok=True)
open(os.path.join(root,'exercise/index.html'),'w').write(e)
print('dashboard/index.html and exercise/index.html written;',len(games),'games')
