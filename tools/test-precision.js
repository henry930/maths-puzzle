// node tools/test-precision.js [samples]   — loads Equation Engine the same way the GCSE-map builder does and stress-tests every entry.
// Checks: no exceptions, finite answers, answers have at most 2 decimals (or are rounded to the stated d.p.), no NaN/undefined in
// text or pictures, every tag is a known tag, every entry yields tags. With --show it prints a few worked samples to read by eye.
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..');
const src=['tags.js','quiz.js','figs.js','precision.js'].map(f=>fs.readFileSync(path.join(root,'src',f),'utf8')).join('\n');
const pre=`const window={};const REG=[];const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const pick=a=>a[R(0,a.length-1)];const shuffle=a=>a;const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);const esc=String;`;
const {REG,TAXO,st}=vm.runInNewContext(pre+src+";({REG,TAXO,st:window.__pw})",{Math,String,Array,Object,Set,Map,Number,JSON});
const G=REG.find(g=>g.id==='precision'),{QT,ENT}=st;
const N=+(process.argv.find(a=>/^\d+$/.test(a))||300),show=process.argv.includes('--show');
let bad=0;const seen=new Set();const fail=(e,m)=>{bad++;const k=e.k+m.slice(0,30);if(!seen.has(k)){seen.add(k);console.error('FAIL',e.nm,e.k,m.slice(0,260));}};
console.log(ENT.length+' entries (need 100+)');if(ENT.length<100)bad++;
/* Picture must match the words: the kind of figure (semicircle is drawn as a semicircle, hemisphere as a hemisphere …) and every number the
   text states that the picture can show (radius, diameter, angle, height) must be the label drawn on it. Figures carry a class fig-… */
const plain=h=>String(h).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const labelsOf=v=>[...String(v).matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m=>m[1].trim());
const figCheck=(e,q)=>{const v=String(q.vis||'');if(!v)return;const t=plain(q.q),L=labelsOf(v),cls=((v.match(/class="ch-svg fg ([^"]*)"/)||[])[1]||'').trim();
  const ctx=' | "'+t.slice(0,80)+'…"';
  const must=c=>{if(!cls.split(' ').includes(c))fail(e,'picture is '+(cls||'unmarked')+' but the text needs '+c+ctx);};
  const has=l=>{if(!L.includes(l))fail(e,'picture lacks label "'+l+'" (it shows: '+L.join(', ')+')'+ctx);};
  const hasRe=(re,what)=>{if(!L.some(l=>re.test(l)))fail(e,'picture lacks a '+what+' label (it shows: '+L.join(', ')+')'+ctx);};
  const rad=(t.match(/radius (\d+)/)||[])[1],dia=(t.match(/diameter (\d+)/)||[])[1],ang=(t.match(/angle (\d+)°/)||[])[1];
  if(/hemisphere/.test(t)){must('fig-hemi');hasRe(/^r = \d+$/,'radius');}
  else if(/sphere/.test(t)){must('fig-sph');hasRe(/^r = \d+$/,'radius');}
  else if(/cylinder/.test(t)){must('fig-cyl');if(rad)has('r = '+rad);
    if(/different height/.test(t)){if(L.some(l=>/^h =/.test(l)))fail(e,'text hides the height but the picture labels one: '+L.join(', ')+ctx);}else hasRe(/^h = \d+$/,'height');}
  else if(/\bcone\b/.test(t)){must('fig-cone');hasRe(/^r = \d+$/,'radius');hasRe(/^h = \d+$/,'height');}
  else if(/semicircle/.test(t)&&/rectangle/.test(t)){must('fig-rectsemi');has('diameter = '+dia);has('area = '+(t.match(/area (\d+)/)||[])[1]);}
  else if(/semicircle/.test(t)){must('fig-semi');has('r = '+rad);}
  else if(/\bsector\b|quarter circle/.test(t)){must('fig-sector');has((ang||90)+'°');has('r = '+rad);}
  else if(/\bring\b/.test(t)){must('fig-ring');const rr=[...t.matchAll(/radius (\d+)/g)].map(m=>m[1]);has('R = '+rr[0]);has('r = '+rr[1]);}
  else if(/circle/.test(t)){if(dia){must('fig-circle-d');has('d = '+dia);}else{must('fig-circle-r');if(L.some(l=>/^d =/.test(l)))fail(e,'text gives a radius picture a diameter label'+ctx);}}
  else if(/mirror lines/.test(t)){must('fig-mirror');const m=t.match(/origin at (\d+)°.*?(\d+)°/);if(m){has('red line: '+m[1]+'°');has('blue line: '+m[2]+'°');}}
  if(/NaN|undefined/.test(L.join(' ')))fail(e,'bad label text'+ctx);
};
const names=new Set();
ENT.forEach((e,idx)=>{
  if(names.has(e.nm+e.k))fail(e,'duplicate entry');names.add(e.nm+e.k);
  const meta=G.qmeta(idx+1);if(!meta||!(meta.tags.length||(meta.sometimes||[]).length))fail(e,'no tags');
  let shown=0;
  for(let i=0;i<N;i++){
    let q;try{q=QT[e.k]();}catch(x){fail(e,'threw '+x.message);break;}
    if(!q||q.ans==null){fail(e,'no question');break;}
    if(!Number.isFinite(q.ans)||q.ans<-1e7)fail(e,'bad answer '+q.ans);
    const dp=q.dp==null?3:q.dp;if(Math.abs(q.ans*Math.pow(10,dp)-Math.round(q.ans*Math.pow(10,dp)))>1e-6)fail(e,'answer has too many decimals '+q.ans);
    const all=q.q+q.ex+q.vis;if(/NaN|undefined|Infinity|\[object/.test(all))fail(e,'bad text: '+all.slice(0,200));
    if(!q.ex.includes('<b>Answer:'))fail(e,'no Answer line');
    figCheck(e,q);
    (q.t||[]).forEach(t=>{if(!TAXO[t])fail(e,'unknown tag '+t);});
    if(!(q.t||[]).length)fail(e,'question without tags');
    if(q.ans>1e7)fail(e,'huge answer '+q.ans);
    if(show&&shown<2&&i<2){shown++;console.log(`\n[${idx+1}] ${e.nm}  (d${e.d})\n  Q: ${q.q.replace(/<[^>]+>/g,'')}\n  ans=${q.ans}${q.dp!=null?' (dp '+q.dp+')':''}   tags=${q.t.join(',')}\n  `+q.ex.replace(/<br>/g,'\n  ').replace(/<[^>]+>/g,''));}
  }
});
console.log(bad?bad+' PROBLEMS':'all '+ENT.length+' entries OK ('+N+' samples each)');
process.exit(bad?1:0);
