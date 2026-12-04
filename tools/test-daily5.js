/* node tools/test-daily5.js [days] [--show]
   1. Re-checks every answer in the Daily Five bank with an independent evaluator (parses the question text).
   2. Simulates virtual students doing exactly 5 minutes a day and prints: questions per day, accuracy, the worst run of
      wrong answers (the "stuck" measure), and the day they reach each rank.  The student model is an ASSUMPTION
      (learning and forgetting rates are guesses; a pessimistic variant halves learning), so it checks that the game
      behaves sensibly, it does not prove how real students will do. */
const D=require('../src/daily5eng.js');
const DAYS=+(process.argv[2]&&!process.argv[2].startsWith('--')?process.argv[2]:90);
let fails=0;const F=m=>{fails++;console.log('FAIL',m);};
/* ---------- 1. independent answer check ---------- */
const SUPS='⁰¹²³⁴⁵⁶⁷⁸⁹',unsup=t=>+t.split('').map(c=>SUPS.indexOf(c)).join('');
function ev2(q){let m;const Q=q.replace(/−/g,'-');
  if((m=/^Common denominator of (\d+)\/(\d+) and (\d+)\/(\d+) = \?$/.exec(Q))){const g=(x,y)=>y?g(y,x%y):x;return m[2]*m[4]/g(+m[2],+m[4]);}
  if((m=/^(\d+)\/(\d+) = \? (\d+)\/(\d+)$/.exec(Q))){if(m[2]!==m[4])throw new Error('bad mixed');return (m[1]-m[3])/m[2];}
  if((m=/^(\d+) (\d+)\/(\d+) ([+-]) (\d+) (\d+)\/(\d+) = (\d+) \?\/(\d+)$/.exec(Q))){const v=(+m[1]+m[2]/m[3])+(m[4]==='+'?1:-1)*(+m[5]+m[6]/m[7]);return (v-m[8])*m[9];}
  if((m=/^(\d+) tenths = \?$/.exec(Q)))return m[1]/10;
  if((m=/^(\d+) hundredths = \?$/.exec(Q)))return m[1]/100;
  if((m=/^0\.(\d+) = \? tenths$/.exec(Q)))return +('0.'+m[1])*10;
  if((m=/^(\d+(?: × \d+)+) = (\d+)\^\?$/.exec(Q))){const f=m[1].split(' × ');if(f.some(x=>x!==m[2]))throw new Error('bad power');return f.length;}
  if((m=/^(\d+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+) × (\d+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+) = (\d+)\^\?$/.exec(Q)))return unsup(m[2])+unsup(m[4]);
  if((m=/^(\d+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+) ÷ (\d+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+) = (\d+)\^\?$/.exec(Q)))return unsup(m[2])-unsup(m[4]);
  if((m=/^(\d+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+) = \?$/.exec(Q)))return (+m[1])**unsup(m[2]);
  if((m=/^(\d+)\/(\d+) = \?%$/.exec(Q)))return 100*m[1]/m[2];
  if((m=/^(0\.\d+) = \?%$/.exec(Q)))return Math.round(+m[1]*100);
  if((m=/^(\d+) out of (\d+) = \?%$/.exec(Q)))return 100*m[1]/m[2];
  if((m=/^(\d+) (increased|decreased) by (\d+)% = \?$/.exec(Q)))return +m[1]*(1+(m[2]==='increased'?1:-1)*m[3]/100);
  if((m=/^(\d+) : (\d+) = (\d+) : \?$/.exec(Q)))return m[2]*m[3]/m[1];
  if((m=/^\? : (\d+) = (\d+) : (\d+)$/.exec(Q)))return m[1]*m[2]/m[3];
  if((m=/^Simplify (\d+) : (\d+) = \? : (\d+)$/.exec(Q)))return m[1]*m[3]/m[2];
  if((m=/^Share (\d+) in the ratio (\d+) : (\d+)\. (Larger|Smaller) share = \?$/.exec(Q))){const t=+m[1],a=+m[2],b=+m[3],u=t/(a+b);return u*(m[4]==='Larger'?Math.max(a,b):Math.min(a,b));}
  if((m=/^Ratio (\d+) : (\d+)\. The \1 share is (\d+), the \2 share = \?$/.exec(Q)))return m[3]/m[1]*m[2];
  if((m=/^(\d+)\/(\d+) = \?\/(\d+)$/.exec(Q)))return m[1]*m[3]/m[2];
  if((m=/^(\d+)\/(\d+) = (\d+)\/\?$/.exec(Q)))return m[2]*m[3]/m[1];
  if((m=/^(\d+) (\d+)\/(\d+) = \?\/(\d+)$/.exec(Q)))return (+m[1]*m[3]+ +m[2])*m[4]/m[3];
  if((m=/^(\d+)\/(\d+) ([+-]) (\d+)\/(\d+) = \?\/(\d+)$/.exec(Q))){const v=(+m[1]/m[2])+(m[3]==='+'?1:-1)*(+m[4]/m[5]);return v*m[6];}
  if((m=/^(\d+)\/(\d+) × (\d+)\/(\d+) = \?\/(\d+)$/.exec(Q)))return (m[1]/m[2])*(m[3]/m[4])*m[5];
  if((m=/^(\d+)\/(\d+) ÷ (\d+)\/(\d+) = \?$/.exec(Q)))return (m[1]/m[2])/(m[3]/m[4]);
  if((m=/^(\d+) ÷ (\d+)\/(\d+) = \?$/.exec(Q)))return m[1]*m[3]/m[2];
  return undefined;}
