/* ---------- “Need help?”: lessons by knowledge point ----------
   KPM = {points:{id:name}, map:{game:{skill:[pointIds]}}} (built from tools/gcse-map-src.txt).
   KPL maps a knowledge point to its lesson ids in TUTREG. A question shows every point it relies on. */
const KPL={
 'a-expand-double':['qq-expand'],'a-factorise-quad1':['qq-factor'],'a-quad-factorise':['qq-solve'],'a-quad-square':['qq-square'],'a-quad-formula':['qq-formula'],
 'a-sim-linear':['si-add','si-subtract','si-multiply','si-subst'],
 'n-std-big':['sf-rule','sf-move','sf-expand'],'n-std-small':['sf-small','sf-expand-small'],'n-std-calc':['sf-cmp','sf-mul','sf-div','sf-add','sf-pow'],
 'a-fractions-simplify':['af-simplify'],'a-fractions-addsub':['af-addsub'],'a-fractions-muldiv':['af-muldiv'],'a-eq-algfrac':['af-solve'],
 'a-func-notation':['fn-value'],'a-func-compose':['fn-comp'],'a-func-inverse':['fn-inverse'],
 'n-surd-simplify':['sd-simplify'],'n-surd-calc':['sd-addsub','sd-multiply','sd-expand'],'n-surd-rat':['sd-rationalise'],
 'n-frac-order':['fw-compare'],'n-frac-mixed-addsub':['fw-mixadd'],'n-frac-mixed-muldiv':['fw-mixmul'],'n-frac-express':['fw-express'],'n-frac-problems':['fw-word'],'n-pct-multiplier':['fw-mult']
};
const kpSet=(gid,sk)=>{try{const ps=kpPoints(gid,sk);const b=document.querySelector('.kpb');if(b&&ps.length){b.setAttribute('data-kp',ps.join(','));const sid=kpSecId(gid,sk);if(sid)b.setAttribute('data-ks',sid);else b.removeAttribute('data-ks');}}catch(e){}};
const kpMixRe=/boss|mix|everything|anything|challenge|review|final|mixed/i;
const kpTags=(ctx,tags)=>{try{const g=REG.find(x=>x.id===ctx.id);if(!g||!kpMixRe.test(kpSkill(g,ctx.lv)))return;const T=TPM[ctx.id]||{},sc={};tags.forEach(t=>(T[t]||[]).forEach(([p,w])=>{sc[p]=(sc[p]||0)+w;}));const best=Math.max(0,...Object.values(sc));if(best<=0)return;const ps=Object.keys(sc).filter(p=>sc[p]>=best*.6).sort((a,b)=>sc[b]-sc[a]).slice(0,3);const b=document.querySelector('.kpb');if(b&&ps.length){b.setAttribute('data-kp',ps.join(','));b.removeAttribute('data-ks');}}catch(e){}};
/* KSL: per game, rules [regex on skill name, label, [[lessonId,[step numbers]],...]] -> a short lesson made of just the steps that question type needs */
const KSL={};
const kpSecId=(gid,skill)=>{const r=(KSL[gid]||[]).find(x=>x[0].test(skill));if(!r)return null;const id='sec:'+gid+':'+r[1];
  if(!TUTREG[id])TUTREG[id]={name:r[1],tags:[],gen:()=>({}),frames:()=>{const fr=[];r[2].forEach(([lid,idx])=>{const B=TUTREG[lid];if(!B)return;const f=B.frames(B.gen());idx.forEach(i=>{if(f.frames[i])fr.push(f.frames[i]);});});return{title:r[1],frames:fr};}};
  return id;};
const kpSkill=(g,lv)=>String(g.levels[lv-1]).replace(/ · (warm-up|easy|medium|hard|tough)$/,'');
const kpPoints=(gid,skill)=>((KPM.map[gid]||{})[skill]||[]);
const kpBtn=(g,lv)=>{const sk=kpSkill(g,lv),ps=kpPoints(g.id,sk),sid=kpSecId(g.id,sk);return ps.length?`<button class="tutb kpb" type="button" data-kp="${ps.join(',')}"${sid?` data-ks="${sid}"`:''}>🎓 Learn the maths ${ps.some(p=>KPL[p])?'':'(lessons coming)'}</button>`:'';};
if(typeof document!=='undefined')document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-kp]');if(!b)return;
  const ps=b.dataset.kp.split(',');document.querySelectorAll('.kppop').forEach(o=>o.remove());
  const o=document.createElement('div');o.className='overlay kppop';
  const ks=b.dataset.ks&&TUTREG[b.dataset.ks]?b.dataset.ks:null;const rows=ps.map(p=>`<div class="kprow"><b>${KPM.points[p]||p}</b>`+((KPL[p]||[]).map(t=>TUTREG[t]?`<button class="tutb" type="button" data-tut="${t}">▶ ${TUTREG[t].name}</button>`:'').join('')||'<div class="kpsoon">Lesson coming soon</div>')+`</div>`).join('');
  o.innerHTML=`<div class="modal"><h2>🎓 Lessons for this question</h2>`+(ks?`<div class="kprow"><b>Just the part you need</b><button class="tutb" type="button" data-tut="${ks}">▶ ${TUTREG[ks].name}</button></div><details class="kpmore"><summary>The whole topic</summary>${rows}</details>`:rows)+`<div class="row"><button class="btn alt" type="button" id="kpx">Close</button></div></div>`;
  document.body.appendChild(o);o.querySelector('#kpx').onclick=()=>o.remove();});
