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
/* MY LEVEL (profile setting, see levelOf in core.js): when a student has chosen Easy / Medium / Hard, o.band (0 / 1 / 2) limits every suggestion to
   questions of that level, whatever the rules above say ("different skill", "step up" and "stay" all happen inside the level).  When every question of the
   level in this game is cleared, the student is moved up to the next level that has questions: the result then carries levelUp (the new band) and core.js
   saves it.  With no level chosen (o.band null) nothing changes. */
const NQ_BAND=['Easy','Medium','Hard'];
const NQ_DEF={struggle:.5,secure:.8,prior:.6,stuckAfter:6};   /* stuckAfter: this many "stay on this" in a row -> offer other games */
/* the level the student is really on in this game: their chosen band, skipped past levels this game has no questions in, moved up while the level is all cleared.
   Returns {b:band|null, up:true when it moved up because the level was finished} */
function nqEffBand(G,d,band){
  if(band==null||band<0)return{b:null,up:false};
  const all=[...Array(G.levels.length)].map((_,i)=>i+1),bo=l=>{const m=levelMeta(G,l);return m?BAND(m.diff):1;};
  const present=[0,1,2].filter(b=>all.some(l=>bo(l)===b));
  if(!present.length)return{b:null,up:false};
  let b=present.find(x=>x>=band);if(b==null)b=present[present.length-1];
  let up=false;
  for(;;){const nb=present.find(x=>x>b);if(nb!=null&&all.filter(l=>bo(l)===b).every(l=>d[l])){b=nb;up=true;}else break;}
  return{b,up};
}
function nqPick(G,o){
  const eb=nqEffBand(G,o.d||{},o.band),r=nqPick0(G,Object.assign({},o,{band:eb.b}));
  if(eb.b!=null){r.band=eb.b;if(eb.up){r.levelUp=eb.b;if(r.label)r.label='🎉 Level up: '+NQ_BAND[eb.b]+'! '+r.label;}}
  return r;
}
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
function nqPick0(G,o){
  const cfg=Object.assign({},NQ_DEF,G.nq||{}),{lv,again,d,S}=o,now=o.now||Date.now(),rnd=o.rnd||Math.random,want=o.band==null?null:o.band;   /* want: the level (band) to stay in, or null = no level chosen */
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
  const tb=want!=null?want:curBand,onBand=bandOf(lv)===tb;                            /* tb: the level we stay in; a question picked by hand from another level is "off level" */
  const sameLevel=all.filter(l=>l!==lv&&nqSkill(G,l)===cur&&bandOf(l)===tb);
  if((cs.state==='struggling'||lastFails||hardWon)&&(want==null||onBand||sameLevel.length)){
    const skey=cur+'|'+curBand;_nqStay=_nqStay.k===skey?{k:skey,n:_nqStay.n+1}:{k:skey,n:1};
    const suggest=_nqStay.n>=cfg.stuckAfter;if(suggest)_nqStay.n=0;                      /* stuck for a long time: the game offers other games (see showWin) */
    const S2=x=>suggest?Object.assign(x,{suggest:true}):x;
    const key=G.id+'#'+lv,rep=_nqRep.k===key?_nqRep.n:0;
    /* alternate: fresh numbers of this question, then another question of the same skill and level (if there is one) */
    if(again&&onBand&&(rep%2===0||!sameLevel.length)){_nqRep={k:key,n:rep+1};return S2({again:true,label:'Stay on this: one more like it ▶',why:'practice'});}
    if(sameLevel.length){const pick=choose(sameLevel,l=>-(clean(l)?1:0)+near(l)-(recentL.includes(l)?.8:0));_nqRep={k:G.id+'#'+pick,n:1};return S2(lvl(pick,'Stay on this:',true));}
    _nqRep={k:key,n:rep+1};return S2(lvl(lv,'Stay on this:',true));
  }
  _nqRep={k:'',n:0};_nqStay={k:'',n:0};

  /* 3. intensive training: same skill, one level up */
  const inLevel=l=>want==null||bandOf(l)===want;                                      /* with a chosen level, everything below stays inside it */
  const harder=all.filter(l=>nqSkill(G,l)===cur&&inLevel(l)&&sc(l)>sc(lv)+.01).sort((a,b)=>sc(a)-sc(b));
  if(intense&&harder.length)return lvl(harder.find(l=>!clean(l))||harder[0],'Step up:');
  /* intensive, top of the skill: go to the skill that needs work most and start at its easiest question not cleared cleanly yet */
  if(intense){
    const first=[...new Set(all.filter(l=>nqSkill(G,l)!==cur).map(l=>nqSkill(G,l)))].map(k=>all.filter(l=>nqSkill(G,l)===k&&inLevel(l)&&!clean(l)).sort((a,b)=>sc(a)-sc(b))[0]).filter(Boolean);
    if(first.length)return lvl(choose(first,need),'New skill:');
  }

  /* 2a. a level is chosen: only questions of that level.  Not cleared yet first (a different skill if possible), then keep practising inside the level */
  if(want!=null){
    const inB=all.filter(l=>bandOf(l)===want),un=inB.filter(l=>!d[l]),oth=un.filter(l=>nqSkill(G,l)!==cur),pool=oth.length?oth:un;
    if(pool.length)return lvl(choose(pool,l=>need(l)+near(l)),oth.length?'Next skill:':'Next:');
    const rest=inB.filter(l=>l!==lv),shaky=rest.filter(l=>!clean(l));                 /* the top level is all cleared: nothing higher to move to */
    if(rest.length)return lvl(choose(shaky.length?shaky:rest,l=>need(l)+near(l)),'Practice:');
    if(again)return{again:true,label:'Next puzzle ▶'};
    return{none:true,label:'All done! Tap to close'};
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
