// node tools/test-glossary.js [samples] [--show]  — stress-tests Maths Word Bank (src/glossdata.js + src/glossary.js).
// Data checks: every line well formed, topic known, tier 1-3, no duplicate term, the meaning/example never contains its own word.
// Question checks: exactly one correct option, the correct option really is the asked word/meaning, options unique, no two
// options that clash (one contains the other, or the same group), tags known, entry count 100+.
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..');
const src=['tags.js','quiz.js','glossdata.js','glossary.js'].map(f=>fs.readFileSync(path.join(root,'src',f),'utf8')).join('\n');
const pre=`const window={};const REG=[];const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const pick=a=>a[R(0,a.length-1)];const shuffle=a=>a;const esc=String;`;
const {REG,TAXO,st,TOPICS,RAW}=vm.runInNewContext(pre+src+";({REG,TAXO,st:window.__gl,TOPICS:GLOSS_TOPICS,RAW:GLOSS_RAW})",{Math,String,Array,Object,Set,Map,Number,JSON,RegExp});
const G=REG.find(g=>g.id==='glossary'),{QT,ENT,TERMS,clash}=st;
const N=+(process.argv.find(a=>/^\d+$/.test(a))||200),show=process.argv.includes('--show');
let bad=0;const seen=new Set();const fail=(e,m)=>{bad++;const k=(e.k||e)+m.slice(0,30);if(!seen.has(k)){seen.add(k);console.error('FAIL',e.nm||'data',e.k||'',m.slice(0,260));}};
const wb=(s,t)=>new RegExp('(^|[^a-z])'+t.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z]|$)').test(s.toLowerCase());
/* data */
const lines=RAW.trim().split('\n');
lines.forEach((l,i)=>{const p=l.split('|');if(p.length<4||p.length>5)fail('line'+i,'bad field count: '+l);});
const names=new Set();
TERMS.forEach(t=>{
  if(!TOPICS[t.tp])fail('d','unknown topic '+t.tp+' for '+t.term);
  if(![1,2,3].includes(t.tier))fail('d','bad tier '+t.term);
  if(names.has(t.term.toLowerCase()))fail('d','duplicate term '+t.term);names.add(t.term.toLowerCase());
  if(wb(t.def,t.term))fail('d','meaning contains its own word: '+t.term);
  if(t.ex&&wb(t.ex,t.term))fail('d','example contains its own word: '+t.term+' / '+t.ex);
  if(/wait|TODO|\?\?/.test(t.def+t.ex))fail('d','junk text in '+t.term);
  if(t.def.length<8||t.def.length>140)fail('d','meaning length '+t.def.length+' for '+t.term);
});
const per={};TERMS.forEach(t=>{per[t.area]=per[t.area]||[0,0,0];per[t.area][t.tier-1]++;});
console.log(TERMS.length+' words; per area [tier1,tier2,tier3]:',JSON.stringify(per));
console.log(ENT.length+' entries (need 100+)');if(ENT.length<100)bad++;
const byTerm={};TERMS.forEach(t=>byTerm[t.term]=t);
const enames=new Set();
ENT.forEach((e,idx)=>{
  if(enames.has(e.nm))fail(e,'duplicate entry name');enames.add(e.nm);
  const meta=G.qmeta(idx+1);if(!meta||!(meta.tags.length||(meta.sometimes||[]).length))fail(e,'no tags');
  let shown=0;
  for(let i=0;i<N;i++){
    let q;try{q=QT[e.k]();}catch(x){fail(e,'threw '+x.message);break;}
    if(!q||q.ans==null||!q.opts){fail(e,'no question');break;}
    if(q.opts.length!==4||new Set(q.opts).size!==4)fail(e,'options not 4 unique: '+q.opts.join(' / '));
    const all=q.q+q.ex+q.vis+q.opts.join('');if(/NaN|undefined|Infinity|\[object/.test(all))fail(e,'bad text: '+all.slice(0,200));
    const t=byTerm[q.w];if(!t){fail(e,'unknown word '+q.w);continue;}
    const kind=q.t.find(x=>/^gl-(find|mean|example)$/.test(x)),right=q.opts[q.ans];
    if(kind==='gl-mean'){if(right!==t.def)fail(e,'wrong correct meaning for '+t.term);if(!q.q.includes(t.term))fail(e,'question lacks word '+t.term);
      q.opts.forEach((o,k)=>{if(k!==q.ans&&o===t.def)fail(e,'distractor equals answer');});
      const ds=q.opts.map(o=>TERMS.find(x=>x.def===o)).filter(Boolean);ds.forEach(d=>{if(d!==t&&clash(t,d))fail(e,'clashing words '+t.term+' / '+d.term);});}
    else{if(right!==t.term)fail(e,'wrong correct word for '+t.term);
      const ds=q.opts.map(o=>byTerm[o]);if(ds.some(d=>!d))fail(e,'option not a known word');else ds.forEach(a=>ds.forEach(b=>{if(a!==b&&clash(a,b))fail(e,'clashing options '+a.term+' / '+b.term);}));
      if(kind==='gl-find'&&!q.q.includes(t.def.slice(0,20).replace(/&/g,'&')))fail(e,'meaning not shown for '+t.term);
      if(kind==='gl-example'&&!t.ex)fail(e,'example question without example: '+t.term);}
    if(!q.ex.includes('<b>Answer:'))fail(e,'no Answer line');
    (q.t||[]).forEach(x=>{if(!TAXO[x])fail(e,'unknown tag '+x);});
    if(!(q.t||[]).length)fail(e,'question without tags');
    if(show&&shown<1&&i<1){shown++;console.log(`\n[${idx+1}] ${e.nm} (d${e.d})\n  Q: ${q.q.replace(/<[^>]+>/g,'')}\n  opts: ${q.opts.map((o,k)=>(k===q.ans?'*':'')+o).join(' | ')}`);}
  }
});
console.log(bad?bad+' PROBLEMS':'all '+ENT.length+' entries OK ('+N+' samples each)');
process.exit(bad?1:0);
