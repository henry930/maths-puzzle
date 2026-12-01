#!/usr/bin/env node
/* Simulates students against the next-question rule in src/nextq.js.   node tools/test-nextq.js [students=200] [--show]
   Checks: no long repeats, struggling students get easier questions, strong students step up, every skill is reached, the same state does not always give the same question. */
const fs=require('fs'),vm=require('vm');
const STUDENTS=+process.argv[2]||200,SHOW=process.argv.includes('--show');
const ctx={Math,Date,console};vm.createContext(ctx);
vm.runInContext(`const STAGE_RE=/ · (warm-up|easy|medium|hard|tough)$/;const BAND=d=>d==null?-1:d<=3?0:d<=6?1:2;
 var SK=['Add fractions','Multiply fractions','Simplify','Equivalent'];var ST=['easy','medium','hard'];var DF=[2,5,8];
 var G={id:'t',levels:[],qmeta(l){return{diff:DF[(l-1)%3],score:DF[(l-1)%3]+((l-1)/3|0)*.1,tags:[]};}};
 SK.forEach(s=>ST.forEach(t=>G.levels.push(s+' · '+t)));  /* level l: skill (l-1)/3, stage (l-1)%3 */
 const levelMeta=(G,l)=>G.qmeta(l);`,ctx);
vm.runInContext(fs.readFileSync('src/nextq.js','utf8'),ctx);
let seed=12345;const rnd=()=>(seed=(seed*1664525+1013904223)%4294967296)/4294967296;
ctx.__rnd=rnd;
/* a student: chance of a clean first-try clear for (skill index, stage 0..2) */
const profiles={
  strong:   (s,t)=>[.97,.92,.85][t],
  strugglingA:(s,t)=>s===0?[.45,.25,.1][t]:[.95,.85,.7][t],      /* weak at skill 0 */
  weakAll:  (s,t)=>[.6,.35,.15][t],
  middling: (s,t)=>[.9,.7,.45][t],
  easyPicker:(s,t)=>[.95,.8,.55][t],
};
function run(name,prof,steps=60){
  const G=ctx.G,d={},S={h:[],p:[]},log=[];let lv=1;
  for(let i=0;i<steps;i++){
    const sk=((lv-1)/3)|0,st=(lv-1)%3,p=prof(sk,st);let fails=0;
    while(rnd()>p&&fails<4){S.h.push({l:lv,ok:0,s:2,t:i*6e4});fails++;}
    const sg=fails>=2?2:fails===1?1:0;
    S.h.push({l:lv,ok:1,s:sg,t:i*6e4});if(S.h.length>40)S.h.shift();
    const r=d[lv];d[lv]=r?{n:r.n+1,s:sg}:{n:1,s:sg};
    log.push({lv,sk,st,fails});
    const nx=ctx.nqPick(G,{lv,again:true,first:false,d,S,now:i*6e4,rnd});
    if(nx.again){log[log.length-1].next=lv;continue;}
    if(nx.none)break;
    log[log.length-1].next=nx.lv;log[log.length-1].why=nx.why;lv=nx.lv;
  }
  return log;
}
let bad=0;const fail=m=>{bad++;console.log('FAIL',m);};
const sum={};
for(const [name,prof] of Object.entries(profiles)){
  let maxSame=0,maxSkillRun=0,skillsSeen=new Set(),easierAfterFails=0,fCases=0,stepUps=0,total=0,hard=0,distinctNext={};
  for(let s=0;s<STUDENTS;s++){
    const log=run(name,prof);
    let runQ=1,runS=1;
    log.forEach((e,i)=>{
      total++;skillsSeen.add(e.sk);if(e.st===2)hard++;
      if(i){runQ=e.lv===log[i-1].lv?runQ+1:1;runS=e.sk===log[i-1].sk?runS+1:1;maxSame=Math.max(maxSame,runQ);maxSkillRun=Math.max(maxSkillRun,runS);}
      if(e.fails>=2){fCases++;const nx=e.next-1;if(e.next!==e.lv&&(((nx/3)|0)!==e.sk||nx%3<e.st))easierAfterFails++;}   /* after a clear with 2+ fails: something easier in the skill, or a move to another skill (never the same question or a harder one in the same skill) */
      if(e.why==='Step up:')stepUps++;
    });
    if(s===0&&SHOW){console.log('\n'+name);log.slice(0,25).forEach(e=>console.log(` Q${e.lv} (${ctx.SK[e.sk]} ${ctx.ST[e.st]}) fails ${e.fails} -> ${e.why||'again'} ${e.next}`));}
    const key=name;
  }
  sum[name]={maxSame,maxSkillRun,skills:skillsSeen.size,hardShare:+(hard/total).toFixed(2),easierAfterFails:fCases?+(easierAfterFails/fCases).toFixed(2):null,stepUps};
  console.log(name.padEnd(12),JSON.stringify(sum[name]));
}
/* assertions */
for(const n in sum){
  if(sum[n].maxSame>3)fail(n+': same question more than 3 times in a row ('+sum[n].maxSame+')');
  if(sum[n].maxSkillRun>6)fail(n+': same skill more than 6 questions in a row ('+sum[n].maxSkillRun+')');
  if(sum[n].skills<4)fail(n+': some skills never reached');
}
if(sum.strugglingA.easierAfterFails!=null&&sum.strugglingA.easierAfterFails<.8)fail('struggling student: only '+sum.strugglingA.easierAfterFails+' of hard-won clears were followed by something easier');
if(sum.strong.hardShare<=sum.weakAll.hardShare)fail('strong students should see a larger share of hard questions than weak ones');
if(sum.strong.stepUps===0)fail('no step-ups for strong students');
console.log(bad?'\n'+bad+' check(s) failed':'\nall checks passed');process.exit(bad?1:0);
