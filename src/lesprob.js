/* ---------- full worked lessons: probability and statistics ---------- */
(function(){
const H=LH,G=LG,F=LF;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);return b?gcd(b,a%b):a;};
const cl=v=>String(Math.round(v*100)/100);
const fr=(n,d)=>{const g=gcd(n,d);return g===d?String(n/g):F(n/g,d/g);};
const link=(arr,id,nm,steps)=>arr.forEach((pt,i)=>LES(pt,id+(i?(i+1):''),nm,()=>({}),steps));
const med=a=>{const s=[...a].sort((x,y)=>x-y),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;};
const sumf=a=>a.reduce((s,v)=>s+v,0);

/* ===== 1. probability basics ===== */
const pbS=()=>{
 const r=R(2,6),b=R(2,6),g=R(1,5),t=r+b+g;
 const pn=R(1,9)/10;
 const [p1,p2]=[R(1,4)/10,R(1,4)/10];
 const fq=R(12,40),n=R(40,90),th=R(30,70);
 const ex=pick([60,120,150,300]),pp=pick([0.1,0.2,0.25,0.3]);
 const ob=R(20,40),dd=3;
 return[
 [`Probability measures how likely an event is, from 0 (impossible) to 1 (certain). Impossible = 0, even chance = ½ = 0.5, certain = 1. It can be written as a fraction, decimal or percentage, but NEVER more than 1 or less than 0. Words: unlikely is close to 0, likely close to 1.`,[`0 impossible`,`0.5 even chance`,`1 certain`],`0 to 1`],
 [`Single event: P(event) = number of ways it can happen ÷ total number of equally likely outcomes. A bag has ${r} red, ${b} blue and ${g} green counters. P(red) = ${r}/${t} = ${G(fr(r,t))}. Count the favourable outcomes on top, ALL outcomes on the bottom. Simplify the fraction.`,[`P(red) = ${r} ÷ ${t}`,`= ${fr(r,t)}`],`favourable ÷ total`],
 [`"Not" an event: P(not A) = 1 − P(A). P(not red) = 1 − ${fr(r,t)} = ${G(fr(t-r,t))}. Or count directly: blue + green = ${b+g} out of ${t}. The probabilities of an event happening and not happening add up to 1.`,[`P(not red) = 1 − ${r}/${t}`,`= ${(t-r)}/${t}`],`1 − P(A)`],
 [`Missing probabilities: all outcomes add up to 1. If P(A) = ${p1} and P(B) = ${p2} and A, B, C are the only outcomes, P(C) = 1 − ${p1} − ${p2} = ${G(cl(1-p1-p2))}. For a biased spinner, add the known values and subtract from 1.`,[`${p1} + ${p2} + P(C) = 1`,`P(C) = ${cl(1-p1-p2)}`],`total = 1`],
 [`Fractions, decimals and percentages: ${fr(r,t)} = ${cl(r/t)} = ${cl(r/t*100)}%. Convert by dividing top ÷ bottom for a decimal, × 100 for a percentage. Give the form the question asks for; keep fractions as fractions if possible.`,[`${r}/${t}`,`= ${cl(r/t)}`,`= ${cl(r/t*100)}%`]],
 [`The OR rule for events that cannot happen together (mutually exclusive): P(A or B) = P(A) + P(B). P(red or blue) = ${r}/${t} + ${b}/${t} = ${G(fr(r+b,t))}. Add the counts, divide by the total. Only add if the events do not overlap (a counter cannot be red AND blue).`,[`P(red or blue)`,`= ${r}/${t} + ${b}/${t}`,`= ${fr(r+b,t)}`],`add for "or"`],
 [`Relative frequency (experimental probability) = number of times it happened ÷ total number of trials. A drawing pin lands point up ${fq} times in ${n} throws: ${fq}/${n} = ${G(cl(fq/n))}. More trials give a more reliable estimate. A fair dice would give about ⅙ for each face.`,[`${fq} ÷ ${n}`,`= ${cl(fq/n)}`],`successes ÷ trials`],
 [`Expected number: P(event) × number of trials. A spinner lands on green with probability ${pp}. In ${ex} spins you expect ${ex} × ${pp} = ${G(cl(ex*pp))} greens. It is an expected average, not a guarantee.`,[`${ex} × ${pp}`,`= ${cl(ex*pp)}`],`probability × trials`],
 [`Fair or biased? For a fair dice each face has probability ⅙ ≈ 0.17. If after 100 rolls a six comes up 30 times (relative frequency 0.3) that is much bigger than 0.17, so the dice may be biased. Compare relative frequency with the theoretical value, using enough trials.`,[`theoretical: ⅙ ≈ 0.17`,`experimental: ${cl(0.3)}`,`big difference → biased?`],`compare with the fair value`]];};
