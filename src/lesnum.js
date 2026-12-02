/* ---------- full worked lessons: number (decimals, negatives, factors, rounding and bounds, standard form, surds) ---------- */
(function(){
const H=LH,G=LG,F=LF;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);return b?gcd(b,a%b):a;};
const sup=(v,e)=>v+'<sup>'+e+'</sup>';
const mn=n=>n<0?'−'+(-n):''+n;
const dp=(v,k)=>(Math.round(v*Math.pow(10,k))/Math.pow(10,k)).toFixed(k);
const clean=v=>String(Math.round(v*1e6)/1e6);
const link=(arr,id,nm,steps)=>arr.forEach((pt,i)=>LES(pt,id+(i?(i+1):''),nm,()=>({}),steps));
const keep=pts=>pts.forEach(pt=>{const k=(KPL[pt]||[]).filter(id=>id.includes('-full'));if(k.length)KPL[pt]=k;});
const primes=[2,3,5,7,11,13];
const pf=n=>{const o=[];let m=n;for(const p of primes){while(m%p===0){o.push(p);m/=p;}}if(m>1)o.push(m);return o;};
const pfs=n=>{const f=pf(n),c={};f.forEach(p=>c[p]=(c[p]||0)+1);return Object.keys(c).map(p=>c[p]>1?sup(p,c[p]):p).join(' × ');};

/* ===== 1. place value and decimals ===== */
const decS=()=>{
 const a=R(1,9),b=R(0,9),c=R(1,9),d=R(1,9);
 const num=`${a}${b}${c}.${d}`;
 const x=R(11,99)/10,y=R(11,99)/100;
 const p=R(2,9),q=R(2,9);
 const dv=pick([2,3,4,5,6]),k=R(2,9);
 const ordA=[0.5,0.45,0.405,0.054].sort(()=>Math.random()-.5);
 return[
 [`Place value: each column is worth 10 times the one to its right. In ${num}: ${a} is ${a*100} (hundreds), ${b} is ${b*10} (tens), ${c} is ${c} (ones), and after the decimal point ${d} is ${d}/10 (tenths). The decimal point sits between the ones and the tenths.`,[`${num}`,`${a} hundreds  ${b} tens  ${c} ones`,`${d} tenths`],`each column is ×10 the next`],
 [`Ordering decimals: line the digits up and compare from the LEFT, adding zeros so every number has the same length. 0.5, 0.45, 0.405, 0.054 become 0.500, 0.450, 0.405, 0.054. Smallest to largest: ${G('0.054, 0.405, 0.45, 0.5')}. A longer decimal is not bigger.`,[`0.500  0.450  0.405  0.054`,`0.054 < 0.405 < 0.45 < 0.5`],`pad with zeros`],
 [`Adding and subtracting: LINE UP the decimal points, fill the gaps with zeros, then add or subtract as normal. ${x.toFixed(1)} + ${y.toFixed(2)}: ${x.toFixed(2)} + ${y.toFixed(2)} = ${G((x+y).toFixed(2))}. Keep the decimal point in the same place in the answer.`,[`${x.toFixed(2)}`,`+ ${y.toFixed(2)}`,`= ${(x+y).toFixed(2)}`],`line up the points`],
 [`Multiplying decimals: ignore the decimal points, multiply the whole numbers, then put the point back. 0.${p} × 0.0${q}: ${p} × ${q} = ${p*q}. There are 1 + 2 = 3 decimal places altogether, so the answer has 3 decimal places: ${G((p*q/1000).toFixed(3))}.`,[`${p} × ${q} = ${p*q}`,`1 + 2 = 3 decimal places`,`0.${p} × 0.0${q} = ${(p*q/1000).toFixed(3)}`],`count the decimal places`],
 [`Dividing by a decimal: make the divisor a whole number by multiplying BOTH numbers by 10 (or 100). ${(dv*k/10).toFixed(1)} ÷ 0.${dv}: × 10 both → ${dv*k} ÷ ${dv} = ${G(k)}. Multiply both by the same number so the answer does not change.`,[`${(dv*k/10).toFixed(1)} ÷ 0.${dv}`,`× 10: ${dv*k} ÷ ${dv}`,`= ${k}`],`multiply both by 10`]];};
