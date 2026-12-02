/* ---------- full worked lessons: ratio, proportion and rates ---------- */
(function(){
const H=LH,G=LG,F=LF;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);return b?gcd(b,a%b):a;};
const sup=(v,e)=>v+'<sup>'+e+'</sup>';
const cl=v=>String(Math.round(v*1e4)/1e4);
const link=(arr,id,nm,steps)=>arr.forEach((pt,i)=>LES(pt,id+(i?(i+1):''),nm,()=>({}),steps));
const keep=pts=>pts.forEach(pt=>{const k=(KPL[pt]||[]).filter(id=>id.includes('-full'));if(k.length)KPL[pt]=k;});
const cp=()=>{let a=R(1,5),b=R(1,6);while(gcd(a,b)!==1||a===b){a=R(1,5);b=R(1,6);}return[a,b];};

/* ===== 1. ratio ===== */
const raS=()=>{
 let [a,b]=cp(),k=R(2,6);
 const T=(a+b)*R(3,9);
 const A=a*R(2,7);
 let [c,d]=cp();while(d-c<=0)[c,d]=cp();
 const D=(d-c)*R(2,6);
 const [e,f]=cp(),[g,h]=cp();
 let a3=R(1,4),b3=R(1,5),c3=R(1,6);const t3=(a3+b3+c3)*R(3,8);
 return[
 [`A ratio compares amounts: ${a}:${b} means for every ${a} of the first there are ${b} of the second. To SIMPLIFY, divide every part by the same number (the HCF), just like a fraction. ${a*k}:${b*k} ÷ ${k} = ${G(a+':'+b)}. Both parts must stay whole numbers.`,[`${a*k} : ${b*k}`,`÷ ${k} → ${a} : ${b}`],`divide both by the HCF`],
 [`The form 1 : n: divide BOTH parts by the first part. ${a} : ${b*a} → ÷ ${a} → ${G('1 : '+b)}. The n can be a decimal: ${a} : ${a+b} → 1 : ${cl((a+b)/a)}.`,[`${a} : ${a+b}`,`÷ ${a}`,`1 : ${cl((a+b)/a)}`],`make the first part 1`],
 [`Comparing ratios: turn each into a fraction or a 1:n and compare. ${e}:${f} vs ${g}:${h} as 1:n: 1:${cl(f/e)} and 1:${cl(h/g)}. The one with the bigger n has relatively more of the second quantity.`,[`${e}:${f} → 1:${cl(f/e)}`,`${g}:${h} → 1:${cl(h/g)}`],`same form, then compare`],
 [`Sharing in a ratio. Share £${T} in the ratio ${a}:${b}. Step 1: total parts ${a}+${b} = ${a+b}. Step 2: one part = ${T} ÷ ${a+b} = ${G(T/(a+b))}. Step 3: ${a} parts = ${a*T/(a+b)} and ${b} parts = ${b*T/(a+b)}. Check they add to ${T}.`,[`${a} + ${b} = ${a+b} parts`,`1 part = ${T} ÷ ${a+b} = ${T/(a+b)}`,`${a*T/(a+b)} and ${b*T/(a+b)}`],`total parts → one part → shares`],
 [`One part known. Ratio boys:girls = ${a}:${b}. There are ${A} boys. ${a} parts = ${A}, so 1 part = ${A} ÷ ${a} = ${A/a}. Girls = ${b} × ${A/a} = ${G(b*A/a)}. Always match the known amount to its part of the ratio.`,[`${a} parts = ${A}`,`1 part = ${A/a}`,`girls: ${b} × ${A/a} = ${b*A/a}`],`known amount ÷ its parts`],
 [`A difference is given. Ratio ${c}:${d}, and the difference between the amounts is ${D}. The ratio difference is ${d} − ${c} = ${d-c} parts. 1 part = ${D} ÷ ${d-c} = ${D/(d-c)}. The amounts are ${c*D/(d-c)} and ${d*D/(d-c)}.`,[`${d} − ${c} = ${d-c} parts`,`1 part = ${D/(d-c)}`,`${c*D/(d-c)} and ${d*D/(d-c)}`],`difference in parts = given difference`],
 [`Ratios and fractions. If the ratio is ${a}:${b}, the first is ${F(a,a+b)} of the total and the second ${F(b,a+b)}. Add the ratio parts for the denominator. So ${F(a,a+b)} of £${T} = £${a*T/(a+b)}.`,[`${a}:${b} → ${a}/${a+b} and ${b}/${a+b}`,`${a}/${a+b} of ${T} = ${a*T/(a+b)}`]],
 [`Three-part ratios work the same. Share ${t3} in the ratio ${a3}:${b3}:${c3}. Parts: ${a3}+${b3}+${c3} = ${a3+b3+c3}. One part = ${t3} ÷ ${a3+b3+c3} = ${t3/(a3+b3+c3)}. Shares: ${a3*t3/(a3+b3+c3)}, ${b3*t3/(a3+b3+c3)}, ${c3*t3/(a3+b3+c3)}.`,[`${a3}+${b3}+${c3} = ${a3+b3+c3}`,`1 part = ${t3/(a3+b3+c3)}`,`${a3*t3/(a3+b3+c3)}, ${b3*t3/(a3+b3+c3)}, ${c3*t3/(a3+b3+c3)}`]]];};