function ev(q){
  {const v=ev2(q);if(v!==undefined)return v;}
  let s=q.replace(/−/g,'-').replace(' = ?','').trim(),m;
  if((m=/^([\d.]+) \+ \? = ([\d.]+)$/.exec(s)))return +m[2]-+m[1];
  if((m=/^\? \+ (\d+) = (\d+)$/.exec(s)))return +m[2]-+m[1];
  if((m=/^Remainder when (\d+) is divided by (\d+)$/.exec(s)))return +m[1]%+m[2];
  if((m=/^double (\d+)$/.exec(s)))return 2*m[1];
  if((m=/^half of (\d+)$/.exec(s)))return m[1]/2;
  if((m=/^(\d+)² *$/.exec(s)))return m[1]*m[1];
  if((m=/^(\d+)³$/.exec(s)))return m[1]**3;
  if((m=/^√(\d+)$/.exec(s)))return Math.round(Math.sqrt(m[1]));
  if((m=/^∛(\d+)$/.exec(s)))return Math.round(Math.cbrt(m[1]));
  if((m=/^(½|¼|⅓|¾|⅔|1\/5|1\/10) of (\d+)$/.exec(s))){const f={'½':1/2,'¼':1/4,'⅓':1/3,'¾':3/4,'⅔':2/3,'1/5':1/5,'1/10':1/10}[m[1]];return +m[2]*f;}
  if((m=/^(\d+)% of (\d+)$/.exec(s)))return +m[1]*+m[2]/100;
  s=s.replace(/×/g,'*').replace(/÷/g,'/').replace(/\(-(\d+)\)/g,'(-$1)');
  if(!/^[-+*/() 0-9.]+$/.test(s))throw new Error('cannot parse '+q);
  return Function('return('+s+')')();
}
/* saved progress is keyed by step index: existing steps must never move (new steps go at the END) */
{const old=require('./daily5-step-ids.json');old.forEach((id,i)=>{if(!D.STEPS[i]||D.STEPS[i].id!==id)F('step order changed at '+i+' ('+id+'): append new steps at the end so saved progress stays valid');});}
let n=0;
D.STEPS.forEach(st=>{
  if(st.items.length<4)F('step too small '+st.id);
  if(!st.tip||!st.kp)F('step needs tip and kp '+st.id);
  st.items.forEach(it=>{n++;let v;try{v=ev(it.q);}catch(e){F(e.message);return;}
    if(Math.abs(v-+it.a)>1e-9)F(it.id+' '+it.q+' says '+it.a+' but is '+v);
    if(/\.\d{7}/.test(it.a))F('ugly decimal '+it.id);
    const o=D.options(it);if(new Set(o).size!==3||!o.includes(it.a))F('bad options '+it.id+' '+o);
    if(JSON.stringify(o)!==JSON.stringify(D.options(it)))F('options not fixed '+it.id);});
});
/* every question FORM (swapped, inverse, missing number...) must also be right, distinct and have fixed options */
let nf=0,multi=0;
D.STEPS.forEach(st=>st.items.forEach(it=>{const FF=D.formsOf(it);if(FF.length>1)multi++;const seen=new Set();
  FF.forEach(f=>{nf++;if(seen.has(f.q))F('duplicate form '+it.id+' '+f.q);seen.add(f.q);
    try{let v,ok;if(ev2(f.q)!==undefined){ok=Math.abs(ev2(f.q)-+f.a)<1e-9;}else if(/ = \?$/.test(f.q)){v=ev(f.q);ok=Math.abs(v-+f.a)<1e-9;}
      else{const [L,Rt]=f.q.split(' = ');v=ev(L.replace('?',f.a)+' = ?');ok=Math.abs(v-ev(Rt+' = ?'))<1e-9;}
      if(!ok)F('form wrong '+it.id+' "'+f.q+'" answer '+f.a);}catch(e){F('form unparsable '+it.id+' "'+f.q+'"');}
    const o=D.options({id:it.id,fk:f.k,a:f.a});if(new Set(o).size!==3||!o.includes(f.a))F('bad form options '+it.id+' '+f.q);
    if(f.t>0&&f.k===0)F('base form must be t0');});}));