link(['n-place-int','n-place-dec','n-dec-addsub','n-dec-mul','n-dec-div'],'l-nd-full','decimals and place value',decS);
keep(['n-place-int','n-place-dec','n-dec-addsub','n-dec-mul','n-dec-div']);

/* ===== 2. negatives, BIDMAS, inverses, reciprocals ===== */
const negS=()=>{
 const a=R(2,9),b=R(2,9),c=R(2,6),d=R(2,6),e=R(2,5);
 const num=R(2,9),sq=R(2,5);
 return[
 [`Ordering negatives: on a number line, further LEFT is smaller. −${a+b} < −${a} < 0 < ${a}. A bigger-looking negative is actually smaller: −9 is less than −2. For temperatures −${a+b}°C is colder than −${a}°C.`,[`−${a+b} < −${a} < 0 < ${a}`],`left is smaller`],
 [`Adding and subtracting. Subtracting a negative = ADDING: ${a} − (−${b}) = ${a} + ${b} = ${G(a+b)}. Adding a negative = subtracting: ${a} + (−${b}) = ${a} − ${b} = ${a-b}. −${a} − ${b} = −${a+b} (keep going down). Think of two signs next to each other: − − becomes +.`,[`${a} − (−${b}) = ${a+b}`,`${a} + (−${b}) = ${a-b}`,`−${a} − ${b} = −${a+b}`],`− − becomes +`],
 [`Multiplying and dividing: SAME signs give POSITIVE, DIFFERENT signs give NEGATIVE. (−${a}) × (−${b}) = ${G(a*b)}. (−${a}) × ${b} = −${a*b}. (−${a*b}) ÷ ${b} = −${a}. Do the sign first, then the numbers.`,[`(−${a}) × (−${b}) = ${a*b}`,`(−${a}) × ${b} = −${a*b}`,`(−${a*b}) ÷ (−${b}) = ${a}`],`same signs +, different signs −`],
 [`BIDMAS: Brackets, Indices, Division and Multiplication (left to right), Addition and Subtraction (left to right). ${c} + ${d} × ${e}² = ${c} + ${d} × ${e*e} = ${c} + ${d*e*e} = ${G(c+d*e*e)}. The power first, then ×, then +. Add and subtract left to right, so ${a+b} − ${b} + ${c} = ${a+c}.`,[`${c} + ${d} × ${e}²`,`= ${c} + ${d} × ${e*e}`,`= ${c+d*e*e}`],`indices, then × ÷, then + −`],
 [`Inverse operations undo each other: + and −, × and ÷, squaring and square root. Use them to check: ${a} × ${b} = ${a*b}, so ${a*b} ÷ ${b} = ${a}. To find a missing number: ? × ${b} = ${a*b}, divide ${a*b} by ${b} to get ${G(a)}.`,[`${a} × ${b} = ${a*b}`,`${a*b} ÷ ${b} = ${a}`,`? × ${b} = ${a*b} → ? = ${a}`],`undo it`],
 [`Reciprocals: the reciprocal of a number is 1 ÷ it, or "flip the fraction". The reciprocal of ${num} is ${F(1,num)}. Of ${F(c,d)} it is ${F(d,c)}. A number times its reciprocal is 1. Zero has no reciprocal.`,[`${num} → 1/${num}`,`${c}/${d} → ${d}/${c}`,`number × reciprocal = 1`],`flip it`],
 [`Squares, cubes and roots. ${sq}² = ${sq*sq} and √${sq*sq} = ${G(sq)}. ${sq}³ = ${sq*sq*sq} and ∛${sq*sq*sq} = ${G(sq)}. Learn the squares to 15² and the cubes 1, 8, 27, 64, 125. A square root has two solutions if you are solving x² = ${sq*sq}: ±${sq}.`,[`${sq}² = ${sq*sq}`,`√${sq*sq} = ${sq}`,`${sq}³ = ${sq*sq*sq}`]]];};
link(['n-neg-order','n-neg-addsub','n-neg-muldiv','n-bidmas','n-inverse','n-recip','n-squares','n-cubes'],'l-nn-full','negatives, BIDMAS and roots',negS);
keep(['n-neg-order','n-neg-addsub','n-neg-muldiv','n-bidmas','n-inverse','n-recip','n-squares','n-cubes']);

