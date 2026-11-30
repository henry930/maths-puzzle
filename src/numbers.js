/* ---------- Number Ninja: GCSE number skills ----------
   Place value, decimals, negatives, BIDMAS, rounding and estimating, bounds, multiples, divisibility, prime factors, HCF and LCM,
   reciprocals and surds. One question = one entry (see SK). Answers are numbers typed on the calculator pad (negative answers allowed).
   Every question carries tags (t) for the level header, the student profile and the GCSE map (tools/gcse-map-src.txt, game id: numbers). */
(function(){
const TAG={
 'nn-place':['place value','位值'],'nn-decimals':['decimals','小數'],'nn-dec-add':['add and subtract decimals','小數加減'],'nn-dec-mul':['multiply decimals','小數乘法'],'nn-dec-div':['divide by decimals','除以小數'],
 'nn-neg':['negative numbers','負數'],'nn-neg-order':['order negatives','負數大小'],'nn-neg-add':['add and subtract negatives','負數加減'],'nn-neg-mul':['multiply and divide negatives','負數乘除'],
 'nn-bidmas':['order of operations','運算次序'],'nn-inverse':['inverse operations','逆運算'],'nn-calc':['calculator','計算機'],
 'nn-round':['rounding','四捨五入'],'nn-dp':['decimal places','小數位'],'nn-sf':['significant figures','有效數字'],'nn-estimate':['estimate','估算'],'nn-trunc':['truncation','截斷'],
 'nn-errint':['error interval','誤差區間'],'nn-bounds':['upper and lower bounds','上下界'],'nn-calc-bounds':['calculate with bounds','界限運算'],
 'nn-multiple':['multiples','倍數'],'nn-divisible':['divisibility tests','整除判別'],'nn-primefac':['prime factors','質因數'],'nn-hcf':['HCF','最大公因數'],'nn-lcm':['LCM','最小公倍數'],'nn-venn':['prime factor form','質因數形式'],
 'nn-recip':['reciprocal','倒數'],'nn-surd':['surds','根式'],'nn-surd-simplify':['simplify a surd','化簡根式'],'nn-surd-calc':['calculate with surds','根式運算'],'nn-rationalise':['rationalise','有理化分母'],
 'nn-word':['real-life problem','生活應用'],'nn-missing':['find a missing value','求缺失數值'],'nn-powers':['powers','冪'],'nn-brackets':['brackets','括號'],'nn-fraction':['fractions','分數']
};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'number',en:TAG[k][0],zh:TAG[k][1]};});

const r6=x=>Math.round(x*1e6)/1e6,r2=x=>Math.round(x*100+1e-9)/100,f=x=>String(r2(x));
const int=g=>{let r;for(let i=0;i<400;i++){r=g();if(r)return r;}return g()||{};};
const X=(steps,res)=>steps.join('<br>')+'<br><b>Answer: '+res+'</b>';
const O=(vis,q,ans,steps,res,t,extra)=>Object.assign({vis,q,ans:r6(ans),ex:X(steps,res),t},extra||{});
const g2=(a,b)=>b?g2(b,a%b):Math.abs(a);
const l2=(a,b)=>a/g2(a,b)*b;
const big=e=>`<div class="ch-big">${e}</div>`;
const ex=s=>`<div class="ch-big nn-ex">${s}</div>`;
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
const sg=n=>n<0?'−'+Math.abs(n):String(n);          /* shown with a proper minus sign */
const par=n=>n<0?'('+sg(n)+')':String(n);
const PR=[2,3,5,7,11,13];
const fac=(n)=>{const o={};for(let p=2;n>1;p++)while(n%p===0){o[p]=(o[p]||0)+1;n/=p;}return o;};
const facS=n=>{const o=fac(n);return Object.keys(o).map(p=>o[p]>1?p+'<sup>'+o[p]+'</sup>':p).join(' × ');};
const isP=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;};

const QT={},VN={};const V=(id,arr)=>{VN[id]=arr.length;QT[id]=()=>{const i=R(0,arr.length-1),r=arr[i]();r.v=id+'.'+i;return r;};arr.forEach((g,i)=>{QT[id+'~'+i]=()=>{const r=g();r.v=id+'.'+i;return r;};});};
const mk=arr=>arr.map(g=>()=>int(g));