console.log('checked',n,'facts in',D.STEPS.length,'steps;',nf,'question forms (',multi,'facts have more than one way to be asked )');
/* fresh-number instances: every generated question must also be right */
{let ni=0,poor=0;D.STEPS.filter(st=>st.g).forEach(st=>{const seen=new Set();for(let m=11;m<=310;m++){const x=D.instOf(st,m);ni++;seen.add(x.q);
  try{const v=ev(x.q);if(Math.abs(v-+x.a)>1e-9)F('instance '+st.id+'.'+m+' '+x.q+' says '+x.a+' but is '+v);}catch(e){F('instance unparsable '+x.q);}
  if(JSON.stringify(D.instOf(st,m))!==JSON.stringify(x))F('instance not fixed');
  const o=D.options({id:st.id+'.'+m,fk:0,a:x.a});if(new Set(o).size!==3||!o.includes(x.a))F('bad instance options '+x.q);}
  if(seen.size<25)poor++;});
  console.log('checked',ni,'fresh-number instances from',D.STEPS.filter(st=>st.g).length,'steps;',poor,'steps have fewer than 25 different questions');}
/* ---------- 1b. a passed type that keeps going wrong is taken back, then built up again ---------- */
{const S=D.fresh(),st=D.BYS.mu[0],se=D.sess(S,Date.UTC(2026,8,1),{seed:3});
  st.items.forEach(it=>{S.it[it.id]=[3,D.dayOf(Date.UTC(2026,8,1)),it.tgt,0,-1];});
  S.sp[st.i]={a:1,s:5,p:null,pd:1,m:1};
  const qd=it=>({item:it,mode:'free',kind:'R',tgt:it.tgt,mult:1,txt:it.q,ans:it.a});
  [0,0,1,0].forEach((ok,k)=>D.answer(se,qd(st.items[k%st.items.length]),!!ok,2000));
  if(D.spr(S,st.i).a)F('a mastered type with 3 wrong in 4 was not taken back');
  if(!D.frontier(S,'mu')||D.frontier(S,'mu').i!==st.i)F('the frontier did not return to the failed type');
  if(!st.items.every(it=>S.it[it.id][0]<=1))F('facts of the failed type were not reset to box 1');
  if(!se.dm.includes(st.i))F('session did not record the step taken back');
  /* build it up again: recall each fact alone */
  const se2=D.sess(S,Date.UTC(2026,8,2),{seed:4});
  for(let r=0;r<4;r++)st.items.forEach(it=>D.answer(se2,{item:it,mode:'free',kind:'L',tgt:it.tgt,mult:1,txt:it.q,ans:it.a},true,1500));
  if(!D.spr(S,st.i).a)F('the type was not passed again after it was relearned');
  console.log('take-back test: ok');}