/* ===== 3. factors, multiples, primes, HCF, LCM ===== */
const facS=()=>{
 const a=pick([12,18,20,24,30,36,42,45,48,60]);
 let b=pick([8,9,10,12,14,15,16,18,20,24,28,30]);while(b===a)b=pick([8,9,10,12,14,15,16,18,20,24,28,30]);
 const g=gcd(a,b),l=a*b/g;
 const facs=n=>{const o=[];for(let i=1;i<=n;i++)if(n%i===0)o.push(i);return o;};
 const fa=facs(a),pr=pick([7,11,13,17,19,23]),dn=R(3,9)*pick([3,6,9]);
 const m=R(3,9),t1=pick([6,8,10,12]),t2=pick([9,15,18,20]);
 const common=facs(g);
 return[
 [`Multiples of ${m}: ${m}, ${m*2}, ${m*3}, ${m*4}, … (the ${m} times table). A number is a multiple of ${m} if you can divide it by ${m} exactly. Factors go the other way: they divide INTO a number.`,[`multiples of ${m}: ${[1,2,3,4,5].map(i=>m*i).join(', ')}`,`factors divide in`],`times table`],
 [`Divisibility tests. 2: ends in 0, 2, 4, 6, 8. 3: digit sum divisible by 3 (${dn}: ${String(dn).split('').join('+')} = ${String(dn).split('').reduce((s,c)=>s+ +c,0)}). 5: ends in 0 or 5. 9: digit sum divisible by 9. 10: ends in 0. These save you dividing.`,[`3: digit sum in 3 times table`,`9: digit sum in 9 times table`]],
 [`Listing factors: test 1, 2, 3, … in pairs. Factors of ${a}: ${fa.slice(0,Math.ceil(fa.length/2)).map(v=>v+'×'+a/v).join(', ')}. So the factors are ${G(fa.join(', '))}. Stop when the pairs meet in the middle.`,[`${a} = ${fa.slice(0,Math.ceil(fa.length/2)).map(v=>v+'×'+a/v).join(' = ')}`,`factors: ${fa.join(', ')}`],`factor pairs`],
 [`Prime numbers have exactly two factors: 1 and themselves. 2, 3, 5, 7, 11, 13, … 1 is not prime. ${pr} is prime because nothing except 1 and ${pr} divides it. 2 is the only even prime. ${pr+1} is not prime (it is even).`,[`primes: 2, 3, 5, 7, 11, 13, 17`,`${pr} is prime`],`two factors only`],
 [`Prime factors (factor tree): keep splitting into primes. ${a} = ${pf(a).join(' × ')} = ${G(pfs(a))}. Divide by the smallest prime that works, over and over, until you reach 1. Write repeated primes with powers.`,[`${a} ÷ ${pf(a)[0]} ...`,`${a} = ${pfs(a)}`],`split until all primes`],
 [`HCF (highest common factor): the biggest number that divides both. ${a} and ${b}: common factors ${common.join(', ')}, so HCF = ${G(g)}. Or from primes: ${pfs(a)} and ${pfs(b)}: multiply the primes they SHARE.`,[`${a}: ${pfs(a)}`,`${b}: ${pfs(b)}`,`HCF = ${g}`],`biggest shared factor`],
 [`LCM (lowest common multiple): the smallest number both go into. ${a} and ${b}: LCM = ${a} × ${b} ÷ HCF = ${a*b} ÷ ${g} = ${G(l)}. Or list multiples of each until you find the first match.`,[`${a} × ${b} ÷ ${g}`,`LCM = ${l}`],`first shared multiple`],
 [`Venn diagram method: write each number's prime factors; common ones go in the MIDDLE. HCF = multiply the middle. LCM = multiply EVERYTHING in the diagram. For ${a} and ${b}: HCF ${g}, LCM ${l}.`,[`${a}: ${pfs(a)}`,`${b}: ${pfs(b)}`,`middle → HCF ${g}; all → LCM ${l}`]],
 [`Problems. Two buses leave together; one every ${t1} minutes, the other every ${t2}. They next leave together after LCM(${t1}, ${t2}) = ${G(t1*t2/gcd(t1,t2))} minutes. "Together again later" means LCM. "Split into equal groups / biggest possible" means HCF.`,[`LCM of ${t1} and ${t2} = ${t1*t2/gcd(t1,t2)}`,`"again" → LCM, "biggest" → HCF`],`LCM = again, HCF = biggest`]];};