/* ===== place value and decimals ===== */
V('PV',mk([
 ()=>{const d=R(1,9),nm=pick([['tenths',0.1,0],['hundredths',0.01,1],['thousandths',0.001,2]]),digs=[R(1,9),R(1,9),R(1,9)];digs[nm[2]]=d;const n='0.'+digs.join('');return O(ex(n),`What is the <b>value</b> of the digit <b>${d}</b> (in the ${nm[0]} column) in <b>${n}</b>? Type it as a decimal.`,d*nm[1],[`The ${nm[0]} column is worth ${nm[1]}`,`${d} × ${nm[1]}`],String(r6(d*nm[1])),['nn-place','nn-decimals']);},
 ()=>{const a=R(12,98)/10+R(1,9)/100,k=pick([10,100,1000]);const v=a*k;return O(ex(f(a)+' × '+k),`Work out <b>${f(a)} × ${k}</b>.`,v,[`Multiplying by ${k} moves every digit ${String(k).length-1} place(s) to the left`],f(v),['nn-place','nn-decimals']);},
 ()=>{const a=R(12,9999)/ pick([1,10]),k=pick([10,100,1000]);const v=a/k;if(!(Math.abs(v*100000-Math.round(v*100000))<1e-6)||v*1000%1)return 0;return O(ex(f(a)+' ÷ '+k),`Work out <b>${f(a)} ÷ ${k}</b>.`,v,[`Dividing by ${k} moves every digit ${String(k).length-1} place(s) to the right`],String(r6(v)),['nn-place','nn-decimals']);},
 ()=>{const t=R(1,9),h=R(0,9),te=R(0,9),o=R(1,9),n=t*1000+h*100+te*10+o;return O(ex(`${t} thousands, ${h} hundreds, ${te} tens, ${o} units`),`Write <b>${t} thousands, ${h} hundreds, ${te} tens and ${o} units</b> as a number.`,n,['Put each digit in its column',`${t}${h}${te}${o}`],String(n),['nn-place']);},
 ()=>{const n=R(2,9)*1000+R(1,9)*100+R(1,9)*10+R(1,9),pos=pick([['hundreds',100],['tens',10],['thousands',1000]]);const d=Math.floor(n/pos[1])%10;return O(ex(String(n)),`What is the <b>${pos[0]} digit</b> of <b>${n}</b>?`,d,[`Look at the ${pos[0]} column`],String(d),['nn-place']);}
]));
V('DA',mk([
 ()=>{const a=R(11,99)/10,b=R(11,99)/10;return O(ex(`${a} + ${b}`),`Work out <b>${a} + ${b}</b>.`,a+b,['Line up the decimal points',`${a} + ${b}`],f(a+b),['nn-dec-add','nn-decimals']);},
 ()=>{const a=R(100,999)/100,b=R(10,99)/10;return O(ex(`${a} + ${b}`),`Work out <b>${a} + ${b}</b>.`,a+b,['Line up the decimal points (write 0s to fill gaps)'],f(a+b),['nn-dec-add','nn-decimals']);},
 ()=>{const b=R(101,499)/100,a=R(5,12);return O(ex(`${a} − ${b}`),`Work out <b>${a} − ${b}</b>.`,a-b,[`Write ${a} as ${a}.00 and subtract`],f(a-b),['nn-dec-add','nn-decimals']);},
 ()=>{const a=R(200,999)/100,b=R(10,199)/100;return O(ex(`${a} − ${b}`),`Work out <b>${a} − ${b}</b>.`,a-b,['Line up the decimal points'],f(a-b),['nn-dec-add','nn-decimals']);}
]));
V('DM',mk([
 ()=>{const a=R(2,9),b=R(2,9);return O(ex(`0.${a} × 0.${b}`),`Work out <b>0.${a} × 0.${b}</b>.`,a*b/100,[`${a} × ${b} = ${a*b}`,'The answer has 2 decimal places'],f(a*b/100),['nn-dec-mul','nn-decimals']);},
 ()=>{const a=R(12,49),b=R(12,29);return O(ex(`${a} × ${b} = ${a*b}`),`Use ${a} × ${b} = ${a*b} to work out <b>${a/10} × ${b/10}</b>.`,a*b/100,['Each number has 1 decimal place, so the answer has 2'],f(a*b/100),['nn-dec-mul','nn-decimals']);},
 ()=>{const a=R(2,9)/10,b=R(2,9),c=R(2,9);return O(ex(`${a} × ${b*10}`),`Work out <b>${a} × ${b*10}</b>.`,a*b*10,[`${a*10} × ${b*10} = ${a*10*b*10}`,'Then divide by 10'],f(a*b*10),['nn-dec-mul','nn-decimals']);},
 ()=>{const a=R(11,39)/10,b=R(2,9);return O(ex(`${a} × ${b}`),`Work out <b>${a} × ${b}</b>.`,a*b,[`${a*10} × ${b} = ${a*10*b}`,'Divide by 10'],f(a*b),['nn-dec-mul','nn-decimals']);}
]));
V('DD',mk([
 ()=>{const b=pick([0.5,0.2,0.1,0.25]),q=R(3,20);const a=r6(b*q);return O(ex(`${a} ÷ ${b}`),`Work out <b>${a} ÷ ${b}</b>.`,q,[`Multiply both numbers by ${1/b===Math.round(1/b)?1/b:100} to make the divisor whole`,`${a} ÷ ${b} = ${q}`],String(q),['nn-dec-div','nn-decimals']);},
 ()=>{const b=pick([0.2,0.4,0.3,0.6,0.5]),q=R(2,15),a=r6(b*q);return O(ex(`${a} ÷ ${b}`),`Work out <b>${a} ÷ ${b}</b>.`,q,[`Multiply both by 10: ${a*10} ÷ ${b*10}`,`= ${q}`],String(q),['nn-dec-div','nn-decimals']);},
 ()=>{const b=pick([0.02,0.03,0.04,0.05,0.06]),q=R(3,40),a=r6(b*q);return O(ex(`${a} ÷ ${b}`),`Work out <b>${a} ÷ ${b}</b>.`,q,[`Multiply both by 100: ${r6(a*100)} ÷ ${r6(b*100)}`,`= ${q}`],String(q),['nn-dec-div','nn-decimals']);},
 ()=>{const b=pick([0.2,0.5,0.4,0.25]),q=R(2,9),a=r6(b*q);return O(big('🍫'),`A bar of chocolate weighs <b>${b} kg</b>. How many bars weigh <b>${a} kg</b> altogether?`,q,[`${a} ÷ ${b}`],String(q),['nn-dec-div','nn-word']);}
]));
/* ===== negative numbers ===== */
V('NO',mk([
 ()=>{const a=sh([-9,-7,-5,-3,-1,2,4,6,8]).slice(0,4);const m=Math.min(...a);return O(ex(a.map(sg).join(' , ')),`Which is the <b>smallest</b> number: ${a.map(sg).join(', ')}? Type it.`,m,['The further left on the number line, the smaller'],sg(m),['nn-neg','nn-neg-order']);},
 ()=>{const a=sh([-12,-8,-6,-4,-2,-1]).slice(0,4);const m=Math.max(...a);return O(ex(a.map(sg).join(' , ')),`Which is the <b>largest</b> number: ${a.map(sg).join(', ')}? Type it.`,m,['Negative numbers closer to 0 are bigger'],sg(m),['nn-neg','nn-neg-order']);},
 ()=>{const a=-2*R(1,6),b=2*R(1,6);const m=(a+b)/2;return O(ex(`${sg(a)} … ${b}`),`Which number is exactly <b>halfway</b> between <b>${sg(a)}</b> and <b>${b}</b>?`,m,[`(${sg(a)} + ${b}) ÷ 2`],sg(m),['nn-neg','nn-neg-order']);}
]));
V('NA',mk([
 ()=>{const a=R(2,8),b=R(a+1,15);return O(ex(`${a} − ${b}`),`Work out <b>${a} − ${b}</b>.`,a-b,[`${b} is bigger than ${a}, so the answer is below 0`,`${b} − ${a} = ${b-a}, so ${sg(a-b)}`],sg(a-b),['nn-neg','nn-neg-add']);},
 ()=>{const a=R(2,9),b=R(2,9);return O(ex(`−${a} − ${b}`),`Work out <b>−${a} − ${b}</b>.`,-a-b,['Going down from a negative number makes it more negative'],sg(-a-b),['nn-neg','nn-neg-add']);},
 ()=>{const a=R(2,9),b=R(a+1,15);return O(ex(`−${a} + ${b}`),`Work out <b>−${a} + ${b}</b>.`,b-a,[`Start at −${a} and go up ${b}`],sg(b-a),['nn-neg','nn-neg-add']);},
 ()=>{const a=R(2,9),b=R(2,9);return O(ex(`${a} − (−${b})`),`Work out <b>${a} − (−${b})</b>.`,a+b,['Subtracting a negative is the same as adding'],sg(a+b),['nn-neg','nn-neg-add']);},
 ()=>{const a=R(2,9),b=R(2,9);return O(ex(`−${a} − (−${b})`),`Work out <b>−${a} − (−${b})</b>.`,b-a,['Subtracting a negative is the same as adding',`−${a} + ${b}`],sg(b-a),['nn-neg','nn-neg-add']);},
 ()=>{const a=R(2,9),b=R(3,15);return O(big('🌡️'),`The temperature is <b>−${a}°C</b>. It then <b>rises by ${a+b}°C</b>. What is the new temperature in °C?`,b,[`−${a} + ${a+b}`],sg(b),['nn-neg','nn-neg-add','nn-word']);}
]));
V('NM',mk([
 ()=>{const a=R(2,9),b=R(2,9);return O(ex(`−${a} × ${b}`),`Work out <b>−${a} × ${b}</b>.`,-a*b,['Negative × positive = negative'],sg(-a*b),['nn-neg','nn-neg-mul']);},
 ()=>{const a=R(2,9),b=R(2,9);return O(ex(`−${a} × (−${b})`),`Work out <b>−${a} × (−${b})</b>.`,a*b,['Negative × negative = positive'],sg(a*b),['nn-neg','nn-neg-mul']);},
 ()=>{const b=R(2,9),q=R(2,9);return O(ex(`${b*q} ÷ (−${b})`),`Work out <b>${b*q} ÷ (−${b})</b>.`,-q,['Positive ÷ negative = negative'],sg(-q),['nn-neg','nn-neg-mul']);},
 ()=>{const b=R(2,9),q=R(2,9);return O(ex(`−${b*q} ÷ (−${b})`),`Work out <b>−${b*q} ÷ (−${b})</b>.`,q,['Negative ÷ negative = positive'],sg(q),['nn-neg','nn-neg-mul']);},
 ()=>{const a=R(2,4),b=R(2,4),c=R(2,4);return O(ex(`(−${a}) × (−${b}) × (−${c})`),`Work out <b>(−${a}) × (−${b}) × (−${c})</b>.`,-a*b*c,[`(−${a}) × (−${b}) = ${a*b}`,`${a*b} × (−${c})`],sg(-a*b*c),['nn-neg','nn-neg-mul']);}
]));
/* ===== BIDMAS, inverse ===== */
V('BD',mk([
 ()=>{const a=R(2,9),b=R(2,9),c=R(2,9);return O(ex(`${a} + ${b} × ${c}`),`Work out <b>${a} + ${b} × ${c}</b>.`,a+b*c,['Multiply before you add',`${b} × ${c} = ${b*c}`,`${a} + ${b*c}`],String(a+b*c),['nn-bidmas']);},
 ()=>{const a=R(2,9),b=R(2,9),c=R(2,9);return O(ex(`(${a} + ${b}) × ${c}`),`Work out <b>(${a} + ${b}) × ${c}</b>.`,(a+b)*c,['Brackets first',`${a} + ${b} = ${a+b}`,`${a+b} × ${c}`],String((a+b)*c),['nn-bidmas','nn-brackets']);},
 ()=>{const c=R(2,6),b=R(2,6),a=R(20,50);return O(ex(`${a} − ${b*c} ÷ ${c}`),`Work out <b>${a} − ${b*c} ÷ ${c}</b>.`,a-b,['Divide before you subtract',`${b*c} ÷ ${c} = ${b}`],String(a-b),['nn-bidmas']);},
 ()=>{const a=R(2,5),b=R(2,9);return O(ex(`${b} + ${a}<sup>2</sup> × 2`),`Work out <b>${b} + ${a}² × 2</b>.`,b+a*a*2,['Powers first, then multiply, then add',`${a}² = ${a*a}`,`${a*a} × 2 = ${a*a*2}`],String(b+a*a*2),['nn-bidmas','nn-powers']);},
 ()=>{const a=R(2,5),b=R(1,4),c=R(2,6);return O(ex(`(${a} + ${b})<sup>2</sup> − ${c}`),`Work out <b>(${a} + ${b})² − ${c}</b>.`,(a+b)**2-c,['Brackets, then power, then subtract',`(${a+b})² = ${(a+b)**2}`],String((a+b)**2-c),['nn-bidmas','nn-powers','nn-brackets']);},
 ()=>{const a=R(2,9),b=R(2,5),c=R(2,5),d=R(1,9);return O(ex(`${a} × ${b} + ${c} × ${d}`),`Work out <b>${a} × ${b} + ${c} × ${d}</b>.`,a*b+c*d,[`${a} × ${b} = ${a*b}`,`${c} × ${d} = ${c*d}`,'Add'],String(a*b+c*d),['nn-bidmas']);},
 ()=>{const a=R(2,6),b=R(2,5),c=R(3,9);return O(ex(`(${a*b} + ${c*a}) ÷ ${a}`),`Work out <b>(${a*b} + ${c*a}) ÷ ${a}</b>.`,b+c,[`Brackets first: ${a*b} + ${c*a} = ${a*b+c*a}`,`${a*b+c*a} ÷ ${a}`],String(b+c),['nn-bidmas','nn-brackets']);}
]));
V('IV',mk([
 ()=>{const a=R(12,40),b=R(11,19),p=a*b;return O(ex(`${a} × ${b} = ${p}`),`<b>${a} × ${b} = ${p}</b>. Use the inverse to work out <b>${p} ÷ ${b}</b>.`,a,['Division is the inverse of multiplication'],String(a),['nn-inverse']);},
 ()=>{const a=R(12,40),b=R(11,19),p=a*b;return O(ex(`${p} ÷ ${a} = ${b}`),`<b>${p} ÷ ${a} = ${b}</b>. Use the inverse to work out <b>${b} × ${a}</b>.`,p,['Multiplication is the inverse of division'],String(p),['nn-inverse']);},
 ()=>{const a=R(120,990),b=R(12,99);return O(ex(`${a+b} − ${b} = ${a}`),`<b>${a+b} − ${b} = ${a}</b>. Use the inverse to work out <b>${a} + ${b}</b>.`,a+b,['Addition is the inverse of subtraction'],String(a+b),['nn-inverse']);}
]));
/* ===== rounding, estimating, bounds ===== */
V('RD',mk([
 ()=>{const n=R(100,999)/10+R(1,9)/100;const v=Math.round(n*10+1e-9)/10;const d=Math.abs(n*10-Math.floor(n*10)-.5);if(d<.001)return 0;return O(ex(String(f(n))),`Round <b>${f(n)}</b> to <b>1 decimal place</b>.`,v,[`Look at the second decimal digit`,`${f(n)} ≈ ${v.toFixed(1)}`],v.toFixed(1),['nn-round','nn-dp']);},
 ()=>{const n=R(1000,9999)/1000;const v=Math.round(n*100+1e-9)/100;if(Math.abs(n*100-Math.floor(n*100)-.5)<.001)return 0;return O(ex(String(n)),`Round <b>${n}</b> to <b>2 decimal places</b>.`,v,['Look at the third decimal digit'],v.toFixed(2),['nn-round','nn-dp']);},
 ()=>{const n=R(100,9999)/100;const v=Math.round(n);if(Math.abs(n-Math.floor(n)-.5)<.001)return 0;return O(ex(String(n)),`Round <b>${n}</b> to the <b>nearest whole number</b>.`,v,['Look at the first decimal digit'],String(v),['nn-round']);},
 ()=>{const n=pick([3.996,4.995,6.0049,2.9996,7.0951,9.996]);const dp=pick([1,2]);const v=Math.round(n*10**dp+1e-9)/10**dp;return O(ex(String(n)),`Round <b>${n}</b> to <b>${dp} decimal place${dp>1?'s':''}</b>.`,v,[`${n} ≈ ${v.toFixed(dp)}`],v.toFixed(dp),['nn-round','nn-dp']);},
 ()=>{const n=R(1000,99999),pos=pick([[10,'ten'],[100,'hundred'],[1000,'thousand']]);const v=Math.round(n/pos[0])*pos[0];if(Math.abs(n/pos[0]-Math.floor(n/pos[0])-.5)<.001)return 0;return O(ex(String(n)),`Round <b>${n}</b> to the <b>nearest ${pos[1]}</b>.`,v,[`Look at the digit to the right of the ${pos[1]}s column`],String(v),['nn-round']);}
]));
V('RF',mk([
 ()=>{const n=R(1000,99999),v=Number(n.toPrecision(1));if(String(n)[1]==='5'&&String(n).length>1&&/^5/.test(String(n).slice(1)))return 0;return O(ex(String(n)),`Round <b>${n}</b> to <b>1 significant figure</b>.`,v,['The first significant figure is the first non-zero digit',`${n} ≈ ${v}`],String(v),['nn-round','nn-sf']);},
 ()=>{const n=R(1000,99999),v=Number(n.toPrecision(2));if(/^\d\d5/.test(String(n)))return 0;return O(ex(String(n)),`Round <b>${n}</b> to <b>2 significant figures</b>.`,v,[`${n} ≈ ${v}`],String(v),['nn-round','nn-sf']);},
 ()=>{const n=R(1000,99999)/ pick([100,1000]);const v=Number(n.toPrecision(3));if(Math.abs(Number(n.toPrecision(10))-v)<1e-12)return 0;const s=String(n).replace('.','');if(/^\d\d\d5$/.test(s))return 0;return O(ex(String(n)),`Round <b>${n}</b> to <b>3 significant figures</b>.`,v,[`${n} ≈ ${v}`],String(v),['nn-round','nn-sf']);},
 ()=>{const n=R(11,99)/ pick([1000,10000]);const v=Number(n.toPrecision(1));if(/^\d5/.test(String(n).replace(/^0\.0*/,'')))return 0;return O(ex(String(n)),`Round <b>${n}</b> to <b>1 significant figure</b>.`,v,['Leading zeros are not significant',`${n} ≈ ${v}`],String(v),['nn-round','nn-sf','nn-decimals']);},
 ()=>{const n=R(1001,9999)/1000,d=Number(n.toPrecision(2));return O(ex(String(n)),`Round <b>${n}</b> to <b>2 significant figures</b>.`,d,[`${n} ≈ ${d}`],String(d),['nn-round','nn-sf']);}
]));
V('ES',mk([
 ()=>{const a=R(31,69),b=R(11,29);const A=Math.round(a/10)*10,B=Math.round(b/10)*10;return O(ex(`${a} × ${b}`),`Estimate <b>${a} × ${b}</b> by rounding each number to <b>1 significant figure</b>.`,A*B,[`${a} ≈ ${A}, ${b} ≈ ${B}`,`${A} × ${B}`],String(A*B),['nn-estimate','nn-sf']);},
 ()=>{const a=R(31,89)/10,b=R(21,59)/10;const A=Math.round(a),B=Math.round(b);return O(ex(`${a} × ${b}`),`Estimate <b>${a} × ${b}</b> by rounding each number to <b>1 significant figure</b>.`,A*B,[`${a} ≈ ${A}, ${b} ≈ ${B}`,`${A} × ${B}`],String(A*B),['nn-estimate','nn-sf']);},
 ()=>{const b=pick([0.52,0.48,0.51,0.49]),a=pick([39.6,41.2,38.7,40.3]);return O(ex(`${a} ÷ ${b}`),`Estimate <b>${a} ÷ ${b}</b> by rounding each number to <b>1 significant figure</b>.`,80,[`${a} ≈ 40, ${b} ≈ 0.5`,`40 ÷ 0.5 = 80`],'80',['nn-estimate','nn-sf','nn-dec-div']);},
 ()=>{const a=pick([4.9,5.1,4.8,5.2]),b=pick([20.3,19.7,20.4,19.6]),c=pick([0.48,0.52,0.51,0.49]);return O(ex(`(${a} × ${b}) ÷ ${c}`),`Estimate <b>(${a} × ${b}) ÷ ${c}</b> by rounding each number to <b>1 significant figure</b>.`,200,[`${a} ≈ 5, ${b} ≈ 20, ${c} ≈ 0.5`,`(5 × 20) ÷ 0.5 = 100 ÷ 0.5 = 200`],'200',['nn-estimate','nn-sf']);}
]));
V('TR',mk([
 ()=>{const n=R(1000,9999)/1000;const v=Math.floor(n*10)/10;return O(ex(String(n)),`<b>Truncate</b> <b>${n}</b> to <b>1 decimal place</b>. (Cut it off: do not round.)`,v,['Just remove the digits after the 1st decimal place'],v.toFixed(1),['nn-trunc','nn-dp']);},
 ()=>{const n=R(10000,99999)/10000;const v=Math.floor(n*100)/100;return O(ex(String(n)),`<b>Truncate</b> <b>${n}</b> to <b>2 decimal places</b>.`,v,['Cut off after the 2nd decimal place'],v.toFixed(2),['nn-trunc','nn-dp']);},
 ()=>{const n=R(100,999)/100;const v=Math.floor(n*10)/10,r=Math.round(n*10+1e-9)/10;if(Math.abs(v-r)<1e-9)return 0;return O(ex(String(n)),`<b>${n}</b> is <b>truncated</b> to 1 d.p. How much <b>smaller</b> is the truncated number than ${n}?`,r6(n-v),[`Truncated: ${v.toFixed(1)}`,`${n} − ${v.toFixed(1)}`],String(r6(n-v)),['nn-trunc','nn-dp']);}
]));
V('EI',mk([
 ()=>{const n=(R(11,99)/10).toFixed(1);return O(ex(`x = ${n}`),`<b>x = ${n}</b> to <b>1 decimal place</b>. What is the <b>lower bound</b> of x?`,r6(+n-0.05),['Half of 0.1 is 0.05',`${n} − 0.05`],String(r6(+n-0.05)),['nn-errint','nn-bounds']);},
 ()=>{const n=(R(11,99)/10).toFixed(1);return O(ex(`x = ${n}`),`<b>x = ${n}</b> to <b>1 decimal place</b>. What is the <b>upper bound</b> of x?`,r6(+n+0.05),['Half of 0.1 is 0.05',`${n} + 0.05`],String(r6(+n+0.05)),['nn-errint','nn-bounds']);},
 ()=>{const n=R(2,9)*10;return O(ex(`${n}`),`A number is <b>${n}</b> to the <b>nearest 10</b>. What is its <b>lower bound</b>?`,n-5,['Half of 10 is 5',`${n} − 5`],String(n-5),['nn-errint','nn-bounds']);},
 ()=>{const n=R(12,99);return O(ex(`${n} cm`),`A length is <b>${n} cm</b> to the <b>nearest cm</b>. What is its <b>upper bound</b> in cm?`,n+0.5,['Half of 1 is 0.5'],String(n+0.5),['nn-errint','nn-bounds']);}
]));
V('BN',mk([
 ()=>{const n=R(2,9)*100;return O(ex(`${n}`),`A number is <b>${n}</b> to the <b>nearest 100</b>. What is the <b>upper bound</b>?`,n+50,['Half of 100 is 50',`${n} + 50`],String(n+50),['nn-bounds']);},
 ()=>{const n=R(21,99)/100;return O(ex(`${n}`),`A number is <b>${n}</b> to <b>2 decimal places</b>. What is the <b>lower bound</b>?`,r6(n-0.005),['Half of 0.01 is 0.005'],String(r6(n-0.005)),['nn-bounds','nn-dp']);},
 ()=>{const n=R(12,60)*5;return O(ex(`${n} g`),`A mass is <b>${n} g</b> to the <b>nearest 5 g</b>. What is the <b>upper bound</b>?`,n+2.5,['Half of 5 is 2.5'],String(n+2.5),['nn-bounds']);},
 ()=>{const l=R(12,90);return O(ex(`${l-0.5} ≤ x &lt; ?`),`A number is <b>${l}</b> to the nearest whole number. Its error interval is <b>${l-0.5} ≤ x &lt; ?</b>. What is the missing upper limit?`,l+0.5,['Half of 1 is 0.5',`${l} + 0.5`],String(l+0.5),['nn-errint','nn-bounds','nn-missing']);},
 ()=>{const a=R(3,9)*10;return O(ex(`${a} m`),`The length of a field is <b>${a} m</b> to the <b>nearest 10 m</b>. What is the <b>difference</b> between its upper and lower bounds?`,10,['Upper bound − lower bound = the rounding unit',`${a+5} − ${a-5} = 10`],'10',['nn-bounds']);}
]));
V('BC',mk([
 ()=>{const a=R(5,20),b=R(5,20);return O(ex(`a = ${a}, b = ${b}`),`<b>a = ${a}</b> and <b>b = ${b}</b>, both to the <b>nearest whole number</b>. Find the <b>upper bound</b> of <b>a + b</b>.`,a+b+1,[`Upper bound of a = ${a+0.5}, of b = ${b+0.5}`,`${a+0.5} + ${b+0.5}`],String(a+b+1),['nn-calc-bounds','nn-bounds']);},
 ()=>{const a=R(10,30),b=R(3,9);return O(ex(`a = ${a}, b = ${b}`),`<b>a = ${a}</b> and <b>b = ${b}</b>, both to the <b>nearest whole number</b>. Find the <b>lower bound</b> of <b>a − b</b>. (Use the lowest a and the highest b.)`,a-b-1,[`Lower bound of a = ${a-0.5}`,`Upper bound of b = ${b+0.5}`,`${a-0.5} − ${b+0.5}`],String(a-b-1),['nn-calc-bounds','nn-bounds']);},
 ()=>{const a=R(3,9),b=R(3,9);const v=(a+.5)*(b+.5);return O(ex(`a = ${a}, b = ${b}`),`<b>a = ${a}</b> and <b>b = ${b}</b>, both to the <b>nearest whole number</b>. Find the <b>upper bound</b> of <b>a × b</b>.`,v,[`${a+0.5} × ${b+0.5}`],f(v),['nn-calc-bounds','nn-bounds']);},
 ()=>{const a=R(3,9),b=R(3,9);const v=(a-.5)*(b-.5);return O(ex(`a = ${a}, b = ${b}`),`<b>a = ${a}</b> and <b>b = ${b}</b>, both to the <b>nearest whole number</b>. Find the <b>lower bound</b> of <b>a × b</b>.`,v,[`${a-0.5} × ${b-0.5}`],f(v),['nn-calc-bounds','nn-bounds']);}
]));
/* ===== multiples, divisibility, factors, HCF, LCM ===== */
V('MU',mk([
 ()=>{const n=R(3,9),m=R(5,12)*n;return O(ex(`multiples of ${n}`),`What is the <b>smallest multiple of ${n}</b> that is <b>bigger than ${m+1}</b>?`,m+n,[`${n}, ${2*n}, ${3*n}, …`,`Multiples near ${m}: ${m}, ${m+n}`],String(m+n),['nn-multiple']);},
 ()=>{const n=R(3,9),k=R(8,16);return O(ex(`multiples of ${n}`),`How many multiples of <b>${n}</b> are there from <b>1 to ${n*k+1}</b>?`,k,[`${n*k+1} ÷ ${n} = ${k} remainder 1`],String(k),['nn-multiple']);},
 ()=>{const n=R(4,9),k=R(5,10);return O(ex(`${n} × ${k}`),`What is the <b>${k}th multiple</b> of <b>${n}</b>?`,n*k,[`${n} × ${k}`],String(n*k),['nn-multiple']);}
]));
V('DV',mk([
 ()=>{const a=R(1,9),c=R(1,9);let d=0;while((a+d+c)%3)d++;return O(ex(`${a}${'□'}${c}`),`Which is the <b>smallest digit</b> that goes in the box so that <b>${a}□${c}</b> is divisible by <b>3</b>? (A number is divisible by 3 if its digits add to a multiple of 3.)`,d,[`${a} + □ + ${c} must be a multiple of 3`,`${a+c} + ${d} = ${a+c+d}`],String(d),['nn-divisible']);},
 ()=>{const a=R(1,9),c=R(1,9);let d=0;while((a+d+c)%9)d++;return O(ex(`${a}□${c}`),`Which <b>digit</b> goes in the box so that <b>${a}□${c}</b> is divisible by <b>9</b>? (The digits must add to a multiple of 9.)`,d,[`${a} + □ + ${c} = a multiple of 9`,`${a+c} + ${d} = ${a+c+d}`],String(d),['nn-divisible']);},
 ()=>{const h=R(1,9),t=R(0,9);let o=0;while((t*10+o)%4)o++;return O(ex(`${h}${t}□`),`Which is the <b>smallest digit</b> that goes in the box so that <b>${h}${t}□</b> is divisible by <b>4</b>? (Check the last two digits.)`,o,[`The last two digits ${t}□ must be divisible by 4`,`${t}${o} ÷ 4 = ${(t*10+o)/4}`],String(o),['nn-divisible']);},
 ()=>{const a=R(1,9),b=R(1,9),m=pick([[6,'6'],[2,'2']]);let c=0;while((a+b+c)%3||c%2)c++;if(c>8)return 0;return O(ex(`${a}${b}□`),`Which is the <b>smallest digit</b> that goes in the box so that <b>${a}${b}□</b> is divisible by <b>6</b>? (It must be even and the digits must add to a multiple of 3.)`,c,[`Digits add to ${a+b}+□ which must be a multiple of 3, and □ must be even`],String(c),['nn-divisible']);}
]));
V('PF',mk([
 ()=>{const a=R(1,3),b=R(1,2),c=pick([5,7]),n=2**a*3**b*c;const e=fac(n);return O(ex(String(n)),`Write <b>${n}</b> as a product of prime factors: 2<sup>a</sup> × 3<sup>b</sup> × ${c}. Find <b>a</b>.`,a,[`${n} = ${facS(n)}`],`a = ${a}`,['nn-primefac']);},
 ()=>{const n=pick([12,18,20,24,28,30,36,40,45,48,50,60,72,80,90,100]);const o=fac(n);const cnt=Object.values(o).reduce((s,x)=>s+x,0);return O(ex(String(n)),`Write <b>${n}</b> as a product of prime factors. How many prime factors are there <b>altogether</b> (counting repeats)?`,cnt,[`${n} = ${facS(n)}`,`Count: ${Object.entries(o).map(([p,e])=>e).join(' + ')}`],String(cnt),['nn-primefac']);},
 ()=>{const n=pick([36,48,60,72,84,90,120,126,150,180]);const o=fac(n);const P=Object.keys(o).length;return O(ex(String(n)),`<b>${n} = ${facS(n)}</b>. How many <b>different</b> prime numbers are in this product?`,P,[`The primes are ${Object.keys(o).join(', ')}`],String(P),['nn-primefac']);},
 ()=>{const n=pick([24,36,40,54,60,72,90,100,120]);const o=fac(n);const s=Object.keys(o).reduce((a,p)=>a+Number(p)*o[p],0);return O(ex(String(n)),`Write <b>${n}</b> as a product of prime factors, then <b>add up</b> all the prime factors (counting repeats). For example 12 = 2 × 2 × 3 gives 7.`,Object.entries(o).reduce((a,[p,e])=>a+Number(p)*e,0),[`${n} = ${facS(n)}`,'Add them: '+Object.entries(o).map(([p,e])=>Array(e).fill(p).join(' + ')).join(' + ')],String(Object.entries(o).reduce((a,[p,e])=>a+Number(p)*e,0)),['nn-primefac']);},
 ()=>{const n=pick([60,72,90,120,150,180,200,210,300]);return O(ex(String(n)),`<b>${n} = ${facS(n)}</b>. What is the <b>largest prime factor</b> of ${n}?`,Math.max(...Object.keys(fac(n)).map(Number)),['Look at the primes in the product'],String(Math.max(...Object.keys(fac(n)).map(Number))),['nn-primefac']);}
]));
V('HC',mk([
 ()=>{const g=R(2,9),a=R(2,5),b=R(2,5);if(g2(a,b)!==1||a===b)return 0;return O(ex(`${g*a} and ${g*b}`),`Find the <b>highest common factor (HCF)</b> of <b>${g*a}</b> and <b>${g*b}</b>.`,g,[`Factors of ${g*a}: ${[...Array(g*a)].map((_,i)=>i+1).filter(x=>(g*a)%x===0).join(', ')}`,`Factors of ${g*b}: ${[...Array(g*b)].map((_,i)=>i+1).filter(x=>(g*b)%x===0).join(', ')}`,`The biggest one in both is ${g}`],String(g),['nn-hcf']);},
 ()=>{const g=R(2,12),a=R(2,7),b=R(2,7);if(g2(a,b)!==1||a===b)return 0;return O(ex(`${g*a} and ${g*b}`),`Find the <b>HCF</b> of <b>${g*a}</b> and <b>${g*b}</b>.`,g,[`Both numbers are multiples of ${g}`],String(g),['nn-hcf']);},
 ()=>{const g=R(2,8),a=R(2,5),b=R(2,5),c=R(2,5);if(g2(g2(a,b),c)!==1||new Set([a,b,c]).size<3)return 0;return O(ex(`${g*a}, ${g*b}, ${g*c}`),`Find the <b>HCF</b> of <b>${g*a}</b>, <b>${g*b}</b> and <b>${g*c}</b>.`,g,[`Each is a multiple of ${g}`],String(g),['nn-hcf']);},
 ()=>{const g=R(2,9),a=R(3,6),b=R(2,5);if(g2(a,b)!==1)return 0;return O(big('✂️'),`Two ribbons are <b>${g*a} m</b> and <b>${g*b} m</b> long. They are cut into <b>equal pieces</b> with no ribbon left over. What is the <b>longest</b> each piece can be (in m)?`,g,['Find the HCF of the two lengths'],`${g} m`,['nn-hcf','nn-word']);}
]));
V('LC',mk([
 ()=>{const a=R(2,9),b=R(2,9);if(a===b||g2(a,b)!==1)return 0;return O(ex(`${a} and ${b}`),`Find the <b>lowest common multiple (LCM)</b> of <b>${a}</b> and <b>${b}</b>.`,a*b,[`Multiples of ${a}: ${[1,2,3,4,5,6,7,8,9,10].map(i=>a*i).join(', ')}…`,`Multiples of ${b}: ${[1,2,3,4,5,6,7,8,9,10].map(i=>b*i).join(', ')}…`],String(a*b),['nn-lcm']);},
 ()=>{const a=R(4,12),b=R(4,12);if(a===b||g2(a,b)===1)return 0;return O(ex(`${a} and ${b}`),`Find the <b>LCM</b> of <b>${a}</b> and <b>${b}</b>.`,l2(a,b),[`HCF = ${g2(a,b)}`,`LCM = ${a} × ${b} ÷ ${g2(a,b)}`],String(l2(a,b)),['nn-lcm']);},
 ()=>{const a=R(2,6),b=R(2,6),c=R(2,6);if(new Set([a,b,c]).size<3)return 0;const L=l2(l2(a,b),c);if(L>120)return 0;return O(ex(`${a}, ${b}, ${c}`),`Find the <b>LCM</b> of <b>${a}</b>, <b>${b}</b> and <b>${c}</b>.`,L,['Find the smallest number all three divide into'],String(L),['nn-lcm']);},
 ()=>{const a=R(6,20),b=R(6,20);if(a===b)return 0;return O(ex(`${a} and ${b}`),`Find the <b>LCM</b> of <b>${a}</b> and <b>${b}</b>.`,l2(a,b),[`LCM = ${a} × ${b} ÷ HCF = ${a*b} ÷ ${g2(a,b)}`],String(l2(a,b)),['nn-lcm']);}
]));
V('HL',mk([
 ()=>{const a=R(3,9),b=R(3,9);if(a===b||g2(a,b)!==1)return 0;return O(big('🔔'),`Two bells ring together at 12:00. One rings every <b>${a} minutes</b> and the other every <b>${b} minutes</b>. After how many minutes do they next ring together?`,a*b,['Find the LCM of the two times'],`${a*b} minutes`,['nn-lcm','nn-word']);},
 ()=>{const a=pick([6,8,10,12,15]),b=pick([9,12,14,18,20]);if(a===b)return 0;return O(big('🚌'),`A bus leaves every <b>${a} minutes</b> and a tram every <b>${b} minutes</b>. They both leave at 9:00 am. After how many minutes do they next leave together?`,l2(a,b),['Find the LCM'],`${l2(a,b)} minutes`,['nn-lcm','nn-word']);},
 ()=>{const g=R(2,9),a=R(2,6),b=R(2,6),c=R(2,6);if(g2(a,b)!==1||a===b)return 0;return O(big('📦'),`<b>${g*a}</b> pens and <b>${g*b}</b> pencils are shared into identical packs with nothing left over. What is the <b>greatest number of packs</b> that can be made?`,g,['Find the HCF'],String(g),['nn-hcf','nn-word']);},
 ()=>{const a=pick([4,6,8,9,10,12]),b=pick([6,9,10,15]);if(a===b)return 0;const L=l2(a,b);return O(big('🧱'),`A wall is built with bricks that are <b>${a} cm</b> and <b>${b} cm</b> long, laid in two rows starting from the same edge. What is the <b>shortest length</b> (in cm) at which both rows end together?`,L,['Find the LCM'],`${L} cm`,['nn-lcm','nn-word']);}
]));
V('RP',mk([
 ()=>{const n=pick([2,4,5,8,10,20,25]);return O(ex(`reciprocal of ${n}`),`What is the <b>reciprocal</b> of <b>${n}</b>? Type it as a decimal.`,1/n,[`Reciprocal = 1 ÷ ${n}`],String(r6(1/n)),['nn-recip','nn-decimals']);},
 ()=>{const a=R(1,5),b=R(a+1,9);if(g2(a,b)!==1)return 0;return O(ex(`reciprocal of ${a}/${b}`),`The reciprocal of <b>${a}/${b}</b> is <b>${b}/?</b>. Find the missing number.`,a,['Turn the fraction upside down'],`${b}/${a}`,['nn-recip','nn-fraction']);},
 ()=>{const n=pick([0.5,0.25,0.2,0.1,0.125,0.4]);return O(ex(`reciprocal of ${n}`),`What is the <b>reciprocal</b> of <b>${n}</b>?`,1/n,[`1 ÷ ${n}`],String(r6(1/n)),['nn-recip','nn-decimals']);}
]));
/* ===== surds ===== */
V('SI',mk([
 ()=>{const k=R(2,7),r=pick([2,3,5]);return O(ex(`√${k*k*r}`),`Simplify <b>√${k*k*r}</b>. Write it as a√${r}. Find <b>a</b>.`,k,[`${k*k*r} = ${k*k} × ${r}`,`√${k*k} = ${k}`],`${k}√${r}`,['nn-surd','nn-surd-simplify']);},
 ()=>{const k=R(2,5),r=pick([2,3,5,6,7]);return O(ex(`√${k*k*r}`),`<b>√${k*k*r} = a√${r}</b>. Find <b>a</b>.`,k,[`Find the biggest square factor: ${k*k}`],`${k}√${r}`,['nn-surd','nn-surd-simplify']);},
 ()=>{const k=R(2,5),r=pick([2,3,5]),m=R(2,4);return O(ex(`${m}√${k*k*r}`),`Simplify <b>${m}√${k*k*r}</b>. Write it as a√${r}. Find <b>a</b>.`,m*k,[`√${k*k*r} = ${k}√${r}`,`${m} × ${k}`],`${m*k}√${r}`,['nn-surd','nn-surd-simplify']);},
 ()=>{const k=R(2,4),r=pick([2,3,5]);return O(ex(`√${k*k*r}`),`Simplify <b>√${k*k*r}</b> to the form a√b. What is <b>b</b>?`,r,[`${k*k*r} = ${k*k} × ${r}`,`= ${k}√${r}`],`${k}√${r}`,['nn-surd','nn-surd-simplify']);},
 ()=>{const k=R(2,5),r=pick([2,3,5,6]);return O(ex(`√${k*k*r}`),`Simplify <b>√${k*k*r}</b>. What is the <b>number in front of the root</b>?`,k,[`The largest square number dividing ${k*k*r} is ${k*k}`],`${k}√${r}`,['nn-surd','nn-surd-simplify']);}
]));
V('SA',mk([
 ()=>{const a=R(2,6),b=R(2,6),r=pick([2,3,5,7]);return O(ex(`${a}√${r} + ${b}√${r}`),`Simplify <b>${a}√${r} + ${b}√${r}</b>. Write it as k√${r}. Find <b>k</b>.`,a+b,['Add like surds: add the numbers in front'],`${a+b}√${r}`,['nn-surd','nn-surd-calc']);},
 ()=>{const a=R(5,9),b=R(2,4),r=pick([2,3,5,7]);return O(ex(`${a}√${r} − ${b}√${r}`),`Simplify <b>${a}√${r} − ${b}√${r}</b>. Write it as k√${r}. Find <b>k</b>.`,a-b,['Subtract the numbers in front'],`${a-b}√${r}`,['nn-surd','nn-surd-calc']);},
 ()=>{const p=R(2,4),q=R(2,4);const r=pick([2,3]);return O(ex(`√${p*p*r} + √${q*q*r}`),`Simplify <b>√${p*p*r} + √${q*q*r}</b>. Write it as k√${r}. Find <b>k</b>.`,p+q,[`√${p*p*r} = ${p}√${r}`,`√${q*q*r} = ${q}√${r}`,`${p} + ${q}`],`${p+q}√${r}`,['nn-surd','nn-surd-calc','nn-surd-simplify']);},
 ()=>{const p=R(2,4),q=R(1,3),r=pick([2,3,5]);return O(ex(`√${p*p*r} − √${q*q*r}`),`Simplify <b>√${p*p*r} − √${q*q*r}</b>. Write it as k√${r}. Find <b>k</b>.`,p-q,[`${p}√${r} − ${q}√${r}`],`${p-q}√${r}`,['nn-surd','nn-surd-calc','nn-surd-simplify']);}
]));
V('SM',mk([
 ()=>{const r=pick([2,3,5,7,11]);return O(ex(`√${r} × √${r}`),`Work out <b>√${r} × √${r}</b>.`,r,['A root times itself gives the number inside'],String(r),['nn-surd','nn-surd-calc']);},
 ()=>{const a=pick([2,3,5]),b=pick([2,8,18,32,50,12,27].filter(x=>true));const v=Math.sqrt(a*b);if(Math.abs(v-Math.round(v))>1e-9)return 0;return O(ex(`√${a} × √${b}`),`Work out <b>√${a} × √${b}</b>.`,v,[`√${a} × √${b} = √${a*b}`],String(v),['nn-surd','nn-surd-calc']);},
 ()=>{const a=R(2,6),r=pick([2,3,5]);return O(ex(`(${a}√${r})²`),`Work out <b>(${a}√${r})²</b>.`,a*a*r,[`${a}² × (√${r})² = ${a*a} × ${r}`],String(a*a*r),['nn-surd','nn-surd-calc']);},
 ()=>{const a=R(2,6),r=pick([2,3,5,7]);if(a*a<=r)return 0;return O(ex(`(${a} + √${r})(${a} − √${r})`),`Expand and simplify <b>(${a} + √${r})(${a} − √${r})</b>.`,a*a-r,[`${a}² − (√${r})²`,`${a*a} − ${r}`],String(a*a-r),['nn-surd','nn-surd-calc']);}
]));
V('SR',mk([
 ()=>{const a=pick([2,3,5,7]),k=R(2,6);return O(ex(`<span class="fr"><i>${k*a}</i><i>√${a}</i></span>`),`Rationalise the denominator of <b>${k*a}/√${a}</b>. Write the answer as k√${a}. Find <b>k</b>.`,k,[`Multiply top and bottom by √${a}`,`${k*a}√${a} ÷ ${a}`],`${k}√${a}`,['nn-surd','nn-rationalise']);},
 ()=>{const a=pick([2,3,5]),k=R(2,5);return O(ex(`<span class="fr"><i>${k}</i><i>√${a}</i></span>`),`Rationalise the denominator of <b>${k}/√${a}</b>. Write it as (k√${a})/${a}. Find <b>k</b>.`,k,[`Multiply top and bottom by √${a}`,`${k}√${a} / ${a}`],`${k}√${a}/${a}`,['nn-surd','nn-rationalise']);},
 ()=>{const a=pick([2,3,5,7]),k=R(2,5);return O(ex(`<span class="fr"><i>${k}</i><i>√${a}</i></span> × √${a}`),`Work out <b>(${k}/√${a}) × √${a}</b>.`,k,['The roots cancel'],String(k),['nn-surd','nn-rationalise']);}
]));
/* ===== boss mixes ===== */
const MIXES={B1:['PV','DA','DM','DD','NA','NM','BD'],B2:['RD','RF','ES','TR','EI','BN','MU','DV','PF'],B3:['BC','HC','LC','HL','RP','SI','SA','SM','SR']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});

