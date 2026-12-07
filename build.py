import re
d='src/'
css=open(d+'style.css').read()
import os
ixa=sorted(f[:-4] for f in os.listdir('audio/indices') if f.endswith('.mp3')) if os.path.isdir('audio/indices') else []
qsa=sorted(f[:-4] for f in os.listdir('audio/quicksums') if f.endswith('.mp3')) if os.path.isdir('audio/quicksums') else []
KPM=open('data/skill-points.json').read() if os.path.exists('data/skill-points.json') else '{"points":{},"map":{}}'
TPM=open('data/tag-points.json').read() if os.path.exists('data/tag-points.json') else '{}'
js=('const KPM='+KPM+';\nconst TPM='+TPM+';\n')+('const IXA=new Set(%s);\n'%__import__('json').dumps(ixa) if ixa else '')+('const QSA=new Set(%s);\n'%__import__('json').dumps(qsa) if qsa else '')+''.join(open(d+f).read()+'\n' for f in ['config.js','cardart.js','news.js','core.js','nextq.js','calc.js','tags.js','account.js','quiz.js','g24.js','grid.js','digits.js','sudoku.js','river.js','klotski.js','watersort.js','euler.js','nim.js','chance.js','angles.js','transform.js','balformula.js','balance.js','lines.js','match.js','p2048.js','fraction.js','percent.js','factors.js','expand.js','times.js','quicksums.js','daily5eng.js','daily5.js','factorise.js','quad.js','tutor.js','kp.js','les.js','lesn1.js','lesn2.js','lesn3.js','lesa1.js','lesa2.js','lesa3.js','lesr.js','lesg1.js','lesg2.js','lesg3.js','lesx.js','lesy.js','lesidx.js','lesfp.js','lespc.js','lesalg.js','lesalg2.js','lesnum.js','lesrat.js','lesgeo.js','lesprob.js','leslog.js','lesbase.js','lessec.js','lesp.js','less.js','indices.js','trigdata.js','trig.js','stats.js','measure.js','ratio.js','figs.js','numbers.js','sequences.js','algebra.js','solving.js','shapes.js','gaps.js','reasons.js','tutquad.js','quadratics.js','tutsim.js','simult.js','standform.js','vectors.js','tutaf.js','algfrac.js','tutfunc.js','funcs.js','tutsurd.js','surds.js','loci.js','sets.js','hist.js','graphgal.js','iterate.js','datadoubts.js','precision.js','tutfw.js','fracwork.js','sizeup.js','glossdata.js','glossary.js','qtags.js','intro.js','intros.js'])
html=f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#6741d9"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<title>Maths Puzzle Arcade</title><style>{css}</style></head><body><div class="wrap">
<section id="menu"><div class="hero"><h1>🧠 Maths Puzzle Arcade</h1><p>Real puzzles that secretly train your maths. Pick a game!</p></div><div class="overall" id="overall"></div><div class="cats" id="cats"></div><div class="tagbar" id="tagbar"></div><div class="grid" id="cards"></div></section>
<section id="game" hidden><div class="gbar" id="gbar"><button class="back" id="back">← Menu</button><button class="back" id="hbtn" hidden>▶ How to play</button><h2 id="gtitle"></h2><button class="back" id="lvbtn">Questions ▾</button><button class="back" id="pbtn">👤</button><div class="pills" id="glevels"></div></div>
<div class="glv" id="glvname"></div><div class="howto" id="howto"></div><div id="groot"></div></section>
</div><script>{js}
renderMenu();bootAccount();if(window.__GAME_PAGE)routeNow();</script></body></html>'''
open('index.html','w').write(html)
import os
ids=re.findall(r"REG\.push\(\{id:'([a-z0-9_]+)'",js)+re.findall(r"\bGAME\('([a-z0-9_]+)'",js)
for i in ids:
    os.makedirs(i,exist_ok=True)
    open(i+'/index.html','w').write(html.replace('<script>'+js[:0],'<script>window.__GAME_PAGE=1;',1).replace('<title>Maths Puzzle Arcade</title>','<title>Maths Puzzle Arcade</title><base href="../">') if False else html.replace('<script>','<script>window.__GAME_PAGE=1;',1))
open('404.html','w').write(html.replace('<script>','<script>window.__GAME_PAGE=1;',1))
print(ids)
print(len(html))
import subprocess,sys
subprocess.run([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),'tools','build-pack.py')],check=True)   # phone-app download list
