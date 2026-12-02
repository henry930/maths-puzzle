/* ---------- full worked lessons: quadratics, simultaneous equations, algebraic fractions, sequences, functions, lines ---------- */
(function(){
const H=LH,G=LG,F=LF;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);return b?gcd(b,a%b):a;};
const sup=(v,e)=>v+'<sup>'+e+'</sup>';
const X2=sup('x',2);
const tx=(c,v,first)=>{const a=Math.abs(c);const body=(a===1&&v)?v:(a+v);return(first?(c<0?'−':''):(c<0?' − ':' + '))+body;};
const poly=ts=>ts.filter(t=>t[0]!==0).map((t,i)=>tx(t[0],t[1]||'',i===0)).join('')||'0';
const mn=n=>n<0?'−'+(-n):''+n;
const sx=(p)=>p<0?'x + '+(-p):p>0?'x − '+p:'x';      // factor (x - p)
const fr=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d;}return d===1?mn(n):(n<0?'−':'')+F(Math.abs(n),d);};
const link=(arr,id,nm,steps)=>arr.forEach((pt,i)=>LES(pt,id+(i?(i+1):''),nm,()=>({}),steps));
const keep=pts=>pts.forEach(pt=>{const k=(KPL[pt]||[]).filter(id=>id.includes('-full'));if(k.length)KPL[pt]=k;});
const rr=(a,b)=>{let v=0;while(v===0)v=R(a,b);return v;};

