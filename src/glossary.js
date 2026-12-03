/* ---------- Maths Word Bank: every GCSE maths word and its meaning ----------
   Data: src/glossdata.js (GLOSS_RAW + GLOSS_TOPICS). Three kinds of question, all tap-the-answer:
   find the word from its meaning (D), pick the meaning of a word (T), find the word from an example (E).
   Entries: one per area x kind x easy/medium/hard, one per topic (mixed kinds), and boss mixes. Checker: tools/test-glossary.js */
(function(){
const AREA_NAME={N:'Number',A:'Algebra',R:'Ratio',G:'Geometry',P:'Probability',S:'Statistics'};
const areaOf=tp=>tp[0]==='X'?'A':tp[0];
const TERMS=GLOSS_RAW.trim().split('\n').map(l=>{const p=l.split('|');return{tp:p[0],area:areaOf(p[0]),term:p[1],tier:+p[2],def:p[3],ex:p[4]||''};});
const KINDS={D:['Find the word','gl-find'],T:['What does it mean?','gl-mean'],E:['Word from an example','gl-example']};
Object.keys(GLOSS_TOPICS).forEach(id=>{TAXO['gl-'+id]={g:'num',en:GLOSS_TOPICS[id],zh:GLOSS_TOPICS[id]};});
TAXO['gl-find']={g:'num',en:'find the word from its meaning',zh:'由意思找出詞語'};
TAXO['gl-mean']={g:'num',en:'what a word means',zh:'詞語的意思'};
TAXO['gl-example']={g:'num',en:'find the word from an example',zh:'由例子找出詞語'};
const R12=x=>x;
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
const pickN=(a,k)=>sh(a).slice(0,k);
const wb=(s,t)=>new RegExp('(^|[^a-z])'+t.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z]|$)').test(s.toLowerCase());
/* words that must never appear as options together: one contains the other, or both could fit the same meaning */
const GROUPS=[
 ['quadrilateral','square','rectangle','rhombus','parallelogram','trapezium','kite','polygon','regular polygon','pentagon','hexagon','octagon'],
 ['fraction','proper fraction','improper fraction','unit fraction','equivalent fraction','mixed number'],
 ['probability','relative frequency','theoretical probability'],
 ['fair','equally likely','random'],
 ['prism','cuboid','cylinder'],
 ['transformation','translation','reflection','rotation','enlargement'],
 ['expression','term','coefficient','constant'],
 ['data','qualitative data','quantitative data','discrete data','continuous data','primary data','secondary data'],
 ['speed','average speed','compound measure','density','pressure'],
 ['solve','solution','root of an equation'],
 ['surd','irrational number','rational number'],
 ['spread','range'],
 ['gradient','rate of change','acceleration'],
 ['perimeter','circumference'],
 ['volume','capacity'],
 ['event','outcome','trial','sample space'],
 ['expression','quadratic','cubic','binomial','algebraic fraction','formula','equation','identity','linear equation','function'],
 ['perpendicular','negative reciprocal'],
 ['percentage','discount','VAT','multiplier'],
 ['integer','directed number','negative number'],
 ['ratio','simplest form','scale','scale factor'],
 ['correlation','positive correlation','negative correlation','scatter graph','line of best fit']
];
const clash=(a,b)=>a.term===b.term||wb(a.term,b.term)||wb(b.term,a.term)||GROUPS.some(g=>g.includes(a.term)&&g.includes(b.term));
const byKey={};TERMS.forEach(t=>{byKey[t.term]=t;});
const stageTier={easy:1,medium:2,hard:3};
/* distractors: same topic first, then same area (closest difficulty first) */
const others=(t,k,okf)=>{const cand=TERMS.filter(x=>x!==t&&okf(x)&&!clash(t,x));
  const rank=x=>(x.tp===t.tp?0:10)+Math.abs(x.tier-t.tier)+Math.random()*2;
  const sameArea=cand.filter(x=>x.area===t.area).sort((a,b)=>rank(a)-rank(b));
  const out=[];for(const x of sameArea){if(out.length>=k)break;if(out.every(y=>!clash(x,y)))out.push(x);}
  return out;};
const big=e=>`<div class="ch-big">${e}</div>`;
const esc2=s=>esc(String(s));
const MC=(vis,q,good,bad,exp,t)=>{
  const all=[good].concat(bad);if(new Set(all).size!==all.length||bad.length<3)return null;
  const opts=sh(all),ci=opts.indexOf(good);
  const cur={vis,q,ans:ci,start:-1,nopad:true,chosen:null,ex:exp+'<br><b>Answer: '+esc2(good)+'</b>',t,opts};
  cur.optsText=opts.map(o=>String(o&&o.t!=null?o.t:o).replace(/<[^>]+>/g,''));
  cur.after=(root,api)=>{
    const box=root.querySelector('#chp');if(!box)return;const done=cur.chosen!=null;
    box.className='tg-opts';
    const tried=cur.tried||[];
    box.innerHTML=opts.map((o,i)=>{const wt=tried.includes(i)&&i!==ci;return`<button class="tg-opt${done?(i===ci?' good':wt?' bad':i===cur.chosen?' bad':' dim'):wt?' bad':''}" data-i="${i}"${i===ci?' data-ok="1"':''}${done||wt?' disabled':''}>${esc2(o)}</button>`;}).join('');
    if(!done)box.querySelectorAll('.tg-opt').forEach(b=>{b.onclick=()=>{cur.chosen=+b.dataset.i;api.set(cur.chosen);api.submit();};});
  };
  return cur;
};
const note=t=>`<b>${esc2(t.term)}</b> means: ${esc2(t.def)}.`+(t.ex?`<br>For example: ${esc2(t.ex)}.`:'');
const tagsOf=(t,kind)=>['gl-'+t.tp,KINDS[kind][1]];
/* the three question kinds */
const mkD=t=>MC(big('📖'),`Which word means:<br><i>${esc2(t.def)}</i>`,t.term,others(t,3,()=>true).map(x=>x.term),note(t),tagsOf(t,'D'));
const mkT=t=>MC(big('❓'),`What does <b>${esc2(t.term)}</b> mean?`,t.def,others(t,3,()=>true).map(x=>x.def),note(t),tagsOf(t,'T'));
const mkE=t=>t.ex?MC(big('💡'),`Which word fits this example?<br><i>${esc2(t.ex)}</i>`,t.term,others(t,3,()=>true).map(x=>x.term),note(t),tagsOf(t,'E')):null;
const MK={D:mkD,T:mkT,E:mkE};
const tryMake=(kind,pool)=>{for(let i=0;i<300;i++){const t=pool[R(0,pool.length-1)];if(kind==='E'&&!t.ex)continue;const r=MK[kind](t);if(r){r.w=t.term;return r;}}return null;};
/* pool for an area at a stage: the right tier first, topped up from the nearest tiers until there are enough */
const poolFor=(area,stage,kind)=>{const want=stageTier[stage];let src=TERMS.filter(t=>t.area===area&&(kind!=='E'||t.ex));
  const sel=src.filter(t=>t.tier===want);let d=1;while(sel.length<8&&d<3){src.forEach(t=>{if(Math.abs(t.tier-want)===d)sel.push(t);});d++;}return sel;};
const QT={};
const ENT=[],SK=[];
const stageOfD=d=>d<=3?'easy':d<=6?'medium':'hard';
const addEnt=(nm,k,d)=>{ENT.push({nm:nm+' · '+stageOfD(d),k,d,i:ENT.length});};
const areas=Object.keys(AREA_NAME);
areas.forEach(a=>{['D','T','E'].forEach(kind=>{['easy','medium','hard'].forEach((stage,si)=>{
  const key=`G${a}${kind}${si}`,pool=poolFor(a,stage,kind);
  QT[key]=()=>{const r=tryMake(kind,pool);r.v=key;return r;};
  addEnt(`${AREA_NAME[a]} words: ${KINDS[kind][0].toLowerCase()}`,key,[2,4,7][si]+(kind==='E'?1:0));
});});});
/* one entry per topic with at least three words */
const topicIds=Object.keys(GLOSS_TOPICS).filter(id=>TERMS.filter(t=>t.tp===id).length>=3);
topicIds.forEach(id=>{const pool=TERMS.filter(t=>t.tp===id),avg=pool.reduce((s,t)=>s+t.tier,0)/pool.length,d=avg<=1.4?3:avg<=2.2?5:7,key='GT'+id;
  QT[key]=()=>{const ks=['D','T'].concat(pool.some(t=>t.ex)?['E']:[]);const r=tryMake(pickN(ks,1)[0],pool);r.v=key;return r;};
  addEnt(GLOSS_TOPICS[id].replace(/ \(extension beyond GCSE\)/,'')+' words',key,d);});
/* boss mixes: all the words of an area, then everything */
areas.forEach(a=>{const key='GB'+a,pool=TERMS.filter(t=>t.area===a);
  QT[key]=()=>{const r=tryMake(pickN(['D','T','E'],1)[0],pool);r.v=key;return r;};addEnt(`${AREA_NAME[a]} words boss mix`,key,8);});
QT.GBALL=()=>{const r=tryMake(pickN(['D','T','E'],1)[0],TERMS);r.v='GBALL';return r;};addEnt('Every GCSE word boss mix','GBALL',9);
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__gl={QT,POOL,ENT,TERMS,AREA_NAME,clash};
REG.push({id:'glossary',name:'Maths Word Bank',emoji:'📚',color:'#6741d9',cat:'Number',qmeta,
 desc:'Every word you meet in GCSE maths, from digit and prime to asymptote and interquartile range. Find the word from its meaning, pick what a word means, or spot the word from an example. Six areas, every topic, easy to hard.',
 skills:['maths vocabulary','number words','algebra words','ratio words','geometry words','probability and statistics words'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'Read the question and tap the answer you think is right. A wrong tap greys out that choice, so try again. After three tries you get a hint.',
 art:'<div class="minibal" style="font-size:30px;color:#fff;font-weight:800">prime?</div>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:s=>{const v=parseFloat(String(s));return isNaN(v)?null:{v,n:null,d:1};},slash:false,minus:true,dot:true,compact:true,calc:false,retry:true,winTitle:'Word wizard!'});}});
})();
