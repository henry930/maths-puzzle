// node tools/test-standform.js [samples]   — loads Equation Engine the same way the GCSE-map builder does and stress-tests every entry.
// Checks: no exceptions, finite answers, answers have at most 2 decimals (or are rounded to the stated d.p.), no NaN/undefined in
// text or pictures, every tag is a known tag, every entry yields tags. With --show it prints a few worked samples to read by eye.
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..');
const src=['tags.js','quiz.js','figs.js','tutor.js','standform.js'].map(f=>fs.readFileSync(path.join(root,'src',f),'utf8')).join('\n');
const pre=`const window={};const REG=[];const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const pick=a=>a[R(0,a.length-1)];const shuffle=a=>a;const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);const esc=String;`;
const {REG,TAXO,st}=vm.runInNewContext(pre+src+";({REG,TAXO,st:window.__sf})",{Math,String,Array,Object,Set,Map,Number,JSON});
const G=REG.find(g=>g.id==='standform'),{QT,ENT}=st;
const N=+(process.argv.find(a=>/^\d+$/.test(a))||300),show=process.argv.includes('--show');
let bad=0;const seen=new Set();const fail=(e,m)=>{bad++;const k=e.k+m.slice(0,30);if(!seen.has(k)){seen.add(k);console.error('FAIL',e.nm,e.k,m.slice(0,260));}};
console.log(ENT.length+' entries (need 100+)');if(ENT.length<100)bad++;
const names=new Set();
ENT.forEach((e,idx)=>{
  if(names.has(e.nm+e.k))fail(e,'duplicate entry');names.add(e.nm+e.k);
  const meta=G.qmeta(idx+1);if(!meta||!(meta.tags.length||(meta.sometimes||[]).length))fail(e,'no tags');
  let shown=0;
  for(let i=0;i<N;i++){
    let q;try{q=QT[e.k]();}catch(x){fail(e,'threw '+x.message);break;}
    if(!q||q.ans==null){fail(e,'no question');break;}
    if(!Number.isFinite(q.ans)||q.ans<-1e7)fail(e,'bad answer '+q.ans);
    const dp=q.dp==null?9:q.dp;if(Math.abs(q.ans*Math.pow(10,dp)-Math.round(q.ans*Math.pow(10,dp)))>1e-6)fail(e,'answer has too many decimals '+q.ans);
    const all=q.q+q.ex+q.vis;if(/NaN|undefined|Infinity|\[object/.test(all))fail(e,'bad text: '+all.slice(0,200));
    if(!q.ex.includes('<b>Answer:'))fail(e,'no Answer line');
    (q.t||[]).forEach(t=>{if(!TAXO[t])fail(e,'unknown tag '+t);});
    if(!(q.t||[]).length)fail(e,'question without tags');
    if(q.ans>1e7)fail(e,'huge answer '+q.ans);
    if(show&&shown<2&&i<2){shown++;console.log(`\n[${idx+1}] ${e.nm}  (d${e.d})\n  Q: ${q.q.replace(/<[^>]+>/g,'')}\n  ans=${q.ans}${q.dp!=null?' (dp '+q.dp+')':''}   tags=${q.t.join(',')}\n  `+q.ex.replace(/<br>/g,'\n  ').replace(/<[^>]+>/g,''));}
  }
});
console.log(bad?bad+' PROBLEMS':'all '+ENT.length+' entries OK ('+N+' samples each)');
process.exit(bad?1:0);
