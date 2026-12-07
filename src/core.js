const $=(s,r=document)=>r.querySelector(s);
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[R(0,a.length-1)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let DB={users:{},cur:null},CLASS={};
try{DB=JSON.parse(localStorage.getItem('pz-v3')||'null')||DB;CLASS=JSON.parse(localStorage.getItem('pz-class')||'{}')}catch(e){}
let done={};
const persist=()=>{try{localStorage.setItem('pz-v3',JSON.stringify(DB));localStorage.setItem('pz-class',JSON.stringify(CLASS))}catch(e){}if(typeof syncSoon==='function')syncSoon();};
const save=persist;
const me=()=>DB.cur&&DB.users[DB.cur];
function loadUser(){if(me())done=me().done;}
const isDone=(id,l)=>!!(done[id]&&done[id][l]);
const doneCount=id=>Object.keys(done[id]||{}).length;
const ptsOf=u=>{let s=0;for(const id in u.done)for(const l in u.done[id])s+=u.done[id][l].p||0;return s;};
const lvOf=u=>{let s=0;for(const id in u.done)s+=Object.keys(u.done[id]).length;return s;};
const lvPts=lv=>50+10*Math.min(lv,20);
function markDone(id,lv){
  const secs=ctx&&ctx.t0?Math.round((Date.now()-ctx.t0)/1000):null;
  let r=(done[id]=done[id]||{})[lv],gain;
  const sg=struggleOf(ctx&&ctx.perf);
  if(!r){r=done[id][lv]={n:1,t:secs,p:lvPts(lv),s:sg};gain=lvPts(lv);}
  else{r.n++;r.s=sg;gain=r.n<=11?5:0;r.p+=gain;if(secs!=null&&(r.t==null||secs<r.t))r.t=secs;}
  const qq=ctx&&ctx.q?((ctx.sd!=null&&typeof ctx.q==='object')?Object.assign({},ctx.q,{sd:ctx.sd,qk:ctx.qk||'',no:ctx.no,qid:ctx.qid}):ctx.q):null;   /* the finished question keeps its unique ID, like right/wrong events do */
  logEvent(id,lv,'complete',Object.assign({secs,n:r.n,gain},qq?{q:qq}:{},ctx&&ctx.perf?{perf:ctx.perf}:{}));
  recTry(id,lv,true,ctx&&ctx.q,ctx&&ctx.perf,sg);
  if(ctx)ctx.t0=Date.now();persist();return gain;
}

/* ---------- adaptive next question (one place decides what comes after every finished question) ----------
   Only games with level tags (qmeta) are adaptive; the other games keep the old "next question" behaviour.
   A game can override this with its own `nextRule(info)` (see below); return null to fall back to the default.
   struggle (stored as done[id][lv].s): 0 clean · 1 shaky · 2 struggled (many hints/undos/wrong answers) */

/* ---------- learning record (summary per player, synced with the progress) ----------
   u.st[game] = { l:{lv:{a,ok,f,w,h,u}}, k:{tag:{a,ok,clean,w}}, e:{errorType:count} }
   a = finished attempts (clears + fails) · ok = clears · f = fails · w = wrong answers (mistakes) · h = hints · u = undos
   k = same idea per knowledge point (tag): clean = clears with no struggle.  The full answer-by-answer detail stays in the event log. */
function stOf(id){const u=me();if(!u)return null;u.st=u.st||{};return u.st[id]=u.st[id]||{l:{},k:{},e:{}};}
function recTry(id,lv,ok,q,perf,sg){
  const S=stOf(id);if(!S)return;
  const L=S.l[lv]=S.l[lv]||{a:0,ok:0,f:0,w:0,h:0,u:0};
  L.a++;if(ok)L.ok++;else L.f++;
  (S.h=S.h||[]).push({l:lv,ok:ok?1:0,s:sg||0,t:Date.now()});if(S.h.length>40)S.h.splice(0,S.h.length-40);   /* recent attempts, newest last: used by the next-question rule (src/nextq.js) */
  if(perf){L.h+=perf.hints||0;L.u+=perf.undos||0;}
  ((q&&q.tags)||[]).forEach(t=>{const K=S.k[t]=S.k[t]||{a:0,ok:0,clean:0,w:0};K.a++;if(ok){K.ok++;if(!sg)K.clean++;}});
}
function recWrong(id,lv,q,detail){
  const S=stOf(id);if(!S)return;
  const L=S.l[lv]=S.l[lv]||{a:0,ok:0,f:0,w:0,h:0,u:0};L.w++;
  ((q&&q.tags)||[]).forEach(t=>{const K=S.k[t]=S.k[t]||{a:0,ok:0,clean:0,w:0};K.w++;});
  const e=detail&&(detail.err||detail.type||detail.stage);if(e)S.e[e]=(S.e[e]||0)+1;
}
function struggleOf(p){
  if(!p)return 0;
  if(p.of!=null)return p.right>=5?0:p.right===4?1:2;                         /* quiz sets: 5/5 clean, 4/5 shaky */
  let s=0;if(p.hints>=1)s++;if(p.hints>=3||p.undos>=5||p.restarts>=2)s++;if(p.best&&p.moves>p.best+2)s++;
  return Math.min(2,s);
}
const unitOf=g=>g.unit||'Question';                                              /* a game can call its steps something else, e.g. unit:'Question' */
function pickNext(id,lv,again,first){
  const G=REG.find(x=>x.id===id),N=G.levels.length,d=done[id]||{};
    if(G.nextRule){const o=G.nextRule({lv,N,done:d,again:!!again,first,score:l=>{const m=levelMeta(G,l);return m?(m.score||m.diff):5;}});if(o)return o;}   /* a game can set its own rule: return {lv|again|none,label} or null for the default */
  if(!G.qmeta){                                                              /* legacy behaviour */
    if(first&&lv<N)return{lv:lv+1,label:'Next: '+unitOf(G).toLowerCase()+' '+(lv+1)+' ▶'};
    if(again)return{again:true,label:'Next puzzle ▶'};
    return lv<N?{lv:lv+1,label:'Next: '+unitOf(G).toLowerCase()+' '+(lv+1)+' ▶'}:{none:true,label:'All done! Tap to close'};
  }
  const r=nqPick(G,{lv,again,d,S:stOf(id),band:levelOf(id)});                /* adaptive rule: see src/nextq.js */
  if(r.levelUp!=null){const S=stOf(id);if(S){S.up={b:r.levelUp,t:Date.now()};persist();}toast('🎉 Level up! You are now on '+BAND_NAME[r.levelUp]+' in '+G.name);}   /* the whole level is cleared: remember the new level for this game */
  return r;
}
/* ---------- my level (profile setting) ----------
   u.pl = {b:0|1|2|null, t}  the level the student chose in their profile (Easy / Medium / Hard; null = Auto: no limit).
   u.st[game].up = {b, t}    set by the game when every question of the level is cleared (moves the student up in that game only).
   The newest of the two wins, so choosing a level again in the profile overrides an earlier automatic upgrade. */
function levelOf(id){
  const u=me();if(!u)return null;
  const p=u.pl,S=u.st&&u.st[id],g=S&&S.up,best=g&&(!p||g.t>p.t)?g:p;
  return best&&best.b!=null?best.b:null;
}
function setMyLevel(b){const u=me();if(!u)return;u.pl={b:b==null?null:b,t:Date.now()};persist();}
/* which question a game card should open: with a level chosen, the first question of that level not cleared yet */
function startLv(G){
  const N=G.levels.length,d=done[G.id]||{},def=Math.min(N,doneCount(G.id)+1);
  if(!G.qmeta)return def;
  const e=nqEffBand(G,d,levelOf(G.id));if(e.b==null)return def;
  for(let l=1;l<=N;l++){const m=levelMeta(G,l);if((m?BAND(m.diff):1)===e.b&&!d[l])return l;}
  return def;
}
const goNext=(id,nx,again)=>{if(nx.again&&again)again();else if(nx.lv)openGame(id,nx.lv);};
const REG=[];
/* Games hidden from students (menu, totals and direct URLs). Teachers can still open them with ?preview=all */
const STUDENT_HIDDEN=['angles','lines','fraction','quad'];
const SHOW_ALL=/[?&]preview=all\b/.test(location.search);
/* games added recently: shown first in their list with a NEW badge (remove an id once it is no longer new) */
const NEW_GAMES=['precision','datadoubts','iterate','graphgal','fracwork','hist','sets','loci','surds','glossary','sizeup','funcs','algfrac','vectors','standform','logs','simult','quadratics','reasons','gaps','shapes','solving','algebra','sequences','numbers','ratio','stats','measure','trig'];
const visibleGame=G=>SHOW_ALL||!STUDENT_HIDDEN.includes(G.id);
let ctx=null;
const CATS=['All','GCSE Maths','General Puzzles','Basic Skills Practice','News and Video'];let curCat='GCSE Maths',curTag='All';
const TAGS=['Algebra','Geometry','Number and Arithmetic','Probability / Statistics','Strategies and planning','Calculus'];
const CAT_EMO={'GCSE Maths':'🎓','General Puzzles':'🧩','Basic Skills Practice':'✏️','News and Video':'📰'};
/* every game belongs to ONE category and can carry several tags */
const CATALOG={
 balance:['GCSE Maths',['Algebra']],indices:['GCSE Maths',['Algebra','Number and Arithmetic']],expand:['GCSE Maths',['Algebra']],lines:['GCSE Maths',['Algebra','Geometry']],
 angles:['GCSE Maths',['Geometry']],transform:['GCSE Maths',['Geometry']],trig:['GCSE Maths',['Geometry']],vectors:['GCSE Maths',['Geometry']],measure:['GCSE Maths',['Geometry']],stats:['GCSE Maths',['Probability / Statistics']],ratio:['GCSE Maths',['Number and Arithmetic']],numbers:['GCSE Maths',['Number and Arithmetic']],sequences:['GCSE Maths',['Algebra']],algebra:['GCSE Maths',['Algebra']],solving:['GCSE Maths',['Algebra']],shapes:['GCSE Maths',['Geometry']],gaps:['GCSE Maths',['Number and Arithmetic']],reasons:['GCSE Maths',['Geometry']],quadratics:['GCSE Maths',['Algebra']],simult:['GCSE Maths',['Algebra']],logs:['GCSE Maths',['Algebra']],standform:['GCSE Maths',['Number and Arithmetic']],algfrac:['GCSE Maths',['Algebra']],funcs:['GCSE Maths',['Algebra']],surds:['GCSE Maths',['Number and Arithmetic']],loci:['GCSE Maths',['Geometry']],sets:['GCSE Maths',['Probability']],hist:['GCSE Maths',['Statistics']],fracwork:['GCSE Maths',['Number and Arithmetic']],graphgal:['GCSE Maths',['Algebra']],iterate:['GCSE Maths',['Algebra']],datadoubts:['GCSE Maths',['Probability / Statistics']],precision:['GCSE Maths',['Geometry']],
 fraction:['GCSE Maths',['Number and Arithmetic']],percent:['GCSE Maths',['Number and Arithmetic']],factors:['GCSE Maths',['Number and Arithmetic']],
 chance:['GCSE Maths',['Probability / Statistics']],
 factorise:['GCSE Maths',['Algebra','Number and Arithmetic']],quad:['GCSE Maths',['Algebra']],times:['Basic Skills Practice',['Number and Arithmetic']],daily5:['Basic Skills Practice',['Number and Arithmetic']],sizeup:['Basic Skills Practice',['Number and Arithmetic']],glossary:['GCSE Maths',['Number and Arithmetic','Algebra','Geometry','Probability / Statistics']],quicksums:['Basic Skills Practice',['Number and Arithmetic']],daily5:['Basic Skills Practice',['Number and Arithmetic']],digits:['Basic Skills Practice',['Number and Arithmetic']],grid:['Basic Skills Practice',['Number and Arithmetic']],
 g24:['General Puzzles',['Number and Arithmetic','Strategies and planning']],
 match:['General Puzzles',['Number and Arithmetic']],p2048:['General Puzzles',['Number and Arithmetic','Strategies and planning']],
 sudoku:['General Puzzles',['Strategies and planning']],river:['General Puzzles',['Strategies and planning']],nim:['General Puzzles',['Strategies and planning']],
 klotski:['General Puzzles',['Strategies and planning','Geometry']],watersort:['General Puzzles',['Strategies and planning']],euler:['General Puzzles',['Strategies and planning','Geometry']]};
const catOf=G=>(CATALOG[G.id]||['General Puzzles',[]])[0];
const tagsOf=G=>(CATALOG[G.id]||['General Puzzles',[]])[1];

function confetti(){
  const c=el('canvas','confetti');document.body.appendChild(c);c.width=innerWidth;c.height=innerHeight;
  const g=c.getContext('2d'),cols=['#ff7a45','#7c5cff','#17a2b8','#e8478b','#2eaa5e','#f5b301'];
  const P=Array.from({length:140},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.5,vx:(Math.random()-.5)*4,vy:2+Math.random()*4,s:5+Math.random()*7,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[R(0,5)]}));
  let t=0;(function f(){t++;g.clearRect(0,0,c.width,c.height);
    P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.vy+=.05;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);g.restore()});
    if(t<200)requestAnimationFrame(f);else c.remove();})();
}
function toast(msg){
  let t=$('#toast');if(!t){t=el('div');t.id='toast';document.body.appendChild(t);}
  t.className='show';t.textContent=msg;clearTimeout(t._h);t._h=setTimeout(()=>t.className='',2200);
}
function shake(e){if(!e)return;e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake');}

let introStop=null;
let demoSt=null;
/* Seeded questions: every question is generated from a saved seed, so it can be rebuilt exactly (teacher dashboard "open this question"). */
function mkRand(seed){let s=seed>>>0;return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hash32(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function qSeed(game,key,j){return hash32(game+'|'+key+'|'+j);}
function withSeed(seed,fn){const old=Math.random;Math.random=mkRand(seed);try{return fn();}finally{Math.random=old;}}
/* Fixed question bank: question (game, key, j) is always the same question and answer for every player. Which j a player gets next favours the ones they have seen least. */
/* fixedN given = the link-opened question: use variant (fixedN mod M)+1 (always the same), still counted as seen. Otherwise favour the least-seen variant. */
function pickJ(game,key,M,fixedN){let S;try{S=JSON.parse(localStorage.getItem('pz-seen')||'{}');}catch(e){S={};}
  if(fixedN!=null){const j=(fixedN%M)+1,k=game+'|'+key+'|'+j;S[k]=(S[k]||0)+1;try{localStorage.setItem('pz-seen',JSON.stringify(S));}catch(e){}return j;}
  let best=[],min=1e9;for(let j=1;j<=M;j++){const n=S[game+'|'+key+'|'+j]||0;if(n<min){min=n;best=[j];}else if(n===min)best.push(j);}
  const j=best[Math.floor(Math.random()*best.length)];S[game+'|'+key+'|'+j]=min+1;try{localStorage.setItem('pz-seen',JSON.stringify(S));}catch(e){}return j;}
function replayParam(){try{const p=new URLSearchParams(location.search);const r=p.get('r');if(!r)return null;const i=r.lastIndexOf('.');return{qt:r.slice(0,i),j:+r.slice(i+1),typed:(p.get('a')||'').split('|').filter(x=>x!==''),ok:p.get('ok')==='1'?1:p.get('ok')==='0'?0:null,exp:p.get('e')||'',work:(p.get('w')||'').split('~').filter(x=>x!=='')};}catch(e){return null;}}
/* run fn with the fixed question (game,key,j) chosen for this player (or the one in the review link) */
function qidOf(kidx,lv,j){return kidx>=0?(kidx+1)*100+j:lv*1000+j;}
function seedBlock(ctx,key,fn,M,QT){const rp=replayParam();const k=rp?rp.qt:(key||'');const kk=k||('L'+ctx.lv);const fx=!rp&&ctx.linkFixed&&ctx.fx;const j=rp?rp.j:fx?pickJ(ctx.id,kk,M||100,fx[kk]||0):pickJ(ctx.id,kk,M||100);if(fx)fx[kk]=(fx[kk]||0)+1;ctx.qk=k;ctx.no=j;ctx.qid=qidOf(QT&&k?Object.keys(QT).indexOf(k):-1,ctx.lv,j);ctx.sd=qSeed(ctx.id,kk,j);return withSeed(ctx.sd,fn);}
function qBank(o){return Math.max(3,Math.ceil(100/Math.max(1,Object.keys(o.QT).length)));}
const EXM=/[?&]ex=1\b/.test(location.search);
if(EXM){document.addEventListener('DOMContentLoaded',()=>document.body.classList.add('exm'));const st=document.createElement('style');st.textContent='body.exm .overlay,body.exm #gbar,body.exm #glvname,body.exm #howto,body.exm .hero,body.exm #rpnote,body.exm #nw{display:none!important}body.exm{background:#fff}';document.head.appendChild(st);}
/* bank mode (?bank=1): list the numbered questions of this level to the parent page (teacher exercise builder) */
const AUDIT=/[?&]audit=[12]\b/.test(location.search);const auditFp=o=>{try{return hash32(JSON.stringify(o,(k,v)=>typeof v==='function'?'[fn]':v).replace(/\bfg\d+\b/g,'fg'));}catch(e){return 'ERR';}};   /* ?audit=1 (with bank=1): add a fingerprint of the WHOLE generated question so we can prove one ID is always one question */
function bankMode(ctx,keys,QT,M,textOf){if(!/[?&]bank=1\b/.test(location.search))return false;const items=[];
  [...new Set(keys)].forEach(k=>{for(let j=1;j<=M;j++){try{const cur=withSeed(qSeed(ctx.id,k,j),()=>QT[k]());if(!cur||(cur.stages&&!AUDIT))continue;const t=String(textOf(k,cur)||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();items.push({qk:k,no:j,qid:qidOf(Object.keys(QT).indexOf(k),ctx.lv,j),eq:t.slice(0,300),opts:cur.optsText||null,h:AUDIT?auditFp(cur):undefined,j:/audit=2/.test(location.search)?JSON.stringify(cur,(k,v)=>typeof v==='function'?'[fn]':v):undefined});}catch(e){if(AUDIT)items.push({qk:k,no:j,qid:qidOf(Object.keys(QT).indexOf(k),ctx.lv,j),err:String(e).slice(0,80)});}}});
  try{parent.postMessage({pz:'bank',game:ctx.id,lv:ctx.lv,items},'*');}catch(e){}return true;}
/* bank mode for games with one generated task per number (no question types): numbers 1..M of this level */
function bankSimple(ctx,M,textOf,fullOf){if(!/[?&]bank=1\b/.test(location.search))return false;const items=[];
  for(let j=1;j<=M;j++){try{const t=String(withSeed(qSeed(ctx.id,'L'+ctx.lv,j),textOf)||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();items.push({qk:'',no:j,qid:qidOf(-1,ctx.lv,j),eq:t.slice(0,300),opts:null,h:AUDIT?auditFp(withSeed(qSeed(ctx.id,'L'+ctx.lv,j),fullOf||textOf)):undefined});}catch(e){if(AUDIT)items.push({qk:'',no:j,qid:qidOf(-1,ctx.lv,j),err:String(e).slice(0,80)});}}
  try{parent.postMessage({pz:'bank',game:ctx.id,lv:ctx.lv,items},'*');}catch(e){}return true;}
function replayCtx(ctx,root){const RP=replayParam();if(!RP)return ctx;ctx=Object.assign(Object.create(ctx),{log(k,d){if(window.__rlog)window.__rlog(k,d);if(EXM){try{parent.postMessage({pz:'ex',kind:k,detail:d},'*');}catch(e){}}},win(){if(EXM){const p=this.perf||{};const t=p.moves!=null?'Solved in '+p.moves+' move'+(p.moves===1?'':'s')+(p.best?' (shortest '+p.best+')':'')+(p.hints?', '+p.hints+' hint'+(p.hints>1?'s':''):'')+(p.undos?', '+p.undos+' undo'+(p.undos>1?'s':''):''):'Completed';try{parent.postMessage({pz:'ex',kind:'complete',detail:{typed:t,expect:'',work:p.work||null,perf:{moves:p.moves,best:p.best,hints:p.hints,undos:p.undos,restarts:p.restarts}}},'*');}catch(e){}}},q:null,perf:null});
  document.querySelectorAll('#rpnote').forEach(x=>x.remove());{const so=document.createElement('style');so.textContent='.overlay{display:none!important}';document.head.appendChild(so);}const nb=document.createElement('div');nb.id='rpnote';nb.style.cssText='margin:0 0 10px;padding:10px 12px;border:1px solid #257de0;border-radius:10px;background:rgba(37,125,224,.08);font:14px/1.4 system-ui';
  nb.innerHTML='<b>Teacher review</b> — this is the exact question the student saw.'+(RP.typed.length?'<div style="margin-top:6px;font-size:16px">Student\'s answer: '+RP.typed.map(t=>'<b>'+String(t).replace(/[<>&]/g,'')+'</b>').join(', ')+(RP.ok===1?' <b style="color:#1a9a52">✓ correct</b>':RP.ok===0?' <b style="color:#dc3c3d">✗ wrong</b>':'')+(RP.ok===0&&RP.exp?'<br>Correct answer: <b>'+RP.exp.replace(/[<>&]/g,'')+'</b>':'')+'</div>':'')+(RP.work.length?'<div style="margin-top:6px"><b>Student\'s steps:</b>'+RP.work.map((w,i)=>'<div>'+(i+1)+'. '+String(w).replace(/[<>&]/g,'')+'</div>').join('')+'</div>':RP.typed.length&&/^Solved in/.test(RP.typed[0])?'<div style="margin-top:6px;font-size:13px;opacity:.8">The individual steps were not saved for this older attempt.</div>':'');root.parentNode.insertBefore(nb,root);
  if(RP.typed.length){const col=RP.ok===0?'#dc3c3d':RP.ok===1?'#1a9a52':'#257de0';const nm=t=>String(t).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().toLowerCase();const want=RP.typed.map(nm);
    const mark=()=>{root.querySelectorAll('button,.opt,.choice,[role=button]').forEach(el=>{if(el.dataset.pzm)return;const t=nm(el.textContent);if(t&&want.indexOf(t)>=0){el.dataset.pzm='1';el.style.outline='5px solid '+col;el.style.outlineOffset='2px';const b=document.createElement('div');b.textContent=(RP.ok===1?'✓ ':RP.ok===0?'✗ ':'')+'chosen by the student';b.style.cssText='font:700 12px system-ui;color:'+col+';margin-top:4px';el.appendChild(b);}});};
    try{new MutationObserver(mark).observe(root,{childList:true,subtree:true});}catch(e){}mark();}
  const st=document.createElement('style');st.textContent='#nx{display:none!important}';document.head.appendChild(st);return ctx;}
function demoBegin(g){ // remount the REAL game at level 1 with a seeded question, no saving/logging
  const root=$('#groot');demoSt={g,oldRand:Math.random,oldCtx:ctx,lv:ctx?ctx.lv:1};
  try{ctx.cleanups.forEach(f=>{try{f()}catch(e){}});}catch(e){}
  let s=g.demo.seed>>>0;Math.random=function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
  const dc={id:g.id,lv:1,N:g.levels.length,t0:Date.now(),cleanups:[],keys:null,q:null,perf:null,log(){},win(){},
    interval(fn,ms){const h=setInterval(fn,ms);this.cleanups.push(()=>clearInterval(h));return h},timeout(fn,ms){const h=setTimeout(fn,ms);this.cleanups.push(()=>clearTimeout(h));return h}};
  ctx=dc;demoSt.dc=dc;document.querySelectorAll('.overlay').forEach(o=>o.remove());root.innerHTML='';window.scrollTo(0,0);if(g.demo.lv){const n=$('#glvname');if(n)n.innerHTML=`<b>${unitOf(g)} ${g.demo.lv}/${g.levels.length}</b> · ${g.levels[g.demo.lv-1]}`;}
  g.mount(root,g.demo.lv||1,dc);
}
function demoRestart(){if(!demoSt)return;const g=demoSt.g;try{demoSt.dc.cleanups.forEach(f=>{try{f()}catch(e){}});}catch(e){}demoSt.dc.cleanups.length=0;let s=g.demo.seed>>>0;Math.random=function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};document.querySelectorAll('.overlay').forEach(o=>o.remove());$('#groot').innerHTML='';g.mount($('#groot'),g.demo.lv||1,demoSt.dc);}
function demoEnd(){
  if(!demoSt)return;const d=demoSt;demoSt=null;Math.random=d.oldRand;
  try{d.dc.cleanups.forEach(f=>{try{f()}catch(e){}});}catch(e){}
  document.querySelectorAll('.overlay').forEach(o=>o.remove());
  openGame(d.g.id,d.lv,true);
}
function closeIntro(){if(introStop){try{introStop()}catch(e){}introStop=null;}document.querySelectorAll('.intro').forEach(o=>o.remove());document.body.style.overflow='';demoEnd();}
function showIntro(g){
  closeIntro();const o=el('div','intro'+(g.demo?' live':''));
  o.innerHTML='<div class="in-top"><button class="in-v" id="inv"></button><button class="in-x" id="inx">Skip ✕</button></div><div class="in-body" id="inb"></div>';
  document.body.appendChild(o);document.body.style.overflow='hidden';
  $('#inx').onclick=closeIntro;
  if(g.demo)demoBegin(g);
  const au=new Audio();au.preload='auto';introStop=g.anim(o.querySelector('#inb'),{close:closeIntro,voiceBtn:o.querySelector('#inv'),audio:au});
}
function cleanup(){if(demoSt){const d=demoSt;demoSt=null;Math.random=d.oldRand;}closeIntro();if(!ctx)return;ctx.cleanups.forEach(f=>{try{f()}catch(e){}});ctx=null;document.querySelectorAll('.overlay').forEach(o=>o.remove());}
const ROOT=(()=>{let p=location.pathname.replace(/index\.html$/,'');const sg=p.split('/').filter(Boolean);if(sg.length&&/^[a-z0-9_-]+$/.test(sg[sg.length-1])&&window.__GAME_PAGE){sg.pop();}return '/'+sg.join('/')+(sg.length?'/':'');})();
function pushUrl(path,rep){try{if(location.pathname!==path){history[rep?'replaceState':'pushState'](null,'',path+location.search.replace(/[?&]l=\d+/,''));}}catch(e){}}
function goMenu(nopush){cleanup();if(nopush!==true)pushUrl(ROOT);$('#game').hidden=true;$('#menu').hidden=false;renderMenu();window.scrollTo(0,0);}
const curLv={};
function openGame(id,lv,fromRoute){
  {const u=me();if(u&&!(ctx&&ctx.id===id)){u.plays=u.plays||{};u.plays[id]=(u.plays[id]||0)+1;persist();}}
  cleanup();const g=REG.find(x=>x.id===id);lv=lv||curLv[id]||1;curLv[id]=lv;const N=g.levels.length;
  $('#menu').hidden=true;$('#game').hidden=false;
  $('#gtitle').innerHTML=`<span class="gemo">${g.emoji}</span> ${g.name}`;
  {const pb=$('#pbtn');pb.textContent='👤 '+(DB.cur||'Player');pb.onclick=()=>me()?showProfile(id):showLogin(true);}
  document.documentElement.style.setProperty('--gc',g.color);$('#gbar').style.setProperty('--c',g.color);
  const pills=$('#glevels');pills.innerHTML='';pills.classList.toggle('long',N>24);pills.classList.remove('open');{const lb=$('#lvbtn');lb.textContent=unitOf(g)+'s '+lv+'/'+N+' ▾';lb.onclick=()=>{pills.classList.toggle('open');if(N>24&&pills.classList.contains('open')){const c=pills.children[lv-1];if(c)pills.scrollLeft=c.offsetLeft-pills.clientWidth/2+c.offsetWidth/2;}};}
  g.levels.forEach((n,i)=>{const b=el('button','pill'+(i+1===lv?' on':'')+(isDone(id,i+1)?' dn':''),String(i+1));b.title=n;b.onclick=()=>openGame(id,i+1);pills.appendChild(b);});
  if(N>24){const cur=pills.children[lv-1];if(cur)setTimeout(()=>{try{pills.scrollLeft=cur.offsetLeft-pills.clientWidth/2+cur.offsetWidth/2}catch(e){}},0);}
  {const lm=levelMeta(g,lv);$('#glvname').innerHTML=`<b>${unitOf(g)} ${lv}/${N}</b> · ${g.levels[lv-1]}`+(lm?`<div class="qts">${diffBar(lm.diff)}${tagChips(lm.tags)}${lm.tags.length?'':tagChipsSome(lm.sometimes)}</div>`:'')+(typeof kpBtn!=='undefined'?`<div>${kpBtn(g,lv)}</div>`:'');}
  const root=$('#groot');root.innerHTML='';
  ctx={id,lv,N,t0:Date.now(),linkFixed:true,fx:{},cleanups:[],keys:null,q:null,perf:null,
    log(kind,detail){if(kind==='fail')this.linkFixed=false;if(kind==='wrong'){recWrong(id,lv,this.q,detail);persist();}else if(kind==='fail'){recTry(id,lv,false,this.q,detail,2);persist();}logEvent(id,lv,kind,this.q?Object.assign({q:(this.sd!=null&&typeof this.q==='object')?Object.assign({},this.q,{sd:this.sd,qk:this.qk||'',no:this.no,qid:this.qid}):this.q},detail):detail);},
    interval(fn,ms){const h=setInterval(fn,ms);this.cleanups.push(()=>clearInterval(h));return h},
    timeout(fn,ms){const h=setTimeout(fn,ms);this.cleanups.push(()=>clearTimeout(h));return h},
    win(title,text,again,againLabel,opt){const gain=markDone(id,lv),first=gain===lvPts(lv);const chip=pills.children[lv-1];if(chip)chip.classList.add('dn');const nx=pickNext(id,lv,again,first);if(opt&&opt.stay){const nb=$('#nw');if(nb&&!nx.none){nb.textContent=nx.label;nb.onclick=()=>goNext(id,nx,again);}}showWin(title,text+(gain?` <b class="gain">+${gain} pts ⭐</b>`:''),again,nx,opt&&opt.stay);}};
  {const hw=$('#howto'),hb=$('#hbtn');hw.classList.remove('anim');if(g.anim){hw.hidden=true;hb.hidden=false;hb.onclick=()=>showIntro(g);}else{hw.hidden=true;hw.textContent="";hb.hidden=true;}}
  window.scrollTo(0,0);
  try{const base=ROOT+id+'/',hs='#'+lv;if(location.pathname!==base||location.hash!==hs){const u=base+location.search.replace(/[?&]l=\d+/,'')+hs;history[fromRoute?'replaceState':'pushState'](null,'',u);}}catch(e){}
  document.title=g.name+' · '+unitOf(g)+' '+lv+' · Maths Puzzle Arcade';
  /* A question link always opens the same question: random choices made while the question is set up come from a seed of (game, number), and the first variants served are fixed (see seedBlock). "New equation" / a failed try end this and give fresh variants. */
  {const r0=Math.random;Math.random=mkRand(hash32('open|'+id+'|'+lv));try{g.mount(root,lv,ctx);}finally{Math.random=r0;}}
}
document.addEventListener('click',e=>{if(ctx&&e.target.closest&&e.target.closest('#nw'))ctx.linkFixed=false;},true);   /* pressing "New …" asks for another question: stop serving the fixed one */
function showWin(title,text,again,nx,stay){
  confetti();const id=ctx.id;
  if(nx.suggest){                                                              /* stuck on one skill and level for a long time: offer a break (set by nqPick) */
    const o=ov(`<h2>💪 This one is tricky!</h2><p>You have been working hard on this for a while. Do you want to play other games for a bit? Basic skills practice can help.</p><div class="row"><button class="btn" id="sg1">✏️ Basic skills practice</button><button class="btn alt" id="sg2">🎮 Other games</button><button class="btn alt" id="sg3">Keep going ▶</button></div>`);
    $('#sg1',o).onclick=()=>{o.remove();curCat='Basic Skills Practice';curTag='All';goMenu();};
    $('#sg2',o).onclick=()=>{o.remove();curCat='General Puzzles';curTag='All';goMenu();};
    $('#sg3',o).onclick=()=>{o.remove();goNext(id,nx,again);};
    return;
  }
  const o=el('div','overlay soft');
  o.innerHTML=`<div class="winbar"><div class="wb-t"><span>🎉</span> ${title}</div><div class="wb-x">${text}</div><div class="wb-n">${esc(nx.label)}</div><i class="wb-bar"></i></div>`;
  document.body.appendChild(o);
  let fin=false;
  const go=()=>{if(fin||!o.isConnected)return;fin=true;o.remove();goNext(id,nx,again);};
  o.querySelector('.winbar').onclick=go;
  setTimeout(go,stay?3500:2600);
}
document.addEventListener('keydown',e=>{if(ctx&&ctx.keys&&!e.target.matches('input,textarea'))ctx.keys(e)});
$('#back').onclick=()=>{goMenu();document.title='Maths Puzzle Arcade';};
function routeNow(){const sg=location.pathname.split('/').filter(Boolean);const gid=sg[sg.length-1];if(REG.some(x=>x.id===gid&&visibleGame(x))){const m=/^#(\d+)$/.exec(location.hash);const g=REG.find(x=>x.id===gid);const n=m?+m[1]:0;openGame(gid,n>=1&&n<=g.levels.length?n:undefined,true);}else goMenu(true);}
window.addEventListener('popstate',routeNow);

/* reusable number pad: returns element; onKey gets '0'-'9','-','.','del','ok' */
function numpad(onKey,opts={}){
  if(opts.calc)return Calc.pad(onKey);                                  /* calculator keypad: shared library in calc.js */
  const p=el('div','npad');
  if(opts.compact){p.className='npad cp';['1','2','3','4','5','6','7','8','9','0',opts.dot?'.':null,opts.minus?'-':null,opts.slash?'/':null,'del','ok'].filter(Boolean).forEach(k=>{const b=el('button','key'+(k==='del'?' del':k==='ok'?' ok':''),k==='del'?'⌫':k==='-'?'−':k==='ok'?'✓':k);b.onclick=()=>onKey(k);p.appendChild(b);});return p;}
  if(opts.dot&&!opts.compact)opts.dot=false;
  const both=opts.minus&&opts.slash;                                   /* minus and slash: 3 columns of digits + − 0 / and a bottom row */
  const keys=both?['7','8','9','4','5','6','1','2','3','-','0','/']:['7','8','9','4','5','6','1','2','3',opts.minus?'-':(opts.slash?'/':'del'),'0',opts.minus||opts.slash?'del':'ok'];
  keys.forEach(k=>{const b=el('button','key'+(k==='del'?' del':''),k==='del'?'⌫':k==='-'?'−':k==='ok'?'✓':k);b.onclick=()=>onKey(k);p.appendChild(b);});
  if(both){const d=el('button','key del','⌫');d.onclick=()=>onKey('del');p.appendChild(d);}
  if(opts.minus||opts.slash){const b=el('button','key ok','Enter ✓');b.style.gridColumn=both?'span 2':'span 3';b.onclick=()=>onKey('ok');p.appendChild(b);}
  return p;
}

function renderMenu(){
  const bar=$('#cats');bar.innerHTML='';
  CATS.forEach(c=>{const b=el('button','cat'+(c===curCat?' on':''),(CAT_EMO[c]?CAT_EMO[c]+' ':'')+c);b.onclick=()=>{curCat=c;curTag='All';renderMenu()};bar.appendChild(b);});
  const g=$('#cards');g.innerHTML='';g.classList.toggle('newsgrid',curCat==='News and Video');
  const VIS=REG.filter(visibleGame);const total=VIS.reduce((a,G)=>a+doneCount(G.id),0),all=VIS.reduce((a,G)=>a+G.levels.length,0);
  const u=me()||{done:{}};$('#overall').innerHTML=`<button class="who" id="who">👤 ${esc(DB.cur||'Player')} ▾</button><span class="pts">⭐ ${ptsOf(u)} pts</span><span>${total} / ${all} questions</span>`;$('#who').onclick=()=>me()?showProfile():showLogin(true);
  const tb=$('#tagbar');tb.innerHTML='';
  if(curCat==='News and Video'){tb.hidden=true;renderNews(g);return;}
  tb.hidden=false;
  const inCat=VIS.filter(G=>curCat==='All'||catOf(G)===curCat);
  const mk=(t,n)=>{const b=el('button','tagc'+(t===curTag?' on':''),`${t==='All'?'All topics':t} <small>${n}</small>`);b.onclick=()=>{curTag=t;renderMenu()};tb.appendChild(b);};
  mk('All',inCat.length);TAGS.forEach(t=>mk(t,inCat.filter(G=>tagsOf(G).includes(t)).length));
  const pl=(me()||{}).plays||{};const often=Object.keys(pl).filter(k=>pl[k]>=3).sort((a,b)=>pl[b]-pl[a]).slice(0,3);
  const list=inCat.filter(G=>curTag==='All'||tagsOf(G).includes(curTag)).map((G,i)=>({G,i})).sort((a,b)=>((pl[b.G.id]||0)-(pl[a.G.id]||0))||((NEW_GAMES.includes(b.G.id)?1:0)-(NEW_GAMES.includes(a.G.id)?1:0))||a.i-b.i).map(x=>x.G);
  if(!list.length){g.innerHTML=`<div class="empty">🚧<b>No games here yet</b><span>${curTag==='Calculus'?'Calculus games are coming soon!':'Pick another topic.'}</span></div>`;return;}
  const mkCard=G=>{const c=el('button','card game');c.style.setProperty('--c',G.color);const d=doneCount(G.id);
    const A=CARDART[G.id];
    if(A){c.classList.add('pic');c.style.setProperty('--bg',A.bg);c.style.setProperty('--ink',A.ink);
      c.innerHTML=`<div class="gc"><h3>${G.name.replace(/\s*[（(].*$/,"")}<i></i></h3><div class="gpic">${A.svg}</div>${often.includes(G.id)?'<span class="tag">⭐ Often played</span>':NEW_GAMES.includes(G.id)?'<span class="tag new">🆕 New</span>':''}</div>`;}
    else c.innerHTML=`<div class="art">${G.art}${often.includes(G.id)?'<span class="tag">⭐ Often played</span>':''}</div><h3>${G.name}</h3>`;
    c.onclick=()=>openGame(G.id,startLv(G));return c;};
  /* Infinite scroll. Do not rely on IntersectionObserver alone (it only fires when visibility CHANGES, and some browsers/zoom levels never re-fire it):
     fill() loads more cards while the sentinel is near the viewport, and runs on scroll, resize, load and after every batch.
     The sentinel is also a real "Show more" button, so a student can always get the rest even if scrolling misbehaves. */
  if(window.__menuIO){window.__menuIO.disconnect();window.__menuIO=null;}
  if(window.__menuFill){['scroll','resize','load','orientationchange'].forEach(ev=>window.removeEventListener(ev,window.__menuFill));window.__menuFill=null;}
  const BATCH=12;let shown=0;const sent=el('button','sentinel','Show more games ▾');g.appendChild(sent);
  const stop=()=>{sent.remove();if(window.__menuIO){window.__menuIO.disconnect();window.__menuIO=null;}if(window.__menuFill){['scroll','resize','load','orientationchange'].forEach(ev=>window.removeEventListener(ev,window.__menuFill));window.__menuFill=null;}};
  const more=()=>{list.slice(shown,shown+BATCH).forEach(G=>g.insertBefore(mkCard(G),sent));shown=Math.min(list.length,shown+BATCH);if(shown>=list.length)stop();};
  const fill=()=>{if($('#menu').hidden)return;let n=0;while(shown<list.length&&sent.isConnected&&sent.getBoundingClientRect().top<innerHeight+600&&n++<20)more();};
  sent.onclick=()=>{more();setTimeout(fill,0);};
  more();
  if(shown<list.length){
    window.__menuFill=fill;['scroll','resize','load','orientationchange'].forEach(ev=>window.addEventListener(ev,fill,{passive:true}));
    if('IntersectionObserver' in window){window.__menuIO=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))fill();},{rootMargin:'600px'});window.__menuIO.observe(sent);}
    fill();setTimeout(fill,300);setTimeout(fill,1200);   /* layout settles after fonts/art: check again */
  }
}
function renderNews(g){
  if(!NEWS.length){g.innerHTML='<div class="empty">📰<b>News and Video — coming soon</b><span>Maths news, short explainer videos and study tips will appear here.</span></div>';return;}
  NEWS.forEach(n=>{const a=el('a','card news');a.href=n.url;a.target='_blank';a.rel='noopener noreferrer';a.style.setProperty('--c',n.type==='video'?'#e03131':'#1c7ed6');
    a.innerHTML=`<div class="art">${n.type==='video'?'▶️':'📰'}<span class="tag">${n.type==='video'?'Video':'News'}</span></div><h3>${esc(n.title)}</h3><p>${esc(n.desc||'')}</p><div class="skills"><span>${esc(n.date||'')}</span></div>`;g.appendChild(a);});
}

/* ---------- user system ---------- */
function ov(html,cls){const o=el('div','overlay');o.innerHTML=`<div class="modal ${cls||''}">${html}</div>`;document.body.appendChild(o);return o;}
function progressCode(){
  const u=me(),g={};for(const id in u.done)g[id]=Object.keys(u.done[id]).length;
  const o={n:DB.cur,p:ptsOf(u),l:lvOf(u),g,at:Date.now()};
  return 'PZ1:'+btoa(unescape(encodeURIComponent(JSON.stringify(o))));
}
function parseCode(c){try{c=c.trim();if(!c.startsWith('PZ1:'))return null;const o=JSON.parse(decodeURIComponent(escape(atob(c.slice(4)))));if(!o||typeof o.n!=='string'||typeof o.p!=='number')return null;o.n=o.n.slice(0,16);return o;}catch(e){return null;}}
function copyText(t,msg){const done=()=>toast(msg||'Copied!');
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,()=>fb());else fb();
  function fb(){const a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');done();}catch(e){prompt('Copy this:',t);}a.remove();}}
function showClassLocal(){
  // merge device players + imported codes
  const rows={};
  Object.keys(CLASS).forEach(n=>rows[n]=Object.assign({src:'code'},CLASS[n]));
  Object.keys(DB.users).forEach(n=>{const u=DB.users[n],g={};for(const id in u.done)g[id]=Object.keys(u.done[id]).length;rows[n]={n,p:ptsOf(u),l:lvOf(u),g,src:'device',at:Date.now()};});
  const list=Object.values(rows).sort((a,b)=>b.p-a.p);
  const o=ov(`<h2>🏫 Class board</h2><p class="small">Players on this device appear automatically. Ask each student to tap <b>Share my progress</b> and send you the code, then paste codes below.</p>
   <div class="ctab">${list.map((r,i)=>`<div class="crow"><span class="cr">${i+1}</span><span class="cn">${esc(r.n)}</span><span class="cp">⭐${r.p}</span><span class="cl">${r.l} lv</span></div>`).join('')||'<i>No players yet.</i>'}</div>
   <textarea id="cin" class="tin" rows="3" placeholder="Paste progress codes here (one or many, one per line)"></textarea>
   <div class="msg" id="cmsg">&nbsp;</div>
   <div class="row"><button class="btn" id="cim">Import codes</button><button class="btn alt" id="ccs">Copy as table (CSV)</button><button class="btn alt" id="cclr">Clear imported</button><button class="btn alt" id="cx">Close</button></div>`,'big');
  $('#cx',o).onclick=()=>o.remove();
  $('#cim',o).onclick=()=>{let n=0;$('#cin',o).value.split(/\s+/).forEach(c=>{const p=parseCode(c);if(p){if(!DB.users[p.n]){CLASS[p.n]=p;}n++;}});persist();o.remove();if(n)showClassLocal();else toast('No valid codes found');};
  $('#ccs',o).onclick=()=>{const head=['Name','Points','Questions',...REG.map(G=>G.name)];const csv=[head.join(',')].concat(list.map(r=>[r.n.replace(/,/g,' '),r.p,r.l,...REG.map(G=>(r.g||{})[G.id]||0)].join(','))).join('\n');copyText(csv,'Table copied — paste into Excel / Sheets');};
  $('#cclr',o).onclick=()=>{CLASS={};persist();o.remove();showClassLocal();};
}