/* ---------- 1b. stages: later stages open only when the stage before is passed ---------- */
{const S=D.fresh();let t=Date.UTC(2026,10,1,12),bad=0,maxStage=0,days=0;
 for(let d=0;d<40;d++){const se=D.sess(S,t+d*864e5,{seed:d});for(let q=0;q<60;q++){const qd=D.next(se);if(!qd)break;
   const g=D.STAGES.findIndex(x=>x.s.includes(qd.step.strand)),cur=D.curStage(S);if(qd.kind==='L'&&g>cur)bad++;maxStage=Math.max(maxStage,g);D.answer(se,qd,true,Math.round(qd.tgt*.5));}
   D.finish(se);days++;}
 if(bad)F('a learning question came from a stage that is not open yet ('+bad+')');
 console.log('stage gate: no new question from a closed stage in 40 days; furthest stage reached by a fast learner',maxStage+1,'of',D.STAGES.length);}
/* ---------- 2. simulation ---------- */
function mb(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const PROFILES={
  'weak (knows little, tables from scratch)':st=>/^ad[1-3]$/.test(st.id)?.5:/^t(2|10|5)[abc]$/.test(st.id)?.35:.02,
  'average (adding fine, tables 2-5 shaky, rest new)':st=>st.strand==='ad'&&st.i<200?.6:/^sb[1-5]$/.test(st.id)?.5:/^t(2|10|5|3|4)[abcde]$/.test(st.id)?.6:.12,
  'strong (knows most of it)':st=>.92,
  'very weak (almost nothing, slow)':st=>.0
};
function run(name,prof,learn,seed,verbose,decay){decay=decay||.985;
  const R=mb(seed),S=D.fresh(),str={};D.STEPS.forEach(st=>st.items.forEach(it=>str[it.id]=Math.max(0,prof(st)+(R()-.5)*.3)));
  const t0=Date.UTC(2026,8,1,16);const rows=[];let reached={},worstRun=0,lowDays=0;
  for(let d=0;d<DAYS;d++){
    const missed=R()<.12&&d>0;if(missed)continue;                       /* misses 1 day in 8 */
    const now=t0+d*864e5,se=D.sess(S,now,{seed:seed*1000+d});let t=0,runW=0,wrongs=0,free=0,freeOk=0;const txts=new Set(),strs=new Set(),kinds={};let instN=0;
    for(const id in str){}                                              /* forgetting since the last day */
    if(d>0)for(const id in str){const e=S.it[id];if(e)str[id]*=Math.pow(decay,Math.min(7,1)*(e[0]>=3?.4:1));}
    while(t<300000){
      const qd=D.next(se),it=qd.item,s=Math.min(1,str[it.id])*(1-.1*qd.ft);txts.add(qd.txt);if(qd.inst)instN++;strs.add(D.STEPS[it.sid].strand);kinds[qd.ft]=(kinds[qd.ft]||0)+1;
      const pc=qd.mode==='show'?1:qd.mode==='choice'?.62+.38*s:Math.min(.99,.2+.8*s);
      const ok=R()<pc,ms=Math.round(qd.tgt*(2.4-1.9*s)*(.8+R()*.4));
      D.answer(se,qd,ok,ms);
      if(qd.mode==='show'){str[it.id]+=.3*learn;t+=3500;runW=0;}
      else if(qd.mode==='choice'){str[it.id]+=(ok?.15:.3)*learn;t+=ms+1200;free++;if(ok){freeOk++;}if(ok)runW=0;else{runW++;worstRun=Math.max(worstRun,runW);}}
      else{free++;if(ok){freeOk++;str[it.id]+=.16*learn;t+=ms+700;runW=0;}else{str[it.id]+=.3*learn;t+=ms+3200;runW++;wrongs++;worstRun=Math.max(worstRun,runW);}}   /* a miss shows the right answer and the player copies it (same learning as being shown it) */
    }
    const r=D.finish(se),P=D.progress(S),rk=D.rank(P.p);
    if(!reached[rk.n])reached[rk.n]=d+1;
    const acc=free?freeOk/free:1;if(acc<.7)lowDays++;
    rows.push({d:d+1,q:se.n,acc,p:P.p,rk:rk.n,fr:D.STEPS.length,dist:txts.size/Math.max(1,se.n),strands:strs.size,dm:r.dm.length,hard:((kinds[1]||0)+(kinds[2]||0))/Math.max(1,se.n),fresh:instN/Math.max(1,se.n)});
    if(verbose&&(d<6||d%10===0))console.log('  day',String(d+1).padStart(3),'q',String(se.n).padStart(3),'acc',(acc*100).toFixed(0)+'%','fluent',(P.p*100).toFixed(0)+'%',rk.e+rk.n,'new steps mastered',r.mast.length);
  }
  const known=(d)=>{const x=[...S.hist].reverse().find(h=>h.d<=D.dayOf(t0)+d);return x?x.k:0;};const last=rows[rows.length-1],accs=rows.map(r=>r.acc),avg=accs.reduce((a,b)=>a+b,0)/accs.length,qs=rows.reduce((a,r)=>a+r.q,0)/rows.length;
  const mean=k=>rows.reduce((a,r)=>a+r[k],0)/rows.length;return{k30:known(30),k90:known(89),name,days:rows.length,avgQ:qs,avg,minAcc:Math.min(...accs),lowDays,worstRun,fin:last.p,reached,dist:mean('dist'),strands:mean('strands'),dm:rows.reduce((a,r)=>a+r.dm,0),hard:mean('hard'),fresh:mean('fresh'),d1:rows[0]};
}
const show=process.argv.includes('--show');
for(const [lab,learn] of [['assumed learning speed',1],['PESSIMISTIC (learning at half speed)',.5]]){
  console.log('\n=== '+lab+' · '+DAYS+' calendar days, 5 minutes on ~88% of days ===');
  const PL=Object.assign({},PROFILES,{'forgetful (average, forgets fast)':PROFILES['average (adding fine, tables 2-5 shaky, rest new)']});
  for(const k in PL){const r=run(k,PL[k],learn,7,show,k.startsWith('forgetful')?.9:.985);
    const rk=Object.entries(r.reached).map(([n,d])=>n+' d'+d).join(', ');
    console.log(k.padEnd(42),'q/day',r.avgQ.toFixed(0),'· accuracy avg',(r.avg*100).toFixed(0)+'% min',(r.minAcc*100).toFixed(0)+'%','· days <70%:',r.lowDays,'· worst run of wrong answers:',r.worstRun,'· fluent at end',(r.fin*100).toFixed(0)+'%\n    variety: '+(r.dist*100).toFixed(0)+'% of questions in a session are different · '+r.strands.toFixed(1)+' topics per session · day 1: '+(r.d1.dist*100).toFixed(0)+'% different, '+r.d1.strands+' topics · harder forms '+(r.hard*100).toFixed(0)+'% · new numbers '+(r.fresh*100).toFixed(0)+'% · facts learned: day 30 = '+r.k30+', day 90 = '+r.k90+' · steps taken back '+r.dm+'\n    ranks: '+rk);
    if(r.worstRun>5)F('stuck: '+k+' had '+r.worstRun+' wrong answers in a row');
    if(r.avg<.72&&learn===1)F('accuracy too low for '+k);}   /* 72%: with ~90% new material a learner is wrong more often, then copies the answer */
}
console.log(fails?'\n'+fails+' FAILURES':'\nall checks passed');process.exit(fails?1:0);