const SK=[
 ['Place value','PV',[1,1,2,2,2]],['Adding and subtracting decimals','DA',[1,2,2,3]],['Multiplying decimals','DM',[2,3,3,3]],['Dividing by decimals','DD',[3,3,4,3]],
 ['Ordering negative numbers','NO',[1,1,2]],['Adding and subtracting negatives','NA',[2,2,2,3,3,2]],['Multiplying and dividing negatives','NM',[3,3,3,3,4]],
 ['Order of operations','BD',[1,1,2,3,4,3,4]],['Inverse operations','IV',[2,2,2]],
 ['Rounding','RD',[2,2,1,3,2]],['Significant figures','RF',[3,3,4,4,3]],['Estimating','ES',[3,3,4,5]],['Truncation','TR',[3,3,4]],
 ['Error intervals','EI',[5,5,5,5]],['Upper and lower bounds','BN',[5,5,5,6,6]],['Calculating with bounds','BC',[7,7,8,8]],
 ['Multiples','MU',[1,2,1]],['Tests of divisibility','DV',[3,3,3,4]],['Prime factors','PF',[3,3,3,4,3]],['Highest common factor','HC',[3,3,4,4]],['Lowest common multiple','LC',[3,4,5,4]],
 ['HCF and LCM problems','HL',[4,4,5,5]],['Reciprocals','RP',[2,3,3]],
 ['Simplifying surds','SI',[6,6,7,6,6]],['Adding and subtracting surds','SA',[7,7,8,8]],['Multiplying surds','SM',[6,7,7,8]],['Rationalising the denominator','SR',[8,9,8]],
 ['Number basics boss mix','B1',null,5],['Rounding, factors and primes boss mix','B2',null,7],['Higher number boss mix','B3',null,9]
];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k+': '+ds.length+' vs '+VN[k]);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__nn={QT,POOL,ENT,VN};

REG.push({id:'numbers',name:'Number Ninja',emoji:'🥷',color:'#e8590c',cat:'Number',qmeta,
 desc:'GCSE number skills: place value, decimals, negative numbers, order of operations, rounding and significant figures, estimating, bounds, multiples, divisibility, prime factors, HCF and LCM, reciprocals and surds. Every question is easy, medium or hard.',
 skills:['place value and decimals','negative numbers','order of operations','rounding and estimating','bounds','factors, HCF and LCM','reciprocals','surds'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'Read the question, tap the box and use the calculator pad to work it out, then press ✓. Use the − key for negative answers. Wrong? Keep trying: after three tries you get a hint. For surds, type the number in front of the root (or the number the question asks for).',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 40h40M34 20v40"/><path d="M70 28h36M70 52h36"/><path d="M74 20l28 40"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Number ninja!'});}});
})();
