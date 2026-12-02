/* ---------- full worked lessons: algebra core (equations, expanding, factorising, quadratics factorising, algebra skills) ---------- */
(function(){
const H=LH,G=LG,F=LF;
const gcd=(a,b)=>b?gcd(b,Math.abs(a)%Math.abs(b)||0):Math.abs(a);
const sup=(v,e)=>v+'<sup>'+e+'</sup>';
const X2=sup('x',2);
const tx=(c,v,first)=>{const a=Math.abs(c);let body=(a===1&&v)?v:(a+v);return(first?(c<0?'−':''):(c<0?' − ':' + '))+body;};
const poly=ts=>ts.filter(t=>t[0]!==0).map((t,i)=>tx(t[0],t[1]||'',i===0)).join('')||'0';
const sg=n=>n<0?'− '+(-n):'+ '+n;
const mxs=n=>n<0?'−'+(-n):''+n;
const fr=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d;}return d===1?''+n:F(n,d);};
const link=(arr,id,nm,gen,steps)=>arr.forEach((pt,i)=>LES(pt,id+(i?'2'.replace('2',i+1):''),nm,gen,steps));
const keep=pts=>pts.forEach(pt=>{const k=(KPL[pt]||[]).filter(id=>id.includes('-full'));if(k.length)KPL[pt]=k;});
const g0=()=>({});

/* ===== 1. linear equations ===== */
const eqn=()=>{
 const x=R(2,9),a=R(2,6),b=R(2,12),k=R(2,5);
 const c1=a*x+b,c2=a*x-b,x3=-R(1,6),c3=a*x3+b;
 const p=R(a+2,a+6),q=a,bb=R(1,9),cc=(p-q)*x+bb;
 const D=R(2,6),w=R(1,6),fz=R(2,4),fp=R(1,fz-1>0?fz-1:1)||1;
 const fq=pick([2,3,4,5]),fpp=pick([1,2,3].filter(v=>v!==fq)),kk=R(2,6);
 const fa=R(2,6),fb=R(1,fa*3)*1;let fbb=fb%fa===0?fb+1:fb;
 const d1=R(2,9),b1=R(2,9);
 return[
 [`An equation is a BALANCE. Whatever you do to one side you must do to the other. The aim is to get x on its own. Undo the operations in the REVERSE order they were applied: adding is undone by subtracting, multiplying by dividing.`,[`x + ${b} = ${x+b}`,`− ${b} both sides`,`x = ${x}`],`do the same to both sides`],
 [`One-step equations. x + ${b} = ${x+b}: subtract ${b} from both sides, x = ${G(x)}. ${a}x = ${a*x}: divide both sides by ${a}, x = ${G(x)}. x − ${b} = ${x-b}: ADD ${b}, x = ${G(x)}.`,[`x + ${b} = ${x+b} → x = ${x}`,`${a}x = ${a*x} → x = ${x}`,`x − ${b} = ${x-b} → x = ${x}`],`undo it`],
 [`Dividing by a number. x ÷ ${k} = ${x}: MULTIPLY both sides by ${k}. x = ${x} × ${k} = ${G(x*k)}. A fraction bar means divide: x/${k} = ${x} is the same equation.`,[`x/${k} = ${x}`,`× ${k} both sides`,`x = ${x*k}`]],
 [`Two-step. ${a}x + ${b} = ${c1}. The x was multiplied by ${a} FIRST then ${b} added, so undo in reverse: subtract ${b}, then divide by ${a}.`,[`${a}x + ${b} = ${c1}`,`${a}x = ${c1-b}`,`x = ${x}`],`reverse order`],
 [`Minus in the equation. ${a}x − ${b} = ${c2}: ADD ${b} to both sides: ${a}x = ${c2+b}. Divide by ${a}: x = ${G(x)}.`,[`${a}x − ${b} = ${c2}`,`${a}x = ${c2+b}`,`x = ${x}`]],
 [`Negative answers are fine. ${a}x + ${b} = ${c3}. Subtract ${b}: ${a}x = ${c3-b}. Divide by ${a}: x = ${G(x3)}. Dividing a negative by a positive gives a negative.`,[`${a}x + ${b} = ${c3}`,`${a}x = ${c3-b}`,`x = ${x3}`]],
 [`x on both sides. ${p}x + ${bb} = ${q}x + ${cc}. Subtract the SMALLER x term (${q}x) from both sides so x ends up on one side only: ${p-q}x + ${bb} = ${cc}. Now it is a two-step equation: ${p-q}x = ${cc-bb}, x = ${G(x)}.`,[`${p}x + ${bb} = ${q}x + ${cc}`,`${p-q}x + ${bb} = ${cc}`,`${p-q}x = ${cc-bb}`,`x = ${x}`],`collect the x terms on one side`],
 [`Fractions. (${fpp}/${fq})x = ${fpp*kk}: multiply both sides by ${fq} to clear the bottom: ${fpp}x = ${fpp*kk*fq}. Divide by ${fpp}: x = ${G(kk*fq)}. For x/${fa} + ${b1} = ${kk+b1}: subtract ${b1} to get x/${fa} = ${kk}, then multiply by ${fa}: x = ${kk*fa}.`,[`${F(fpp,fq)}x = ${fpp*kk}`,`${fpp}x = ${fpp*kk*fq}`,`x = ${kk*fq}`]],
 [`Unknown on the right (flipped). ${c1} = ${a}x + ${b}. It is the same equation read backwards. Swap the two sides to get ${a}x + ${b} = ${c1} and solve as normal: x = ${G(x)}. Do not change signs when you swap.`,[`${c1} = ${a}x + ${b}`,`${a}x + ${b} = ${c1}`,`x = ${x}`],`swap the sides`],
 [`Fraction answers. ${a}x = ${fbb}: divide both sides by ${a}. x = ${F(fbb,a)}${gcd(fbb,a)>1?' = '+fr(fbb,a):''}. Leave the answer as a fraction if it does not divide exactly. Check: ${a} × ${F(fbb,a)} = ${fbb} ✓.`,[`${a}x = ${fbb}`,`x = ${F(fbb,a)}`],`keep it exact`],
 [`Always check. Put your answer back into the ORIGINAL equation: ${a}x + ${b} = ${c1} with x = ${x}: ${a} × ${x} + ${b} = ${a*x} + ${b} = ${c1} ✓. If both sides match, it is right.`,[`${a}(${x}) + ${b} = ${c1} ✓`]]];};
