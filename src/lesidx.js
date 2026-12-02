/* ---------- full worked lessons for the indices family (powers, laws, zero/negative, fractional, index equations) ----------
   Each lesson walks through every kind of question the Power Balance levels ask: meaning, method, worked examples, common mistakes. */
(function(){
const H=LH,G=LG,F=LF;
const P=(b,e)=>`${b}<sup>${e}</sup>`;
const swap=(pt,old)=>{KPL[pt]=(KPL[pt]||[]).filter(x=>x!==old);};
const pw=Math.pow;

/* ===== 1. powers and index notation ===== */
LES('n-powers','l-pow-full','powers: how to work them out',()=>({b:R(2,5),p:R(3,4),c:R(2,4),a:R(2,6),k:R(3,4),i:R(2,4),j:R(2,3)}),({b,p,c,a,k,i,j})=>{
 const lst=Array(p).fill(b).join(' × ');
 const n=pw(2,i)*pw(3,j)*5;
 return[
 [`A power tells you how many copies of a number are multiplied together. ${P(b,p)} means ${p} copies of ${b}.`,[P(b,p)+` = ${lst}`],`the index counts the copies`],
 [`Work it out one multiplication at a time: ${lst} = ${H(pw(b,p))}. Do NOT do ${b} × ${p} = ${b*p}. That is the most common mistake.`,[`${P(b,p)} = ${pw(b,p)}`,`not ${b} × ${p} = ${b*p}`]],
 [`Negative base. Count the minus signs. (−${c})<sup>${k}</sup> multiplies ${k} negatives together: ${k%2?'an odd number of minuses gives a NEGATIVE':'an even number of minuses gives a POSITIVE'} answer.`,[`(−${c})<sup>${k}</sup> = ${H(pw(-c,k))}`,`odd power → negative`,`even power → positive`]],
 [`In a calculation do the power BEFORE multiplying (BIDMAS: indices come before ×). ${a} × ${P(b,2)} = ${a} × ${b*b} = ${G(a*b*b)}. It is NOT (${a} × ${b})².`,[`${a} × ${P(b,2)}`,`= ${a} × ${b*b}`,`= ${a*b*b}`]],
 [`Compare powers by working each one out. ${P(b,2)} − ${P(2,k)} = ${b*b} − ${pw(2,k)} = ${G(b*b-pw(2,k))}. The small number is the index, so ${P(b,2)} and ${P(2,b)} are different things.`,[`${P(b,2)} = ${b*b}`,`${P(2,k)} = ${pw(2,k)}`,`difference = ${b*b-pw(2,k)}`]],
 [`Powers of 10: ${P(10,3)} = 1000. The index is the number of zeros after the 1. ${P(10,5)} = 100000.`,[`${P(10,2)} = 100`,`${P(10,3)} = 1000`,`${P(10,5)} = 100000`]],
 [`Missing base or index: ${P(b,'?')} = ${pw(b,p)}. Keep dividing by ${b} and count: ${Array.from({length:p},(_,t)=>pw(b,p-t)).join(' → ')} → 1. That took ${H(p)} divisions, so the index is ${G(p)}.`,[`${P(b,'?')} = ${pw(b,p)}`,`index = ${p}`]],
 [`Prime factor form: ${n} = ${P(2,i)} × ${P(3,'?')} × 5. Divide out what you know: ${n} ÷ ${pw(2,i)} ÷ 5 = ${pw(3,j)}. And ${pw(3,j)} = ${P(3,j)}, so the missing index is ${G(j)}.`,[`${n} ÷ ${pw(2,i)} ÷ 5 = ${pw(3,j)}`,`${pw(3,j)} = ${P(3,j)}`],`missing index = ${j}`]];});
swap('n-powers','l-powers');

/* ===== 2. laws of indices ===== */
const lawSteps=({b,m,n,q,c,d,e})=>[
 [`Why the laws work. ${P('a',3)} × ${P('a',2)} = (a×a×a) × (a×a) = a×a×a×a×a = ${P('a',5)}. You are counting copies of a, so the indices ADD.`,[`${P('a',3)} × ${P('a',2)} = ${H(P('a','3+2'))} = ${P('a',5)}`],`multiply: add the indices`],
 [`Multiplying, same base: ADD. ${P(b,m)} × ${P(b,n)} = ${P(b,m+'+'+n)} = ${G(P(b,m+n))}. Missing index: ${P(b,m)} × ${P(b,'?')} = ${P(b,m+n)} means ${m} + ? = ${m+n}, so ? = ${n}.`,[`${P(b,m)} × ${P(b,n)} = ${P(b,m+n)}`,`${m} + ? = ${m+n} → ? = ${n}`]],
 [`Dividing, same base: SUBTRACT. ${P(b,m+n)} ÷ ${P(b,n)} = ${P(b,(m+n)+'−'+n)} = ${G(P(b,m))}. The copies on top cancel the copies underneath. It also works with a negative: ${P(b,-2)} ÷ ${P(b,6)} = ${P(b,'−2−6')} = ${G(P(b,-8))}.`,[`${P(b,m+n)} ÷ ${P(b,n)} = ${P(b,m)}`,`${P(b,-2)} ÷ ${P(b,6)} = ${P(b,-8)}`]],
 [`Power of a power: MULTIPLY. (${P(b,m)})<sup>${n}</sup> means ${n} copies of ${P(b,m)}: ${m} + ${m} + … (${n} times) = ${m*n}. So (${P(b,m)})<sup>${n}</sup> = ${G(P(b,m*n))}.`,[`(${P(b,m)})<sup>${n}</sup> = ${P(b,m+'×'+n)}`,`= ${P(b,m*n)}`]],
 [`Chains: brackets first, then work left to right. (x<sup>2</sup>)<sup>3</sup> × x<sup>1</sup> ÷ x<sup>4</sup> → x<sup>6</sup> × x<sup>1</sup> ÷ x<sup>4</sup> → x<sup>7</sup> ÷ x<sup>4</sup> = ${G('x<sup>3</sup>')}. A letter on its own, x, is x<sup>1</sup>.`,[`(x<sup>2</sup>)<sup>3</sup> = x<sup>6</sup>`,`x<sup>6</sup> × x = x<sup>7</sup>`,`x<sup>7</sup> ÷ x<sup>4</sup> = x<sup>3</sup>`]],
 [`With numbers in front: do the numbers and the indices SEPARATELY. ${c}y<sup>${m}</sup> × ${d}y<sup>${n}</sup> = (${c}×${d}) y<sup>${m}+${n}</sup> = ${G(`${c*d}y<sup>${m+n}</sup>`)}.`,[`${c} × ${d} = ${c*d}`,`indices: ${m} + ${n} = ${m+n}`,`${c*d}y<sup>${m+n}</sup>`]],
 [`Dividing with numbers: ${c*d}y<sup>${m+n}</sup> ÷ ${d}y<sup>${n}</sup> = (${c*d}÷${d}) y<sup>${m+n}−${n}</sup> = ${G(`${c}y<sup>${m}</sup>`)}. A power of a product: (${e}y<sup>${m}</sup>)<sup>2</sup> = ${e}² y<sup>${m*2}</sup> = ${G(`${e*e}y<sup>${m*2}</sup>`)}. The number is squared too!`,[`${c*d}÷${d} = ${c}  ·  ${m+n}−${n} = ${m}`,`(${e}y<sup>${m}</sup>)<sup>2</sup> = ${e*e}y<sup>${m*2}</sup>`]],
 [`Missing index in brackets: (2t<sup>?</sup>)<sup>3</sup> = 8t<sup>6</sup>. Number part: 2³ = 8 ✓. Index part: ? × 3 = 6, so ? = ${G(2)}.`,[`2³ = 8 ✓`,`? × 3 = 6 → ? = 2`]],
 [`Mistakes to avoid. The laws only work when the bases are the SAME: 3<sup>2</sup> × 5<sup>3</sup> cannot be combined. ${P(b,m)} + ${P(b,n)} is not ${P(b,m+n)}: only multiplying adds indices. And ${P(2,3)} × ${P(2,2)} = ${P(2,5)}, not ${P(4,5)}: the base never changes.`,[`same base only`,`× → add indices`,`÷ → subtract indices`],`(  )ⁿ → multiply indices`]];
const lawGen=()=>{const m=R(2,5),n=R(2,5),c=R(2,5),d=R(2,4);return{b:R(2,5),m,n,c,d,e:R(2,5)};};
LES('n-index-laws','l-idx-laws-full','index laws: worked examples',lawGen,lawSteps);
LES('n-idx-laws','l-idx-laws-full2','index laws with numbers',lawGen,lawSteps);
LES('a-idx-laws','l-idx-laws-full3','simplifying with indices',lawGen,lawSteps);
swap('n-index-laws','l-idx-laws');swap('n-idx-laws','l-idx-laws2');swap('a-idx-laws','l-idx-laws3');

/* ===== 3. zero and negative indices ===== */
const zn=({b,n,p,q,a})=>[
 [`Spot the pattern. Each step down in the index DIVIDES by ${b}. Keep going past 1.`,[`${P(b,2)} = ${b*b}`,`${P(b,1)} = ${b}`,`${P(b,0)} = ${H(1)}`,`${P(b,-1)} = ${H(F(1,b))}`],`÷${b} each time`],
 [`Zero index: ANYTHING to the power 0 is 1. ${P(a,0)} = 1, even ${P(a*100,0)} = 1. In a sum, the 1 then joins in: 9 + ${P(a,0)} = 9 + 1 = ${G(10)}, and 4 × ${P(a,0)} = 4 × 1 = ${G(4)}.`,[`${P(a,0)} = 1`,`9 + ${P(a,0)} = 10`,`4 × ${P(a,0)} = 4`]],
 [`Negative index: take 1 over the positive power. ${P(b,-n)} = ${F(1,P(b,n))} = ${G(F(1,pw(b,n)))}. A negative index does NOT make the answer negative, and it is NOT −${b*n}.`,[`${P(b,-n)} = ${F(1,P(b,n))}`,`= ${F(1,pw(b,n))}`]],
 [`A fraction with a negative index: FLIP the fraction, then use the positive power. (${F(p,q)})<sup>−${n}</sup> = (${F(q,p)})<sup>${n}</sup> = ${F(pw(q,n),pw(p,n))}.`,[`(${F(p,q)})<sup>−${n}</sup>`,`flip → (${F(q,p)})<sup>${n}</sup>`,`= ${F(pw(q,n),pw(p,n))}`]],
 [`The laws still work with negatives. t<sup>2</sup> × t<sup>−1</sup> = t<sup>2+(−1)</sup> = ${G('t<sup>1</sup>')}. And ${P(2,-2)} ÷ ${P(2,6)} = ${P(2,'−2−6')} = ${G(P(2,-8))}. Add or subtract the indices as normal, taking care with the signs.`,[`t<sup>2</sup> × t<sup>−1</sup> = t<sup>1</sup>`,`${P(2,-2)} ÷ ${P(2,6)} = ${P(2,-8)}`]],
 [`Powers of ten as decimals: ${P(10,-1)} = 0.1, ${P(10,-2)} = 0.01, ${P(10,-3)} = 0.001. The negative index counts the decimal places. So 0.0001 = ${G(P(10,-4))}.`,[`${P(10,-1)} = 0.1`,`${P(10,-2)} = 0.01`,`0.001 = ${P(10,-3)}`]],
 [`Checklist. Zero index → 1. Negative index → 1 over the positive power. Fraction → flip. Then work out the number. Mistake: ${P(b,-n)} ≠ ${-pw(b,n)}.`,[`${P('a',0)} = 1`,`${P('a','−n')} = 1 ÷ ${P('a','n')}`,`(${F('a','b')})<sup>−n</sup> = (${F('b','a')})<sup>n</sup>`]]];
const znGen=()=>{const p=R(1,4),q=R(p+1,5);return{b:pick([2,3,5,10]),n:R(2,3),p,q,a:R(2,9)};};
LES('n-index-zeroneg','l-idx-zeroneg-full','zero and negative indices',znGen,zn);
LES('n-idx-neg','l-idx-neg-full','negative indices: worked examples',znGen,zn);
swap('n-index-zeroneg','l-idx-zero');swap('n-idx-neg','l-idx-neg');

/* ===== 4. fractional indices ===== */
const fr=({r,s,t})=>{const x2=r*r,x3=s*s*s;return[
 [`A fractional index is a root. x<sup>1/2</sup> is the square root and x<sup>1/3</sup> is the cube root. In general x<sup>1/n</sup> is the n-th root of x. Why: x<sup>1/2</sup> × x<sup>1/2</sup> = x<sup>1</sup>, so it must be the number that multiplies by itself to make x.`,[`x<sup>1/2</sup> = √x`,`x<sup>1/3</sup> = ∛x`],`1/n index = n-th root`],
 [`${x2}<sup>1/2</sup> = √${x2} = ${G(r)}. And ${s*s*s}<sup>1/3</sup> = ∛${x3} = ${G(s)} because ${s} × ${s} × ${s} = ${x3}.`,[`${x2}<sup>1/2</sup> = √${x2} = ${r}`,`${x3}<sup>1/3</sup> = ∛${x3} = ${s}`]],
 [`With a numerator: x<sup>p/q</sup> = the q-th root, then the p-th power. ${x3}<sup>2/3</sup>: the BOTTOM (3) is the root: ∛${x3} = ${s}. The TOP (2) is the power: ${s}² = ${G(s*s)}. Take the root first; it keeps the numbers small.`,[`${x3}<sup>2/3</sup>`,`root 3: ∛${x3} = ${s}`,`power 2: ${s}² = ${s*s}`]],
 [`A fraction to a fractional index: apply it to the top and the bottom. (${F(r*r*r,t*t*t)})<sup>1/3</sup> = ${F('∛'+r*r*r,'∛'+t*t*t)} = ${G(F(r,t))}.`,[`(${F(r*r*r,t*t*t)})<sup>1/3</sup>`,`= ${F(r,t)}`]],
 [`Negative AND fractional: do three things in order. ${x3}<sup>−2/3</sup>: (1) the minus means flip, giving 1 over ${x3}<sup>2/3</sup>; (2) cube root of ${x3} = ${s}; (3) square it: ${s*s}. Answer ${G(F(1,s*s))}.`,[`flip: ${F(1,x3+'<sup>2/3</sup>')}`,`∛${x3} = ${s}, ${s}² = ${s*s}`,`= ${F(1,s*s)}`]],
 [`Roots written as indices. ∛(a<sup>15</sup>) = (a<sup>15</sup>)<sup>1/3</sup> = a<sup>15 × 1/3</sup> = ${G('a<sup>5</sup>')}. Multiply the index by the root's fraction.`,[`∛(a<sup>15</sup>) = (a<sup>15</sup>)<sup>1/3</sup>`,`15 × 1/3 = 5`]],
 [`Add fractions when multiplying. x<sup>3/2</sup> × x<sup>3/2</sup> = x<sup>3/2 + 3/2</sup> = x<sup>3</sup>, so the index is ${G(3)}. And x<sup>1/4</sup> × x<sup>4/4</sup> = x<sup>5/4</sup>. The index laws work exactly as before.`,[`3/2 + 3/2 = 6/2 = 3`,`1/4 + 4/4 = 5/4`]]];};
const frGen=()=>({r:R(2,6),s:R(2,4),t:R(3,5)});
LES('n-index-frac','l-idx-frac-full','fractional indices: worked examples',frGen,fr);
LES('n-idx-frac','l-idx-frac-full2','fractional indices: p over q',frGen,fr);
swap('n-index-frac','l-idx-frac');swap('n-idx-frac','l-idx-frac2');

/* ===== 5. index equations (new point) ===== */
LES('n-index-eq','l-idx-eq','solving index equations',()=>({b:R(2,5),x:R(2,4),k:R(2,4),m:R(2,3),y:R(2,3)}),({b,x,k,m,y})=>{
 const e1=x+k,e2=m*y-2<=0?3:m*y-2;
 return[
 [`The big idea: if the BASES are the same, then the INDICES must be equal. If ${P(b,'x')} = ${P(b,7)} then x = 7. So the job is always: write both sides as powers of the same base.`,[`${P(b,'x')} = ${P(b,7)}  →  x = 7`],`same base → equal indices`],
 [`Example 1: ${P(b,'x')} = ${pw(b,x)}. Write ${pw(b,x)} as a power of ${b}. Keep multiplying by ${b}: ${Array.from({length:x},(_,t)=>pw(b,t+1)).join(', ')}. That is ${x} copies of ${b}, so ${pw(b,x)} = ${P(b,x)}. Then x = ${G(x)}.`,[`${P(b,'x')} = ${pw(b,x)} = ${P(b,x)}`,`x = ${x}`]],
 [`Example 2: ${P(b,'x+'+k)} = ${pw(b,e1+k)}. The right side is ${P(b,e1+k)}. Equal bases, so the indices are equal: x + ${k} = ${e1+k}. Solve: x = ${G(e1)}. Always solve it as a normal equation.`,[`${P(b,'x+'+k)} = ${P(b,e1+k)}`,`x + ${k} = ${e1+k}`,`x = ${e1}`]],
 [`Example 3, with a multiple of x: ${P(b,'3x−2')} = ${pw(b,3*m)}. The right side is ${P(b,3*m)}. So 3x − 2 = ${3*m}, then 3x = ${3*m+2}, giving x = ${G(F(3*m+2,3))}.`,[`${P(b,'3x−2')} = ${P(b,3*m)}`,`3x − 2 = ${3*m}`,`x = ${F(3*m+2,3)}`]],
 [`When the bases are DIFFERENT, find a common base. 9<sup>x</sup> = 27. Both are powers of 3: 9 = 3² and 27 = 3³. So (3²)<sup>x</sup> = 3³, which is 3<sup>2x</sup> = 3³. Then 2x = 3 and x = ${G(F(3,2))}. A fraction answer is fine.`,[`9 = 3²  and  27 = 3³`,`3<sup>2x</sup> = 3³`,`2x = 3  →  x = ${F(3,2)}`]],
 [`Negative answers: 9<sup>x</sup> = ${F(1,3)}. Use 9 = 3² and ${F(1,3)} = 3<sup>−1</sup> (a negative index is a reciprocal). So 3<sup>2x</sup> = 3<sup>−1</sup>, 2x = −1, x = ${G('−'+F(1,2))}.`,[`${F(1,3)} = 3<sup>−1</sup>`,`3<sup>2x</sup> = 3<sup>−1</sup>`,`2x = −1  →  x = −${F(1,2)}`]],
 [`Rewriting a power with a new base. 25<sup>3x+2</sup>: since 25 = 5², it is (5²)<sup>3x+2</sup> = 5<sup>2(3x+2)</sup> = 5<sup>6x+4</sup>. Multiply the WHOLE index by 2. To spot the base, ask: which small number do both give? 125 and 25 are both powers of ${G(5)}.`,[`25 = 5²`,`(5²)<sup>3x+2</sup> = 5<sup>2(3x+2)</sup>`,`= 5<sup>6x+4</sup>`]],
 [`The method every time: (1) find a common base; (2) write both sides as one power of it; (3) put the indices equal; (4) solve the equation. Check by putting x back in.`,[`1 common base`,`2 one power each side`,`3 indices equal`,`4 solve for x`],`powers equal → indices equal`]];});

/* tidy the old thin entries that would otherwise still be offered for the same levels */
})();