link(['p-scale','p-single','p-not','p-sum-one','p-fmt','p-or','p-rel-freq','p-expected','p-fairness'],'l-pb-full','probability basics',pbS);

/* ===== 2. counting, combined events, tree diagrams, tables, Venn ===== */
const pcS=()=>{
 const m=R(2,4),mm=R(2,5),k=R(3,6);
 const r=R(3,6),b=R(2,5),t=r+b;
 const A=R(10,30),B=R(8,25),both=R(2,6),outside=R(3,9);
 const tot=A+B-both+outside;
 const w1=R(3,7),w2=R(4,8);
 const pa=pick([0.3,0.4,0.5,0.6]),pbb=pick([0.2,0.3,0.4]);
 const nf=pick([4,5,6]);
 const fact=n=>n<=1?1:n*fact(n-1);
 return[
 [`List outcomes SYSTEMATICALLY so none are missed or repeated. Two coins: HH, HT, TH, TT: 4 outcomes. For three coins list by the first coin: HHH, HHT, HTH, HTT, THH, THT, TTH, TTT (8). Count then use the counts for probability: P(exactly 2 heads) = 3/8.`,[`2 coins: 4 outcomes`,`3 coins: 8 outcomes`,`P(2 heads from 3) = 3/8`],`go in order`],
 [`Sample space diagram for two dice: a 6 × 6 grid of 36 outcomes. P(total 7) = 6/36 = ${G('1/6')} (1+6, 2+5, 3+4, 4+3, 5+2, 6+1). Shade or tick the cells that match, then count them over 36. Useful for "at least", "less than" and "doubles".`,[`36 outcomes`,`total 7: 6 ways`,`6/36 = 1/6`],`count cells over 36`],
 [`Product rule for counting: multiply the choices. ${m} starters, ${mm} mains and ${k} desserts give ${m} × ${mm} × ${k} = ${G(m*mm*k)} different meals. A 4-digit PIN with digits 0–9 (repeats allowed): 10 × 10 × 10 × 10 = 10 000.`,[`${m} × ${mm} × ${k}`,`= ${m*mm*k}`],`multiply the choices`],
 [`Arrangements: n different objects can be arranged in n × (n − 1) × … × 1 ways (n factorial). ${nf} books on a shelf: ${Array.from({length:nf},(_,i)=>nf-i).join(' × ')} = ${G(fact(nf))}. If some are fixed or repeated, reduce the choices accordingly.`,[`${nf}! = ${fact(nf)}`],`each place has one fewer choice`],
 [`The AND rule for independent events: P(A and B) = P(A) × P(B). P(rain Mon) = ${pa}, P(rain Tue) = ${pbb}: both days = ${pa} × ${pbb} = ${G(cl(pa*pbb))}. Independent means one does not affect the other (e.g. with replacement).`,[`${pa} × ${pbb}`,`= ${cl(pa*pbb)}`],`multiply for "and"`],
 [`"At least one": use P(at least one) = 1 − P(none). Two spins each with P(green) = ${pa}: P(no green) = ${cl(1-pa)} × ${cl(1-pa)} = ${cl((1-pa)*(1-pa))}. P(at least one green) = 1 − ${cl((1-pa)*(1-pa))} = ${G(cl(1-(1-pa)*(1-pa)))}.`,[`P(none) = ${cl(1-pa)}²`,`1 − ${cl((1-pa)*(1-pa))}`,`= ${cl(1-(1-pa)*(1-pa))}`],`1 − P(none)`],
 [`Tree diagram, with replacement: probabilities do not change on the second branch. Bag: ${r} red, ${b} blue (${t} total). P(red, red) = ${r}/${t} × ${r}/${t} = ${G(fr(r*r,t*t))}. P(one of each) = P(RB) + P(BR) = 2 × ${r}/${t} × ${b}/${t} = ${fr(2*r*b,t*t)}. Multiply ALONG a branch, ADD between branches. The probabilities at each fork sum to 1.`,[`P(RR) = ${r}/${t} × ${r}/${t}`,`P(RB or BR) = 2 × ${r*b}/${t*t}`],`along: ×, between: +`],
 [`Tree diagram, WITHOUT replacement: the second branch changes because there is one fewer counter. ${r} red, ${b} blue. P(red then red) = ${r}/${t} × ${r-1}/${t-1} = ${G(fr(r*(r-1),t*(t-1)))}. After taking a red, there are ${r-1} red left out of ${t-1}. Always adjust both numbers.`,[`first: ${r}/${t}`,`second: ${r-1}/${t-1}`,`P(RR) = ${fr(r*(r-1),t*(t-1))}`],`one fewer counter`],
 [`Conditional probability: P(B given A) uses only the outcomes where A has happened. Total ${tot}; ${A} play football, ${both} of those also play tennis. P(tennis | football) = ${both}/${A} = ${G(fr(both,A))}. Restrict to the "given" group, then count.`,[`group: football = ${A}`,`tennis within it = ${both}`,`${both}/${A}`],`"given" group is the base`],
 [`Two-way tables: rows and columns with totals. Fill in the missing totals first (rows add across, columns add down). A probability from the table = the cell you want ÷ the total for the whole group (or the row/column for a conditional probability).`,[`rows add across`,`columns add down`,`cell ÷ total`],`fill in the totals`],
 [`Venn diagrams: fill in the OVERLAP first. ${A} like pizza, ${B} like pasta, ${both} like both, ${outside} like neither. Only pizza = ${A-both}, only pasta = ${B-both}, both = ${both}, neither = ${outside}. Total = ${A-both} + ${B-both} + ${both} + ${outside} = ${G(tot)}. P(pizza or pasta) = ${A+B-both}/${tot}.`,[`only pizza ${A-both}`,`only pasta ${B-both}`,`both ${both}`,`neither ${outside}`],`overlap first`],
 [`Set notation: A ∪ B means A OR B (union); A ∩ B means A AND B (intersection); A′ means NOT A (complement); n(A) is the number in A. n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = ${A} + ${B} − ${both} = ${G(A+B-both)}. ξ is the universal set (everything).`,[`A ∪ B: A or B`,`A ∩ B: A and B`,`A′: not A`],`∪ = or, ∩ = and`],
 [`Frequency trees: start with the total at the top, split into groups using the numbers, then split again. 100 people: 60 adults and 40 children. 15 adults and 10 children wear glasses, so 45 adults and 30 children do not. Check that each split adds to the group above: 15 + 45 = 60, 10 + 30 = 40. P(wears glasses) = 25/100 = ¼.`,[`100 → 60 adults, 40 children`,`adults: 15 + 45 = 60`,`children: 10 + 30 = 40`,`P(glasses) = 25/100`],`each level adds to the one above`]];};