link(['a-eq-onestep','a-eq-twostep','a-eq-neg','a-eq-both','a-eq-frac','a-eq-flipped'],'l-eqn-full','solving a linear equation',g0,eqn);
keep(['a-eq-onestep','a-eq-twostep','a-eq-neg','a-eq-both','a-eq-frac','a-eq-flipped']);

/* ===== 2. expanding brackets ===== */
const expd=()=>{
 const a=R(2,7),b=R(2,9),c=R(2,5),d=R(2,6),e=R(2,9),m=R(2,4);
 const y='y';
 return[
 [`Expanding means removing the brackets by MULTIPLYING the outside by EVERY term inside. a(b + c) = a×b + a×c. The picture: a rectangle of height a and width (x + ${b}) is split into two rectangles with areas ${a}x and ${a*b}.`,[`${a}(x + ${b})`,`= ${a}×x + ${a}×${b}`,`= ${a}x + ${a*b}`],`multiply every term`],
 [`Positive numbers. ${a}(x + ${b}) = ${a}x + ${a*b}. With a minus: ${a}(x − ${b}) = ${a}x − ${a*b}. The sign in front of each term stays with it.`,[`${a}(x + ${b}) = ${a}x + ${a*b}`,`${a}(x − ${b}) = ${a}x − ${a*b}`]],
 [`A number in front of x inside: ${a}(${c}x + ${b}). Multiply the numbers: ${a}×${c} = ${a*c}, and ${a}×${b} = ${a*b}. So ${G(a*c+'x + '+a*b)}.`,[`${a}(${c}x + ${b})`,`= ${a*c}x + ${a*b}`]],
 [`Negative outside. −${a}(x − ${b}): multiply by −${a}. −${a} × x = −${a}x and −${a} × −${b} = +${a*b} (two negatives make a positive). Answer ${G('−'+a+'x + '+a*b)}. The most common error is forgetting to flip BOTH signs.`,[`−${a}(x − ${b})`,`= −${a}x + ${a*b}`,`−${a}(x + ${b}) = −${a}x − ${a*b}`],`negative × negative = positive`],
 [`A letter outside. x(x + ${b}) = x×x + x×${b} = ${G(X2+' + '+b+'x')}. Remember x × x = ${X2}. With a number too: ${c}x(x + ${b}) = ${c}${X2} + ${c*b}x.`,[`x(x + ${b}) = ${X2} + ${b}x`,`${c}x(x + ${b}) = ${c}${X2} + ${c*b}x`]],
 [`Three or more terms. ${a}(${X2} + ${b}x + ${c}) = ${a}${X2} + ${a*b}x + ${a*c}. Do one term at a time, from left to right, and write each product before moving on. A four-term bracket works the same way.`,[`${a}(${X2} + ${b}x + ${c})`,`= ${a}${X2} + ${a*b}x + ${a*c}`]],
 [`Two letters. ${a}(x + y) = ${a}x + ${a}y. And xy outside: x(y + ${b}) = xy + ${b}x. Different letters are multiplied side by side: x × y = xy, and they do not combine with x terms.`,[`${a}(x + ${y}) = ${a}x + ${a}${y}`,`x(${y} + ${b}) = x${y} + ${b}x`]],
 [`Higher powers. x²(x + ${b}): ADD the indices when multiplying the same letter: x² × x = x³. So x²(x + ${b}) = ${G(sup('x',3)+' + '+b+X2)}. And ${a}x³(${c}x − ${d}) = ${a*c}x⁴ − ${a*d}x³.`,[`x²(x + ${b}) = x³ + ${b}x²`,`x² × x = x³`,`x³ × x = x⁴`],`add the indices`],
 [`Check your work: put x = 2 into the question and your answer. ${a}(x + ${b}) at x = 2 gives ${a}×${2+b} = ${a*(2+b)}. ${a}x + ${a*b} at x = 2 gives ${2*a} + ${a*b} = ${2*a+a*b} ✓. Same value both times means they match.`,[`${a}(2 + ${b}) = ${a*(2+b)}`,`${a}×2 + ${a*b} = ${a*(2+b)} ✓`]]];};
