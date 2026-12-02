/* ---------- full worked lessons: logarithms and iteration ---------- */
(function(){
const H=LH,G=LG;
const cl=v=>String(Math.round(v*1000)/1000);
const sub=b=>`<sub>${b}</sub>`;
const lg=(b,n)=>`log${sub(b)}(${n})`;
const link=(arr,id,nm,steps)=>arr.forEach((pt,i)=>LES(pt,id+(i?(i+1):''),nm,()=>({}),steps));
const keep=pts=>pts.forEach(pt=>{const k=(KPL[pt]||[]).filter(id=>id.includes('-full'));if(k.length)KPL[pt]=k;});
const P=(b,n)=>Math.pow(b,n);

/* ===== logarithms ===== */
const lgS=()=>{
 const b=pick([2,3,4,5,10]),n=R(2,4),v=P(b,n);
 const b2=pick([2,3,5]),m=R(2,3),k=R(1,3);
 const x=R(2,5),y=R(2,4);
 const bb=pick([2,3,5]),p=R(2,3),q=R(1,2);
 const tn=R(20,90),tb=pick([2,3,5,7]);
 const xs=Math.log(tn)/Math.log(tb);
 const bf=pick([2,3,5]),nf=R(2,4);
 return[
 [`What a logarithm is: ${lg(b,v)} asks "what POWER of ${b} gives ${v}?" ${b}^${n} = ${v}, so ${lg(b,v)} = ${G(n)}. The base is the small number; the answer is the power (the index).`,[`${b}^? = ${v}`,`${b}^${n} = ${v}`,`${lg(b,v)} = ${n}`],`log = the power needed`],
 [`Index form and log form say the same thing. ${b}^${n} = ${v} is the same as ${lg(b,v)} = ${n}. Rule: if a^b = c then log${sub('a')}(c) = b. Read it as "base, power, result".`,[`${b}^${n} = ${v}`,`⇔ ${lg(b,v)} = ${n}`],`switch between the two forms`],
 [`Log values: ask what power of the base gives the number. ${lg(b,P(b,n-1))}: ${b}^? = ${P(b,n-1)}, so the answer is ${G(n-1)}. List the powers of ${b}: ${[1,2,3,4].map(i=>P(b,i)).join(', ')}.`,[`powers of ${b}: ${[1,2,3,4].map(i=>P(b,i)).join(', ')}`,`${lg(b,P(b,n-1))} = ${n-1}`],`list the powers of the base`],
 [`Special logs: ${lg(b,1)} = ${G(0)} (any number to the power 0 is 1). ${lg(b,b)} = ${G(1)} (power 1). log with no base written means base 10: log(1000) = ${G(3)}. ${lg(b,b+'^'+n)} = ${n}: log undoes the power.`,[`${lg(b,1)} = 0`,`${lg(b,b)} = 1`,`log 1000 = 3`],`log 1 = 0, log of the base = 1`],
 [`Negative and fractional values. ${lg(b,'1/'+P(b,q))}: ${b}^(−${q}) = 1/${P(b,q)}, so it equals ${G(-q)}. ${lg(b,'√'+b)}: a square root is the power ½, so the answer is ${G('½')}. Reciprocals give negative logs; roots give fractions.`,[`1/${P(b,q)} = ${b}^(−${q})`,`${lg(b,'1/'+P(b,q))} = −${q}`,`${lg(b,'√'+b)} = ½`],`reciprocal: −, root: fraction`],
 [`Find the base: ${lg('?',P(b2,m))} = ${m}. The base to the power ${m} is ${P(b2,m)}, so the base is the ${m===2?'square':'cube'} root of ${P(b2,m)}: ${G(b2)}. Check: ${b2}^${m} = ${P(b2,m)} ✓.`,[`?^${m} = ${P(b2,m)}`,`? = ${b2}`],`write it as base^power = number`],
 [`Solve log${sub(bb)}(x) = ${p}: change to index form, x = ${bb}^${p} = ${G(P(bb,p))}. Solve ${lg(bb,'x')} = −${q}: x = ${bb}^(−${q}) = ${G('1/'+P(bb,q))}.`,[`log${sub(bb)}(x) = ${p}`,`x = ${bb}^${p}`,`x = ${P(bb,p)}`],`turn the log into a power`],
 [`Law 1 (add): log a + log b = log(ab), same base. ${lg(b2,x)} + ${lg(b2,y)} = ${lg(b2,x+'×'+y)} = ${G(lg(b2,x*y))}. Adding logs means MULTIPLYING the numbers.`,[`log a + log b`,`= log(a × b)`,`${lg(b2,x)} + ${lg(b2,y)} = ${lg(b2,x*y)}`],`add logs → multiply`],
 [`Law 2 (subtract): log a − log b = log(a ÷ b). ${lg(b2,x*y)} − ${lg(b2,y)} = ${lg(b2,x*y+' ÷ '+y)} = ${G(lg(b2,x))}. Subtracting logs means DIVIDING. With numbers like log${sub(2)}(40) − log${sub(2)}(5) = log${sub(2)}(8) = 3.`,[`log a − log b`,`= log(a ÷ b)`,`log₂40 − log₂5 = log₂8 = 3`],`subtract logs → divide`],
 [`Law 3 (power): n log a = log(aⁿ). ${m} × ${lg(b2,x)} = ${lg(b2,x+'^'+m)} = ${G(lg(b2,P(x,m)))}. The power comes down in front, or goes back up. It works both ways, and also for roots: ½ log a = log √a.`,[`n log a = log(aⁿ)`,`${m} × ${lg(b2,x)} = ${lg(b2,P(x,m))}`],`power ⇄ coefficient`],
 [`Combine several laws. 2 log a + log b − log c = log(a² b ÷ c). Do the power first, then add (multiply) and subtract (divide). Example: 2log₃4 + log₃9 − log₃16 = log₃(16 × 9 ÷ 16) = log₃9 = 2.`,[`power first: 2log₃4 = log₃16`,`+ log₃9 → × 9`,`− log₃16 → ÷ 16`,`log₃9 = 2`],`powers, then × and ÷`],
 [`Equations with log laws: log${sub(b2)}(x) + log${sub(b2)}(x − ${k}) = ${m}. Combine into ONE log: log${sub(b2)}(x(x − ${k})) = ${m}. Then x(x − ${k}) = ${b2}^${m} = ${P(b2,m)}. Solve the quadratic and reject any x that makes a log of a negative number or of 0.`,[`combine into one log`,`x(x − ${k}) = ${P(b2,m)}`,`solve; check x > ${k}`],`one log = number, then un-log`],
 [`Solve ${tb}^x = ${tn}: take logs of both sides. x log ${tb} = log ${tn}, so x = log ${tn} ÷ log ${tb} = ${G(cl(xs))}. Use the log key on a calculator (any base, but the same on top and bottom). Check: ${tb}^${cl(xs)} ≈ ${tn}.`,[`${tb}^x = ${tn}`,`x log ${tb} = log ${tn}`,`x = ${cl(xs)}`],`take logs of both sides`],
 [`Change of base: log${sub('a')}(b) = log(b) ÷ log(a), any base on top and bottom. So log₂(${tn}) = log ${tn} ÷ log 2 = ${G(cl(Math.log(tn)/Math.log(2)))}. Also log${sub('a')}(b) × log${sub('b')}(a) = 1. Use this when your calculator has only log and ln.`,[`log_a(b) = log b ÷ log a`,`log₂${tn} = ${cl(Math.log(tn)/Math.log(2))}`],`new base on top and bottom`]];};
link(['x-log-def','x-log-laws','x-log-eq'],'l-lg-full','logarithms',lgS);
keep(['x-log-def','x-log-laws','x-log-eq']);

/* ===== trial and improvement, iteration ===== */
const itS=()=>{
 const t=R(2,4),tgt=R(10,40);
 const f=x=>x*x*x+x;
 const lo=Math.floor(Math.cbrt(tgt)),a1=lo,a2=lo+1;
 const mid=a1+0.5,fm=f(mid);
 const c=R(2,8),x0=R(1,3);
 const g=x=>Math.cbrt(c*10-x);
 const xs=[x0];for(let i=0;i<4;i++)xs.push(g(xs[i]));
 const r2=n=>(Math.round(n*100)/100).toFixed(2);
 const r4=n=>(Math.round(n*10000)/10000).toFixed(4);
 return[
 [`Calculator skills: use brackets and the power key. (3 + 4) × 2 needs brackets: ( 3 + 4 ) × 2 = 14. For x³ + x with x = ${a1+0.5}, type ${a1+0.5} ^ 3 + ${a1+0.5} = ${G(cl(f(a1+0.5)))}. Use the ANS key for the last answer.`,[`brackets: (3 + 4) × 2`,`${a1+0.5}^3 + ${a1+0.5} = ${cl(f(a1+0.5))}`,`ANS = last answer`],`brackets and powers`],
 [`Trial and improvement: solve x³ + x = ${tgt}. Try x = ${a1}: ${f(a1)} (too ${f(a1)<tgt?'small':'big'}). Try x = ${a2}: ${f(a2)} (too ${f(a2)<tgt?'small':'big'}). The answer is between ${a1} and ${a2}. Keep narrowing: try ${a1+0.5}, ${cl(f(a1+0.5))}, and so on.`,[`x = ${a1}: ${f(a1)}`,`x = ${a2}: ${f(a2)}`,`between ${a1} and ${a2}`],`too big, too small, narrow`],
 [`Decide the next decimal place: after finding the answer is between 2.3 and 2.4, test the MIDDLE value 2.35. If f(2.35) is too big, the answer is below 2.35, so it rounds to 2.3; if too small, it rounds to 2.4. Always test the halfway value to decide the rounding.`,[`between 2.3 and 2.4`,`test 2.35`,`too big → 2.3`,`too small → 2.4`],`test the halfway value`],
 [`Iteration: repeat a formula, feeding each answer back in. x(n+1) = ∛(${c*10} − x(n)), starting x₀ = ${x0}. x₁ = ∛(${c*10} − ${x0}) = ${r4(xs[1])}. x₂ = ∛(${c*10} − ${r4(xs[1])}) = ${r4(xs[2])}. x₃ = ${r4(xs[3])}. Press ANS to chain the steps.`,[`x₀ = ${x0}`,`x₁ = ${r4(xs[1])}`,`x₂ = ${r4(xs[2])}`,`x₃ = ${r4(xs[3])}`],`feed each answer back in`],
 [`The values settle down: x₃ = ${r4(xs[3])}, x₄ = ${r4(xs[4])}. When they agree to the accuracy asked for (e.g. 2 d.p.: ${r2(xs[3])} and ${r2(xs[4])}), that is the solution of the equation x³ + x = ${c*10}. This is called CONVERGING.`,[`x₃ = ${r4(xs[3])}`,`x₄ = ${r4(xs[4])}`,`agree → solution ≈ ${r2(xs[4])}`],`values agree: converged`],
 [`Make an iteration formula from an equation: rearrange to put x on one side as "x = something". From x³ + x = ${c*10}: x³ = ${c*10} − x, so x = ∛(${c*10} − x). That gives the formula x(n+1) = ∛(${c*10} − x(n)). There are many rearrangements; the question tells you which to use.`,[`x³ + x = ${c*10}`,`x³ = ${c*10} − x`,`x = ∛(${c*10} − x)`],`rearrange to x = ...`],
 [`Show a root lies in an interval: compute f at both ends. f(a) and f(b) must have OPPOSITE signs (one negative, one positive), because a continuous graph must cross the x-axis between. Example: f(x) = x³ + x − ${tgt}: f(${a1}) = ${f(a1)-tgt}, f(${a2}) = ${f(a2)-tgt}: ${(f(a1)-tgt)*(f(a2)-tgt)<0?'signs differ, so a root is between them':'same sign here, so no sign change shown'}.`,[`f(${a1}) = ${f(a1)-tgt}`,`f(${a2}) = ${f(a2)-tgt}`,`change of sign → root between`],`a sign change means a root`]];};
link(['a-eq-trial','a-iterate','n-calc-use'],'l-it-full','trial and iteration',itS);
keep(['a-eq-trial','a-iterate']);
})();