/* ===== 1. solving quadratics, graphs features, discriminant ===== */
const quadS=()=>{
 const k=R(2,9),p=R(1,5),q=-R(1,6),b0=R(1,4),a2=R(2,3);
 const pp=R(2,5),qq=rr(-6,-1),B=-(pp+qq),C=pp*qq;
 const dd=pp-qq;
 const h=R(1,4),kv=R(1,9);
 const m=R(2,5),L=R(2,6),Ar=L*(L+m);
 const r1=R(1,3),r2=R(r1+2,r1+6);
 const sl=R(1,3),ic=R(1,5),M=R(3,8);
 return[
 [`Simple quadratics: ${X2} = ${k*k}. Take the square root of both sides, remembering BOTH signs: x = ${G('±'+k)}. If ${X2} = number, there are two answers (one positive, one negative). With a number in front: ${a2}${X2} = ${a2*k*k} → ${X2} = ${k*k} → x = ±${k}.`,[`${X2} = ${k*k}`,`x = ${k} or x = −${k}`],`square root: ± both`],
 [`Equations from roots. If the solutions are x = ${pp} and x = ${qq}, the factors are (x − ${pp}) and (x ${qq<0?'+ '+(-qq):'− '+qq}). Multiply: (x − ${pp})(${sx(qq)}) = ${X2} ${B<0?'− '+(-B):'+ '+B}x ${C<0?'− '+(-C):'+ '+C}. Set it equal to 0. The roots are x = ${pp} and ${qq}: the numbers in the brackets have the OPPOSITE sign.`,[`roots ${pp}, ${qq}`,`(x − ${pp})(${sx(qq)}) = 0`,`${X2} ${B<0?'− '+(-B):'+ '+B}x ${C<0?'− '+(-C):'+ '+C} = 0`],`opposite signs in brackets`],
 [`Completing the square. ${X2} + ${2*h}x + ${h*h+kv}: half of ${2*h} is ${h}. Write (x + ${h})² and take away the extra ${h*h}: (x + ${h})² − ${h*h} + ${h*h+kv} = ${G('(x + '+h+')² + '+kv)}. To SOLVE ${X2} + ${2*h}x − ${M} = 0: (x + ${h})² − ${h*h} − ${M} = 0, so (x + ${h})² = ${h*h+M}, x + ${h} = ±√${h*h+M}, x = ${G('−'+h+' ± √'+(h*h+M))}.`,[`half of ${2*h} = ${h}`,`(x + ${h})² − ${h*h}`,`(x + ${h})² = ${h*h+M}`],`half the x-coefficient`],
 [`The quadratic formula. For ax² + bx + c = 0: x = (−b ± √(b² − 4ac)) ÷ 2a. Example ${X2} ${B<0?'− '+(-B):'+ '+B}x ${C<0?'− '+(-C):'+ '+C} = 0: a = 1, b = ${B}, c = ${C}. b² − 4ac = ${B*B} − ${4*C} = ${B*B-4*C}, √ = ${dd}. x = (${-B} ± ${dd}) ÷ 2 = ${G(pp)} or ${G(qq)}. Put negatives in brackets: (−b) when b = ${B} is ${-B}.`,[`a=1, b=${B}, c=${C}`,`b² − 4ac = ${B*B-4*C}`,`x = (${-B} ± ${dd}) ÷ 2`,`x = ${pp} or ${qq}`],`put numbers in brackets`],
 [`The discriminant is b² − 4ac, the part under the root. If it is POSITIVE there are 2 solutions; ZERO gives 1 repeated solution; NEGATIVE gives none (the graph never crosses the x-axis). ${X2} + ${2*h}x + ${h*h+kv}: ${(2*h)*(2*h)} − ${4*(h*h+kv)} = ${(2*h)*(2*h)-4*(h*h+kv)}, which is negative, so no real roots.`,[`b² − 4ac > 0: 2 roots`,`= 0: 1 root`,`< 0: no real roots`],`discriminant sign`],
 [`Word problems. A rectangle is x by (x + ${m}) with area ${Ar}. x(x + ${m}) = ${Ar} → ${X2} + ${m}x − ${Ar} = 0 → (x + ${L+m})(x − ${L}) = 0 → x = ${L} or −${L+m}. A length cannot be negative, so ${G('x = '+L)}. Always reject answers that do not make sense.`,[`x(x + ${m}) = ${Ar}`,`${X2} + ${m}x − ${Ar} = 0`,`x = ${L} (reject −${L+m})`],`reject impossible answers`],
 [`Quadratic inequalities. (x − ${r1})(x − ${r2}) < 0: the roots are ${r1} and ${r2}. The graph is a U shape below the x-axis BETWEEN the roots: ${G(r1+' < x < '+r2)}. For > 0 it is OUTSIDE the roots: x < ${r1} or x > ${r2}. Sketch the graph to decide.`,[`roots ${r1}, ${r2}`,`< 0 → ${r1} < x < ${r2}`,`> 0 → x < ${r1} or x > ${r2}`],`sketch the U shape`],
 [`Features of y = (x − ${h})² + ${kv}: the TURNING POINT is (${h}, ${kv}) (it flips the sign of h). The graph is a U; the line of symmetry is x = ${h}. The y-intercept is when x = 0: ${h*h+kv}. The roots are where y = 0.`,[`turning point (${h}, ${kv})`,`symmetry x = ${h}`,`y-intercept ${h*h+kv}`]],
 [`Transforming graphs. y = f(x) + a moves UP by a. y = f(x + a) moves LEFT by a (the opposite way). y = −f(x) reflects in the x-axis. y = f(−x) reflects in the y-axis. y = af(x) stretches vertically.`,[`f(x) + a: up a`,`f(x + a): left a`,`−f(x): flip over x-axis`]],
 [`Where a line meets a curve. y = ${X2} and y = ${sl}x + ${ic}. At a meeting point the y-values are equal, so ${X2} = ${sl}x + ${ic}. Rearrange to ${X2} − ${sl}x − ${ic} = 0 and solve it (formula or factorise) to get the x-values. Put each x back into the LINE to get y.`,[`${X2} = ${sl}x + ${ic}`,`${X2} − ${sl}x − ${ic} = 0`,`solve, then find y from the line`],`substitute then solve`]];};
link(['a-quad-square','a-quad-formula','a-quad-form','a-quad-graph','a-quad-plot','a-quad-features','a-ineq-quad','a-graph-trans'],'l-qe-full','solving and sketching quadratics',quadS);
keep(['a-quad-square','a-quad-formula','a-quad-form','a-quad-graph','a-quad-plot','a-quad-features','a-ineq-quad','a-graph-trans']);

