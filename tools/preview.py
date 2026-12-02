#!/usr/bin/env python3
"""Publish a test copy of the CURRENT branch at  https://henry930.github.io/maths-puzzle/preview/<name>/
Usage:  python3 tools/preview.py [name]      (name defaults to the current branch, '/' becomes '-')
- builds the site, then copies it into  preview/<name>/  on the main branch (approved exception: only that folder + this tool are touched)
- test mode: no cloud database, and its own browser-storage keys, so a preview never touches live student data
- opens already signed in as the local player 'henry930' (edit USER below), so there is no login box
- audio: uses the live audio unless this branch changed audio/, in which case its own audio/ is copied in
- other previews are never touched; preview/index.html lists them all.  Delete a preview with:  python3 tools/preview.py --remove <name>
"""
import os,re,subprocess,sys,shutil,html,tempfile
USER='henry930'   # previews open already signed in as this player (test storage only; real progress is never touched)
def sh(*a,cwd=None,check=True):return subprocess.run(a,cwd=cwd,check=check,capture_output=True,text=True).stdout.strip()
repo=sh('git','rev-parse','--show-toplevel');os.chdir(repo)
rm=len(sys.argv)>1 and sys.argv[1]=='--remove'
args=[a for a in sys.argv[1:] if a!='--remove']
branch=sh('git','rev-parse','--abbrev-ref','HEAD')
name=re.sub(r'[^a-z0-9_-]+','-',(args[0] if args else branch).lower()).strip('-')
sh('git','fetch','-q','origin','main')
wt=tempfile.mkdtemp(prefix='pvwt-');sh('git','worktree','add','-q','--detach',wt,'origin/main')
try:
    dst=os.path.join(wt,'preview',name)
    if rm:
        shutil.rmtree(dst,ignore_errors=True);msg='Remove preview '+name
    else:
        subprocess.run(['python3','build.py'],check=True,capture_output=True)
        changed_audio=bool(sh('git','diff','--name-only','origin/main','--','audio'))
        shutil.rmtree(dst,ignore_errors=True);os.makedirs(dst)
        games=[d for d in os.listdir('.') if os.path.isfile(d+'/index.html') and d not in('preview','audio')]
        def conv(t):
            t=re.sub(r"url:'https://[a-z0-9]+\.supabase\.co',key:'[^']*'","url:'',key:''",t)
            t=t.replace("'pz-","'pv-"+name+"-")
            if changed_audio:pass
            else:t=t.replace("ROOT+'audio/","'/maths-puzzle/audio/")
            t=t.replace('<title>Maths Puzzle Arcade</title>','<title>PREVIEW '+name+'</title>',1)
            seed=("<script>try{var k='pv-"+name+"-';if(!localStorage.getItem(k+'sess')){var d=JSON.parse(localStorage.getItem(k+'v3')||'null')||{users:{},cur:null};"
                  "if(!d.users[PREVIEW_USER])d.users[PREVIEW_USER]={created:Date.now(),done:{},rv:{},ev:[]};d.cur=PREVIEW_USER;"
                  "localStorage.setItem(k+'v3',JSON.stringify(d));localStorage.setItem(k+'sess',JSON.stringify({name:PREVIEW_USER,h:''}));}}catch(e){}</script>").replace('PREVIEW_USER',repr(USER))
            t=t.replace('<script',seed+'<script',1)   # signed in before the game code starts (no login box in a preview)
            t=t.replace('</body>','<div style="position:fixed;left:6px;bottom:6px;z-index:9999;background:#e8590c;color:#fff;font:700 11px sans-serif;padding:3px 8px;border-radius:10px;opacity:.9;pointer-events:none">PREVIEW · '+name+' · test mode</div></body>',1)
            return t
        for g in ['.']+games:
            os.makedirs(os.path.join(dst,g),exist_ok=True)
            open(os.path.join(dst,g,'index.html'),'w').write(conv(open(os.path.join(g,'index.html')).read()))
        open(os.path.join(dst,'404.html'),'w').write(conv(open('404.html').read()))
        if changed_audio:shutil.copytree('audio',os.path.join(dst,'audio'))
        for f in ('manifest.webmanifest','sw.js'):
            if os.path.isfile(f):shutil.copy(f,dst)          # so the preview can be installed on a phone as an app too
        if os.path.isdir('icons'):shutil.copytree('icons',os.path.join(dst,'icons'))
        msg='Preview '+name+' ('+sh('git','rev-parse','--short','HEAD')+')'
    # index of all previews
    pv=os.path.join(wt,'preview');names=sorted(d for d in os.listdir(pv) if os.path.isdir(os.path.join(pv,d))) if os.path.isdir(pv) else []
    os.makedirs(pv,exist_ok=True)
    open(os.path.join(pv,'index.html'),'w').write('<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Previews</title><body style="font-family:sans-serif;padding:20px;max-width:520px;margin:auto"><h2>Test previews</h2><p>Each is a test copy of one branch (no cloud database).</p>'+''.join('<p><a style="font-size:20px" href="%s/">%s</a></p>'%(html.escape(n),html.escape(n)) for n in names)+('' if names else '<p>(none)</p>')+'</body>')
    tdst=os.path.join(wt,'tools');os.makedirs(tdst,exist_ok=True);shutil.copy('tools/preview.py',tdst)
    sh('git','add','-A',cwd=wt)
    if sh('git','status','--short',cwd=wt):
        sh('git','-c','user.name=Claude','-c','user.email=noreply@anthropic.com','commit','-q','-m',msg+'\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_013KFb7BNhVc44owM4ukBeoz',cwd=wt)
        for i in range(3):
            r=subprocess.run(['git','push','-q','origin','HEAD:main'],cwd=wt,capture_output=True,text=True)
            if r.returncode==0:break
            sh('git','pull','-q','--rebase','origin','main',cwd=wt)
        else:sys.exit('push failed: '+r.stderr)
    print(msg+' -> https://henry930.github.io/maths-puzzle/preview/'+('' if rm else name+'/indices/'))
finally:
    sh('git','worktree','remove','--force',wt,check=False)