link(['p-list','p-sample','p-product','p-arrange','p-and','p-at-least','p-tree-with','p-tree-without','p-conditional','p-two-way','p-venn','p-venn-set','p-freq-tree'],'l-pc2-full','counting and combined events',pcS);

/* ===== 3. statistics ===== */
const f0=(f,w)=>cl(f/w);
const stS=()=>{
 const d=Array.from({length:R(7,9)},()=>R(2,19));const dm=med(d),mean=sumf(d)/d.length;
 const srt=[...d].sort((a,b)=>a-b);
 const vals=[1,2,3,4,5],fs=vals.map(()=>R(2,8));const tf=sumf(fs),tfx=sumf(vals.map((v,i)=>v*fs[i]));
 const cls=[[0,10],[10,20],[20,30],[30,40]],cf=cls.map(()=>R(3,12));const mids=[5,15,25,35];
 const gm=sumf(cf.map((f,i)=>f*mids[i]))/sumf(cf);
 const M=R(20,50),n2=R(30,60),m2=R(5,15);
 const N=Math.round(M*n2/m2);
 const u=R(3,9),tot=u*40,fa=u*R(4,12);
 const ang=R(2,9)*10,tt=360;
 const cw=[5,10,20],ff=[R(10,40),R(10,40),R(10,40)];
 const a1=R(2,6);
 const q=[R(2,5),R(6,9),R(10,14),R(15,19),R(20,26),R(27,33),R(34,40)];
 const sorted=[...q];
 const Q1=sorted[1],Q2=sorted[3],Q3=sorted[5];
 const cr=[R(2,6),R(8,14),R(18,26),R(30,40)];
 const cumul=[];let c0=0;cr.forEach(v=>{c0+=v;cumul.push(c0);});
 return[
 [`Types of data: QUALITATIVE (words: colours, brands) or QUANTITATIVE (numbers). Quantitative is DISCRETE (counted, exact values like shoe sizes) or CONTINUOUS (measured, any value in a range: height, time). Grouped data uses class intervals like 10 ≤ h < 20.`,[`qualitative: words`,`discrete: counted`,`continuous: measured`],`counted or measured`],
 [`Tally charts and frequency tables: tally each response (groups of five: ||||), then total it to give the frequency. A frequency table lists each value with its frequency; the total frequency is the number of items. Always check the frequencies add up to the sample size.`,[`tally → frequency`,`total = sample size`],`group tallies in fives`],
 [`Sampling: a sample should be representative of the whole population. Random sampling (everyone has an equal chance) avoids bias; asking only your friends is biased. A bigger sample is more reliable. Bias comes from who you ask, the question wording and the time/place.`,[`random sample: fair`,`friends only: biased`,`bigger = more reliable`],`representative, no bias`],
 [`Stratified sampling: take the same PROPORTION from each group. School of ${tot}: ${fa} in Year 11. Sample of 40: Year 11 share = ${fa}/${tot} × 40 = ${G(cl(fa/tot*40))}. Sample size for a group = (group ÷ population) × total sample.`,[`${fa}/${tot} × 40`,`= ${cl(fa/tot*40)}`],`group ÷ whole × sample`],
 [`Capture–recapture estimates a population: catch and mark ${M}, release them, catch a second sample of ${n2} and find ${m2} marked. Marked fraction in the sample = ${m2}/${n2} ≈ marked fraction in the population = ${M}/N. So N ≈ ${M} × ${n2} ÷ ${m2} = ${G(N)}. Assumes the animals mix and the population does not change.`,[`${m2}/${n2} = ${M}/N`,`N = ${M} × ${n2} ÷ ${m2}`,`N ≈ ${N}`],`marked fraction is the same`],
 [`Charts: PICTOGRAMS use a key (e.g. 1 symbol = 4 people); BAR CHARTS have gaps and bars of equal width, height = frequency; PIE CHARTS show proportions as angles. Pie chart angle = frequency ÷ total × 360°. For a pie chart of ${ang*2} students where ${ang/10} chose football: angle = ${ang/10}/${ang*2} × 360° = ${G(cl(ang/10/(ang*2)*360))}°. The angles add to 360°.`,[`angle = freq ÷ total × 360°`,`total angles 360°`],`share of 360°`],
 [`Misleading graphs: a truncated axis (not starting at 0), uneven scales, 3D effects, missing labels, a key that is unclear, or choosing a convenient time range. Always read the axis labels and scale before trusting a graph. A vertical axis starting at 50 makes small differences look huge.`,[`axis does not start at 0`,`uneven scale`,`3D effects, no labels`],`check the scale`],
 [`Line graphs and time series: plot value against time and join the points. Look for the TREND (overall direction) and SEASONAL patterns (regular repeats). Read values by going up from the time to the line, then across to the axis. Do not extend the line far beyond the data.`,[`trend: overall direction`,`seasonal: repeats`],`read across and up`],
 [`Stem-and-leaf: the stem is the first digit(s), the leaf the last digit, in order, with a KEY (e.g. 2 | 3 means 23). Data ${srt.slice(0,4).join(', ')}, …: median = middle of the ordered leaves. Count the leaves to find the median position (n + 1) ÷ 2.`,[`stem | leaves, in order`,`key: 2 | 3 = 23`,`median at (n + 1) ÷ 2`],`include the key`],
 [`Scatter graphs: plot pairs of values. POSITIVE correlation: one goes up as the other goes up. NEGATIVE: one goes up, the other down. NO correlation: no pattern. A line of best fit goes through the middle of the points (roughly equal above and below); use it to ESTIMATE values within the range of the data. Correlation does not mean one causes the other.`,[`positive / negative / none`,`best fit: balance points`],`estimate within the data range`],
 [`Mean, median, mode, range. Data: ${d.join(', ')}. Mean = total ÷ count = ${sumf(d)} ÷ ${d.length} = ${G(cl(mean))}. Median = middle of the ORDERED list (${srt.join(', ')}): ${G(dm)}. Mode = most common. Range = largest − smallest = ${srt[srt.length-1]} − ${srt[0]} = ${srt[srt.length-1]-srt[0]}.`,[`mean = ${sumf(d)} ÷ ${d.length} = ${cl(mean)}`,`median = ${dm}`,`range = ${srt[srt.length-1]-srt[0]}`],`order the data first`],
 [`Averages from a frequency table: Mean = Σ(value × frequency) ÷ Σ frequency. Values 1–5 with frequencies ${fs.join(', ')}: total value = ${vals.map((v,i)=>v+'×'+fs[i]).join(' + ')} = ${tfx}; total frequency = ${tf}; mean = ${tfx} ÷ ${tf} = ${G(cl(tfx/tf))}. Median: find the position (n + 1) ÷ 2 using cumulative frequency. Mode: the biggest frequency.`,[`Σfx = ${tfx}`,`Σf = ${tf}`,`mean = ${cl(tfx/tf)}`],`add a f × x column`],
 [`Grouped data: use the MIDPOINT of each class to estimate the mean. Classes 0–10, 10–20, 20–30, 30–40 with frequencies ${cf.join(', ')}: midpoints 5, 15, 25, 35. Σ(midpoint × f) = ${sumf(cf.map((f,i)=>f*mids[i]))}, Σf = ${sumf(cf)}, estimated mean = ${G(cl(gm))}. It is an ESTIMATE because we do not know the actual values. The modal class is the class with the highest frequency.`,[`midpoints: 5, 15, 25, 35`,`Σmf = ${sumf(cf.map((f,i)=>f*mids[i]))}`,`mean ≈ ${cl(gm)}`],`use the midpoints`],
 [`Comparing distributions: compare an AVERAGE (mean or median: which is typically bigger) and a SPREAD (range or IQR: which is more consistent). "On average group A scored higher (median 62 vs 55) and was more consistent (IQR 8 vs 15)." Write your answer in context, using both measures.`,[`average: mean or median`,`spread: range or IQR`,`use the context`],`one average + one spread`],
 [`Frequency polygons: plot the frequency at the MIDPOINT of each class and join with straight lines. Do not close the polygon down to the axis unless asked. Midpoints are halfway: 0–10 → 5.`,[`plot at the midpoint`,`join with straight lines`],`midpoint of each class`],
 [`Histograms with equal widths: bars touch, the height is the frequency (the axis is frequency). Read the height across to the axis. For equal class widths, the area is proportional to frequency.`,[`bars touch`,`height = frequency`],`equal widths: use height`],
 [`Unequal class widths: the height is FREQUENCY DENSITY = frequency ÷ class width, and the AREA is the frequency. Classes with widths ${cw.join(', ')} and frequencies ${ff.join(', ')} have densities ${ff.map((f,i)=>cl(f/cw[i])).join(', ')}. To find a frequency from a bar: frequency = frequency density × class width.`,[`density = frequency ÷ width`,`${f0(ff[0],cw[0])}, ${f0(ff[1],cw[1])}, ${f0(ff[2],cw[2])}`,`frequency = density × width`],`area = frequency`],
 [`Cumulative frequency: a running total. Frequencies ${cr.join(', ')} give cumulative frequencies ${cumul.join(', ')}. Plot each total at the UPPER class boundary and join with a smooth curve. The median is the value at cumulative frequency n ÷ 2 = ${cumul[3]/2}. Read across from the vertical axis, then down.`,[`cumulative: ${cumul.join(', ')}`,`median at n ÷ 2 = ${cumul[3]/2}`,`upper class boundary`],`plot at the upper boundary`],
 [`Quartiles and IQR: put the data in order. Q1 is a quarter of the way through ((n + 1) ÷ 4th value), Q2 the median, Q3 three quarters ((3(n + 1)) ÷ 4th value). Data ${sorted.join(', ')}: Q1 = ${Q1}, Q2 = ${Q2}, Q3 = ${Q3}. IQR = Q3 − Q1 = ${Q3} − ${Q1} = ${G(Q3-Q1)}.`,[`Q1 = ${Q1}`,`Q2 = ${Q2}`,`Q3 = ${Q3}`,`IQR = ${Q3-Q1}`],`n + 1 quarter positions`],
 [`Box plots show five numbers: minimum, Q1, median, Q3, maximum. The box runs from Q1 to Q3 (the IQR) with a line at the median; the whiskers go to the minimum and maximum. Compare box plots using the median (centre) and IQR (spread). A longer box means more spread.`,[`min, Q1, median, Q3, max`,`box = Q1 to Q3`,`whiskers to min and max`],`five-number summary`]];};
link(['s-types','s-collect','s-tally','s-sampling','s-stratified','s-capture','s-pictogram','s-bar','s-pie','s-misleading','s-line','s-stem','s-scatter','s-lobf','s-mean','s-freq-table','s-grouped','s-compare','s-freq-poly','s-hist-equal','s-hist-unequal','s-cf','s-quartiles','s-box'],'l-st-full','statistics',stS);
})();