/* ===== 2. simultaneous equations ===== */
const simS=()=>{
 const x=R(1,6),y=(v=>v===x?v+1:v)(R(1,6)),a=R(2,4),b1=R(2,5),b2=R(1,4),m=R(2,3),c1=R(1,4);
 const e1=[a,b1,a*x+b1*y],e2=[a,b2+ (b2===b1?1:0),0];e2[2]=a*x+e2[1]*y;
 const d=e1[1]-e2[1];
 const o1=[a,b1,a*x+b1*y],o2=[R(2,5),-b1,0];o2[2]=o2[0]*x-b1*y;
 const w1=[2,3,0],w2=[3,2,0];
 const pr=R(2,5),pn=R(1,4),n1=R(2,4),n2=R(2,5);
 const A1=R(2,5),A2=R(2,5);
 const pc=R(2,4),pb=R(1,3);
 const P=R(2,4),r2=P*P+(P+1)*(P+1);
 const cc=R(1,5);
 const eq=(u,v,w)=>`${poly([[u,'x'],[v,'y']])} = ${w}`;
 return[
 [`Simultaneous equations are TWO equations with TWO unknowns. The answer is the pair (x, y) that works in BOTH. On a graph, it is the point where the two lines cross. Two methods: elimination (cancel one letter) and substitution.`,[`${eq(...e1)}`,`${eq(...e2)}`,`one pair (x, y) works in both`],`two equations, two unknowns`],
 [`Always check: put your x and y into the EQUATION YOU DID NOT USE LAST. For x = ${x}, y = ${y}: ${a}(${x}) + ${b1}(${y}) = ${a*x} + ${b1*y} = ${a*x+b1*y} ✓ and ${a}(${x}) + ${e2[1]}(${y}) = ${e2[2]} ✓. Both must work.`,[`${a}(${x}) + ${b1}(${y}) = ${e1[2]} ✓`,`${a}(${x}) + ${e2[1]}(${y}) = ${e2[2]} ✓`]],
 [`Elimination by SUBTRACTING (same x coefficient). ${eq(...e1)} and ${eq(...e2)}. The x terms match, so subtract: ${d>0?'':'('}${e1[1]-e2[1]}y = ${e1[2]-e2[2]}${d>0?'':')'}, y = ${G(y)}. Put y into either equation: ${a}x + ${e1[1]*y} = ${e1[2]}, x = ${G(x)}. Same signs → subtract.`,[`${eq(...e1)}`,`${eq(...e2)}`,`subtract: ${d}y = ${e1[2]-e2[2]}`,`y = ${y}, x = ${x}`],`same signs: subtract`],
 [`Elimination by ADDING (opposite signs). ${eq(...o1)} and ${poly([[o2[0],'x'],[o2[1],'y']])} = ${o2[2]}. The y terms are +${b1}y and −${b1}y, so ADD the equations: ${o1[0]+o2[0]}x = ${o1[2]+o2[2]}, x = ${G(x)}. Then find y by substituting. Opposite signs → add.`,[`${eq(...o1)}`,`${poly([[o2[0],'x'],[o2[1],'y']])} = ${o2[2]}`,`add: ${o1[0]+o2[0]}x = ${o1[2]+o2[2]}`],`opposite signs: add`],
 [`Multiply first when nothing matches. 2x + 3y = ${2*x+3*y} and 3x + 2y = ${3*x+2*y}. Multiply the first by 3 and the second by 2 so the x terms match: 6x + 9y = ${3*(2*x+3*y)}, 6x + 4y = ${2*(3*x+2*y)}. Subtract: 5y = ${3*(2*x+3*y)-2*(3*x+2*y)}, y = ${G(y)}. Then x = ${G(x)}.`,[`×3: 6x + 9y = ${3*(2*x+3*y)}`,`×2: 6x + 4y = ${2*(3*x+2*y)}`,`5y = ${5*y}, y = ${y}`],`make one letter match`],
 [`Substitution. y = ${m}x and x + y = ${x+m*x}. Replace y in the second with ${m}x: x + ${m}x = ${x+m*x}, ${m+1}x = ${x+m*x}, x = ${G(x)}. Then y = ${m} × ${x} = ${G(m*x)}. Use it when one equation already says "y = …".`,[`y = ${m}x`,`x + ${m}x = ${x+m*x}`,`x = ${x}, y = ${m*x}`],`replace y with its expression`],
 [`From words. ${n1} pens and ${n2} pencils cost £${n1*pr+n2*pn}; ${n2} pens and ${n1} pencils cost £${n2*pr+n1*pn}. Let p = price of a pen, c = price of a pencil: ${n1}p + ${n2}c = ${n1*pr+n2*pn}, ${n2}p + ${n1}c = ${n2*pr+n1*pn}. Solve with elimination: p = £${G(pr)}, c = £${G(pn)}.`,[`${n1}p + ${n2}c = ${n1*pr+n2*pn}`,`${n2}p + ${n1}c = ${n2*pr+n1*pn}`,`p = ${pr}, c = ${pn}`],`define letters, form two equations`],
 [`How many solutions? Parallel lines (same gradient, different intercept) NEVER cross: no solution. The SAME line twice (e.g. y = ${A1}x + ${A2} and 2y = ${2*A1}x + ${2*A2}) overlaps everywhere: infinitely many solutions. Different gradients cross exactly once.`,[`same m, different c: none`,`same line: infinite`,`different m: one`],`compare gradients`],
 [`Reading from graphs. Plot y = x ${y-x<0?'−':'+'} ${Math.abs(y-x)} and y = −x + ${x+y}. The solution is the coordinates of the point where the lines cross: (${x}, ${y}). Check: ${y} = ${x} ${y-x<0?'−':'+'} ${Math.abs(y-x)} ✓ and ${y} = −${x} + ${x+y} ✓. Read x then y, and check both equations.`,[`y = x ${y-x<0?'−':'+'} ${Math.abs(y-x)}`,`y = −x + ${x+y}`,`cross at (${x}, ${y})`],`the crossing point`],
 [`Linear and quadratic. y = x + 1 and x² + y² = ${r2} (a circle). Substitute y: x² + (x + 1)² = ${r2} → 2x² + 2x − ${r2-1} = 0 → x² + x − ${(r2-1)/2} = 0 → (x − ${P})(x + ${P+1}) = 0. x = ${P} gives y = ${P+1}; x = −${P+1} gives y = −${P}. Two solutions, two points. ALWAYS find y for each x.`,[`x² + (x + 1)² = ${r2}`,`x² + x − ${(r2-1)/2} = 0`,`(${P}, ${P+1}) and (−${P+1}, −${P})`],`substitute the line into the curve`]];};
