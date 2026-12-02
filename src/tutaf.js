/* ---------- animated lessons for Fraction Fusion (“🎓 Show me how”) ----------
   af-simplify, af-addsub, af-muldiv, af-solve.  TM_AF maps question groups onto them. */
const TM_AF={};
(function(){
const sg=n=>n<0?'−'+Math.abs(n):String(n);
const hl=(s,col)=>`<span style="color:${col||'#e03131'};font-weight:900">${s}</span>`;
const LN=(rows,sp)=>rows.map((r,i)=>ctr(tt('l'+i,r,0,2+i*(sp||28),{sz:21})));
const FR=(n,d)=>`<span class="fr"><i>${n}</i><i>${d}</i></span>`;
const gc=(a,b)=>b?gc(b,a%b):a;
const cx=n=>n===1?'x':n===-1?'−x':sg(n)+'x';
TUTREG['af-simplify']={name:'simplifying an algebraic fraction',tags:['af-simp'],gen:()=>({k:R(2,6),a:R(1,5),m:R(2,9)}),frames:({k,a,m})=>{
  const top=`${a===1?'':k*a}x + ${k*m}`,e=FR(top.replace(/^1x/,'x'),k),F=[];const ans=`${a===1?(k===1?'':''):a}x + ${m}`;
  F.push(TF(`Simplify this fraction. We look for a number that goes into every term on the top and into the bottom.`,`simplify`,LN([e],50)));
  F.push(TF(`${a===1?k+'x':k*a+'x'} and ${k*m} both divide by ${k}, and so does the bottom, ${k}.`,`divide everything by ${k}`,LN([e,hl('÷ '+k+' on every term')],50)));
  F.push(TF(`Top: ${k*a}x ÷ ${k} = ${a===1?'':a}x, and ${k*m} ÷ ${k} = ${m}. Bottom: ${k} ÷ ${k} = 1.`,`${a===1?'':a}x + ${m}`,LN([`${e} = ${hl(FR((a===1?'':a)+'x + '+m,1))}`],50)));
  F.push(TF(`A bottom of 1 can be dropped. So the answer is ${a===1?'':a}x + ${m}.`,`${a===1?'':a}x + ${m}`,LN([`${e} =`,hl(ans,'#2f9e44'),'every term divided by '+k+' ✓'],50)));
  return{title:'Simplifying algebraic fractions',frames:F};}};
TUTREG['af-addsub']={name:'adding algebraic fractions',tags:['af-addsub'],gen:()=>{let a,b;do{a=R(2,4);b=R(a+1,6);}while(gc(a,b)>1);return{a,b,m:pick(['+','−'])};},frames:({a,b,m})=>{
  const L=a*b,e=`${FR('x',a)} ${m} ${FR('x',b)}`,F=[],c1=L/a,c2=L/b,top=m==='+'?c1+c2:c1-c2;
  F.push(TF(`${m==='+'?'Add':'Subtract'} these two fractions. The bottoms are different, so first find a common denominator.`,`different bottoms`,LN([e],50)));
  F.push(TF(`The lowest common multiple of ${a} and ${b} is ${L}. Both fractions need ${L} on the bottom.`,`common denominator ${L}`,LN([e,hl('LCM of '+a+' and '+b+' = '+L)],50)));
  F.push(TF(`Multiply the first fraction by ${c1} over ${c1}, and the second by ${c2} over ${c2}. Top and bottom are multiplied by the same number.`,`× ${c1} and × ${c2}`,LN([`${e} = ${FR(cx(c1),L)} ${m} ${FR(cx(c2),L)}`],50)));
  F.push(TF(`Same bottom now. ${m==='+'?'Add':'Subtract'} the tops: ${cx(c1)} ${m} ${cx(c2)} = ${cx(top)}. Keep the bottom ${L}.`,`${cx(top)} over ${L}`,LN([`${FR(cx(c1),L)} ${m} ${FR(cx(c2),L)}`,`= ${hl(FR(cx(top),L))}`],50)));
  F.push(TF(`So ${e.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')} = ${cx(top)} over ${L}.`,`${FR(cx(top),L)}`,LN([`${e} =`,hl(FR(cx(top),L),'#2f9e44')],50)));
  return{title:'Adding algebraic fractions',frames:F};}};
TUTREG['af-muldiv']={name:'multiplying algebraic fractions',tags:['af-muldiv'],gen:()=>({a:R(2,5),b:R(2,5),c:R(2,4)}),frames:({a,b,c})=>{
  const e=`${FR(a+'x',b)} × ${FR(b*c,'x')}`,F=[];
  F.push(TF(`Multiply these fractions. Before we multiply, look for things that can be cancelled.`,`multiply and cancel`,LN([e],50)));
  F.push(TF(`Multiply tops together and bottoms together: ${a}x times ${b*c}, over ${b} times x.`,`${a}x × ${b*c} over ${b} × x`,LN([`${e} = ${FR(a+'x × '+b*c,b+' × x')}`],50)));
  F.push(TF(`The x on top cancels with the x on the bottom.`,`cancel x`,LN([`${FR(a+hl('x')+' × '+b*c,b+' × '+hl('x'))}`,`${hl('x cancels')}`],50)));
  F.push(TF(`${b*c} on top and ${b} on the bottom: ${b*c} ÷ ${b} = ${c}. So we are left with ${a} × ${c}.`,`${a} × ${c} = ${a*c}`,LN([`${FR(a+' × '+b*c,b)}`,`${b*c} ÷ ${b} = ${hl(c)}`],50)));
  F.push(TF(`The answer is ${a*c}. All the letters have cancelled, so we get just a number.`,`${a*c}`,LN([`${e} =`,hl(a*c,'#2f9e44')],50)));
  return{title:'Multiplying algebraic fractions',frames:F};}};
TUTREG['af-solve']={name:'solving an equation with a fraction',tags:['af-eq'],gen:()=>({a:R(2,5),p:R(1,6),q:R(2,6)}),frames:({a,p,q})=>{
  const e=`${FR('x + '+p,a)} = ${q}`,F=[],x=a*q-p;
  F.push(TF(`Solve this equation. x is stuck on the top of a fraction.`,`solve for x`,LN([e],50)));
  F.push(TF(`Get rid of the bottom by multiplying both sides by ${a}.`,`× ${a} on both sides`,LN([e,hl('× '+a+' both sides')],50)));
  F.push(TF(`The left side becomes x + ${p}. The right side becomes ${a} × ${q} = ${a*q}.`,`x + ${p} = ${a*q}`,LN([`${e}`,`x + ${p} = ${hl(a*q)}`],50)));
  F.push(TF(`Take away ${p} from both sides: x = ${a*q} − ${p} = ${x}.`,`x = ${x}`,LN([`x + ${p} = ${a*q}`,hl(`x = ${a*q} − ${p} = ${x}`,'#2f9e44')],50)));
  F.push(TF(`Check: put x = ${x} back. ${x} + ${p} = ${x+p}, and ${x+p} ÷ ${a} = ${q}. It works.`,`check ✓`,LN([`x = ${x}`,`check: (${x} + ${p}) ÷ ${a} = ${q} ✓`],50)));
  return{title:'Equations with fractions',frames:F};}};
Object.assign(TM_AF,{SM:'af-simplify',AS:'af-addsub',MD:'af-muldiv',EQ:'af-solve'});
})();