link(['n-multiples','n-divisibility','n-factors','n-primes','n-factor-pairs','n-prime-factors','n-hcf','n-lcm','n-hcf-lcm-venn','n-hcf-lcm-problems'],'l-nf-full','factors, multiples and primes',facS);
keep(['n-multiples','n-divisibility','n-factors','n-primes','n-factor-pairs','n-prime-factors','n-hcf','n-lcm','n-hcf-lcm-venn','n-hcf-lcm-problems']);

/* ===== 4. rounding, estimating, error intervals and bounds ===== */
const rndS=()=>{
 const w=R(1,9),t=R(1,9),h=R(1,9),u=R(1,9);
 const v=(w*1000+t*100+h*10+u)/1000;       // like 3.428
 const val=Number(`${w}.${t}${h}${u}`);
 const dp2=Math.round(val*100)/100;
 const sf2=Number(val.toPrecision(2));
 const a=R(31,98),b=R(21,79),c=R(11,49);
 const e1=Math.round(a/10)*10,e2=Math.round(b/10)*10;
 const L=R(8,20),Wd=R(5,12);
 const tr=Math.floor(val*10)/10;
 const v1=R(31,79)/10;
 const mass=R(4,9)*10;
 return[
 [`Decimal places: count digits after the decimal point. Round ${val} to 2 d.p.: look at the 3rd decimal digit (${u}). If it is 5 or more round UP, otherwise leave it. ${val} → ${G(dp2.toFixed(2))}. Always give the right number of decimal places, even a trailing 0.`,[`${val}`,`3rd decimal digit = ${u}`,`${dp2.toFixed(2)}`],`look at the next digit`],
 [`Significant figures: the first non-zero digit is the 1st s.f. Round ${val} to 2 s.f.: the digits are ${String(val).replace('.','').split('').join(', ')}; the 2nd s.f. is ${t}, look at the next digit (${h}). Answer ${G(sf2)}. For 0.00${t}${h}${u}, the first s.f. is ${t} (leading zeros do not count).`,[`${val} to 2 s.f.`,`= ${sf2}`],`first non-zero digit`],
 [`Estimating: round each number to 1 s.f. then calculate. (${a} × ${b}) ÷ ${c}: ${e1} × ${e2} ÷ ${Math.round(c/10)*10} = ${G(e1*e2/(Math.round(c/10)*10))}. Show the rounded numbers: that is what earns the marks. Rounding up makes the answer bigger, down makes it smaller.`,[`${a} → ${e1}`,`${b} → ${e2}`,`${c} → ${Math.round(c/10)*10}`,`${e1} × ${e2} ÷ ${Math.round(c/10)*10} = ${e1*e2/(Math.round(c/10)*10)}`],`round to 1 s.f.`],
 [`Truncation: just CHOP OFF the digits, no rounding up. ${val} truncated to 1 d.p. is ${G(tr.toFixed(1))} (compare rounding: ${val.toFixed(1)}). Truncation never rounds up, so the result is never larger than the original.`,[`${val} truncated to 1 d.p.`,`= ${tr.toFixed(1)}`],`chop, do not round`],
 [`Error intervals: ${v1} is rounded to 1 d.p. The actual value is within HALF a unit of the last digit: ${(v1-0.05).toFixed(2)} ≤ x < ${(v1+0.05).toFixed(2)}. The lower bound is included (≤), the upper bound is NOT (<). Half of 0.1 is 0.05. Nearest 10: half of 10 is 5.`,[`${v1} (1 d.p.)`,`${(v1-0.05).toFixed(2)} ≤ x < ${(v1+0.05).toFixed(2)}`],`± half the unit`],
 [`Upper and lower bounds. A length is ${L} cm to the nearest cm. Lower bound ${G(L-0.5)}, upper bound ${G(L+0.5)}: ${L-0.5} ≤ L < ${L+0.5}. A mass of ${mass} kg to the nearest 10 kg lies between ${mass-5} and ${mass+5}.`,[`${L} cm (nearest cm)`,`${L-0.5} ≤ L < ${L+0.5}`]],
 [`Calculating with bounds. Rectangle ${L} cm by ${Wd} cm (both nearest cm). Maximum area uses both UPPER bounds: ${L+0.5} × ${Wd+0.5} = ${G(((L+0.5)*(Wd+0.5)).toFixed(2))}. Minimum uses both LOWER: ${L-0.5} × ${Wd-0.5} = ${((L-0.5)*(Wd-0.5)).toFixed(2)}. For a − b, max = upper a − lower b. For a ÷ b, max = upper a ÷ lower b.`,[`max: ${L+0.5} × ${Wd+0.5} = ${((L+0.5)*(Wd+0.5)).toFixed(2)}`,`min: ${L-0.5} × ${Wd-0.5} = ${((L-0.5)*(Wd-0.5)).toFixed(2)}`],`to make it big or small, pick bounds that push it that way`]];};