link(['a-sim-graph','a-sim-linear','a-sim-quad'],'l-sim-full','solving simultaneous equations',simS);
keep(['a-sim-graph','a-sim-linear','a-sim-quad']);

/* ===== 3. algebraic fractions ===== */
const afS=()=>{
 const p=R(1,5),q=R(1,5)+p,r=R(2,6),a=R(2,4),b=R(2,5),k=R(2,5),t=R(2,6);
 const pq=p+q,pqq=p*q;
 const lcm2=(u,v)=>u*v/gcd(u,v);
 const x=R(1,5)*6,cc=5*x/6;
 return[
 [`Algebraic fractions follow the SAME rules as number fractions. To simplify: FACTORISE the top and bottom, then cancel factors that appear in both. You can only cancel FACTORS (things multiplied), never terms (things added).`,[`(x + ${p})(x + ${q}) / (x + ${p})`,`= x + ${q}`],`factorise, then cancel`],
 [`Simplifying. (${X2} + ${pq}x + ${pqq}) ÷ (x + ${p}). Factorise the top: (x + ${p})(x + ${q}). Cancel the common bracket: ${G('x + '+q)}. With a number: (${a*k}x + ${a*r}) ÷ ${a} = ${a}(${k}x + ${r}) ÷ ${a} = ${k}x + ${r}.`,[`(${X2} + ${pq}x + ${pqq}) / (x + ${p})`,`= (x + ${p})(x + ${q}) / (x + ${p})`,`= x + ${q}`],`cancel common factors only`],
 [`Adding or subtracting: find a COMMON DENOMINATOR first. ${a}/(x + ${p}) + ${b}/(x + ${q}): multiply the first top and bottom by (x + ${q}) and the second by (x + ${p}): [${a}(x + ${q}) + ${b}(x + ${p})] ÷ [(x + ${p})(x + ${q})] = ${G('('+(a+b)+'x + '+(a*q+b*p)+') ÷ ('+'x + '+p+')(x + '+q+')')}. Subtracting works the same, but take care with the minus.`,[`${a}(x + ${q}) + ${b}(x + ${p})`,`= ${a+b}x + ${a*q+b*p}`,`over (x + ${p})(x + ${q})`],`common denominator`],
 [`Multiplying: multiply tops together and bottoms together, but FACTORISE FIRST so you can cancel. (x + ${p})/(x + ${q}) × (x + ${q})/(x + ${r}) = (x + ${p})/(x + ${r}) after cancelling (x + ${q}).`,[`(x + ${p})/(x + ${q}) × (x + ${q})/(x + ${r})`,`= (x + ${p}) / (x + ${r})`],`factorise, cancel across`],
 [`Dividing: flip the second fraction and multiply (keep, change, flip). ${a}/x ÷ ${b}/${X2} = ${a}/x × ${X2}/${b} = ${a}x/${b}. Then cancel.`,[`${a}/x ÷ ${b}/x²`,`= ${a}/x × x²/${b}`,`= ${a}x/${b}`],`keep, change, flip`],
 [`Solving equations with fractions. x/2 + x/3 = ${cc}: multiply EVERY term by the lowest common multiple 6: 3x + 2x = ${6*cc}, 5x = ${6*cc}, x = ${G(x)}. Multiplying everything by the common multiple clears the fractions. Do not skip a term.`,[`x/2 + x/3 = ${cc}`,`3x + 2x = ${6*cc}`,`x = ${x}`],`multiply everything by the LCM`],
 [`Values not allowed. You can never divide by 0. For 1/(x − ${t}), the bottom is 0 when x = ${t}, so ${G('x = '+t)} is NOT allowed. For ${a}/((x + ${p})(x − ${q})): x cannot be −${p} or ${q}. Set each bracket in the denominator to 0.`,[`1/(x − ${t}) → x ≠ ${t}`,`(x + ${p})(x − ${q}) = 0 → x ≠ −${p}, ${q}`],`denominator ≠ 0`],
 [`Substituting. (x + ${p})/(x − ${t+p}) when x = ${t+p+2}: top ${t+2*p+2}, bottom 2, so ${F(t+2*p+2,2)}. Put the number in brackets for each x, then work out top and bottom separately before dividing.`,[`top: ${t+p+2} + ${p} = ${t+2*p+2}`,`bottom: ${t+p+2} − ${t+p} = 2`]]];};