link(['r-simplify','r-unit','r-compare','r-share','r-from-share','r-diff','r-frac','r-three'],'l-ra-full','working with ratios',raS);
keep(['r-simplify','r-unit','r-compare','r-share','r-from-share','r-diff','r-frac','r-three']);

/* ===== 2. proportion ===== */
const rpS=()=>{
 const n1=R(2,6),n2=n1+R(2,6),cost=n1*R(2,9);
 const sv=R(2,6)*2,sv2=sv+R(1,2)*sv/2*2,ing=R(1,6)*50;
 const w1=R(2,4)*100,p1=R(2,9)*10+R(0,9),w2=w1*R(2,3)/ (R(1,1)),p2=0;
 const wk1=R(3,8),dy=R(4,12),wk2=wk1*2;
 const k=R(2,5),xv=R(2,4),yv=k*xv,x2=xv+R(1,3);
 const kk=R(2,4),yy=kk*R(2,4)*R(2,4);
 const A=R(2,5)*R(2,5);
 const xs=R(2,4),ks=R(2,3),ys=ks*xs*xs,x3=xs+R(1,2);
 const kI=R(2,6)*R(2,6),xI=R(2,6);
 const pa=150,pb=250,ca=R(120,180)/100,cb=R(190,260)/100;
 return[
 [`Direct proportion: as one quantity goes up, the other goes up by the same factor (double → double). Method: the UNITARY method. Find the value of ONE, then multiply. ${n1} items cost £${cost}, so 1 item costs ${cost} ÷ ${n1} = £${cl(cost/n1)}. ${n2} items: ${cl(cost/n1)} × ${n2} = ${G('£'+cl(cost/n1*n2))}.`,[`${n1} items = £${cost}`,`1 item = £${cl(cost/n1)}`,`${n2} items = £${cl(cost/n1*n2)}`],`find one, then scale`],
 [`Recipes: scale every ingredient by the same factor. A recipe for ${sv} uses ${ing} g flour. For ${sv*2+sv}: factor = ${sv*3} ÷ ${sv} = 3, so flour = ${ing} × 3 = ${G(ing*3)} g. Find the scale factor = new ÷ old.`,[`${sv} → ${sv*3}: × 3`,`${ing} × 3 = ${ing*3} g`],`scale factor = new ÷ old`],
 [`Best buys: find the price per ONE unit (or the amount per £1) for each deal and compare. Small: ${pa} g for £${ca.toFixed(2)} → ${(ca/pa*100).toFixed(2)} per 100 g. Large: ${pb} g for £${cb.toFixed(2)} → ${(cb/pb*100).toFixed(2)} per 100 g. ${ca/pa<cb/pb?'Small':'Large'} is the better value (cheaper per 100 g).`,[`small: £${(ca/pa*100).toFixed(3)} per 100 g`,`large: £${(cb/pb*100).toFixed(3)} per 100 g`,`lower is better value`],`compare unit prices`],
 [`Inverse proportion: as one goes UP the other goes DOWN (more workers, fewer days). The product stays the same. ${wk1} workers take ${dy} days: total work = ${wk1*dy}. With ${wk2} workers: ${wk1*dy} ÷ ${wk2} = ${G(cl(wk1*dy/wk2))} days.`,[`${wk1} × ${dy} = ${wk1*dy}`,`${wk1*dy} ÷ ${wk2} = ${cl(wk1*dy/wk2)} days`],`multiply to the constant`],
 [`Direct proportion equations: y ∝ x means y = kx. If y = ${yv} when x = ${xv}: k = ${yv} ÷ ${xv} = ${k}, so y = ${k}x. When x = ${x2}, y = ${G(k*x2)}. For y ∝ x²: y = kx², k = y ÷ x².`,[`y = kx`,`k = ${yv} ÷ ${xv} = ${k}`,`x = ${x2}: y = ${k*x2}`],`find k first`],
 [`y ∝ x²: y = ${ys} when x = ${xs}. k = ${ys} ÷ ${xs}² = ${ks}. So y = ${ks}x². When x = ${x3}: y = ${ks} × ${x3}² = ${G(ks*x3*x3)}. Square the x, then multiply by k.`,[`y = kx²`,`k = ${ys} ÷ ${xs*xs} = ${ks}`,`y = ${ks} × ${x3*x3} = ${ks*x3*x3}`]],
 [`Inverse proportion equations: y ∝ 1/x means y = k/x. If y = ${kI/xI} when x = ${xI}: k = ${kI/xI} × ${xI} = ${kI}. So y = ${kI}/x. When x = ${xI*2}: y = ${G(kI/(xI*2))}. Graph shapes: direct is a straight line through the origin; inverse is a curve that never touches the axes.`,[`y = k/x`,`k = xy = ${kI}`,`y = ${kI}/${xI*2} = ${kI/(xI*2)}`],`k = x × y`]];};