link(['n-round-dp','n-round-sf','n-estimate','n-trunc','n-err-int','n-bounds','n-bounds-calc'],'l-nr-full','rounding, estimating and bounds',rndS);
keep(['n-round-dp','n-round-sf','n-estimate','n-trunc','n-err-int','n-bounds','n-bounds-calc']);

/* ===== 5. standard form ===== */
const stdS=()=>{
 const a10=R(11,89),a=a10/10,m=R(3,9),n=R(3,8);
 const b=R(2,4);
 const big=Math.round(a10*Math.pow(10,m-1)),sm=a10/ Math.pow(10,n+1);
 const sciS=(v,e)=>`${clean(v)} × 10<sup>${e}</sup>`;
 let pr=a*b,pe=m+2;if(pr>=10){pr=pr/10;pe+=1;}
 const dv=a10*5,q=Math.round(dv/ (b+1))/10;
 const a2=R(11,49)/10,a3=R(11,49)/10;let sm1=a2+a3,se=m;if(sm1>=10){sm1/=10;se++;}
 return[
 [`Standard form is A × 10<sup>n</sup> where A is between 1 and 10 (1 ≤ A < 10) and n is a whole number. 3.6 × 10<sup>5</sup> is standard form. 36 × 10<sup>4</sup> and 0.36 × 10<sup>6</sup> are NOT (A is not between 1 and 10).`,[`3.6 × 10⁵ ✓`,`36 × 10⁴ ✗`,`0.36 × 10⁶ ✗`],`1 ≤ A < 10`],
 [`Large numbers: move the decimal point until the number is between 1 and 10, and count the moves: that is the power. ${big.toLocaleString('en-GB').replace(/,/g,'')} → ${G(sciS(a,m+0))}. Positive power for big numbers.`,[`${big}`,`point moves ${m} places left`,`${sciS(a10/10,m)}`],`count the moves`],
 [`Small numbers: the power is NEGATIVE. ${sm.toFixed(n+(a10%10?1:0))} → move the point right until 1 ≤ A < 10: ${G(sciS(a,-n))}. Count how many places you moved: that is the negative power.`,[`${sm.toFixed(n+(a10%10?1:0))}`,`point moves ${n} places right`,`${sciS(a,-n)}`],`small = negative power`],
 [`Back to ordinary: ${sciS(a,m)} means move the decimal point ${m} places RIGHT: ${G(String(Math.round(a10*Math.pow(10,m-1))))}. And ${sciS(a,-n)}: move it ${n} places LEFT, filling with zeros.`,[`${sciS(a,m)} = ${Math.round(a10*Math.pow(10,m-1))}`,`${sciS(a,-n)} = ${sm.toFixed(n+(a10%10?1:0))}`]],
 [`Multiplying: multiply the numbers, ADD the powers. (${sciS(a,m)}) × (${b} × 10<sup>2</sup>) = ${a} × ${b} × 10<sup>${m}+2</sup> = ${clean(a*b)} × 10<sup>${m+2}</sup>${pr!==a*b?' = '+G(sciS(pr,pe))+' (put A back between 1 and 10)':''}.`,[`${a} × ${b} = ${clean(a*b)}`,`${m} + 2 = ${m+2}`,`${sciS(pr,pe)}`],`× numbers, + powers`],
 [`Dividing: divide the numbers, SUBTRACT the powers. (${b*a10/10 > 0 ? clean(b*a*5) : ''} × 10<sup>${m+4}</sup>) ÷ (${b} × 10<sup>2</sup>) = ${clean(a*5)} × 10<sup>${m+2}</sup>. Again adjust if A is not between 1 and 10.`,[`${clean(b*a*5)} ÷ ${b} = ${clean(a*5)}`,`${m+4} − 2 = ${m+2}`],`÷ numbers, − powers`],
 [`Adding and subtracting: the powers must be the SAME first. (${sciS(a2,m)}) + (${sciS(a3,m)}) = ${clean(a2+a3)} × 10<sup>${m}</sup>${sm1!==a2+a3?' = '+G(sciS(sm1,se)):''}. If the powers differ, rewrite one so they match, then add the numbers.`,[`${a2} + ${a3} = ${clean(a2+a3)}`,`${sciS(sm1,se)}`],`same power first`],
 [`Comparing: compare the POWERS first, then the numbers. ${sciS(a,m)} vs ${sciS(a2,m-1)}: the first has the bigger power, so it is bigger. Same power: compare A. For negative powers, −3 is bigger than −5.`,[`10<sup>${m}</sup> > 10<sup>${m-1}</sup>`,`so ${sciS(a,m)} is bigger`]]];};