link(['a-fractions-simplify','a-fractions-addsub','a-fractions-muldiv','a-eq-algfrac'],'l-af-full','algebraic fractions',afS);
keep(['a-fractions-simplify','a-fractions-addsub','a-fractions-muldiv','a-eq-algfrac']);

/* ===== 4. sequences ===== */
const seqS=()=>{
 const a=R(2,9),d=R(2,6),n=R(8,20),gr=R(2,3),g1=R(1,4);
 const A=R(1,3),B=rr(-4,5),C=R(-3,6);
 const seq=Array.from({length:5},(_,i)=>a+i*d);
 const nth=(m)=>poly([[d,'n'],[a-d]]);
 const qs=Array.from({length:5},(_,i)=>A*(i+1)*(i+1)+B*(i+1)+C);
 const d1=qs.slice(1).map((v,i)=>v-qs[i]),d2=d1.slice(1).map((v,i)=>v-d1[i]);
 const lin=qs.map((v,i)=>v-A*(i+1)*(i+1));
 const Nt=a+d*(n-1)+ (Math.random()<.5?0:1);
 const inSeq=(a+d*(n-1)),notIn=inSeq+1;
 const fib=[R(1,4),R(1,4)];for(let i=2;i<6;i++)fib.push(fib[i-1]+fib[i-2]);
 const nn=R(10,30);
 const geo=Array.from({length:5},(_,i)=>g1*Math.pow(gr,i));
 return[
 [`To continue a sequence, find the RULE. Subtract neighbouring terms: ${seq.slice(0,4).join(', ')}, … goes up by ${G(d)} each time. The next term is ${seq[3]} + ${d} = ${G(seq[4])}. If the differences are not constant, look for multiplying, squares, or a pattern in the differences.`,[`${seq.slice(0,4).join(', ')}`,`+${d} each time`,`next: ${seq[4]}`],`find the difference`],
 [`Term-to-term rule: "add ${d}" or "multiply by ${gr}". Write it as a rule from one term to the next. A rule using "n" (the nth term) tells you any term directly. Decreasing sequences have a negative difference: ${Array.from({length:4},(_,i)=>a+20-i*d).join(', ')}, … (−${d} each time).`,[`add ${d}: ${seq.join(', ')}`,`subtract ${d}: ${Array.from({length:4},(_,i)=>a+20-i*d).join(', ')}`]],
 [`Special sequences. Squares: 1, 4, 9, 16, 25, … (n²). Cubes: 1, 8, 27, 64, … (n³). Triangular: 1, 3, 6, 10, 15, … (add 2, 3, 4, …). Fibonacci-type: each term is the sum of the TWO before: ${fib.join(', ')}. Learn to recognise them.`,[`squares 1, 4, 9, 16`,`triangular 1, 3, 6, 10`,`Fibonacci-type: ${fib.join(', ')}`],`learn the special ones`],
 [`Geometric sequences MULTIPLY by the same number each time (the common ratio). ${geo.slice(0,4).join(', ')}, …: ratio = ${geo[1]} ÷ ${geo[0]} = ${G(gr)}. Next term = ${geo[3]} × ${gr} = ${G(geo[4])}. Divide a term by the one before to find the ratio.`,[`${geo.slice(0,4).join(', ')}`,`× ${gr} each time`,`next: ${geo[4]}`],`common ratio`],
 [`The nth term of an arithmetic sequence is dn + (first term − d). ${seq.slice(0,4).join(', ')}: d = ${d}, first term ${a}. So nth term = ${d}n + (${a} − ${d}) = ${G(nth())}. Check: n = 1 gives ${d} + ${a-d} = ${a} ✓.`,[`difference d = ${d}`,`${d}n + (${a} − ${d})`,`nth term = ${nth()}`],`dn + (first − d)`],
 [`Using the nth term. nth term = ${nth()}. The ${n}th term: put n = ${n}: ${d}(${n}) + (${a-d}) = ${G(d*n+a-d)}. Always substitute n; do not multiply the term number by anything else.`,[`n = ${n}`,`${d}(${n}) + (${a-d})`,`= ${d*n+a-d}`]],
 [`Is a number in the sequence? nth term = ${nth()}. Is ${notIn} in it? Solve ${nth()} = ${notIn}: n = ${fr(notIn-(a-d),d)}. n must be a WHOLE number, so ${notIn} ${(notIn-(a-d))%d===0?'IS':'is NOT'} in the sequence. Is ${inSeq}? ${d}n + ${a-d} = ${inSeq} → n = ${(inSeq-(a-d))/d}, a whole number, so ${G('yes, term number '+(inSeq-(a-d))/d)}.`,[`${nth()} = ${notIn}`,`n = ${fr(notIn-(a-d),d)} → ${(notIn-(a-d))%d===0?'whole: yes':'not whole: no'}`,`${nth()} = ${inSeq}: n = ${(inSeq-(a-d))/d}`],`n must be a whole number`],
 [`Decreasing sequence: ${Array.from({length:4},(_,i)=>20-i*d).join(', ')}. The difference is −${d}, so the nth term is −${d}n + ${20+d}. Write it as ${20+d} − ${d}n. Check n = 1: ${20+d} − ${d} = 20 ✓.`,[`difference −${d}`,`nth term = −${d}n + ${20+d}`],`negative difference → −dn`],
 [`Quadratic sequences: the FIRST differences are not constant but the SECOND differences are. ${qs.slice(0,4).join(', ')}: first differences ${d1.slice(0,3).join(', ')}, second differences ${d2.slice(0,2).join(', ')}. The second difference ${G(d2[0])} = 2a, so a = ${G(A)}: the sequence starts ${A}n².`,[`${qs.slice(0,4).join(', ')}`,`1st differences: ${d1.slice(0,3).join(', ')}`,`2nd differences: ${d2.slice(0,2).join(', ')}`,`a = ${d2[0]} ÷ 2 = ${A}`],`second difference = 2a`],
 [`Finish the nth term. Take away ${A}n² from each term: ${qs.slice(0,4).map((v,i)=>v+' − '+A*(i+1)*(i+1)).join(', ')} gives ${lin.slice(0,4).join(', ')}. That is a linear sequence with nth term ${poly([[lin[1]-lin[0],'n'],[lin[0]-(lin[1]-lin[0])]])}. So the nth term is ${G(poly([[A,sup('n',2)],[lin[1]-lin[0],'n'],[lin[0]-(lin[1]-lin[0])]]))}. Check with n = 2: ${qs[1]}.`,[`subtract ${A}n²`,`${lin.slice(0,4).join(', ')}`,`nth term: ${poly([[A,sup('n',2)],[lin[1]-lin[0],'n'],[lin[0]-(lin[1]-lin[0])]])}`],`subtract an², then the linear part`]];};
