#!/usr/bin/env python3
"""Copy the built website into www/ for the native app (Capacitor webDir).
Only what the app needs: the menu page (it contains every game), audio, icons. Never preview/, src/, tools/ or .git.
Run after build.py:  python3 build.py && python3 tools/make-www.py   (or: npm run www)"""
import os,shutil
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
shutil.rmtree('www',ignore_errors=True);os.makedirs('www')
# The per-game folders (/balance/ …) are full copies of index.html that exist only so the website has deep links.
# Inside the app every game opens from the menu, so they are left out (saves ~80 MB); the app shows the menu page for any path.
games=[]
for f in ['index.html','404.html','manifest.webmanifest']:shutil.copy(f,'www/'+f)
for d in ['audio','icons']:
    if os.path.isdir(d):shutil.copytree(d,'www/'+d)
n=sum(len(fs) for _,_,fs in os.walk('www'));sz=sum(os.path.getsize(os.path.join(r,f)) for r,_,fs in os.walk('www') for f in fs)
print('www/: %d games, %d files, %.1f MB'%(len(games),n,sz/1e6))
