/* ---------- animated lessons for Surd Squad (“🎓 Show me how”) ----------
   sd-simplify, sd-addsub, sd-multiply, sd-rationalise, sd-expand.  TM_SD maps question groups onto them. */
const TM_SD={};
(function(){
const hl=(s,col)=>`<span style="color:${col||'#e03131'};font-weight:900">${s}</span>`;
const LN=(rows,sp)=>rows.map((r,i)=>ctr(tt('l'+i,r,0,2+i*(sp||28),{sz:21})));
const FR=(n,d)=>`<span class="fr"><i>${n}</i><i>${d}</i></span>`;
const SQ=(a,b)=>`${a===1?'':a}√${b}`;
const FREE=[2,3,5,6,7];
const simp=n=>{let k=1;for(let d=2;d*d<=n;d++)while(n%(d*d)===0){n/=d*d;k*=d;}return[k,n];};
TUTREG['sd-simplify']={name:'simplifying a surd',tags:['sd-simp'],gen:()=>({k:R(2,6),b:pick(FREE)}),frames:({k,b})=>{
  const n=k*k*b,F=[];
  F.push(TF(`Simplify √${n}. We look for a square number that divides ${n}.`,`√${n}`,LN([`√${n}`])));
  F.push(TF(`${k*k} is a square number (${k} × ${k}) and it goes into ${n}: ${n} = ${k*k} × ${b}.`,`${n} = ${k*k} × ${b}`,LN([`√${n}`,`${n} = ${hl(k*k)} × ${b}`])));
  F.push(TF(`Write the surd as a product: √${n} = √${k*k} × √${b}.`,`√${k*k} × √${b}`,LN([`√${n}`,`${n} = ${k*k} × ${b}`,`√${n} = ${hl('√'+k*k)} × √${b}`])));
  F.push(TF(`√${k*k} is just ${k}, because ${k} × ${k} = ${k*k}. So we get ${k} × √${b}.`,`${k}√${b}`,LN([`√${n} = √${k*k} × √${b}`,`√${k*k} = ${hl(k)}`,`√${n} = ${hl(SQ(k,b))}`])));
  F.push(TF(`Always use the largest square number you can. √${b} cannot be simplified because ${b} has no square factor.`,`√${n} = ${SQ(k,b)}`,LN([`√${n} = ${hl(SQ(k,b),'#2f9e44')}`,`check: ${k}² × ${b} = ${n} ✓`])));
  return{title:'Simplifying a surd',frames:F};}};
TUTREG['sd-addsub']={name:'adding surds',tags:['sd-addsub'],gen:()=>{let o;do{const b=pick(FREE),k1=R(2,4),k2=R(2,4),c=R(1,3);o={b,k1,k2,c};}while(o.k1===o.k2);return o;},frames:({b,k1,k2,c})=>{
  const n1=k1*k1*b,n2=k2*k2*b,F=[],e=`√${n1} + ${c===1?'':c}√${n2}`,tot=k1+c*k2;
  F.push(TF(`Work out ${e}. We can only add surds when the number under the root is the same.`,e,LN([e])));
  F.push(TF(`Here the numbers under the roots are different: ${n1} and ${n2}. So simplify each surd first.`,`simplify first`,LN([e,hl('different roots: '+n1+' and '+n2)])));
  F.push(TF(`√${n1} = √${k1*k1} × √${b} = ${k1}√${b}.`,`√${n1} = ${SQ(k1,b)}`,LN([e,`√${n1} = ${hl(SQ(k1,b))}`])));
  F.push(TF(`√${n2} = √${k2*k2} × √${b} = ${k2}√${b}${c===1?'':`, and times ${c} that is ${c*k2}√${b}`}.`,`${c===1?'':c}√${n2} = ${SQ(c*k2,b)}`,LN([e,`√${n1} = ${SQ(k1,b)}`,`${c===1?'':c}√${n2} = ${hl(SQ(c*k2,b))}`])));
  F.push(TF(`Now both are surds of √${b}, so they are like terms. Add the numbers in front: ${k1} + ${c*k2} = ${tot}.`,`${k1} + ${c*k2} = ${tot}`,LN([`${SQ(k1,b)} + ${SQ(c*k2,b)}`,`${hl(k1)} + ${hl(c*k2)} = ${tot}`])));
  F.push(TF(`So ${e} = ${SQ(tot,b)}.`,`${SQ(tot,b)}`,LN([`${e} =`,hl(SQ(tot,b),'#2f9e44')])));
  return{title:'Adding surds',frames:F};}};
TUTREG['sd-multiply']={name:'multiplying surds',tags:['sd-mul'],gen:()=>{let o;do{const b=pick(FREE),d=pick(FREE);o={a:R(2,5),b,c:R(2,5),d};}while(o.b===o.d);return o;},frames:({a,b,c,d})=>{
  const e=`${SQ(a,b)} × ${SQ(c,d)}`,F=[],pr=b*d,[k,r]=simp(pr),A=a*c;
  F.push(TF(`Work out ${e}. Multiply the numbers outside the roots, then multiply the numbers inside.`,e,LN([e])));
  F.push(TF(`Outside the roots: ${a} × ${c} = ${A}.`,`${a} × ${c} = ${A}`,LN([e,`outside: ${hl(a)} × ${hl(c)} = ${A}`])));
  F.push(TF(`Inside the roots: √${b} × √${d} = √${pr}.`,`√${b} × √${d} = √${pr}`,LN([e,`outside: ${A}`,`inside: ${hl('√'+b+' × √'+d)} = √${pr}`])));
  if(k>1)F.push(TF(`So far we have ${A}√${pr}. Now simplify √${pr}: ${pr} = ${k*k} × ${r}, so √${pr} = ${k}√${r}.`,`√${pr} = ${k}√${r}`,LN([`${A}√${pr}`,`√${pr} = ${hl(SQ(k,r))}`,`${A} × ${k} = ${A*k}`])));
  F.push(TF(`The answer is ${SQ(A*k,r)}.`,`${SQ(A*k,r)}`,LN([`${e} =`,hl(SQ(A*k,r),'#2f9e44')])));
  return{title:'Multiplying surds',frames:F};}};
TUTREG['sd-rationalise']={name:'rationalising the denominator',tags:['sd-rat'],gen:()=>({a:R(2,9),b:pick([2,3,5,7])}),frames:({a,b})=>{
  const e=FR(a,`√${b}`),F=[],g=(function g(x,y){return y?g(y,x%y):x;})(a,b);
  F.push(TF(`Rationalise ${a} over √${b}. That means get rid of the root in the bottom of the fraction.`,`${a} ÷ √${b}`,LN([e],50)));
  F.push(TF(`Multiply the top and the bottom by √${b}. This is the same as multiplying by 1, so the value does not change.`,`× √${b} on top and bottom`,LN([e,`${hl('× '+FR('√'+b,'√'+b))}`],50)));
  F.push(TF(`Top: ${a} × √${b} = ${a}√${b}. Bottom: √${b} × √${b} = ${b}.`,`${FR(a+'√'+b,b)}`,LN([`${e} × ${FR('√'+b,'√'+b)}`,`= ${hl(FR(a+'√'+b,b))}`],50)));
  F.push(TF(a%b===0?`${a} divides by ${b}, so cancel to get ${a/b}√${b}.`:g>1?`The ${a} and the ${b} can be cancelled by ${g}.`:`There is nothing left to cancel, so this is the answer.`,a%b===0?`${a/b}√${b}`:`${FR(a+'√'+b,b)}`,LN([`${e} =`,hl(a%b===0?SQ(a/b,b):FR(a+'√'+b,b),'#2f9e44'),'no root left in the bottom ✓'],50)));
  return{title:'Rationalising the denominator',frames:F};}};
TUTREG['sd-expand']={name:'expanding brackets with surds',tags:['sd-exp'],gen:()=>({a:R(2,6),b:pick([2,3,5,7])}),frames:({a,b})=>{
  const e=`(${a} + √${b})(${a} − √${b})`,F=[];
  F.push(TF(`Expand ${e}. Multiply every term in the first bracket by every term in the second.`,e,LN([e])));
  F.push(TF(`First: ${a} × ${a} = ${a*a}.`,`${a} × ${a} = ${a*a}`,LN([e,`${hl(a*a)}`])));
  F.push(TF(`Outside and inside: ${a} × (−√${b}) = −${a}√${b}, and √${b} × ${a} = +${a}√${b}.`,`−${a}√${b} + ${a}√${b}`,LN([e,`${a*a}`,`${hl('−'+a+'√'+b)} ${hl('+ '+a+'√'+b)}`])));
  F.push(TF(`The two middle terms cancel out. That is what makes this special.`,`middle terms cancel`,LN([e,`${a*a}`,`−${a}√${b} + ${a}√${b} = ${hl(0)}`])));
  F.push(TF(`Last: √${b} × (−√${b}) = −${b}.`,`√${b} × −√${b} = −${b}`,LN([e,`${a*a}  ${hl('− '+b)}`])));
  F.push(TF(`So ${e} = ${a*a} − ${b} = ${a*a-b}. The surds have gone, because a plus b times a minus b is a squared minus b squared.`,`${a*a-b}`,LN([e+' =',hl(a*a-b,'#2f9e44'),`${a}² − (√${b})² = ${a*a} − ${b}`])));
  return{title:'Expanding with surds',frames:F};}};
Object.assign(TM_SD,{SM:'sd-simplify',AD:'sd-addsub',MU:'sd-multiply',RT:'sd-rationalise',EB:'sd-expand'});
})();