link(['a-expand-single','a-expand-neg','a-expand-letters'],'l-exp-full','expanding a bracket',g0,expd);
keep(['a-expand-single','a-expand-neg','a-expand-letters']);

/* ===== 3. factorising common factors and grouping ===== */
const fact=()=>{
 const g=R(2,6),a=R(1,4),b=R(1,5),c=R(2,5),d=R(2,6),p=R(2,4);
 const A=g*a,B=g*b;
 return[
 [`Factorising is EXPANDING in reverse: put the brackets back. Find the biggest thing that goes into EVERY term (number and letter), write it outside, and put what is left inside. Always check by expanding.`,[`6x + 9`,`= 3(2x + 3)`,`expand: 3×2x + 3×3 ✓`],`reverse of expanding`],
 [`Numbers only. ${A}x + ${B*c}: the highest common factor of ${A} and ${B*c} is ${gcd(A,B*c)}. Write ${gcd(A,B*c)}( ), then divide each term by ${gcd(A,B*c)}: ${G(gcd(A,B*c)+'('+poly([[A/gcd(A,B*c),'x'],[B*c/gcd(A,B*c)]])+')')}. If a term disappears completely you must leave a 1, never nothing.`,[`${A}x + ${B*c}`,`HCF = ${gcd(A,B*c)}`,`= ${gcd(A,B*c)}(${poly([[A/gcd(A,B*c),'x'],[B*c/gcd(A,B*c)]])})`]],
 [`A letter in common. ${X2} + ${b+2}x: both terms have an x. Take it out: ${G('x(x + '+(b+2)+')')}. Check: x × x = ${X2} ✓ and x × ${b+2} = ${b+2}x ✓.`,[`${X2} + ${b+2}x`,`= x(x + ${b+2})`],`x goes into both`],
 [`Number AND letter. ${2*g}${X2} + ${3*g}x: the number HCF is ${g}, and x is in both. Take out BOTH: ${G(g+'x('+2+'x + '+3+')')}. Always take out the HIGHEST factor, or the bracket can still be factorised.`,[`${2*g}${X2} + ${3*g}x`,`HCF = ${g}x`,`= ${g}x(2x + 3)`],`take out the whole HCF`],
 [`Minus signs. ${A}x − ${B*d}: HCF ${gcd(A,B*d)}, so ${G(gcd(A,B*d)+'('+poly([[A/gcd(A,B*d),'x'],[-B*d/gcd(A,B*d)]])+')')}. Keep each term's sign. Three terms: ${g}${X2} + ${g*b}x + ${g*c} = ${g}(${X2} + ${b}x + ${c}).`,[`${A}x − ${B*d} = ${gcd(A,B*d)}(${poly([[A/gcd(A,B*d),'x'],[-B*d/gcd(A,B*d)]])})`]],
 [`Two letters. ${g*2}xy + ${g*3}x: HCF is ${g}x. Divide each term: ${g*2}xy ÷ ${g}x = 2y, ${g*3}x ÷ ${g}x = 3. Answer ${G(g+'x(2y + 3)')}. When a letter appears in only SOME terms it cannot be taken out.`,[`${g*2}xy + ${g*3}x`,`= ${g}x(2y + 3)`]],
 [`Grouping (four terms). ${p}x + ${p}y + ${c}x + ${c}y. Group in pairs: ${p}(x + y) + ${c}(x + y). The SAME bracket appears twice, so take it out: ${G('(x + y)('+p+' + '+c+')')}. If the brackets do not match, swap the order of the terms.`,[`${p}x + ${p}y + ${c}x + ${c}y`,`= ${p}(x + y) + ${c}(x + y)`,`= (x + y)(${p} + ${c})`],`same bracket twice`],
 [`Check by expanding: ${g}x(2x + 3) = ${g*2}${X2} + ${g*3}x ✓. If expanding does not give you back the question, something is wrong. Also check that nothing more can be taken out of the bracket.`,[`${g}x(2x + 3)`,`= ${2*g}${X2} + ${3*g}x ✓`]]];};
