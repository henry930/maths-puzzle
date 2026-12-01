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
  logEvent(id,lv,'complete',Object.assign({secs,n:r.n,gain},ctx&&ctx.q?{q:ctx.q}:{},ctx&&ctx.perf?{perf:ctx.perf}:{}));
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
let _rep={k:'',n:0};                                                         /* how many times in a row we repeated one level */
function pickNext(id,lv,again,first){
  const G=REG.find(x=>x.id===id),N=G.levels.length,d=done[id]||{};
  const key=id+'#'+lv;
  if(G.nextRule){const o=G.nextRule({lv,N,done:d,again:!!again,first,score:l=>{const m=levelMeta(G,l);return m?(m.score||m.diff):5;}});if(o)return o;}   /* a game can set its own rule: return {lv|again|none,label} or null for the default */
  if(!G.qmeta){                                                              /* legacy behaviour */
    if(first&&lv<N)return{lv:lv+1,label:'Next: '+unitOf(G).toLowerCase()+' '+(lv+1)+' ▶'};
    if(again)return{again:true,label:'Next puzzle ▶'};
    return lv<N?{lv:lv+1,label:'Next: '+unitOf(G).toLowerCase()+' '+(lv+1)+' ▶'}:{none:true,label:'All done! Tap to close'};
  }
  const score=l=>{const m=levelMeta(G,l);return m?(m.score||m.diff):5;};
  const grp=l=>String(G.levels[l-1]).replace(STAGE_RE,'');
  const all=G.levels.map((_,i)=>i+1);
  const r=d[lv]||{},total=all.reduce((a,l)=>a+(d[l]?(d[l].n||1):0),0);
  const lvl=(l,tag)=>{_rep={k:'',n:0};return{lv:l,label:tag+' '+unitOf(G).toLowerCase()+' '+l+' ▶',why:tag};};
  /* 1. struggled: one more question of the same kind (at most twice in a row) */
  if(r.s===2&&again){_rep=_rep.k===key?{k:key,n:_rep.n+1}:{k:key,n:1};if(_rep.n<=2)return{again:true,label:'One more like this ▶',why:'practice'};}
  /* 2. every 4th question: revisit the question that went worst */
  if(total>0&&total%4===0){
    const weak=all.filter(l=>l!==lv&&d[l]&&d[l].s>=1).sort((a,b)=>d[b].s-d[a].s||score(a)-score(b))[0];
    if(weak)return lvl(weak,'Quick revisit:');
  }
  /* 3. ladder: easiest question not cleared yet, staying in the same skill if it is about as easy */
  const open=all.filter(l=>!d[l]&&l!==lv).sort((a,b)=>score(a)-score(b)||a-b);
  if(open.length){
    const same=open.find(l=>grp(l)===grp(lv));
    const pickL=same&&score(same)<=score(open[0])+1.5?same:open[0];
    return lvl(pickL,'Next:');
  }
  /* 4. everything cleared: keep practising what went worst, otherwise a fresh question */
  const worst=all.filter(l=>l!==lv&&d[l]&&d[l].s>=1).sort((a,b)=>d[b].s-d[a].s)[0];
  if(worst)return lvl(worst,'Practice:');
  if(again)return{again:true,label:'Next puzzle ▶'};
  return{none:true,label:'All done! Tap to close'};
}
const goNext=(id,nx,again)=>{if(nx.again&&again)again();else if(nx.lv)openGame(id,nx.lv);};
const REG=[];
/* Games hidden from students (menu, totals and direct URLs). Teachers can still open them with ?preview=all */
const STUDENT_HIDDEN=['angles','lines','fraction','quad'];
const SHOW_ALL=/[?&]preview=all\b/.test(location.search);
/* games added recently: shown first in their list with a NEW badge (remove an id once it is no longer new) */
const NEW_GAMES=['surds','funcs','algfrac','vectors','standform','logs','simult','quadratics','reasons','gaps','shapes','solving','algebra','sequences','numbers','ratio','stats','measure','trig'];
const visibleGame=G=>SHOW_ALL||!STUDENT_HIDDEN.includes(G.id);
let ctx=null;
const CATS=['All','GCSE Maths','General Puzzles','Basic Skills Practice','News and Video'];let curCat='GCSE Maths',curTag='All';
const TAGS=['Algebra','Geometry','Number and Arithmetic','Probability / Statistics','Strategies and planning','Calculus'];
const CAT_EMO={'GCSE Maths':'🎓','General Puzzles':'🧩','Basic Skills Practice':'✏️','News and Video':'📰'};
/* every game belongs to ONE category and can carry several tags */
const CATALOG={
 balance:['GCSE Maths',['Algebra']],indices:['GCSE Maths',['Algebra','Number and Arithmetic']],expand:['GCSE Maths',['Algebra']],lines:['GCSE Maths',['Algebra','Geometry']],
 angles:['GCSE Maths',['Geometry']],transform:['GCSE Maths',['Geometry']],trig:['GCSE Maths',['Geometry']],vectors:['GCSE Maths',['Geometry']],measure:['GCSE Maths',['Geometry']],stats:['GCSE Maths',['Probability / Statistics']],ratio:['GCSE Maths',['Number and Arithmetic']],numbers:['GCSE Maths',['Number and Arithmetic']],sequences:['GCSE Maths',['Algebra']],algebra:['GCSE Maths',['Algebra']],solving:['GCSE Maths',['Algebra']],shapes:['GCSE Maths',['Geometry']],gaps:['GCSE Maths',['Number and Arithmetic']],reasons:['GCSE Maths',['Geometry']],quadratics:['GCSE Maths',['Algebra']],simult:['GCSE Maths',['Algebra']],logs:['GCSE Maths',['Algebra']],standform:['GCSE Maths',['Number and Arithmetic']],algfrac:['GCSE Maths',['Algebra']],funcs:['GCSE Maths',['Algebra']],surds:['GCSE Maths',['Number and Arithmetic']],
 fraction:['GCSE Maths',['Number and Arithmetic']],percent:['GCSE Maths',['Number and Arithmetic']],factors:['GCSE Maths',['Number and Arithmetic']],
 chance:['GCSE Maths',['Probability / Statistics']],
 factorise:['GCSE Maths',['Algebra','Number and Arithmetic']],quad:['GCSE Maths',['Algebra']],times:['Basic Skills Practice',['Number and Arithmetic']],quicksums:['Basic Skills Practice',['Number and Arithmetic']],digits:['Basic Skills Practice',['Number and Arithmetic']],grid:['Basic Skills Practice',['Number and Arithmetic']],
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
  {const lm=levelMeta(g,lv);$('#glvname').innerHTML=`<b>${unitOf(g)} ${lv}/${N}</b> · ${g.levels[lv-1]}`+(lm?`<div class="qts">${diffBar(lm.diff)}${tagChips(lm.tags)}${lm.tags.length?'':tagChipsSome(lm.sometimes)}</div>`:'');}
  const root=$('#groot');root.innerHTML='';
  ctx={id,lv,N,t0:Date.now(),cleanups:[],keys:null,q:null,perf:null,
    log(kind,detail){if(kind==='wrong'){recWrong(id,lv,this.q,detail);persist();}else if(kind==='fail'){recTry(id,lv,false,this.q,detail,2);persist();}logEvent(id,lv,kind,this.q?Object.assign({q:this.q},detail):detail);},
    interval(fn,ms){const h=setInterval(fn,ms);this.cleanups.push(()=>clearInterval(h));return h},
    timeout(fn,ms){const h=setTimeout(fn,ms);this.cleanups.push(()=>clearTimeout(h));return h},
    win(title,text,again,againLabel,opt){const gain=markDone(id,lv),first=gain===lvPts(lv);const chip=pills.children[lv-1];if(chip)chip.classList.add('dn');const nx=pickNext(id,lv,again,first);if(opt&&opt.stay){const nb=$('#nw');if(nb&&!nx.none){nb.textContent=nx.label;nb.onclick=()=>goNext(id,nx,again);}}showWin(title,text+(gain?` <b class="gain">+${gain} pts ⭐</b>`:''),again,nx,opt&&opt.stay);}};
  {const hw=$('#howto'),hb=$('#hbtn');hw.classList.remove('anim');if(g.anim){hw.hidden=true;hb.hidden=false;hb.onclick=()=>showIntro(g);}else{hw.hidden=true;hw.textContent="";hb.hidden=true;}}
  window.scrollTo(0,0);
  try{const base=ROOT+id+'/',hs='#'+lv;if(location.pathname!==base||location.hash!==hs){const u=base+location.search.replace(/[?&]l=\d+/,'')+hs;history[fromRoute?'replaceState':'pushState'](null,'',u);}}catch(e){}
  document.title=g.name+' · '+unitOf(g)+' '+lv+' · Maths Puzzle Arcade';
  g.mount(root,lv,ctx);
}
function showWin(title,text,again,nx,stay){
  confetti();const id=ctx.id;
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
    c.onclick=()=>openGame(G.id,Math.min(G.levels.length,d+1));return c;};
  if(window.__menuIO){window.__menuIO.disconnect();window.__menuIO=null;}
  const BATCH=6;let shown=0;const sent=el('div','sentinel');g.appendChild(sent);
  const more=()=>{list.slice(shown,shown+BATCH).forEach(G=>g.insertBefore(mkCard(G),sent));shown=Math.min(list.length,shown+BATCH);
    if(shown>=list.length){sent.remove();if(window.__menuIO){window.__menuIO.disconnect();window.__menuIO=null;}}};
  more();
  if(shown<list.length){
    if('IntersectionObserver' in window){window.__menuIO=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))more();},{rootMargin:'300px'});window.__menuIO.observe(sent);}
    else while(shown<list.length)more();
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
