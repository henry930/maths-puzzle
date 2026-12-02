/* ---------- full worked lessons: written arithmetic, times tables, number bonds, vocabulary ---------- */
(function(){
const H=LH,G=LG;
const keep=pts=>pts.forEach(pt=>{const k=(KPL[pt]||[]).filter(id=>id.includes('-full'));if(k.length)KPL[pt]=k;});
const link=(arr,id,nm,steps)=>arr.forEach((pt,i)=>LES(pt,id+(i?(i+1):''),nm,()=>({}),steps));

/* ===== written arithmetic (Quick Sums) ===== */
const qsS=()=>{
 let a=R(2,6)*10+R(1,4),b=R(1,4)*10+R(1,5);
 let c=R(2,6)*10+R(5,9),d=R(1,3)*10+R(5,9);
 const m=R(2,9),n=R(12,49);
 const q=R(12,40),dv=R(3,8),rem=R(1,dv-1),dd=q*dv+rem;
 const x=R(3,8),y=R(6,9);
 return[
 [`Add with no carry: line up the digits (ones under ones, tens under tens) and add each column. ${a} + ${b}: ones ${a%10} + ${b%10} = ${a%10+b%10}, tens ${Math.floor(a/10)} + ${Math.floor(b/10)} = ${Math.floor(a/10)+Math.floor(b/10)}. Answer ${G(a+b)}.`,[`${a}`,`+ ${b}`,`= ${a+b}`],`ones with ones, tens with tens`],
 [`Add with a carry: ${c} + ${d}. Ones: ${c%10} + ${d%10} = ${c%10+d%10}. Write ${(c%10+d%10)%10} and CARRY 1 to the tens. Tens: ${Math.floor(c/10)} + ${Math.floor(d/10)} + 1 = ${Math.floor(c/10)+Math.floor(d/10)+1}. Answer ${G(c+d)}.`,[`${c} + ${d}`,`ones: ${c%10+d%10}, carry 1`,`= ${c+d}`],`10 in a column: carry 1`],
 [`Subtract with no borrow: ${a+b} − ${b}. Ones: ${(a+b)%10} − ${b%10} = ${(a+b)%10-b%10}. Tens: ${Math.floor((a+b)/10)} − ${Math.floor(b/10)} = ${Math.floor((a+b)/10)-Math.floor(b/10)}. Answer ${G(a)}.`,[`${a+b}`,`− ${b}`,`= ${a}`],`take away each column`],
 [`Subtract with a borrow: ${c+d>c?c+d:c} − ${d}. When the top digit is smaller, BORROW 10 from the next column. ${c+d} − ${d}: ones ${(c+d)%10} − ${d%10}${(c+d)%10<d%10?' needs a borrow: '+((c+d)%10+10)+' − '+d%10+' = '+((c+d)%10+10-d%10):' = '+((c+d)%10-d%10)}. Check by adding back: ${c} + ${d} = ${c+d} ✓.`,[`${c+d} − ${d}`,`borrow 10 if needed`,`= ${c}`],`borrow, then check by adding`],
 [`Multiply by a 1-digit number: ${n} × ${m}. Ones: ${n%10} × ${m} = ${n%10*m}. Tens: ${Math.floor(n/10)}0 × ${m} = ${Math.floor(n/10)*10*m}. Add: ${n%10*m} + ${Math.floor(n/10)*10*m} = ${G(n*m)}. Carry the extra tens as you go.`,[`${n%10} × ${m} = ${n%10*m}`,`${Math.floor(n/10)*10} × ${m} = ${Math.floor(n/10)*10*m}`,`${n*m}`],`split into tens and ones`],
 [`Multiply by a 2-digit number with partial products: ${n} × ${x*10+y}. First ${n} × ${y} = ${n*y}. Then ${n} × ${x*10} = ${n*x*10} (× ${x}, then add a 0). Add: ${n*y} + ${n*x*10} = ${G(n*(x*10+y))}.`,[`${n} × ${y} = ${n*y}`,`${n} × ${x*10} = ${n*x*10}`,`${n*(x*10+y)}`],`ones row, tens row (add a 0)`],
 [`Short division: ${dd - rem} ÷ ${dv}. Work digit by digit from the left, carrying remainders. ${dd-rem} ÷ ${dv} = ${G(q)}. Check: ${q} × ${dv} = ${dd-rem} ✓.`,[`${dd-rem} ÷ ${dv}`,`= ${q}`,`check: ${q} × ${dv}`],`left to right, carry the remainder`],
 [`Division with a remainder: ${dd} ÷ ${dv}. ${dv} × ${q} = ${dv*q}, and ${dd} − ${dv*q} = ${rem}. So ${dd} ÷ ${dv} = ${G(q+' remainder '+rem)}. The remainder is always smaller than what you divide by.`,[`${dv} × ${q} = ${dv*q}`,`${dd} − ${dv*q} = ${rem}`,`${q} r ${rem}`],`remainder < divisor`],
 [`Missing digits: use the INVERSE. ?${a%10} + ${b} = ${a+b}: the missing digit comes from ${a+b} − ${b} = ${a}. For columns, work from the ones: what must go in the box to make the ones digit right? Then deal with any carry in the next column.`,[`work from the ones column`,`use the inverse operation`,`remember the carry`],`inverse operation and carries`],
 [`Check your answer by estimating: ${n*m} for ${n} × ${m}: round ${n} to ${Math.round(n/10)*10}, so about ${Math.round(n/10)*10*m}. If your exact answer is close to the estimate, it is probably right. Also check subtraction by adding back and division by multiplying.`,[`estimate first`,`inverse to check`],`estimate, then check`]];};
link(['n-add-sub','n-mul-div'],'l-qs-full','written arithmetic',qsS);

/* ===== times table tricks ===== */
const ttS=()=>{
 const n=R(3,9);const e=R(2,8)
 return[
 [`1 times anything is ITSELF: 1 × ${n} = ${G(n)}. The 1× table has nothing to learn: 1, 2, 3, 4, 5...`,[`1 × ${n} = ${n}`],`itself`],
 [`2× table: just DOUBLE. 2 × ${n} = ${G(2*n)}. The units digits go 2, 4, 6, 8, 0 and repeat.`,[`2 × ${n} = ${2*n}`,`units: 2, 4, 6, 8, 0`],`doubles`],
 [`4× table: double, then double again. 4 × ${n} = 2 × ${2*n} = ${G(4*n)}. It is every second answer of the 2× table.`,[`${n} → ${2*n} → ${4*n}`],`double twice`],
 [`6× table: it is every third answer of the 2× table. 6 × ${n} = 2 × 3 × ${n} = 2 × ${3*n} = ${G(6*n)}. Or 5× plus one more: 5 × ${n} + ${n} = ${5*n} + ${n} = ${6*n}.`,[`6 × ${n} = 5 × ${n} + ${n}`,`= ${6*n}`],`5× plus one more`],
 [`8× table: double three times. 8 × ${n}: ${n} → ${2*n} → ${4*n} → ${G(8*n)}. Or 10× minus 2×: 10 × ${n} − 2 × ${n} = ${10*n} − ${2*n} = ${8*n}.`,[`${n} → ${2*n} → ${4*n} → ${8*n}`,`or ${10*n} − ${2*n}`],`double, double, double`],
 [`5× table: the units digit is 5 or 0. Halve then × 10: 5 × ${2*e} = 10 × ${e} = ${G(10*e)}. For odd numbers, halve the one below: 5 × ${2*e+1} = ${5*(2*e)} + 5 = ${5*(2*e+1)}.`,[`5 × ${2*e} = ${5*2*e}`,`5 × ${2*e+1} = ${5*(2*e+1)}`],`half of 10×`],
 [`3× table: double then add one more. 3 × ${n} = 2 × ${n} + ${n} = ${2*n} + ${n} = ${G(3*n)}. The digits of every answer in the 3× table add up to 3, 6 or 9: 3×${n} = ${3*n}, ${String(3*n).split('').join(' + ')} = ${String(3*n).split('').reduce((s,v)=>s+ +v,0)}.`,[`3 × ${n} = ${2*n} + ${n}`,`= ${3*n}`],`double plus one more`],
 [`9× table: tens go up, units go DOWN. 9 × ${n} = ${(n-1)*10+(10-n)}: the tens digit is ${n} − 1 = ${n-1} and the units digit is 10 − ${n} = ${10-n}. The digits always add to 9. Or: 10 × ${n} − ${n} = ${10*n} − ${n} = ${9*n}.`,[`tens: ${n} − 1 = ${n-1}`,`units: 10 − ${n} = ${10-n}`,`9 × ${n} = ${9*n}`],`tens up, units down`],
 [`7× table: flip the table. 7 × ${n} is the same as ${n} × 7, and if you know the other tables you already know most of it: 7 × 2, 7 × 3, 7 × 4... are from 2×, 3×, 4×. The only new ones are 7 × 7 = 49 and 7 × 8 = 56 (and 7 × 9 = 63).`,[`7 × ${n} = ${n} × 7 = ${7*n}`,`new: 7×7 = 49, 7×8 = 56`],`flip it: 7 × 4 = 4 × 7`]];};
link(['n-tables'],'l-tt-full','times table tricks',ttS);

/* ===== number bonds and targets (Number Match) ===== */
const nbS=()=>{
 const a=R(1,9),b=R(3,9),t=pick([12,15,20,25]),u=R(2,t-3);
 return[
 [`Pairs of 10: two numbers that add to 10. ${a} + ${10-a} = ${G(10)}. All the pairs: 1+9, 2+8, 3+7, 4+6, 5+5. Learn them so well you do not have to think.`,[`${a} + ${10-a} = 10`,`1+9, 2+8, 3+7, 4+6, 5+5`],`pairs of 10`],
 [`Pairs of 20: two numbers that add to 20. Use the pairs of 10: ${a} + ${10-a} = 10, so ${a+10} + ${10-a} = ${G(20)}. The units digits make 10, the tens add up to the rest.`,[`${a+10} + ${10-a} = 20`,`units make 10`],`units digits make 10`],
 [`Pairs of 100: two numbers that add to 100. ${b*10} + ${100-b*10} = ${G(100)}. The tens digits add to 9 and the units digits add to 10 (e.g. 36 + 64 = 100: 3+6 = 9, 6+4 = 10).`,[`${b*10} + ${100-b*10} = 100`,`tens → 9, units → 10`],`tens make 9, units make 10`],
 [`Hit a target: to make ${t} from ${u}, you need ${t} − ${u} = ${G(t-u)}. So the pair is ${u} and ${t-u}. Subtract one number from the target to find its partner.`,[`target ${t}`,`${t} − ${u} = ${t-u}`,`pair: ${u} and ${t-u}`],`target − one number`],
 [`More than two numbers: when the target is bigger, look for a pair first, then add the last. ${u} + ${t-u} = ${t}. Try the biggest numbers first, then make up the rest with smaller ones. Check by adding everything up.`,[`${u} + ${t-u} = ${t}`,`biggest first`,`check the total`],`pairs first, then the rest`]];};
link(['n-bonds'],'l-nb-full','number bonds and targets',nbS);

/* ===== maths vocabulary (Maths Word Bank) ===== */
const gl=(strand,items)=>[`${strand}: ${items.map(x=>x[0]+' = '+x[1]).join('. ')}.`,items.slice(0,4).map(x=>x[0]+': '+x[1]),`key ${strand.toLowerCase()} words`];
const glS=()=>[
 gl('Number words',[['integer','a whole number, positive, negative or zero'],['factor','a number that divides exactly into another'],['multiple','a number in the times table of another'],['prime','a number with exactly two factors'],['square number','a number times itself'],['root','undoes a power'],['reciprocal','1 divided by the number'],['estimate','an approximate answer by rounding']]),
 gl('Algebra words',[['expression','letters and numbers, no equals sign'],['equation','two expressions joined by ='],['term','one part of an expression'],['coefficient','the number multiplying a letter'],['expand','multiply out brackets'],['factorise','put brackets back in'],['formula','a rule linking letters'],['inequality','uses <, >, ≤ or ≥']]),
 gl('Ratio words',[['ratio','compares quantities, a : b'],['proportion','a part compared with the whole, or equal ratios'],['direct proportion','both increase at the same rate'],['inverse proportion','one increases as the other decreases'],['scale factor','the multiplier for enlarging'],['rate','one quantity per unit of another'],['speed','distance divided by time'],['density','mass divided by volume']]),
 gl('Geometry words',[['perimeter','distance round the outside'],['area','the space inside a 2D shape'],['volume','the space inside a 3D shape'],['parallel','never meet, same direction'],['perpendicular','at 90° to each other'],['congruent','same shape and size'],['similar','same shape, different size'],['radius','from the centre to the circle']]),
 gl('Probability words',[['outcome','one possible result'],['event','one or more outcomes'],['sample space','all possible outcomes'],['mutually exclusive','cannot happen together'],['independent','one does not affect the other'],['relative frequency','number of times ÷ number of trials'],['expected number','probability × number of trials'],['complement','the event does not happen']]),
 gl('Statistics words',[['mean','total ÷ number of values'],['median','the middle value when ordered'],['mode','the most common value'],['range','largest − smallest'],['frequency','how many times it occurs'],['correlation','how two variables are related'],['quartile','splits ordered data into four parts'],['population','the whole group being studied']])];
link(['x-vocab'],'l-gl-full','maths words',glS);delete KPL['x-vocab'];
keep(['n-add-sub','n-mul-div','n-tables','n-bonds']);
})();