link(['n-std-big','n-std-small','n-std-calc'],'l-ns-full','standard form',stdS);
keep(['n-std-big','n-std-small','n-std-calc']);

/* ===== 6. surds and exact answers ===== */
const surS=()=>{
 const k=R(2,6),m=pick([2,3,5,6,7]),k2=R(2,4),q=R(2,5),r2=R(2,4);
 const s2=pick([2,3,5]);const bb=R(1,4),cc=R(1,5);
 return[
 [`A surd is a root that is not a whole number (an irrational number): √2, √3, √5. √9 = 3 is NOT a surd. Surds are left exact (√2) rather than rounded (1.414…), because the exact value never ends or repeats.`,[`√2, √3, √7 are surds`,`√9 = 3 is not`],`exact, not rounded`],
 [`Simplifying: find the biggest SQUARE number that divides the number. √${k*k*m} = √(${k*k} × ${m}) = √${k*k} × √${m} = ${G(k+'√'+m)}. Always look for the biggest square (4, 9, 16, 25, 36 …).`,[`√${k*k*m}`,`= √${k*k} × √${m}`,`= ${k}√${m}`],`take out the biggest square`],
 [`Adding and subtracting: only LIKE surds combine. ${q}√${m} + ${r2}√${m} = ${G((q+r2)+'√'+m)}. √${m*4} + √${m}: simplify first, ${2}√${m} + √${m} = ${3}√${m}. √2 + √3 cannot be added.`,[`${q}√${m} + ${r2}√${m} = ${q+r2}√${m}`,`√${m*4} = 2√${m}`],`simplify first, then match`],
 [`Multiplying: √a × √b = √(ab). √${m} × √${m} = ${G(m)}. ${q}√${m} × ${r2}√${m} = ${q*r2*m}. Brackets: (${bb} + √${m})(${bb} − √${m}) = ${bb}² − ${m} = ${bb*bb-m}. Expand as normal, then √${m}×√${m} = ${m}.`,[`√${m} × √${m} = ${m}`,`(${bb}+√${m})(${bb}−√${m}) = ${bb*bb-m}`],`√a × √a = a`],
 [`Rationalising the denominator: get rid of the root on the bottom by multiplying top and bottom by it. ${q}/√${m} = ${q}√${m}/(√${m}×√${m}) = ${G(q+'√'+m+'/'+m)}. For 1/(${bb} + √${m}) multiply top and bottom by (${bb} − √${m}).`,[`${q}/√${m}`,`= ${q}√${m} / ${m}`],`multiply top and bottom`],
 [`Answers in terms of π: leave π as a symbol. A circle radius ${k}: area = π × ${k}² = ${G(k*k+'π')}, circumference = 2 × π × ${k} = ${2*k}π. Using π exactly gives an exact answer; only use 3.14 when told to round.`,[`area = π × ${k}² = ${k*k}π`,`circumference = ${2*k}π`],`keep π as a symbol`]];};
link(['n-surd-simplify','n-surd-calc','n-surd-rat','n-exact-pi'],'l-nsu-full','surds and exact answers',surS);
keep(['n-surd-simplify','n-surd-calc','n-surd-rat','n-exact-pi']);
})();
