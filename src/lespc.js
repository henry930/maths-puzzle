/* ---------- full worked lessons: percentages family ---------- */
(function(){
const H=LH,G=LG,F=LF;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const m2=x=>{const r=Math.round(x*100)/100;return String(r);};
const money=x=>'£'+(Math.round(x*100)/100).toFixed(Math.round(x*100)%100===0?0:2);

/* ===== 1. percentages of amounts and conversions ===== */
const pbGen=()=>{const N=pick([40,60,80,120,160,200,240,300,360,480]),p=pick([15,35,45,60,12,18,28,65,85]),a=R(2,9),b=R(10,20),sc=pick([25,30,40,50,60,80,120]),part=R(7,40);
 return{N,p,sc,part:R(5,sc-3),k:pick([4,5,8,10,20,25]),j:R(1,4)};};
const pbasic=({N,p,sc,part,k,j})=>{
 const ten=N/10,fv=N/20;
 const kk=Math.max(1,Math.min(j,k-1));
 const pct=Math.round(part/sc*1000)/10;
 return[
 [`"Percent" means OUT OF 100. 37% = 37 out of every 100 = ${F(37,100)} = 0.37. A grid of 100 squares with 37 shaded shows 37%.`,[`37% = ${F(37,100)}`,`37% = 0.37`],`% = out of 100`],
 [`Converting. Percentage → decimal: ÷ 100. Decimal → percentage: × 100. Fraction → percentage: write it out of 100, or divide the top by the bottom then × 100. ${F(kk,k)} = ${m2(kk/k)} = ${G(m2(kk/k*100)+'%')}.`,[`65% = 0.65`,`0.08 = 8%`,`${F(kk,k)} = ${m2(kk/k*100)}%`],`÷ 100 or × 100`],
 [`Easy ones first. 10% = ÷ 10. 50% = ÷ 2. 25% = ÷ 4. 1% = ÷ 100. So 10% of ${N} = ${G(ten)}, 50% of ${N} = ${N/2}, 25% of ${N} = ${N/4}.`,[`10% of ${N} = ${ten}`,`50% of ${N} = ${N/2}`,`1% of ${N} = ${m2(N/100)}`],`10% → ÷ 10`],
 [`Build up from 10%, 5% and 1%. ${p}% of ${N}: ${p>=10?`${Math.floor(p/10)*10}% = ${m2(ten*Math.floor(p/10))}`:''}${p%10>=5?`, 5% = ${m2(ten/2)}`:''}${p%5?`, ${p%5}% = ${m2(N/100*(p%5))}`:''}. Add them up: ${G(m2(N*p/100))}.`,[`${p}% of ${N}`,`= ${m2(N*p/100)}`],`split ${p}% into easy parts`],
 [`Any percentage: ÷ 100 to find 1%, then × the percentage. ${p}% of ${N} = ${N} ÷ 100 × ${p} = ${m2(N/100)} × ${p} = ${G(m2(N*p/100))}. With a calculator: ${N} × 0.${String(p).padStart(2,'0')}.`,[`${N} ÷ 100 = ${m2(N/100)}`,`× ${p} = ${m2(N*p/100)}`],`÷ 100 × %`],
 [`Express as a percentage: part ÷ whole × 100. A test: ${part} out of ${sc}. ${part} ÷ ${sc} = ${m2(part/sc)}, × 100 = ${G(pct+'%')}. Both numbers must be in the same units.`,[`${part} ÷ ${sc} × 100`,`= ${pct}%`],`part ÷ whole × 100`],
 [`Parts of a total. A pie chart has 360° in a full circle, so ${p}% is ${p} ÷ 100 × 360 = ${G(m2(p*3.6))}°. The percentages in a whole always add to 100%.`,[`${p}% of 360° = ${m2(p*3.6)}°`,`all parts add to 100%`]]];};
for(const[pt,id,nm]of[['n-pct-meaning','l-pcb-full','what percent means'],['n-pct-easy','l-pcb-full2','easy percentages'],['n-pct-any','l-pcb-full3','percentage of an amount'],['n-pct-convert','l-pcb-full4','fractions, decimals and percentages'],['n-pct-express','l-pcb-full5','one amount as a percentage']])LES(pt,id,nm,pbGen,pbasic);

/* ===== 2. increase, decrease, change ===== */
const pcGen=()=>{const N=pick([40,60,80,120,150,200,250,400,500]),p=pick([10,15,20,25,30,35,12.5,5,8]),c=R(20,90);return{N,p:Math.round(p),c,cost:pick([50,80,120,200,250]),sell:0,vat:pick([20,5]),dd:R(2,6)};};
const pchange=({N,p,c,cost,vat,dd})=>{
 const inc=1+p/100,dec=1-p/100,newv=N*inc,oldv=N,change=Math.round(Math.abs(N*dec-N)*100)/100;
 const sell=cost+R(1,4)*cost/10*(Math.random()<.5?1:-1);const prof=Math.round((sell-cost)*100)/100,pr=Math.round(prof/cost*1000)/10;
 const sale=N*dec;
 return[
 [`Increase by ${p}%: use the MULTIPLIER 1 + ${p/100} = ${m2(inc)}. New amount = ${N} × ${m2(inc)} = ${G(m2(N*inc))}. One step, no need to find the percentage separately.`,[`100% + ${p}% = ${100+p}%`,`multiplier ${m2(inc)}`,`${N} × ${m2(inc)} = ${m2(N*inc)}`],`increase: 1 + p/100`],
 [`Decrease by ${p}%: multiplier 1 − ${p/100} = ${m2(dec)}. New amount = ${N} × ${m2(dec)} = ${G(m2(N*dec))}. In a sale, "${p}% off" ${money(N)} gives ${G(money(sale))}.`,[`100% − ${p}% = ${100-p}%`,`multiplier ${m2(dec)}`,`${N} × ${m2(dec)} = ${m2(sale)}`],`decrease: 1 − p/100`],
 [`Percentage change = CHANGE ÷ ORIGINAL × 100. From ${N} to ${m2(N*inc)}: change = ${m2(N*inc-N)}. ${m2(N*inc-N)} ÷ ${N} × 100 = ${G(p+'%')} increase. Always divide by the ORIGINAL (the starting value).`,[`change = ${m2(N*inc-N)}`,`÷ ${N} × 100 = ${p}%`],`change ÷ original × 100`],
 [`Profit and loss. Bought for ${money(cost)}, sold for ${money(sell)}. ${prof>=0?'Profit':'Loss'} = ${money(Math.abs(prof))}. Percentage ${prof>=0?'profit':'loss'} = ${money(Math.abs(prof))} ÷ ${money(cost)} × 100 = ${G(Math.abs(pr)+'%')}. The original is the COST price.`,[`${prof>=0?'profit':'loss'} = ${m2(Math.abs(prof))}`,`÷ ${cost} × 100 = ${Math.abs(pr)}%`]],
 [`VAT, tax and tips are increases. A ${money(N)} item with ${vat}% VAT: multiplier ${m2(1+vat/100)}. ${money(N)} × ${m2(1+vat/100)} = ${G(money(N*(1+vat/100)))}. A tip or commission of ${vat}% is just ${vat}% OF the amount.`,[`× ${m2(1+vat/100)}`,`= ${m2(N*(1+vat/100))}`]],
 [`Comparing offers: turn each offer into a NEW PRICE and compare. ${p}% off ${money(N)} = ${money(N*dec)}. Or a ${money(Math.round(N*p/200))} voucher: ${money(N-Math.round(N*p/200))}. Pick the lower price. Check by finding the same quantity for each.`,[`${p}% off → ${money(N*dec)}`,`voucher → ${money(N-Math.round(N*p/200))}`]],
 [`Percentage POINTS are not percent. If a pass rate goes from ${50}% to ${50+dd}%, it rose by ${G(dd+' percentage points')}. The percentage INCREASE is ${dd} ÷ 50 × 100 = ${G(m2(dd*2)+'%')}.`,[`${50}% → ${50+dd}%`,`${dd} percentage points`,`${m2(dd*2)}% increase`]]];};
for(const[pt,id,nm]of[['n-pct-incdec','l-pcc-full','increasing and decreasing by a percentage'],['n-pct-change','l-pcc-full2','percentage change'],['n-pct-multiplier','l-pcc-full3','percentage multipliers']])LES(pt,id,nm,pcGen,pchange);

/* ===== 3. reverse percentages ===== */
const rvGen=()=>{const W=pick([40,50,80,120,160,200,250,400]),p=pick([10,15,20,25,30,40]),x=R(2,9);return{W,p,x,mult:pick([1.2,1.15,0.8,0.85,1.1,0.75])};};
const rever=({W,p,x,mult})=>{
 const nw=W*(1-p/100),nwi=W*(1+p/100),V=W*mult;
 return[
 [`Reverse percentages: you are given the NEW amount and must find the ORIGINAL. The new amount is a percentage of the original, NOT of itself. So never take ${p}% off the new price.`,[`new = original × multiplier`,`original = new ÷ multiplier`],`original = new ÷ multiplier`],
 [`Sale. A coat costs ${money(nw)} after a ${p}% discount. ${100-p}% of the original is ${money(nw)}. Multiplier ${m2(1-p/100)}. Original = ${money(nw)} ÷ ${m2(1-p/100)} = ${G(money(W))}. Check: ${money(W)} × ${m2(1-p/100)} = ${money(nw)} ✓.`,[`${100-p}% = ${m2(nw)}`,`÷ ${m2(1-p/100)}`,`original = ${m2(W)}`]],
 [`Increase. After a ${p}% rise a price is ${money(nwi)}. ${100+p}% of the original = ${money(nwi)}. Original = ${money(nwi)} ÷ ${m2(1+p/100)} = ${G(money(W))}. For a rise you DIVIDE by more than 1.`,[`${100+p}% = ${m2(nwi)}`,`÷ ${m2(1+p/100)} = ${m2(W)}`]],
 [`Find the whole from a part. ${p}% of a number is ${W*p/100}. 1% = ${m2(W*p/100)} ÷ ${p} = ${m2(W/100)}. 100% = ${m2(W/100)} × 100 = ${G(m2(W))}. Divide by the percentage, then multiply by 100.`,[`${p}% = ${m2(W*p/100)}`,`1% = ${m2(W/100)}`,`100% = ${m2(W)}`]],
 [`With a multiplier. Value now ${m2(V)}, multiplier ${mult}. Original = ${m2(V)} ÷ ${mult} = ${G(m2(W))}. If the question says "increased by ${m2(Math.abs(mult-1)*100)}%" or "decreased by", build the multiplier first.`,[`${m2(V)} ÷ ${mult}`,`= ${m2(W)}`]]];};
for(const[pt,id,nm]of[['n-pct-reverse','l-pcr-full','reverse percentages']])LES(pt,id,nm,rvGen,rever);

/* ===== 4. interest, growth, decay ===== */
const inGen=()=>{const P=pick([200,500,800,1000,1500,2000]),r=pick([2,3,4,5,6]),t=R(2,6);return{P,r,t,n:R(2,4),d1:pick([10,20,25]),d2:pick([10,15,20])};};
const inter=({P,r,t,n,d1,d2})=>{
 const si=P*r*t/100,cmp=P*Math.pow(1+r/100,n),succ=(1+d1/100)*(1-d2/100);
 return[
 [`Simple interest is the SAME amount every year: I = P × R × T ÷ 100. £${P} at ${r}% for ${t} years: ${P} × ${r} × ${t} ÷ 100 = ${G(money(si))}. Total = ${money(P+si)}. To find another unknown, rearrange: R = I × 100 ÷ (P × T).`,[`I = ${P} × ${r} × ${t} ÷ 100`,`I = ${m2(si)}`],`I = PRT ÷ 100`],
 [`Compound interest is interest on interest. Each year multiply by ${m2(1+r/100)}. After ${n} years: £${P} × ${m2(1+r/100)}<sup>${n}</sup> = ${G(money(cmp))}. The index is the number of years.`,[`multiplier ${m2(1+r/100)}`,`${P} × ${m2(1+r/100)}<sup>${n}</sup>`,`= ${m2(cmp)}`],`× (1 + r/100)<sup>n</sup>`],
 [`Successive changes: MULTIPLY the multipliers, do not add percentages. Up ${d1}% then down ${d2}%: ${m2(1+d1/100)} × ${m2(1-d2/100)} = ${m2(succ)}. That is ${succ>=1?'an increase':'a decrease'} of ${G(m2(Math.abs(succ-1)*100)+'%')} overall.`,[`${m2(1+d1/100)} × ${m2(1-d2/100)}`,`= ${m2(succ)}`],`multiply the multipliers`],
 [`Growth and decay. Growth uses 1 + r (a car that gains ${r}% a year). Decay or depreciation uses 1 − r. A £${P} item losing ${r}% a year is worth ${P} × ${m2(1-r/100)}<sup>${n}</sup> = ${G(money(P*Math.pow(1-r/100,n)))} after ${n} years.`,[`growth: × ${m2(1+r/100)}`,`decay: × ${m2(1-r/100)}`,`${m2(P*Math.pow(1-r/100,n))} after ${n} years`]],
 [`Simple vs compound: after ${t} years simple gives ${money(P+si)}, compound gives ${money(P*Math.pow(1+r/100,t))}. Compound is always higher after year 1 because the interest earns interest.`,[`simple ${m2(P+si)}`,`compound ${m2(P*Math.pow(1+r/100,t))}`]]];};
for(const[pt,id,nm]of[['n-pct-simple-int','l-pci-full','simple interest'],['n-pct-compound','l-pci-full2','compound interest'],['n-pct-growth','l-pci-full3','growth and decay']])LES(pt,id,nm,inGen,inter);
['n-pct-meaning','n-pct-easy','n-pct-any','n-pct-convert','n-pct-express','n-pct-incdec','n-pct-change','n-pct-multiplier','n-pct-reverse','n-pct-simple-int','n-pct-compound','n-pct-growth'].forEach(pt=>{const k=(KPL[pt]||[]).filter(id=>id.includes('-full'));if(k.length)KPL[pt]=k;});
})();
