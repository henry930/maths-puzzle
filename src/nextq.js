/* ---------- adaptive next question ----------
   Pure logic, no page access (so tools/test-nextq.js can simulate students).  Used by pickNext() in core.js for every game with qmeta.
   A game can still override with its own `nextRule`, and tune the numbers below with `G.nq={struggle:.5,...}`.

   Skill = the question name without " · easy|medium|hard".  Level = how hard a question is (its difficulty band: Easy / Medium / Hard).
   Is the student STRUGGLING?  Yes when, on this skill, recent accuracy is below cfg.struggle over 3+ tries, or the last 3 tries all failed,
   or this clear took many fails / hints (not while the skill is already secure).  (Recent tries weigh most; a clear with hints counts
   less than a clean one; a fail counts 0; few tries are pulled toward cfg.prior.)

   The rule:
     1  struggling                    -> stay on the same skill AND the same level: one more with fresh numbers, then a different
                                         question of the same skill and level, and so on, until they stop struggling.  After cfg.stuckAfter (6) of these in a row the result carries suggest:true and the game offers other games / basic skills practice
     2  not struggling, normal mode   -> stay on the same level, but move to a different skill (the one that needs work most / was seen least
                                         recently).  When every question of this level in the other skills is cleared cleanly, go up one level.
     3  not struggling, INTENSIVE mode (the student's setting for this game, S.mode==='intense')
                                      -> stay on the same skill and go up one level.  At the top of the skill, move to the skill that needs work most.
   S = u.st[game] (see recTry in core.js): S.h = last 40 attempts {l,ok,s,t}, S.mode = 'intense' or unset. */
const NQ_DEF={struggle:.5,secure:.8,prior:.6,stuckAfter:6};   /* stuckAfter: this many "stay on this" in a row -> offer other games */
let _nqRep={k:'',n:0},_nqStay={k:'',n:0};                                   /* how many times in a row we repeated this question */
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
    stat[k]={n,m:n?m:cfg.prior,state,last:n?rows[n-1].t:0};
  });
  return{stat,sc,all,H};
}
function nqPick(G,o){
  const cfg=Object.assign({},NQ_DEF,G.nq||{}),{lv,again,d,S}=o,now=o.now||Date.now(),rnd=o.rnd||Math.random;
  const unit=(G.unit||'Question').toLowerCase(),intense=!!(S&&S.mode==='intense');
  const {stat,sc,all,H}=nqStats(G,d,S,cfg);
  const cur=nqSkill(G,lv),cs=stat[cur],clean=l=>d[l]&&!d[l].s;
  const bandOf=l=>{const m=levelMeta(G,l);return m?BAND(m.diff):1;},curBand=bandOf(lv);
  const lvl=(l,tag,keep)=>{if(!keep)_nqRep={k:'',n:0};return{lv:l,label:tag+' '+unit+' '+l+' ▶',why:tag,skill:nqSkill(G,l),state:stat[nqSkill(G,l)].state};};
  const recentL=H.slice(-4).map(h=>h.l);
  /* pick one of the best three (by score) so the same situation does not always give the same question */
  const choose=(pool,score)=>{const c=pool.map(l=>({l,s:score(l)})).sort((a,b)=>b.s-a.s),top=c.filter(x=>x.s>=c[0].s-.25).slice(0,3);return top[Math.floor(rnd()*top.length)].l;};
  /* which skill needs work most: weak, or not seen for a while; unseen skills count as medium need */
  const need=l=>{const st=stat[nqSkill(G,l)],stale=st.n&&st.last?Math.min(1,(now-st.last)/(5*864e5)):0;return(st.n?(1-st.m):.45)*.8+stale*.3+(recentL.includes(l)?-.8:0)+(clean(l)?-.3:0);};
  const near=l=>-Math.abs(sc(l)-sc(lv))*.15;

  /* 1. struggling: same skill, same level */
  const lastFails=H.length>=3&&H.slice(-3).every(h=>!h.ok),hardWon=d[lv]&&d[lv].s===2&&cs.state!=='secure';
  if(cs.state==='struggling'||lastFails||hardWon){
    const skey=cur+'|'+curBand;_nqStay=_nqStay.k===skey?{k:skey,n:_nqStay.n+1}:{k:skey,n:1};
    const suggest=_nqStay.n>=cfg.stuckAfter;if(suggest)_nqStay.n=0;                      /* stuck for a long time: the game offers other games (see showWin) */
    const S2=x=>suggest?Object.assign(x,{suggest:true}):x;
    const key=G.id+'#'+lv,rep=_nqRep.k===key?_nqRep.n:0;
    const sameLevel=all.filter(l=>l!==lv&&nqSkill(G,l)===cur&&bandOf(l)===curBand);
    /* alternate: fresh numbers of this question, then another question of the same skill and level (if there is one) */
    if(again&&(rep%2===0||!sameLevel.length)){_nqRep={k:key,n:rep+1};return S2({again:true,label:'Stay on this: one more like it ▶',why:'practice'});}
    if(sameLevel.length){const pick=choose(sameLevel,l=>-(clean(l)?1:0)+near(l)-(recentL.includes(l)?.8:0));_nqRep={k:G.id+'#'+pick,n:1};return S2(lvl(pick,'Stay on this:',true));}
    _nqRep={k:key,n:rep+1};return S2(lvl(lv,'Stay on this:',true));
  }
  _nqRep={k:'',n:0};_nqStay={k:'',n:0};

  /* 3. intensive training: same skill, one level up */
  const harder=all.filter(l=>nqSkill(G,l)===cur&&sc(l)>sc(lv)+.01).sort((a,b)=>sc(a)-sc(b));
  if(intense&&harder.length)return lvl(harder.find(l=>!clean(l))||harder[0],'Step up:');
  /* intensive, top of the skill: go to the skill that needs work most and start at its easiest question not cleared cleanly yet */
  if(intense){
    const first=[...new Set(all.filter(l=>nqSkill(G,l)!==cur).map(l=>nqSkill(G,l)))].map(k=>all.filter(l=>nqSkill(G,l)===k&&!clean(l)).sort((a,b)=>sc(a)-sc(b))[0]).filter(Boolean);
    if(first.length)return lvl(choose(first,need),'New skill:');
  }

  /* 2. normal: same level, different skill; if this level is finished everywhere else, go up a level */
  const others=all.filter(l=>nqSkill(G,l)!==cur);
  for(let b=curBand;b<=2;b++){
    const pool=others.filter(l=>bandOf(l)===b&&!clean(l));
    if(pool.length)return lvl(choose(pool,l=>need(l)+near(l)),b===curBand&&!intense?'Next skill:':b>curBand?'Next level:':'New skill:');
  }
  const rest=others.filter(l=>!clean(l));
  if(rest.length)return lvl(choose(rest,l=>need(l)+near(l)),'Catch up:');           /* nothing new at this level or above: something not cleared cleanly at a lower level */
  if(others.length)return lvl(choose(others,l=>need(l)+near(l)),'Practice:');           /* everything cleared cleanly: keep practising */
  if(again)return{again:true,label:'Next puzzle ▶'};
  return{none:true,label:'All done! Tap to close'};
}
