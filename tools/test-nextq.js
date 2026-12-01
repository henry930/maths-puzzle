#!/usr/bin/env node
/* Simulates students against the next-question rule in src/nextq.js.   node tools/test-nextq.js [students=200] [--show]
   Invariants checked on every recommendation:
     "Stay on this" / again  -> same skill, same level (difficulty band)
     "Next skill"            -> a different skill, same level
     "Next level"/"New skill" (normal mode, level finished) -> a different skill, higher level
     "Step up" (intensive)   -> same skill, harder question
   Behaviour checked: weak students get more "stay" than strong ones, strong normal students move across skills, strong intensive students climb. */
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
const profiles={                     /* chance of a clean first-try clear for (skill, stage) */
  strong:(s,t)=>[.97,.92,.85][t],
  weakAtSkill0:(s,t)=>s===0?[.45,.25,.1][t]:[.95,.85,.7][t],
  weakAll:(s,t)=>[.6,.35,.15][t],
  middling:(s,t)=>[.9,.7,.45][t],
};
const sk=l=>((l-1)/3)|0,st=l=>(l-1)%3;
let bad=0;const fail=m=>{if(bad++<12)console.log('FAIL',m);};
function run(prof,mode,steps=60){
  const G=ctx.G,d={},S={h:[],mode},log=[];let lv=1,stays=0,sugg=0;
  for(let i=0;i<steps;i++){
    const p=prof(sk(lv),st(lv));let fails=0;
    while(rnd()>p&&fails<4){S.h.push({l:lv,ok:0,s:2,t:i*6e4});fails++;}
    const sg=fails>=2?2:fails===1?1:0;
    S.h.push({l:lv,ok:1,s:sg,t:i*6e4});if(S.h.length>40)S.h.shift();
    const r=d[lv];d[lv]=r?{n:r.n+1,s:sg}:{n:1,s:sg};
    const nx=ctx.nqPick(G,{lv,again:true,first:false,d,S,now:i*6e4,rnd});
    const e={lv,fails,why:nx.again?'again':nx.why,next:nx.again?lv:nx.lv,suggest:!!nx.suggest};log.push(e);
    if(!(e.why==='again'||/^Stay/.test(e.why)))stays=0;
    /* invariants */
    const same=sk(e.next)===sk(lv),lvl=st(e.next),cur=st(lv);
    if(e.why==='again'||/^Stay/.test(e.why)){stays++;if(e.suggest&&stays<6)fail('popup after only '+stays+' stays');if(!same||lvl!==cur)fail('stay moved: '+JSON.stringify(e));}
    else if(e.why==='Next skill:'){stays=0;if(same||lvl!==cur)fail('next skill wrong: '+JSON.stringify(e));}
    else if(e.why==='Next level:'||e.why==='New skill:'){if(same||lvl<=cur&&e.why==='Next level:')fail('next level wrong: '+JSON.stringify(e));}
    else if(e.why==='Catch up:'){if(same)fail('catch up stayed in skill: '+JSON.stringify(e));}
    else if(e.why==='Step up:'){if(!same||lvl<=cur||mode!=='intense')fail('step up wrong: '+JSON.stringify(e));}
    if(e.suggest){stays=0;sugg++;}if(nx.none)break;lv=e.next;
  }
  return log;
}
const out={};
for(const mode of [undefined,'intense'])for(const [name,prof] of Object.entries(profiles)){
  const c={stay:0,skill:0,up:0,total:0};let hard=0,maxStay=0,pops=0;
  for(let s=0;s<STUDENTS;s++){const log=run(prof,mode);let stay=0;
    if(s===0&&SHOW){console.log('\n'+name+' '+(mode||'normal'));log.slice(0,16).forEach(e=>console.log(` Q${e.lv} (${ctx.SK[sk(e.lv)]} ${ctx.ST[st(e.lv)]}) fails ${e.fails} -> ${e.why} Q${e.next}`));}
    log.forEach(e=>{c.total++;if(e.why==='again'||/^Stay/.test(e.why)){c.stay++;stay++;maxStay=Math.max(maxStay,stay);}else{stay=0;if(e.why==='Step up:')c.up++;else c.skill++;}if(st(e.lv)===2)hard++;if(e.suggest)pops++;});}
  const key=(mode||'normal')+'/'+name;
  out[key]={stay:+(c.stay/c.total).toFixed(2),moveSkill:+(c.skill/c.total).toFixed(2),stepUp:+(c.up/c.total).toFixed(2),hardShare:+(hard/c.total).toFixed(2),maxStayRun:maxStay,popups:pops};
  console.log(key.padEnd(24),JSON.stringify(out[key]));
}
if(!(out['normal/weakAll'].popups>0&&out['normal/strong'].popups===0))fail('popup should appear for students stuck a long time and never for strong ones');
if(!(out['normal/weakAll'].stay>out['normal/strong'].stay))fail('weak students should stay more than strong ones');
if(!(out['normal/strong'].moveSkill>.5))fail('strong normal students should mostly move to other skills');
if(out['normal/strong'].stepUp!==0)fail('normal mode must not step up inside a skill');
if(!(out['intense/strong'].stepUp>.2))fail('strong intensive students should climb within a skill');
console.log(bad?'\n'+bad+' check(s) failed':'\nall checks passed');process.exit(bad?1:0);
