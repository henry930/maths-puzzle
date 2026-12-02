/* ---------- animated lessons for Simultaneous Showdown (“🎓 Show me how”) ----------
   si-add (add the equations), si-subtract (subtract), si-multiply (match a letter first), si-subst (substitution).
   TM_SI maps simult question variants onto these lessons. */
const TM_SI={};
(function(){
const sgn=n=>n<0?'−'+Math.abs(n):String(n);
const cfs=(a,v)=>a===1?v:a===-1?'−'+v:(a<0?'−'+Math.abs(a):a)+v;
const E=(a,b,c)=>{let t=cfs(a,'x');t+=(b<0?' − ':' + ')+(Math.abs(b)===1?'':Math.abs(b))+'y';return t+' = '+sgn(c);};
const hl=(s,col)=>`<span style="color:${col||'#e03131'};font-weight:900">${s}</span>`;
const LN=(rows)=>rows.map((r,i)=>ctr(tt('l'+i,r,0,2+i*28,{sz:21})));
const X1=n=>n===1?'x':n+'x',D1=(n,v)=>n===1?`So x = ${v}.`:`Divide both sides by ${n}. So x = ${v}.`;
const nzr=(a,b)=>{let v=0;while(!v)v=R(a,b);return v;};
TUTREG['si-add']={name:'solving simultaneous equations by adding',tags:['si-elim'],gen:()=>{const x=R(1,6),y=R(1,6),a=R(1,3),b=R(1,3);return{x,y,a,b};},frames:({x,y,a,b})=>{
  const r1=a*x+y,r2=b*x-y,e1=E(a,1,r1),e2=E(b,-1,r2),F=[];const e1y=e1.replace('+ y','+ '+hl('y')),e2y=e2.replace('− y','− '+hl('y'));
  F.push(TF(`We have two equations and two unknowns, x and y. We want to get rid of one letter.`,`x = ? and y = ?`,LN([e1,e2])));
  F.push(TF(`Look at the y terms: plus y in the first, minus y in the second. They are opposites, so they cancel if we add.`,`+y and −y cancel`,LN([e1y,e2y])));
  F.push(TF(`Add the left sides together and add the right sides together: ${a}x + ${b}x = ${X1(a+b)}, the y's vanish, and ${sgn(r1)} + ${sgn(r2)} = ${sgn(r1+r2)}.`,`${X1(a+b)} = ${sgn(r1+r2)}`,LN([e1,e2,'ㅤ',`${X1(a+b)} = ${sgn(r1+r2)}`])));
  F.push(TF(D1(a+b,x),`x = ${x}`,LN([e1,e2,'ㅤ',`${X1(a+b)} = ${sgn(r1+r2)}`,hl('x = '+x,'#2f9e44')])));
  F.push(TF(`Now put x = ${x} into the first equation: ${a} × ${x} + y = ${r1}, so y = ${r1} − ${a*x} = ${y}.`,`y = ${y}`,LN([e1,e2,'ㅤ',`${X1(a+b)} = ${sgn(r1+r2)}`,'x = '+x,hl(`${a*x} + y = ${r1} → y = ${y}`,'#2f9e44')])));
  F.push(TF(`Check in the second equation: ${b} × ${x} − ${y} = ${b*x-y}. That equals ${sgn(r2)}, so it works. The answer is x = ${x}, y = ${y}.`,`x = ${x}, y = ${y}`,LN([e1,e2,'ㅤ','x = '+x+',  y = '+y,hl(`check: ${b}×${x} − ${y} = ${sgn(r2)} ✓`,'#2f9e44')])));
  return{title:`Adding the equations`,frames:F};}};
TUTREG['si-subtract']={name:'solving simultaneous equations by subtracting',tags:['si-elim'],gen:()=>{const x=R(1,6),y=R(1,6),a=R(2,5),b=R(1,a-1),c=R(1,3);return{x,y,a,b,c};},frames:({x,y,a,b,c})=>{
  const r1=a*x+c*y,r2=b*x+c*y,e1=E(a,c,r1),e2=E(b,c,r2),F=[];const cy=cfs(c,'y').replace('y',hl('y'));
  const e1y=e1.replace(/(\d*)y/,m=>hl(m)),e2y=e2.replace(/(\d*)y/,m=>hl(m));
  F.push(TF(`Two equations, two unknowns. Let us eliminate one letter.`,`x = ? and y = ?`,LN([e1,e2])));
  F.push(TF(`Both equations have the same ${c===1?'':c}y term. If we subtract the equations, the y terms disappear.`,`same y term: subtract`,LN([e1y,e2y])));
  F.push(TF(`Subtract the second from the first: ${a}x − ${b}x = ${X1(a-b)}, the y's cancel, and ${r1} − ${r2} = ${r1-r2}.`,`${X1(a-b)} = ${r1-r2}`,LN([e1,e2,'ㅤ',`${X1(a-b)} = ${r1-r2}`])));
  F.push(TF(D1(a-b,x),`x = ${x}`,LN([e1,e2,'ㅤ',`${X1(a-b)} = ${r1-r2}`,hl('x = '+x,'#2f9e44')])));
  F.push(TF(`Put x = ${x} into the first equation: ${a*x} + ${c===1?'':c}y = ${r1}, so ${c===1?'':c}y = ${r1-a*x}${c===1?'':', y = '+y}.`,`y = ${y}`,LN([e1,e2,'ㅤ',`${X1(a-b)} = ${r1-r2}`,'x = '+x,hl(`${a*x} + ${cfs(c,'y')} = ${r1} → y = ${y}`,'#2f9e44')])));
  F.push(TF(`Check in the second equation: ${b} × ${x} + ${c} × ${y} = ${r2}. It works. The answer is x = ${x}, y = ${y}.`,`x = ${x}, y = ${y}`,LN([e1,e2,'ㅤ','x = '+x+',  y = '+y,hl(`check: ${b}×${x} + ${c}×${y} = ${r2} ✓`,'#2f9e44')])));
  return{title:`Subtracting the equations`,frames:F};}};
TUTREG['si-multiply']={name:'solving simultaneous equations by matching a letter first',tags:['si-elim'],gen:()=>{let o;do{const x=R(1,6),y=R(1,6),p=R(1,3),m=R(2,3),q=R(1,m*p-1);if(m*p-q>0&&q>=1)o={x,y,p,m,q};}while(!o);return o;},frames:({x,y,p,m,q})=>{
  const r1=p*x+y,r2=q*x+m*y,e1=E(p,1,r1),e2=E(q,m,r2),F=[];const e1m=E(m*p,m,m*r1);
  F.push(TF(`Two equations. This time no letter has the same or opposite number in front, so we cannot add or subtract straight away.`,`x = ? and y = ?`,LN([e1,e2])));
  F.push(TF(`Multiply the whole first equation by ${m} so that the y terms match: ${m}y in both.`,`first equation × ${m}`,LN([e1,e2,'ㅤ',hl(`× ${m}:  `+e1m)])));
  F.push(TF(`Now both equations have ${m}y. Subtract the second from the new first: ${m*p}x − ${q}x = ${X1(m*p-q)}, and ${m*r1} − ${r2} = ${m*r1-r2}.`,`${X1(m*p-q)} = ${m*r1-r2}`,LN([e1,e2,'ㅤ',e1m,`${X1(m*p-q)} = ${m*r1-r2}`])));
  F.push(TF(D1(m*p-q,x),`x = ${x}`,LN([e1,e2,'ㅤ',e1m,`${X1(m*p-q)} = ${m*r1-r2}`,hl('x = '+x,'#2f9e44')])));
  F.push(TF(`Put x = ${x} into the first equation: ${p*x} + y = ${r1}, so y = ${y}.`,`y = ${y}`,LN([e1,e2,'ㅤ','x = '+x,hl(`${p*x} + y = ${r1} → y = ${y}`,'#2f9e44')])));
  F.push(TF(`Check in the second equation: ${q} × ${x} + ${m} × ${y} = ${r2}. It works. The answer is x = ${x}, y = ${y}.`,`x = ${x}, y = ${y}`,LN([e1,e2,'ㅤ','x = '+x+',  y = '+y,hl(`check: ${q}×${x} + ${m}×${y} = ${r2} ✓`,'#2f9e44')])));
  return{title:`Match a letter first`,frames:F};}};
TUTREG['si-subst']={name:'solving simultaneous equations by substitution',tags:['si-sub'],gen:()=>{const x=R(1,6),p=R(1,3),c=R(1,5),a=R(1,3);return{x,p,c,a};},frames:({x,p,c,a})=>{
  const y=p*x+c,r=a*x+y,e1=`y = ${p===1?'':p}x + ${c}`,e2=`${a===1?'':a}x + y = ${r}`,F=[];
  const tot=a+p,rr=r-c;
  F.push(TF(`One equation already says what y equals: y = ${p===1?'':p}x + ${c}. That makes substitution easy.`,`x = ? and y = ?`,LN([e1,e2])));
  F.push(TF(`In the second equation, replace y by ${p===1?'':p}x + ${c}.`,`replace y`,LN([e1,e2,'ㅤ',hl(`${a===1?'':a}x + (${p===1?'':p}x + ${c}) = ${r}`)])));
  F.push(TF(`Collect the x terms: ${a}x + ${p}x = ${X1(tot)}. So ${X1(tot)} + ${c} = ${r}.`,`${X1(tot)} + ${c} = ${r}`,LN([e1,e2,'ㅤ',`${a===1?'':a}x + ${p===1?'':p}x + ${c} = ${r}`,`${X1(tot)} + ${c} = ${r}`])));
  F.push(TF(`Take away ${c}: ${X1(tot)} = ${rr}. ${D1(tot,x)}`,`x = ${x}`,LN([e1,e2,'ㅤ',`${X1(tot)} + ${c} = ${r}`,`${X1(tot)} = ${rr}`,hl('x = '+x,'#2f9e44')])));
  F.push(TF(`Now put x = ${x} back into y = ${p===1?'':p}x + ${c}: y = ${p*x} + ${c} = ${y}.`,`y = ${y}`,LN([e1,e2,'ㅤ','x = '+x,hl(`y = ${p*x} + ${c} = ${y}`,'#2f9e44')])));
  F.push(TF(`Check in the second equation: ${a} × ${x} + ${y} = ${r}. It works. The answer is x = ${x}, y = ${y}.`,`x = ${x}, y = ${y}`,LN([e1,e2,'ㅤ','x = '+x+',  y = '+y,hl(`check: ${a}×${x} + ${y} = ${r} ✓`,'#2f9e44')])));
  return{title:`Substitution`,frames:F};}};
const add=[0,1,6,7,10,14,20],sub=[2,3,4,5,15,16,17],mul=[8,9,11,12,13,18,19,21];
add.forEach(i=>TM_SI['EL~'+i]='si-add');sub.forEach(i=>TM_SI['EL~'+i]='si-subtract');mul.forEach(i=>TM_SI['EL~'+i]='si-multiply');
for(let i=0;i<11;i++)TM_SI['SB~'+i]='si-subst';
})();
