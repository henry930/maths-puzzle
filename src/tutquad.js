/* ---------- animated lessons for Quadratic Quest (“🎓 Show me how”) ----------
   qq-expand, qq-factor, qq-solve, qq-square (completing the square), qq-formula.  TM_QQ maps question groups onto them. */
const TM_QQ={};
(function(){
const sg=n=>n<0?'−'+Math.abs(n):String(n);
const hl=(s,col)=>`<span style="color:${col||'#e03131'};font-weight:900">${s}</span>`;
const LN=rows=>rows.map((r,i)=>ctr(tt('l'+i,r,0,2+i*28,{sz:21})));
const B=v=>`(x ${v<0?'−':'+'} ${Math.abs(v)})`;
const nz=(a,b)=>{let v=0;while(!v)v=R(a,b);return v;};
const tx=(c,v)=>c===0?'':(c>0?' + ':' − ')+(Math.abs(c)===1&&v?'':Math.abs(c))+(v||'');
const Q=(b,c)=>'x²'+tx(b,'x')+tx(c,'');
TUTREG['qq-expand']={name:'expanding double brackets',tags:['qd-expand'],gen:()=>({p:nz(-6,6),q:nz(-6,6)}),frames:({p,q})=>{
  const F=[],e=B(p)+B(q);
  F.push(TF(`To expand ${e}, every term in the first bracket multiplies every term in the second bracket.`,e,LN([e])));
  F.push(TF(`First: x times x gives x squared.`,`x × x = x²`,LN([e,'x × x = '+hl('x²')])));
  F.push(TF(`Outside: x times ${sg(q)} gives ${sg(q)}x. Inside: ${sg(p)} times x gives ${sg(p)}x.`,`${sg(q)}x and ${sg(p)}x`,LN([e,'x × x = x²','x × '+sg(q)+' = '+hl(sg(q)+'x'),sg(p)+' × x = '+hl(sg(p)+'x')])));
  F.push(TF(`Last: ${sg(p)} times ${sg(q)} gives ${sg(p*q)}. Be careful with the signs.`,`${sg(p)} × ${sg(q)} = ${sg(p*q)}`,LN([e,'x²','x terms: '+sg(q)+'x and '+sg(p)+'x',sg(p)+' × '+sg(q)+' = '+hl(sg(p*q))])));
  F.push(TF(`Collect the two x terms: ${sg(q)}x + ${sg(p)}x = ${sg(p+q)}x.`,`${sg(q)}x + ${sg(p)}x = ${sg(p+q)}x`,LN([e,'x²','x terms: '+hl(sg(p+q)+'x'),'number: '+sg(p*q)])));
  F.push(TF(`So ${e} = ${Q(p+q,p*q)}. A quick check: the x number is the sum ${sg(p)} + ${sg(q)}, and the last number is the product.`,Q(p+q,p*q),LN([e+' =',hl(Q(p+q,p*q),'#2f9e44')])));
  return{title:'Expanding double brackets',frames:F};}};
TUTREG['qq-factor']={name:'factorising a quadratic',tags:['qd-fact'],gen:()=>{let p,q;do{p=nz(-6,6);q=nz(-6,6);}while(p===q);return{p,q};},frames:({p,q})=>{
  const S=p+q,M=p*q,e=Q(S,M),F=[];const pairs=[];for(let a=-Math.abs(M);a<=Math.abs(M);a++){if(!a||M%a)continue;const b=M/a;if(a<=b)pairs.push([a,b]);}
  pairs.sort((u,v)=>Math.abs(u[0]+u[1]-S)-Math.abs(v[0]+v[1]-S));const sel=pairs.slice(0,3);if(!sel.some(u=>u[0]+u[1]===S))sel[sel.length-1]=[Math.min(p,q),Math.max(p,q)];
  F.push(TF(`Factorise ${e}. We want two brackets (x + a)(x + b).`,e,LN([e,'= (x + a)(x + b)'])));
  F.push(TF(`We need two numbers a and b that multiply to give ${sg(M)} and add to give ${sg(S)}.`,`a × b = ${sg(M)}, a + b = ${sg(S)}`,LN([e,'a × b = '+hl(sg(M)),'a + b = '+hl(sg(S),'#1971c2')])));
  F.push(TF(`Try pairs that multiply to ${sg(M)}, and check their sums.`,`try pairs`,LN([e,...sel.map(u=>`${sg(u[0])} × ${sg(u[1])} = ${sg(M)},  sum ${sg(u[0]+u[1])}`)])));
  F.push(TF(`${sg(Math.min(p,q))} and ${sg(Math.max(p,q))} multiply to ${sg(M)} and add to ${sg(S)}. That is the pair we need.`,`${sg(Math.min(p,q))} and ${sg(Math.max(p,q))}`,LN([e,...sel.map(u=>{const ok=u[0]+u[1]===S;return ok?hl(`${sg(u[0])} × ${sg(u[1])} = ${sg(M)},  sum ${sg(u[0]+u[1])} ✓`,'#2f9e44'):`${sg(u[0])} × ${sg(u[1])} = ${sg(M)},  sum ${sg(u[0]+u[1])}`;})])));
  F.push(TF(`Write the brackets: ${e} = ${B(p)}${B(q)}.`,`${B(p)}${B(q)}`,LN([e+' =',hl(B(p)+B(q),'#2f9e44')])));
  F.push(TF(`Check by expanding: x times x is x squared, the x terms make ${sg(S)}x, and ${sg(p)} times ${sg(q)} is ${sg(M)}. It matches.`,`${B(p)}${B(q)} = ${e}`,LN([B(p)+B(q)+' = '+e,hl('✓ check','#2f9e44')])));
  return{title:'Factorising a quadratic',frames:F};}};
TUTREG['qq-solve']={name:'solving a quadratic by factorising',tags:['qd-solve'],gen:()=>{let p,q;do{p=nz(-6,6);q=nz(-6,6);}while(p===q);return{p,q};},frames:({p,q})=>{
  const S=-(p+q),M=p*q,e=Q(S,M)+' = 0',F=[];
  F.push(TF(`Solve ${e}. First, factorise the left side.`,e,LN([e])));
  F.push(TF(`${e.replace(' = 0','')} factorises to ${B(-p)}${B(-q)}.`,`${B(-p)}${B(-q)} = 0`,LN([e,hl(B(-p)+B(-q)+' = 0')])));
  F.push(TF(`Two numbers multiply to give zero only if one of them is zero. So either ${B(-p)} = 0 or ${B(-q)} = 0.`,`one bracket must be 0`,LN([B(-p)+B(-q)+' = 0','either  '+hl(B(-p))+' = 0','or  '+hl(B(-q),'#1971c2')+' = 0'])));
  F.push(TF(`Solve each one. x ${-p<0?'−':'+'} ${Math.abs(p)} = 0 gives x = ${sg(p)}.`,`x = ${sg(p)}`,LN([B(-p)+B(-q)+' = 0','either  '+B(-p)+' = 0   →   '+hl('x = '+sg(p),'#2f9e44'),'or  '+B(-q)+' = 0'])));
  F.push(TF(`And x ${-q<0?'−':'+'} ${Math.abs(q)} = 0 gives x = ${sg(q)}.`,`x = ${sg(q)}`,LN([B(-p)+B(-q)+' = 0','x = '+sg(p),hl('x = '+sg(q),'#2f9e44')])));
  F.push(TF(`The two solutions are x = ${sg(p)} and x = ${sg(q)}. Check by putting one back: ${B(-p).replace('x',sg(p))} is zero, so the product is zero.`,`x = ${sg(p)} or x = ${sg(q)}`,LN([hl('x = '+sg(p)+'   or   x = '+sg(q),'#2f9e44'),'check: '+sg(p)+' − '+sg(p)+' = 0 ✓'])));
  return{title:'Solving by factorising',frames:F};}};
TUTREG['qq-square']={name:'completing the square',tags:['qd-solve','qd-roots'],gen:()=>({p:nz(-6,6),c:R(-6,9)}),frames:({p,c})=>{
  const b=2*p,e=Q(b,c),F=[],k=c-p*p;
  F.push(TF(`Complete the square for ${e}. We want the form (x + a) squared + b.`,e,LN([e,'= (x + a)² + b'])));
  F.push(TF(`Half the number in front of x: half of ${sg(b)} is ${sg(p)}. So a = ${sg(p)}.`,`a = ${sg(p)}`,LN([e,'half of '+sg(b)+' = '+hl(sg(p)),'(x '+(p<0?'−':'+')+' '+Math.abs(p)+')²'])));
  F.push(TF(`Expand (x ${p<0?'−':'+'} ${Math.abs(p)}) squared: it gives x squared ${b<0?'minus':'plus'} ${Math.abs(b)}x plus ${p*p}.`,`${B(p).replace(/^\(/,'(')}² = ${Q(b,p*p)}`,LN([e,'(x '+(p<0?'−':'+')+' '+Math.abs(p)+')² = '+Q(b,p*p)])));
  F.push(TF(`Compare with ${e}. The squared bracket has ${p*p} but we need ${sg(c)}. The difference is ${sg(c)} − ${p*p} = ${sg(k)}.`,`${sg(c)} − ${p*p} = ${sg(k)}`,LN([e,'(x '+(p<0?'−':'+')+' '+Math.abs(p)+')² = '+Q(b,p*p),'we need '+sg(c)+', difference = '+hl(sg(k))])));
  F.push(TF(`So ${e} = (x ${p<0?'−':'+'} ${Math.abs(p)})² ${k<0?'−':'+'} ${Math.abs(k)}. The turning point is at (${sg(-p)}, ${sg(k)}).`,`(x ${p<0?'−':'+'} ${Math.abs(p)})² ${k<0?'−':'+'} ${Math.abs(k)}`,LN([e+' =',hl('(x '+(p<0?'−':'+')+' '+Math.abs(p)+')² '+(k<0?'−':'+')+' '+Math.abs(k),'#2f9e44'),'turning point ('+sg(-p)+', '+sg(k)+')'])));
  return{title:'Completing the square',frames:F};}};
TUTREG['qq-formula']={name:'the quadratic formula',tags:['qd-solve'],gen:()=>{let r1,r2;do{r1=nz(-5,5);r2=nz(-5,5);}while(r1>=r2);return{r1,r2,a:R(1,2)};},frames:({r1,r2,a})=>{
  const b=-a*(r1+r2),c=a*r1*r2,D=b*b-4*a*c,sd=Math.sqrt(D),e=Q(a===1?b:b,c).replace('x²',a===1?'x²':a+'x²')+' = 0',F=[];
  F.push(TF(`Solve ${e} with the formula x = (−b ± √(b² − 4ac)) ÷ 2a.`,e,LN([e,'x = (−b ± √(b² − 4ac)) ÷ 2a'])));
  F.push(TF(`Read off the numbers: a = ${a}, b = ${sg(b)}, c = ${sg(c)}. Keep the signs.`,`a = ${a}, b = ${sg(b)}, c = ${sg(c)}`,LN([e,'a = '+hl(a),'b = '+hl(sg(b)),'c = '+hl(sg(c))])));
  F.push(TF(`Work out the discriminant b squared minus 4ac: ${b*b} − 4 × ${a} × ${sg(c)} = ${D}.`,`b² − 4ac = ${D}`,LN([e,'b² − 4ac','= '+b*b+' − 4 × '+a+' × '+sg(c),'= '+hl(D)])));
  F.push(TF(`The square root of ${D} is ${sd}. Now x = (${sg(-b)} ± ${sd}) ÷ ${2*a}.`,`x = (${sg(-b)} ± ${sd}) ÷ ${2*a}`,LN([e,'√'+D+' = '+sd,hl('x = ('+sg(-b)+' ± '+sd+') ÷ '+2*a)])));
  F.push(TF(`Using plus: (${sg(-b)} + ${sd}) ÷ ${2*a} = ${sg(r2)}. Using minus: (${sg(-b)} − ${sd}) ÷ ${2*a} = ${sg(r1)}.`,`x = ${sg(r2)} or x = ${sg(r1)}`,LN([e,'x = ('+sg(-b)+' + '+sd+') ÷ '+2*a+' = '+hl(sg(r2),'#2f9e44'),'x = ('+sg(-b)+' − '+sd+') ÷ '+2*a+' = '+hl(sg(r1),'#2f9e44')])));
  F.push(TF(`The solutions are x = ${sg(r1)} and x = ${sg(r2)}. If the discriminant were negative, there would be no real solutions.`,`x = ${sg(r1)} or x = ${sg(r2)}`,LN([hl('x = '+sg(r1)+'   or   x = '+sg(r2),'#2f9e44'),'D > 0: two solutions','D = 0: one solution','D < 0: no real solutions'])));
  return{title:'The quadratic formula',frames:F};}};
Object.assign(TM_QQ,{EX:'qq-expand',FC:'qq-factor',SV:'qq-solve',CS:'qq-square',QF:'qq-formula'});
})();