link(['r-direct','r-recipe','r-best-buy','r-inverse','r-direct-eq','r-inverse-eq','r-prop-graph'],'l-rp-full','proportion',rpS);
keep(['r-direct','r-recipe','r-best-buy','r-inverse','r-direct-eq','r-inverse-eq','r-prop-graph']);

/* ===== 3. units, rates and scale ===== */
const ruS=()=>{
 const km=R(2,9)/2,kg=R(11,99)/10,ml=R(2,9)*50;
 const h=R(8,11),mi=R(5,9)*5,dh=R(1,3),dm=R(5,9)*5;
 const gbp=R(4,12)*10,rate=pick([1.15,1.2,1.25,1.3]);
 const m2=R(2,7);
 const kmh=pick([36,54,72,90,108]);
 const sc=pick([25000,50000]),cm=R(2,9);
 const dist=R(6,15)*10,tm=pick([2,2.5,4,5]);
 const mass=R(3,8)*100,vol=pick([100,200,250,400]),den=mass/vol;
 const F2=R(6,12)*10,Ar=pick([0.2,0.4,0.5,0.8]);
 const sf=R(2,4),la=R(2,6);
 return[
 [`Metric conversions: ×1000 or ÷1000 for km/m, kg/g, l/ml; ×100 for m/cm; ×10 for cm/mm. ${km} km = ${km} × 1000 = ${G(km*1000)} m. ${kg} kg = ${cl(kg*1000)} g. ${ml} ml = ${ml/1000} l. Going to a SMALLER unit, multiply (more of them).`,[`${km} km = ${km*1000} m`,`${kg} kg = ${cl(kg*1000)} g`,`${ml} ml = ${ml/1000} l`],`smaller unit → multiply`],
 [`Time: 60 minutes in an hour, so NOT decimal. 1.5 h = 1 h 30 min. Duration from ${h}:${String(mi).padStart(2,'0')} to ${h+dh}:${String(dm).padStart(2,'0')}: ${Math.floor(((h+dh)*60+dm-h*60-mi)/60)} h ${((h+dh)*60+dm-h*60-mi)%60} min. 24-hour: 3:15 pm = 15:15. Add 12 to afternoon hours.`,[`${h}:${String(mi).padStart(2,'0')} → ${h+dh}:${String(dm).padStart(2,'0')}`,`60 min per hour`],`60, not 100`],
 [`Money and currency: use the exchange rate as a multiplier. £1 = €${rate}. £${gbp} = ${gbp} × ${rate} = ${G('€'+cl(gbp*rate))}. To convert back, DIVIDE: €${cl(gbp*rate)} ÷ ${rate} = £${gbp}. Say which currency you are going TO.`,[`£${gbp} × ${rate}`,`= €${cl(gbp*rate)}`,`back: ÷ ${rate}`],`multiply to the foreign currency`],
 [`Area and volume conversions: the unit FACTOR is squared or cubed. 1 m = 100 cm, so 1 m² = 100² = ${G('10 000')} cm² and 1 m³ = 100³ = 1 000 000 cm³. So ${m2} m² = ${m2*10000} cm². Do not just multiply by 100.`,[`1 m = 100 cm`,`1 m² = 10 000 cm²`,`${m2} m² = ${m2*10000} cm²`],`square (or cube) the conversion`],
 [`Compound units: convert each unit separately. ${kmh} km/h in m/s: km → m is × 1000, hours → seconds is ÷ 3600. ${kmh} × 1000 ÷ 3600 = ${G(cl(kmh*1000/3600))} m/s. Going the other way: m/s × 3.6 = km/h.`,[`${kmh} × 1000 ÷ 3600`,`= ${cl(kmh*1000/3600)} m/s`],`separate the two units`],
 [`Map scales: 1 : ${sc} means 1 cm on the map is ${sc} cm in real life. ${cm} cm on the map = ${cm*sc} cm = ${cl(cm*sc/100000)} km. To convert: ÷ 100 gives m, ÷ 1000 more gives km, so ÷ 100 000 for cm to km. Scale = map : real.`,[`1 : ${sc}`,`${cm} × ${sc} = ${cm*sc} cm`,`= ${cl(cm*sc/100000)} km`],`map : real`],
 [`Speed = distance ÷ time. ${dist} km in ${tm} h: ${dist} ÷ ${tm} = ${G(cl(dist/tm))} km/h. Rearranged: distance = speed × time, time = distance ÷ speed. Use the triangle: D on top, S and T at the bottom. Check the units match (km with hours).`,[`speed = ${dist} ÷ ${tm}`,`= ${cl(dist/tm)} km/h`],`D = S × T`],
 [`Density = mass ÷ volume. Mass ${mass} g, volume ${vol} cm³: ${mass} ÷ ${vol} = ${G(cl(den))} g/cm³. Mass = density × volume. Volume = mass ÷ density.`,[`${mass} ÷ ${vol}`,`= ${cl(den)} g/cm³`],`mass ÷ volume`],
 [`Pressure = force ÷ area. Force ${F2} N, area ${Ar} m²: ${F2} ÷ ${Ar} = ${G(cl(F2/Ar))} N/m² (pascals). A bigger area gives LESS pressure. Force = pressure × area.`,[`${F2} ÷ ${Ar}`,`= ${cl(F2/Ar)} N/m²`],`force ÷ area`],
 [`Similar shapes: lengths are in the ratio k (the scale factor). A shape scaled by ${sf}: lengths × ${sf}, AREAS × ${sf}² = ${G(sf*sf)}, VOLUMES × ${sf}³ = ${sf*sf*sf}. A length of ${la} becomes ${la*sf}. An area of ${la*la} becomes ${la*la*sf*sf}.`,[`lengths × ${sf}`,`areas × ${sf*sf}`,`volumes × ${sf*sf*sf}`],`area × k², volume × k³`]];};
link(['r-metric','r-time','r-money','r-conv-area','r-conv-speed','r-map-scale','r-speed','r-density','r-pressure','r-scale-factor','r-scale-area'],'l-ru-full','units, rates and scale',ruS);
keep(['r-metric','r-time','r-money','r-conv-area','r-conv-speed','r-map-scale','r-speed','r-density','r-pressure','r-scale-factor','r-scale-area']);
})();
