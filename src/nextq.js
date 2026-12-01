/* ---------- adaptive next question: "state + fit" rule (replaces the old ladder + weak spots default) ----------
   Pure logic, no page access (so tools/test-nextq.js can simulate students).  Used by pickNext() in core.js for every game with qmeta.
   A game can still override with its own `nextRule`, and can tune the numbers below with `G.nq={target:.7,...}`.

   For every SKILL (the knowledge point: the question name without " · easy|medium|hard") we work out a state from the student's recent attempts:
     new        never tried
     struggling recent accuracy < cfg.struggle over 3+ tries, or the last 3 tries all failed
     learning   in between
     secure     recent accuracy >= cfg.secure over 3+ tries
   (accuracy = recent attempts, newest weigh most; a clear with hints counts less than a clean clear; a fail counts 0; few tries are pulled toward cfg.prior)
   Then:  1 struggling (or this clear took many fails/hints) -> one step easier in the same skill (or an easier skill if there is none)
          2 shaky (one fail or hint) but learning -> one more with fresh numbers (twice at most)
          3 every cfg.reviewEvery-th question -> revisit another skill that is weak or has not been seen for a while
          4 otherwise score every question: how close the predicted success is to cfg.target (75%) + how much the skill needs work
            + time since last seen + a small bonus for the level the student usually picks by hand
            - a penalty for questions already cleared cleanly, questions seen in the last 4, and a 4th question in a row from the same skill
   and take one of the best three at random, so the same student does not always get the same next question.
   S = u.st[game] (see recTry in core.js): S.h = last 40 attempts {l,ok,s,t}, S.p = difficulty bands of the last 8 hand-picked questions. */