link(['a-factorise-common','a-factorise-grouping'],'l-fac-full','factorising',g0,fact);
keep(['a-factorise-common','a-factorise-grouping']);

/* ===== 4. factorising quadratics ===== */
const qfac=()=>{
 const p=R(2,5),q=R(p+1,8);
 const ps=[p,q],s=p+q,pr=p*q;
 const u=R(2,7),v=R(2,7)+u+1; // for minus-at-end
 const bigs=Math.max(u,v),lows=Math.min(u,v);
 const a1=R(2,3),q1=R(1,4),s1=R(1,4);
 const ps1=1*s1,qr1=q1*a1; // (x+q1)(a1x+s1): a=a1, b=s1+a1q1, c=q1s1
 const bq=s1+a1*q1,cq=q1*s1,aq=a1;
 const base=R(2,7);
 return[
 [`To factorise ${X2} + bx + c, find TWO numbers that MULTIPLY to c and ADD to b. Those two numbers go in the brackets: (x + ?)(x + ?).`,[`${X2} + ${s}x + ${pr}`,`multiply to ${pr}, add to ${s}`,`${p} and ${q}`],`multiply to c, add to b`],
 [`All positive. ${X2} + ${s}x + ${pr}: factor pairs of ${pr}: ${Array.from({length:pr},(_,i)=>i+1).filter(i=>pr%i===0&&i<=Math.sqrt(pr)).map(i=>i+'×'+pr/i).join(', ')}. Which pair adds to ${s}? ${p} + ${q} = ${s}. So ${G('(x + '+p+')(x + '+q+')')}.`,[`${p} × ${q} = ${pr}`,`${p} + ${q} = ${s}`,`(x + ${p})(x + ${q})`]],
 [`Minus in the middle, plus at the end. ${X2} − ${s}x + ${pr}: the numbers multiply to a POSITIVE and add to a NEGATIVE, so both are NEGATIVE: ${G('(x − '+p+')(x − '+q+')')}.`,[`${X2} − ${s}x + ${pr}`,`−${p} × −${q} = ${pr}`,`(x − ${p})(x − ${q})`],`both negative`],
 [`Minus at the end. ${X2} + ${bigs-lows}x − ${u*v}: the numbers multiply to a NEGATIVE so one is + and one is −. They add to +${bigs-lows}, so the bigger one is positive: ${G('(x + '+bigs+')(x − '+lows+')')}. Check: ${bigs}×${lows} = ${bigs*lows}${bigs*lows===u*v?' ✓':''}.`,[`${X2} + ${bigs-lows}x − ${u*v}`,`${bigs} × −${lows} = −${bigs*lows}`,`${bigs} + (−${lows}) = ${bigs-lows}`],`bigger number: sign of b`],
 [`Difference of two squares. ${X2} − ${base*base}: there is NO x term. The brackets are the SAME numbers with opposite signs: ${G('(x + '+base+')(x − '+base+')')}. With a number in front: ${4}${X2} − ${9*base*base} = (2x + ${3*base})(2x − ${3*base}). It only works for a square MINUS a square.`,[`${X2} − ${base*base}`,`= (x + ${base})(x − ${base})`,`√${base*base} = ${base}`],`square − square`],
 [`Number in front, ${aq}${X2} + ${bq}x + ${cq}. Multiply ${aq} × ${cq} = ${aq*cq}. Find two numbers that multiply to ${aq*cq} and add to ${bq}: ${s1} and ${aq*q1}. Split the middle: ${aq}${X2} + ${aq*q1}x + ${s1}x + ${cq}. Group in pairs: ${aq}x(x + ${q1}) + ${s1}(x + ${q1}). The bracket (x + ${q1}) is common, so the answer is ${G('(x + '+q1+')('+aq+'x + '+s1+')')}.`,[`${aq}${X2} + ${bq}x + ${cq}`,`= (x + ${q1})(${aq}x + ${s1})`,`expand to check`],`split the middle term`],
 [`Take out a common factor FIRST. ${2*base}${X2} + ${2*base*(p+q)}x + ${2*base*p*q} has a common factor ${2*base}: = ${2*base}(${X2} + ${p+q}x + ${p*q}) = ${G(2*base+'(x + '+p+')(x + '+q+')')}. Common factor first makes the numbers smaller.`,[`${2*base}(${X2} + ${p+q}x + ${p*q})`,`= ${2*base}(x + ${p})(x + ${q})`],`common factor first`],
 [`Perfect squares. ${X2} + ${2*base}x + ${base*base} = (x + ${base})(x + ${base}) = ${G('(x + '+base+')²')}. The two numbers are the same: ${base}×${base} = ${base*base} and ${base}+${base} = ${2*base}.`,[`${X2} + ${2*base}x + ${base*base}`,`= (x + ${base})²`]],
 [`Solving. If (x + ${p})(x + ${q}) = 0 then one bracket must be 0. x + ${p} = 0 → x = ${G(-p)}. x + ${q} = 0 → x = ${G(-q)}. Move everything to ONE side so the other side is 0 before factorising. The solutions have the OPPOSITE signs to the numbers in the brackets.`,[`(x + ${p})(x + ${q}) = 0`,`x = −${p} or x = −${q}`],`product = 0 → a bracket = 0`],
 [`Check by expanding: (x + ${p})(x + ${q}) = ${X2} + ${q}x + ${p}x + ${pr} = ${X2} + ${s}x + ${pr} ✓. Multiply first × first, outer, inner, last × last (FOIL).`,[`(x + ${p})(x + ${q})`,`= ${X2} + ${s}x + ${pr} ✓`]]];};
