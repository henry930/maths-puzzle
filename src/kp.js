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
const kpSet=(gid,sk)=>{try{const ps=kpPoints(gid,sk);const b=document.querySelector('.kpb');if(b&&ps.length)b.setAttribute('data-kp',ps.join(','));}catch(e){}};
const kpMixRe=/boss|mix|everything|anything|challenge|review|final|mixed/i;
const kpTags=(ctx,tags)=>{try{const g=REG.find(x=>x.id===ctx.id);if(!g||!kpMixRe.test(kpSkill(g,ctx.lv)))return;const T=TPM[ctx.id]||{},sc={};tags.forEach(t=>(T[t]||[]).forEach(([p,w])=>{sc[p]=(sc[p]||0)+w;}));const best=Math.max(0,...Object.values(sc));if(best<=0)return;const ps=Object.keys(sc).filter(p=>sc[p]>=best*.6).sort((a,b)=>sc[b]-sc[a]).slice(0,3);const b=document.querySelector('.kpb');if(b&&ps.length)b.setAttribute('data-kp',ps.join(','));}catch(e){}};
const kpSkill=(g,lv)=>String(g.levels[lv-1]).replace(/ · (warm-up|easy|medium|hard|tough)$/,'');
const kpPoints=(gid,skill)=>((KPM.map[gid]||{})[skill]||[]);
const kpBtn=(g,lv)=>{const ps=kpPoints(g.id,kpSkill(g,lv));return ps.length?`<button class="tutb kpb" type="button" data-kp="${ps.join(',')}">🎓 Learn the maths ${ps.some(p=>KPL[p])?'':'(lessons coming)'}</button>`:'';};
if(typeof document!=='undefined')document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-kp]');if(!b)return;
  const ps=b.dataset.kp.split(',');document.querySelectorAll('.kppop').forEach(o=>o.remove());
  const o=document.createElement('div');o.className='overlay kppop';
  o.innerHTML=`<div class="modal"><h2>🎓 Lessons for this question</h2>`+ps.map(p=>`<div class="kprow"><b>${KPM.points[p]||p}</b>`+((KPL[p]||[]).map(t=>TUTREG[t]?`<button class="tutb" type="button" data-tut="${t}">▶ ${TUTREG[t].name}</button>`:'').join('')||'<div class="kpsoon">Lesson coming soon</div>')+`</div>`).join('')+`<div class="row"><button class="btn alt" type="button" id="kpx">Close</button></div></div>`;
  document.body.appendChild(o);o.querySelector('#kpx').onclick=()=>o.remove();});