const NQ_DEF={target:.75,struggle:.5,secure:.8,maxRun:3,reviewEvery:5,prior:.6};
let _nqRep={k:'',n:0};                                   /* how many times in a row we repeated one question with fresh numbers */
const nqSkill=(G,l)=>String(G.levels[l-1]).replace(STAGE_RE,'');
function nqStats(G,d,S,cfg){
  const N=G.levels.length,all=[...Array(N)].map((_,i)=>i+1),H=((S&&S.h)||[]).filter(h=>h.l>=1&&h.l<=N);
  const sc=l=>{const m=levelMeta(G,l);return m?(m.score||m.diff):5;};
  const skills=new Map();all.forEach(l=>{const k=nqSkill(G,l);if(!skills.has(k))skills.set(k,[]);skills.get(k).push(l);});
  const stat={};
  skills.forEach((lvs,k)=>{
    let rows=H.filter(h=>nqSkill(G,h.l)===k).slice(-6);
    if(!rows.length)rows=lvs.filter(l=>d[l]).map(l=>({l,ok:1,s:d[l].s||0,t:0}));      /* players from before the history existed */
    const n=rows.length;let sw=0,sv=0;
    rows.forEach((r,i)=>{const w=Math.pow(.7,n-1-i);sw+=w;sv+=w*(r.ok?[1,.8,.6][Math.min(2,r.s||0)]:0);});
    const m=(sv+cfg.prior*2)/(sw+2),last3=rows.slice(-3);
    const state=!n?'new':((last3.length>=3&&last3.every(r=>!r.ok))||(n>=3&&m<cfg.struggle))?'struggling':(n>=3&&m>=cfg.secure)?'secure':'learning';
    const clean=lvs.filter(l=>d[l]&&!d[l].s).map(sc);
    stat[k]={n,m:n?m:cfg.prior,state,comfort:clean.length?Math.max(...clean):Math.min(...lvs.map(sc))-.5,last:n?rows[n-1].t:0};
  });
  return{stat,sc,all,H};
}
function nqPick(G,o){
  const cfg=Object.assign({},NQ_DEF,G.nq||{}),{lv,again,d,S}=o,now=o.now||Date.now(),rnd=o.rnd||Math.random;
  const unit=(G.unit||'Question').toLowerCase();
  const {stat,sc,all,H}=nqStats(G,d,S,cfg);
  const cur=nqSkill(G,lv),cs=stat[cur];
  const lvl=(l,tag)=>{_nqRep={k:'',n:0};return{lv:l,label:tag+' '+unit+' '+l+' ▶',why:tag,skill:nqSkill(G,l),state:stat[nqSkill(G,l)].state};};
  const clean=l=>d[l]&&!d[l].s;
  let runN=0;for(let i=H.length-1;i>=0&&nqSkill(G,H[i].l)===cur;i--)if(H[i].ok)runN++;          /* clears in a row from this skill */
  const stuck=runN>=cfg.maxRun;                                                                    /* spent enough time here: let the scoring move on (a weak skill comes back through the review slot) */
  /* 1. struggling: one step easier in this skill; if there is no easier question here, the easiest question of an easier skill */
  const lastFails=H.length>=3&&H.slice(-3).every(h=>!h.ok),hardWon=d[lv]&&d[lv].s===2&&cs.state!=='secure';   /* hardWon: this clear took many fails/hints */
  if(!stuck&&(cs.state==='struggling'||lastFails||hardWon)){
    const easier=all.filter(l=>l!==lv&&nqSkill(G,l)===cur&&sc(l)<sc(lv)-.01).sort((a,b)=>(clean(a)?1:0)-(clean(b)?1:0)||sc(b)-sc(a));
    if(easier.length)return lvl(easier[0],'Easier:');            /* prefers one not cleared cleanly yet, else a clean one to rebuild confidence */
    const back=all.filter(l=>nqSkill(G,l)!==cur&&!clean(l)&&stat[nqSkill(G,l)].state!=='struggling'&&sc(l)<=sc(lv)).sort((a,b)=>sc(a)-sc(b));
    if(back.length)return lvl(back[0],'Warm-up:');
  }
  /* 2. shaky clear while still learning: one more with fresh numbers, at most twice in a row */
  const r=d[lv]||{};
  if(again&&!stuck&&r.s>=1&&cs.state!=='secure'){_nqRep=_nqRep.k===G.id+'#'+lv?{k:_nqRep.k,n:_nqRep.n+1}:{k:G.id+'#'+lv,n:1};if(_nqRep.n<=2)return{again:true,label:'One more like this ▶',why:'practice'};}
  /* 3. scoring */
  const recentL=H.slice(-4).map(h=>h.l);
  const picks=(S&&S.p)||[],pb=picks.length>=3?[...picks].sort((a,b)=>a-b)[picks.length>>1]:null;
  const total=all.reduce((a,l)=>a+(d[l]?(d[l].n||1):0),0);
  const cand=all.filter(l=>l!==lv).map(l=>{
    const k=nqSkill(G,l),st=stat[k],stale=st.n&&st.last?Math.min(1,(now-st.last)/(5*864e5)):0;
    const p=Math.max(.05,Math.min(.98,st.m+.1*(st.comfort-sc(l)))),fit=1-Math.abs(p-cfg.target)/cfg.target;
    let s=fit+(st.n?(1-st.m)*.8:.35)+stale*.3;
    if(clean(l))s-=.5;
    if(runN>=cfg.maxRun&&k===cur)s-=1;
    if(recentL.includes(l))s-=.8;
    const m=levelMeta(G,l);if(pb!=null&&m&&BAND(m.diff)===pb)s+=.12;
    return{l,k,s,st,stale};
  });
  if(!cand.length){if(again)return{again:true,label:'Next puzzle ▶'};return{none:true,label:'All done! Tap to close'};}
  /* every few questions: revisit another skill that is weak or has not been seen for a while */
  if(total>0&&total%cfg.reviewEvery===cfg.reviewEvery-1){
    const rev=cand.filter(c=>c.st.n>0&&c.k!==cur&&(c.st.state!=='secure'||c.stale>=.6)).sort((a,b)=>((1-b.st.m)+b.stale)-((1-a.st.m)+a.stale)||b.s-a.s)[0];
    if(rev)return lvl(rev.l,'Quick revisit:');
  }
  cand.sort((a,b)=>b.s-a.s);
  const pool=cand.filter(c=>c.s>=cand[0].s-.25).slice(0,3),ch=pool[Math.floor(rnd()*pool.length)];
  const tag=ch.st.n===0?'New skill:':ch.k===cur&&sc(ch.l)<sc(lv)?'Easier:':sc(ch.l)>sc(lv)&&ch.st.state==='secure'||ch.k===cur&&sc(ch.l)>sc(lv)&&cs.state==='secure'?'Step up:':'Next:';
  return lvl(ch.l,tag);
}