link(['a-factorise-quad1','a-factorise-dots','a-factorise-quad2','a-quad-factorise'],'l-qf-full','factorising a quadratic',g0,qfac);
keep(['a-factorise-quad1','a-factorise-dots','a-factorise-quad2','a-quad-factorise']);

/* ===== 5. algebra skills: notation, substitution, formulae, proof, inequalities ===== */
const alg=()=>{
 const a=R(2,6),b=R(2,9),x=R(2,6),y=R(2,5),n=R(2,9),r=R(2,5),s=R(2,5),t=R(2,6);
 const lk=[R(2,6),R(1,5),R(2,6),R(1,5)];
 const u=R(2,9),v=R(2,6),tt=R(2,5);
 const k=R(2,5),c=R(3,9),m=R(2,5),i0=R(1,4),i1=R(5,12);
 const bnd=R(2,9);
 return[
 [`Notation: 3x means 3 × x. ab means a × b. ${X2} means x × x (not 2x). a/b means a ÷ b. We leave out the × sign between a number and a letter and always write the number first.`,[`3x = 3 × x`,`${X2} = x × x`,`ab = a × b`],`the × sign is hidden`],
 [`Substituting: replace each letter with its number, using brackets. ${a}x + ${b} when x = ${x}: ${a}(${x}) + ${b} = ${a*x} + ${b} = ${G(a*x+b)}. Remember: power first, then multiply, then add (BIDMAS). ${X2} when x = ${x} is ${x}² = ${x*x}.`,[`${a}x + ${b}, x = ${x}`,`= ${a*x} + ${b} = ${a*x+b}`]],
 [`Negative numbers. (−${y})² = ${y*y} (negative × negative is positive). But −${y}² = −${y*y}. In ${a}x² when x = −${y}: square FIRST: ${a} × (−${y})² = ${a} × ${y*y} = ${G(a*y*y)}. Always put negatives in brackets.`,[`${X2} when x = −${y}: (−${y})² = ${y*y}`,`${a}${X2} = ${a*y*y}`],`always use brackets`],
 [`Two letters. ${a}p + ${b}q when p = ${x} and q = −${y}: ${a}(${x}) + ${b}(−${y}) = ${a*x} − ${b*y} = ${G(a*x-b*y)}. Adding a negative is the same as subtracting.`,[`${a}(${x}) + ${b}(−${y})`,`= ${a*x} − ${b*y} = ${a*x-b*y}`]],
 [`Collecting like terms: add or subtract terms with the SAME letter part. ${lk[0]}x + ${lk[1]}y + ${lk[2]}x − ${lk[3]}y = ${G((lk[0]+lk[2])+'x '+((lk[1]-lk[3])<0?'− ':'+ ')+Math.abs(lk[1]-lk[3])+'y')}. x terms and y terms (and ${X2} terms) are all different and cannot combine.`,[`${lk[0]}x + ${lk[2]}x = ${lk[0]+lk[2]}x`,`${lk[1]}y − ${lk[3]}y = ${lk[1]-lk[3]}y`],`like terms only`],
 [`Using a formula. v = u + at, with u = ${u}, a = ${v}, t = ${tt}. Substitute: v = ${u} + ${v} × ${tt} = ${u} + ${v*tt} = ${G(u+v*tt)}. Do the multiplication before the addition.`,[`v = u + at`,`v = ${u} + ${v}(${tt})`,`v = ${u+v*tt}`]],
 [`Writing a formula. A plumber charges £${c} call-out plus £${m} per hour. For h hours: cost C = ${c} + ${m}h. The fixed amount is a number on its own; the rate is multiplied by the letter. Check with h = 2: C = ${c} + ${2*m} = ${c+2*m}.`,[`C = ${c} + ${m}h`,`h = 2: C = ${c+2*m}`]],
 [`Changing the subject. y = ${a}x + ${b}, make x the subject. Undo in reverse: subtract ${b}: y − ${b} = ${a}x. Divide by ${a}: ${G('x = (y − '+b+')/'+a)}. Do the same thing to the WHOLE of each side.`,[`y = ${a}x + ${b}`,`y − ${b} = ${a}x`,`x = (y − ${b}) ÷ ${a}`],`reverse order`],
 [`Harder: the subject appears twice. ${a}x + t = ${m}x + w: collect all the x terms on one side, everything else on the other: ${a}x − ${m}x = w − t, then FACTORISE: x(${a} − ${m}) = w − t, so ${G('x = (w − t)/('+a+' − '+m+')')}. For y = ${X2} + k: subtract k then take the square root: x = √(y − k).`,[`${a}x + t = ${m}x + w`,`${a}x − ${m}x = w − t`,`x(${a} − ${m}) = w − t`],`factorise out the subject`],
 [`Identities. To show (x + ${b})² ≡ ${X2} + ${2*b}x + ${b*b}, expand the left: (x + ${b})(x + ${b}) = ${X2} + ${b}x + ${b}x + ${b*b} = ${X2} + ${2*b}x + ${b*b} ✓. Start with one side, work until it matches the other.`,[`(x + ${b})(x + ${b})`,`= ${X2} + ${2*b}x + ${b*b}`,`left = right ✓`],`≡ means true for every x`],
 [`Proof. Any even number is 2n. Any odd number is 2n + 1. Consecutive numbers: n and n + 1. Sum of two consecutive numbers: n + (n + 1) = 2n + 1, which is odd. Always write what each expression stands for, then simplify and say why it is always even or odd.`,[`even: 2n`,`odd: 2n + 1`,`n + (n+1) = 2n + 1 → odd`],`n stands for any whole number`],
 [`Inequalities. Solve like an equation: ${a}x − ${bnd} < ${a*bnd}: add ${bnd}, ${a}x < ${a*bnd+bnd}, divide x < ${G(fr(a*bnd+bnd,a))}. If you multiply or divide by a NEGATIVE, FLIP the sign: −2x > 6 gives x < −3. On a number line, an open circle means not included (< >) and a filled circle means included (≤ ≥).`,[`${a}x − ${bnd} < ${a*bnd}`,`${a}x < ${a*bnd+bnd}`,`x < ${fr(a*bnd+bnd,a)}`],`flip when ÷ by a negative`],
 [`Integers that satisfy. List the whole numbers for −${i0} ≤ x < ${i1}. Start at −${i0} (included) and stop one before ${i1} (not included): ${Array.from({length:i1+i0},(_,j)=>j-i0).join(', ')}. Count carefully whether the ends are included.`,[`−${i0} ≤ x < ${i1}`,`${Array.from({length:i1+i0},(_,j)=>j-i0).join(', ')}`]],
 [`Brackets in an equation. ${a}(x + ${b}) = ${a*(x+b)}. Method 1: divide both sides by ${a}: x + ${b} = ${x+b}, x = ${G(x)}. Method 2: expand first: ${a}x + ${a*b} = ${a*(x+b)}, subtract: ${a}x = ${a*x}, x = ${x}.`,[`${a}(x + ${b}) = ${a*(x+b)}`,`x + ${b} = ${x+b}`,`x = ${x}`]],
 [`Forming equations. Perimeter of a rectangle with sides x and x + ${b} is ${4*x+2*b}. 2(x + (x + ${b})) = ${4*x+2*b} → 2(2x + ${b}) = ${4*x+2*b} → 4x + ${2*b} = ${4*x+2*b} → ${G('x = '+x)}. Define what x stands for, make an equation from the words, then solve it.`,[`2(2x + ${b}) = ${4*x+2*b}`,`4x + ${2*b} = ${4*x+2*b}`,`x = ${x}`]]];};
link(['a-notation','a-subst','a-collect','a-formula-subst','a-formula-derive','a-subject-simple','a-subject-hard','a-identity','a-proof','a-ineq-notation','a-ineq-solve','a-ineq-int','a-eq-brackets','a-eq-form'],'l-alg-full','working with algebra',g0,alg);
keep(['a-notation','a-subst','a-collect','a-formula-subst','a-formula-derive','a-subject-simple','a-subject-hard','a-identity','a-proof','a-ineq-notation','a-ineq-solve','a-ineq-int','a-eq-brackets','a-eq-form']);
})();
