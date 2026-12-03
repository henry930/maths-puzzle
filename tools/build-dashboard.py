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
    games=pg.evaluate("Object.fromEntries(REG.map(g=>[g.id,g.name]))");b.close()
srv.shutdown()
t=open(os.path.join(root,'tools/dashboard-template.html')).read()
t=t.replace('__CFG__',json.dumps(CFG)).replace('__GAMES__',json.dumps(games,ensure_ascii=False))
os.makedirs(os.path.join(root,'dashboard'),exist_ok=True)
open(os.path.join(root,'dashboard/index.html'),'w').write(t)
print('dashboard/index.html written;',len(games),'games')
