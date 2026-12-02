/* ---------- animated lessons for Fraction Workout (“🎓 Show me how”) ----------
   fw-compare, fw-mixadd, fw-mixmul, fw-express, fw-word, fw-mult.  TM_FW maps question groups onto them. */
const TM_FW={};
(function(){
const hl=(s,col)=>`<span style="color:${col||'#e03131'};font-weight:900">${s}</span>`;
const LN=(rows,sp)=>rows.map((r,i)=>ctr(tt('l'+i,r,0,2+i*(sp||50),{sz:21})));
const FR=(n,d)=>`<span class="fr"><i>${n}</i><i>${d}</i></span>`;
const gc=(a,b)=>b?gc(b,a%b):a;const lc=(a,b)=>a/gc(a,b)*b;
const MN=(w,n,d)=>`${w} ${FR(n,d)}`;
TUTREG['fw-compare']={name:'comparing fractions',tags:['fw-cmp'],gen:()=>{let a,b,c,d;do{b=R(3,8);d=R(3,8);a=R(1,b-1);c=R(1,d-1);}while(b===d||a*d===b*c);return{a,b,c,d};},frames:({a,b,c,d})=>{
  const L=lc(b,d),x=a*L/b,y=c*L/d,e=`${FR(a,b)} or ${FR(c,d)} ?`,F=[];
  F.push(TF(`Which fraction is bigger? The bottoms are different, so we cannot compare the tops yet.`,`which is bigger?`,LN([e])));
  F.push(TF(`Find a common denominator: the lowest common multiple of ${b} and ${d} is ${L}.`,`common denominator ${L}`,LN([e,hl('LCM of '+b+' and '+d+' = '+L)])));
  F.push(TF(`Change each fraction so it has ${L} on the bottom. Multiply top and bottom by the same number.`,`× ${L/b} and × ${L/d}`,LN([`${FR(a,b)} = ${FR(x,L)}`,`${FR(c,d)} = ${FR(y,L)}`])));
  F.push(TF(`Now the bottoms match, so compare the tops: ${x} and ${y}.`,`${x} and ${y}`,LN([`${FR(x,L)}  and  ${FR(y,L)}`,hl(x+' vs '+y)])));
  const big=x>y?FR(a,b):FR(c,d);
  F.push(TF(`${Math.max(x,y)} is bigger than ${Math.min(x,y)}, so the bigger fraction is ${x>y?a+' over '+b:c+' over '+d}.`,`bigger: ${x>y?a+'/'+b:c+'/'+d}`,LN([`${FR(x,L)} ${x>y?'>':'<'} ${FR(y,L)}`,hl('bigger: ','#2f9e44')+big])));
  return{title:'Comparing fractions',frames:F};}};
TUTREG['fw-mixadd']={name:'adding mixed numbers',tags:['fw-mixadd'],gen:()=>{const d=R(4,9);let n1,n2;do{n1=R(Math.ceil(d/2)+1,d-1);n2=R(Math.ceil(d/2)+1,d-1);}while(n1+n2<=d);return{d,n1,n2,w1:R(1,5),w2:R(1,5)};},frames:({d,n1,n2,w1,w2})=>{
  const e=`${MN(w1,n1,d)} + ${MN(w2,n2,d)}`,F=[],s=n1+n2;
  F.push(TF(`Add these mixed numbers. Do the whole numbers and the fractions separately.`,`add mixed numbers`,LN([e])));
  F.push(TF(`Whole numbers first: ${w1} + ${w2} = ${w1+w2}.`,`${w1} + ${w2} = ${w1+w2}`,LN([e,hl(w1+' + '+w2+' = '+(w1+w2))])));
  F.push(TF(`Now the fractions. The bottoms match, so add the tops: ${n1} + ${n2} = ${s}.`,`${n1} + ${n2} = ${s}`,LN([e,`${FR(n1,d)} + ${FR(n2,d)} = ${hl(FR(s,d))}`])));
  F.push(TF(`${s} over ${d} is more than one whole. It is 1 and ${s-d} over ${d}. Carry the 1 to the whole numbers.`,`carry the 1`,LN([`${FR(s,d)} = ${hl(MN(1,s-d,d))}`,`${w1+w2} + 1 = ${w1+w2+1}`])));
  F.push(TF(`The answer is ${w1+w2+1} and ${s-d} over ${d}.`,`${w1+w2+1} and ${s-d}/${d}`,LN([`${e} =`,hl(MN(w1+w2+1,s-d,d),'#2f9e44')])));
  return{title:'Adding mixed numbers',frames:F};}};
TUTREG['fw-mixmul']={name:'multiplying mixed numbers',tags:['fw-mixmul'],gen:()=>({w1:R(1,3),n1:1,d1:R(2,4),w2:R(1,3),n2:1,d2:R(2,4)}),frames:({w1,n1,d1,w2,n2,d2})=>{
  const t1=w1*d1+n1,t2=w2*d2+n2,e=`${MN(w1,n1,d1)} × ${MN(w2,n2,d2)}`,F=[];
  F.push(TF(`Multiply these mixed numbers. Never multiply mixed numbers as they are. First turn them into improper fractions.`,`mixed → improper`,LN([e])));
  F.push(TF(`${w1} and ${n1} over ${d1}: whole number times the bottom, plus the top. ${w1} × ${d1} + ${n1} = ${t1}.`,`${MN(w1,n1,d1)} = ${t1}/${d1}`,LN([`${MN(w1,n1,d1)} = ${hl(FR(t1,d1))}`])));
  F.push(TF(`Same for the second: ${w2} × ${d2} + ${n2} = ${t2}.`,`${MN(w2,n2,d2)} = ${t2}/${d2}`,LN([`${MN(w1,n1,d1)} = ${FR(t1,d1)}`,`${MN(w2,n2,d2)} = ${hl(FR(t2,d2))}`])));
  F.push(TF(`Multiply the tops and multiply the bottoms: ${t1} × ${t2} = ${t1*t2} and ${d1} × ${d2} = ${d1*d2}.`,`${t1*t2} over ${d1*d2}`,LN([`${FR(t1,d1)} × ${FR(t2,d2)} = ${hl(FR(t1*t2,d1*d2))}`])));
  const g=gc(t1*t2,d1*d2),T=t1*t2/g,D=d1*d2/g;
  F.push(TF(`Simplify by dividing top and bottom by ${g}, then write it as a mixed number.`,`${T}/${D} = ${Math.floor(T/D)} and ${T%D}/${D}`,LN([`${FR(t1*t2,d1*d2)} = ${FR(T,D)}`,T%D===0?hl(T/D,'#2f9e44'):hl(MN(Math.floor(T/D),T%D,D),'#2f9e44')])));
  return{title:'Multiplying mixed numbers',frames:F};}};
TUTREG['fw-express']={name:'one quantity as a fraction of another',tags:['fw-express'],gen:()=>{const g=R(2,5);return{g,a:g*R(1,3),b:g*R(4,7)};},frames:({g,a,b})=>{
  const F=[],G=gc(a,b);
  F.push(TF(`Write ${a} out of ${b} as a fraction. The part goes on top and the whole goes on the bottom.`,`part over whole`,LN([`${a} out of ${b}`])));
  F.push(TF(`The part is ${a}, the whole is ${b}. So the fraction is ${a} over ${b}.`,`${a}/${b}`,LN([`${a} out of ${b} = ${hl(FR(a,b))}`])));
  F.push(TF(`Simplify. The biggest number that goes into both ${a} and ${b} is ${G}.`,`÷ ${G}`,LN([FR(a,b),hl('÷ '+G+' top and bottom')])));
  F.push(TF(`${a} ÷ ${G} = ${a/G} and ${b} ÷ ${G} = ${b/G}. The answer is ${a/G} over ${b/G}.`,`${a/G}/${b/G}`,LN([`${FR(a,b)} = ${hl(FR(a/G,b/G),'#2f9e44')}`])));
  return{title:'One quantity as a fraction of another',frames:F};}};
TUTREG['fw-word']={name:'worded fraction problems',tags:['fw-word'],gen:()=>{const d1=R(2,4),d2=R(2,4);return{d1,d2,T:d1*d2*R(2,5)};},frames:({d1,d2,T})=>{
  const s1=T/d1,r1=T-s1,s2=r1/d2,left=r1-s2,F=[];
  F.push(TF(`£${T}. Spend ${d1===2?'a half':'one '+['','','','third','quarter'][d1]} of it, then one ${['','','half','third','quarter'][d2]} of what is left. How much remains?`,`work in stages`,LN([`£${T}`,hl('first spend '+FR(1,d1)+', then '+FR(1,d2)+' of the rest')])));
  F.push(TF(`Stage 1: find 1 over ${d1} of ${T}. Divide ${T} by ${d1} to get ${s1}.`,`${T} ÷ ${d1} = ${s1}`,LN([`${FR(1,d1)} of ${T} = ${hl(s1)}`])));
  F.push(TF(`Take that away: ${T} − ${s1} = ${r1}. This is what is left, and the next fraction is of this amount, not of ${T}.`,`left: ${r1}`,LN([`${T} − ${s1} = ${hl(r1)}`])));
  F.push(TF(`Stage 2: divide ${r1} by ${d2} to get ${s2}. Take it away: ${r1} − ${s2} = ${left}.`,`${r1} − ${s2} = ${left}`,LN([`${FR(1,d2)} of ${r1} = ${s2}`,`${r1} − ${s2} = ${hl(left,'#2f9e44')}`])));
  F.push(TF(`£${left} remains.`,`£${left}`,LN([hl('£'+left,'#2f9e44'),'check: stage 1, then stage 2'])));
  return{title:'Worded fraction problems',frames:F};}};
TUTREG['fw-mult']={name:'percentage multipliers',tags:['fw-mult'],gen:()=>({r:pick([10,15,20,25,30,40]),P:R(2,9)*20,up:R(0,1)}),frames:({r,P,up})=>{
  const m=up?1+r/100:1-r/100,F=[],pc=up?100+r:100-r;
  F.push(TF(`${up?'Increase':'Decrease'} £${P} by ${r}% using a multiplier. A multiplier lets us do it in one step.`,`multiplier`,LN([`£${P} ${up?'+':'−'} ${r}%`])));
  F.push(TF(`Start with 100% — that is the whole price. ${up?'Add':'Take away'} ${r}%: 100% ${up?'+':'−'} ${r}% = ${pc}%.`,`100% ${up?'+':'−'} ${r}% = ${pc}%`,LN([`100% ${up?'+':'−'} ${r}% = ${hl(pc+'%')}`])));
  F.push(TF(`Turn the percentage into a decimal by dividing by 100: ${pc}% = ${m}. That is the multiplier.`,`multiplier = ${m}`,LN([`${pc}% = ${pc} ÷ 100 = ${hl(m)}`])));
  F.push(TF(`Multiply the price by the multiplier: ${P} × ${m} = ${(P*m).toFixed(2)}.`,`${P} × ${m} = ${(P*m).toFixed(2)}`,LN([`${P} × ${m} = ${hl((P*m).toFixed(2),'#2f9e44')}`])));
  F.push(TF(`The new price is £${(P*m).toFixed(2)}. A multiplier above 1 makes it bigger; below 1 makes it smaller.`,`£${(P*m).toFixed(2)}`,LN([hl('£'+(P*m).toFixed(2),'#2f9e44'),'multiplier '+m+(up?' > 1: increase':' < 1: decrease')])));
  return{title:'Percentage multipliers',frames:F};}};
Object.assign(TM_FW,{CO:'fw-compare',MA:'fw-mixadd',MM:'fw-mixmul',QF:'fw-express',WP:'fw-word',PM:'fw-mult'});
})();