link(['a-seq-continue','a-seq-term','a-seq-special','a-seq-geo','a-seq-nth','a-seq-test','a-seq-quad'],'l-sq-full','sequences and nth terms',seqS);
keep(['a-seq-continue','a-seq-term','a-seq-special','a-seq-geo','a-seq-nth','a-seq-test','a-seq-quad']);

/* ===== 5. functions ===== */
const fnS=()=>{
 const a=R(2,5),b=R(1,6),c=R(1,5),x=R(1,5),t=R(1,4);
 const fx=v=>a*v+b,gx=v=>v-c;
 const kk=fx(x);
 const fgx=poly([[a,'x'],[-a*c+b]]),gfx=poly([[a,'x'],[b-c]]);
 const sq=R(2,4);
 return[
 [`f(x) is just a name for a rule. f(x) = ${a}x + ${b} means "take x, multiply by ${a}, add ${b}". The letter inside the bracket is the INPUT; f(x) is the OUTPUT. Other letters (g, h) name other rules.`,[`f(x) = ${a}x + ${b}`,`input x → ${a}x + ${b}`],`f(x): name of a rule`],
 [`Finding a value. f(${x}) means put x = ${x} in: f(${x}) = ${a}(${x}) + ${b} = ${G(fx(x))}. Replace EVERY x with the input, using brackets. For f(−${t}): ${a}(−${t}) + ${b} = ${fx(-t)}.`,[`f(${x}) = ${a}(${x}) + ${b}`,`= ${fx(x)}`,`f(−${t}) = ${fx(-t)}`]],
 [`Solving f(x) = k. If f(x) = ${a}x + ${b} and f(x) = ${kk}: ${a}x + ${b} = ${kk}, so ${a}x = ${kk-b}, x = ${G(x)}. Treat it as an ordinary equation.`,[`${a}x + ${b} = ${kk}`,`${a}x = ${kk-b}`,`x = ${x}`],`an ordinary equation`],
 [`Function machines. f(x) = ${a}x + ${b} is a two-step machine: IN → ×${a} → +${b} → OUT. To go backwards undo each step in reverse: OUT → −${b} → ÷${a} → IN. Draw the boxes to avoid mistakes.`,[`x → ×${a} → +${b} → f(x)`,`f(x) → −${b} → ÷${a} → x`],`undo in reverse order`],
 [`Composite functions. With f(x) = ${a}x + ${b} and g(x) = x − ${c}, fg(x) means g FIRST then f: fg(x) = f(g(x)) = ${a}(x − ${c}) + ${b} = ${G(fgx)}. gf(x) does f first: g(f(x)) = (${a}x + ${b}) − ${c} = ${G(gfx)}. The order matters: work from the RIGHT.`,[`fg(x) = f(x − ${c})`,`= ${a}(x − ${c}) + ${b}`,`= ${fgx}`,`gf(x) = ${gfx}`],`the function nearest x goes first`],
 [`Inverse functions. f⁻¹ undoes f. Method: write y = ${a}x + ${b}, swap x and y: x = ${a}y + ${b}, make y the subject: y = (x − ${b})/${a}. So ${G('f⁻¹(x) = (x − '+b+')/'+a)}. Check: f⁻¹(${kk}) = (${kk} − ${b})/${a} = ${x} ✓.`,[`y = ${a}x + ${b}`,`x = ${a}y + ${b}`,`y = (x − ${b})/${a}`],`swap, then rearrange`],
 [`Domain and range. The DOMAIN is the set of allowed inputs, the RANGE the set of possible outputs. f(x) = 1/x: domain x ≠ 0. f(x) = ${X2}: range f(x) ≥ 0 because squares are never negative. f(x) = √x: domain x ≥ 0.`,[`1/x: domain x ≠ 0`,`x²: range ≥ 0`,`√x: domain x ≥ 0`],`inputs / outputs`],
 [`Transforming graphs of f(x). f(x) + ${t}: up ${t}. f(x + ${t}): left ${t}. −f(x): reflect in the x-axis. f(−x): reflect in the y-axis. ${sq}f(x): stretch vertically by ${sq}. f(${sq}x): squash horizontally by ${sq}. Changes INSIDE the bracket act on x and do the OPPOSITE.`,[`f(x) + ${t}: up ${t}`,`f(x + ${t}): left ${t}`,`${sq}f(x): vertical stretch ×${sq}`],`inside = x direction, opposite`]];};
