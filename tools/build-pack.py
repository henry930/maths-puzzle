#!/usr/bin/env python3
"""Write pack.json: the list of files the phone app downloads to play offline.
The app fetches https://henry930.github.io/maths-puzzle/pack.json, compares each file's md5 with its copy on the phone,
and downloads only what changed (then swaps the new set in when it is complete).
Pack = index.html (the menu page contains every game) + everything under audio/.  Nothing else.
"version" changes only when some pack file changes, so an unchanged site never makes the app re-download.
Run automatically at the end of build.py; the output is deterministic (no timestamps)."""
import os,hashlib,json
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
def md5(p):
    h=hashlib.md5()
    with open(p,'rb') as f:
        for b in iter(lambda:f.read(1<<20),b''):h.update(b)
    return h.hexdigest()
paths=['index.html']
for r,_,fs in os.walk('audio'):
    paths+=[os.path.join(r,f).replace(os.sep,'/') for f in fs if not f.startswith('.')]
files=[{'p':p,'h':md5(p),'s':os.path.getsize(p)} for p in sorted(paths)]
version=hashlib.sha256('\n'.join(f['p']+':'+f['h'] for f in files).encode()).hexdigest()[:12]
out={'format':1,'version':version,'count':len(files),'bytes':sum(f['s'] for f in files),'files':files}
open('pack.json','w').write(json.dumps(out,separators=(',',':')))
print('pack.json: version %s, %d files, %.1f MB'%(version,len(files),out['bytes']/1e6))
