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
function ev(q){
  let s=q.replace(/−/g,'-').replace(' = ?','').trim(),m;
  if((m=/^(\d+) \+ \? = (\d+)$/.exec(s)))return +m[2]-+m[1];
  if((m=/^\? \+ (\d+) = (\d+)$/.exec(s)))return +m[2]-+m[1];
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
console.log('checked',n,'facts in',D.STEPS.length,'steps');
/* ---------- 2. simulation ---------- */
function mb(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const PROFILES={
  'weak (knows little, tables from scratch)':st=>st.strand==='bond'&&st.i<4?.5:st.id.startsWith('t2')||st.id.startsWith('t10')||st.id.startsWith('t5')?.35:.02,
  'average (tables 2-5 shaky, rest new)':st=>st.strand==='bond'?.6:st.strand==='tab'&&/^t(2|10|5|3|4)/.test(st.id)?.6:st.strand==='add'&&st.i%16<6?.5:.12,
  'strong (knows most of it)':st=>.92,
  'very weak (almost nothing, slow)':st=>.0
};
function run(name,prof,learn,seed,verbose){
  const R=mb(seed),S=D.fresh(),str={};D.STEPS.forEach(st=>st.items.forEach(it=>str[it.id]=Math.max(0,prof(st)+(R()-.5)*.3)));
  const t0=Date.UTC(2026,8,1,16);const rows=[];let reached={},worstRun=0,lowDays=0;
  for(let d=0;d<DAYS;d++){
    const missed=R()<.12&&d>0;if(missed)continue;                       /* misses 1 day in 8 */
    const now=t0+d*864e5,se=D.sess(S,now,{seed:seed*1000+d});let t=0,runW=0,wrongs=0,free=0,freeOk=0;
    for(const id in str){}                                              /* forgetting since the last day */
    if(d>0)for(const id in str){const e=S.it[id];if(e)str[id]*=Math.pow(.985,Math.min(7,1)*(e[0]>=3?.4:1));}
    while(t<300000){
      const qd=D.next(se),it=qd.item,s=Math.min(1,str[it.id]);
      const pc=qd.mode==='show'?1:qd.mode==='choice'?.62+.38*s:Math.min(.99,.2+.8*s);
      const ok=R()<pc,ms=Math.round(it.tgt*(2.4-1.9*s)*(.8+R()*.4));
      D.answer(se,qd,ok,ms);
      if(qd.mode==='show'){str[it.id]+=.3*learn;t+=3500;runW=0;}
      else if(qd.mode==='choice'){str[it.id]+=.15*learn;t+=ms+1200;free++;if(ok){freeOk++;}if(ok)runW=0;else{runW++;worstRun=Math.max(worstRun,runW);}}
      else{free++;if(ok){freeOk++;str[it.id]+=.16*learn;t+=ms+700;runW=0;}else{str[it.id]+=.1*learn;t+=ms+3200;runW++;wrongs++;worstRun=Math.max(worstRun,runW);}}
    }
    const r=D.finish(se),P=D.progress(S),rk=D.rank(P.p);
    if(!reached[rk.n])reached[rk.n]=d+1;
    const acc=free?freeOk/free:1;if(acc<.7)lowDays++;
    rows.push({d:d+1,q:se.n,acc,p:P.p,rk:rk.n,fr:D.STEPS.length});
    if(verbose&&(d<6||d%10===0))console.log('  day',String(d+1).padStart(3),'q',String(se.n).padStart(3),'acc',(acc*100).toFixed(0)+'%','fluent',(P.p*100).toFixed(0)+'%',rk.e+rk.n,'new steps mastered',r.mast.length);
  }
  const last=rows[rows.length-1],accs=rows.map(r=>r.acc),avg=accs.reduce((a,b)=>a+b,0)/accs.length,qs=rows.reduce((a,r)=>a+r.q,0)/rows.length;
  return{name,days:rows.length,avgQ:qs,avg,minAcc:Math.min(...accs),lowDays,worstRun,fin:last.p,reached};
}
const show=process.argv.includes('--show');
for(const [lab,learn] of [['assumed learning speed',1],['PESSIMISTIC (learning at half speed)',.5]]){
  console.log('\n=== '+lab+' · '+DAYS+' calendar days, 5 minutes on ~88% of days ===');
  for(const k in PROFILES){const r=run(k,PROFILES[k],learn,7,show);
    const rk=Object.entries(r.reached).map(([n,d])=>n+' d'+d).join(', ');
    console.log(k.padEnd(42),'q/day',r.avgQ.toFixed(0),'· accuracy avg',(r.avg*100).toFixed(0)+'% min',(r.minAcc*100).toFixed(0)+'%','· days <70%:',r.lowDays,'· worst run of wrong answers:',r.worstRun,'· fluent at end',(r.fin*100).toFixed(0)+'%\n    ranks: '+rk);
    if(r.worstRun>5)F('stuck: '+k+' had '+r.worstRun+' wrong answers in a row');
    if(r.avg<.78&&learn===1)F('accuracy too low for '+k);}
}
console.log(fails?'\n'+fails+' FAILURES':'\nall checks passed');process.exit(fails?1:0);