link(['a-func-notation','a-func-compose','a-func-inverse'],'l-fn-full','functions',fnS);
keep(['a-func-notation','a-func-compose','a-func-inverse']);

/* ===== 6. straight lines ===== */
const lnS=()=>{
 const m=R(1,5),c=rr(-5,6),x1=R(0,3),y1=m*x1+c,x2=x1+R(1,3),y2=m*x2+c;
 const a2=R(2,5),k=R(2,5)*a2,r=R(2,4);
 const mp=[ (x1+x2)/2,(y1+y2)/2];
 const ex=R(2,5),ey=R(2,5);
 const pm=fr(-1,m);
 return[
 [`y = mx + c. m is the GRADIENT (steepness: how far up for each 1 across). c is the Y-INTERCEPT (where the line crosses the y-axis). For y = ${m}x ${c<0?'−':'+'} ${Math.abs(c)}: gradient ${m}, crosses the y-axis at (0, ${c}).`,[`y = ${m}x ${c<0?'− ':'+ '}${Math.abs(c)}`,`gradient m = ${m}`,`y-intercept c = ${c}`],`y = mx + c`],
 [`Gradient from two points: rise ÷ run = (y₂ − y₁) ÷ (x₂ − x₁). Points (${x1}, ${y1}) and (${x2}, ${y2}): (${y2} − ${y1}) ÷ (${x2} − ${x1}) = ${y2-y1} ÷ ${x2-x1} = ${G(m)}. Subtract in the SAME order on top and bottom. Positive means uphill, negative means downhill.`,[`(${y2} − ${y1}) ÷ (${x2} − ${x1})`,`= ${y2-y1} ÷ ${x2-x1} = ${m}`],`rise ÷ run`],
 [`Finding c. Once you know m, put one point into y = mx + c. y = ${m}x + c through (${x1}, ${y1}): ${y1} = ${m}(${x1}) + c, so c = ${y1} − ${m*x1} = ${G(c)}. Equation: ${G('y = '+m+'x '+(c<0?'− ':'+ ')+Math.abs(c))}. That is the full method for a line through two points.`,[`${y1} = ${m}(${x1}) + c`,`c = ${c}`,`y = ${m}x ${c<0?'− ':'+ '}${Math.abs(c)}`],`m first, then c`],
 [`Rearrange to y = mx + c first. ${a2}y = ${a2*m}x + ${a2*c}: divide EVERYTHING by ${a2}: y = ${m}x + ${c}. For ${m}x + y = ${k}: y = −${m}x + ${k}, so the gradient is ${G(-m)}. Always get y on its own with coefficient 1.`,[`${a2}y = ${a2*m}x + ${a2*c}`,`y = ${m}x + ${c}`,`${m}x + y = ${k} → y = −${m}x + ${k}`],`y on its own`],
 [`Parallel lines have the SAME gradient. A line parallel to y = ${m}x + ${c} has gradient ${m}, e.g. y = ${m}x + ${r}. To find it through a point, use m = ${m} and find c as before.`,[`y = ${m}x + ${c}`,`parallel: y = ${m}x + ${r}`,`same m`]],
 [`Perpendicular lines: the gradients MULTIPLY to −1. Flip the fraction and change the sign. The line perpendicular to gradient ${m} has gradient −1/${m} = ${G(pm)}. Check: ${m} × (−1/${m}) = −1 ✓. Gradient ${F(ex,ey)} → perpendicular −${F(ey,ex)}.`,[`m₁ × m₂ = −1`,`${m} → −1/${m}`,`${ex}/${ey} → −${ey}/${ex}`],`flip and change the sign`],
 [`Horizontal and vertical lines. y = ${c} is horizontal (gradient 0). x = ${x1+1} is vertical (no gradient). The equation names the one coordinate that never changes. A horizontal line is perpendicular to a vertical one.`,[`y = ${c}: horizontal`,`x = ${x1+1}: vertical`]],
 [`Midpoint: AVERAGE the coordinates. Between (${x1}, ${y1}) and (${x2}, ${y2}): ((${x1} + ${x2}) ÷ 2, (${y1} + ${y2}) ÷ 2) = ${G('('+mp[0]+', '+mp[1]+')')}. Add the x's and halve; add the y's and halve.`,[`x: (${x1} + ${x2}) ÷ 2 = ${mp[0]}`,`y: (${y1} + ${y2}) ÷ 2 = ${mp[1]}`],`average each coordinate`],
 [`Length of a line segment: Pythagoras. Between (${x1}, ${y1}) and (${x1+ex}, ${y1+ey}): across ${ex}, up ${ey}. Length = √(${ex}² + ${ey}²) = ${G('√'+(ex*ex+ey*ey))}. Work out the differences, square, add, then square root.`,[`across ${ex}, up ${ey}`,`√(${ex*ex} + ${ey*ey})`,`= √${ex*ex+ey*ey}`],`Pythagoras on the differences`]];};
link(['a-line-grad','a-line-int','a-line-eq','a-line-through','a-line-parallel','a-line-perp','a-line-midpoint','a-line-length','a-line-plot'],'l-ln-full','straight lines',lnS);
keep(['a-line-grad','a-line-int','a-line-eq','a-line-through','a-line-parallel','a-line-perp','a-line-midpoint','a-line-length','a-line-plot']);
})();
