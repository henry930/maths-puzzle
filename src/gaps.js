/* ---------- Gap Closer: mixed GCSE skills that fill the last gaps ----------
   Calculator use, mixed numbers, multipliers, exact pi, expanding, algebraic fractions, trial and improvement, graphs, set notation and data.
   One question = one entry (see SK). Answers are numbers typed on the calculator pad. Game id: gaps. */
(function(){
const TAG={'gp-calc':['calculator use','計算機'],'gp-venn':['HCF and LCM from prime factors','質因數求HCF/LCM'],'gp-order':['order fractions','分數大小'],'gp-mixed':['mixed numbers','帶分數'],'gp-fracof':['one quantity as a fraction','分數表示'],'gp-fracword':['fraction problems','分數應用'],'gp-mult':['percentage multipliers','百分比乘數'],'gp-pi':['answers in terms of π','以π表示'],'gp-expand':['expand brackets','展開括號'],'gp-algfrac':['algebraic fractions','代數分式'],'gp-trial':['trial and improvement','試誤法'],'gp-iter':['iteration','迭代'],'gp-simgraph':['simultaneous graphs','聯立圖像'],'gp-simquad':['linear and quadratic simultaneous','線性與二次聯立'],'gp-quadgraph':['solve from a graph','由圖像解方程'],'gp-region':['inequality regions','不等式區域'],'gp-coord':['coordinates','座標'],'gp-curves':['cubic, reciprocal and exponential','曲線'],'gp-tangent':['tangent to a circle','圓的切線'],'gp-protractor':['protractor','量角器'],'gp-combine':['combine transformations','複合變換'],'gp-freq':['relative frequency','相對頻率'],'gp-set':['set notation','集合'],'gp-cond':['conditional probability','條件概率'],'gp-data':['types of data','數據類型'],'gp-mislead':['misleading graphs','誤導圖表'],'gp-word':['real-life problem','生活應用']};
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



const T_=(c,v)=>c===0?'':(c>0?' + ':' − ')+(Math.abs(c)===1?'':Math.abs(c))+v;const lin=(a,b,v='x')=>{let t=(a===1?'':a===-1?'−':sg(a))+v;return b?t+(b>0?' + ':' − ')+Math.abs(b):t;};
const pr=(f,n)=>Array.from({length:n},(_,i)=>f(i+1));





const FGc=FG.C;const {lns,para,twoP}=FG;const dg=x=>x+'°';
const QT={},VN={};const V=(id,arr)=>{VN[id]=arr.length;QT[id]=()=>{const i=R(0,arr.length-1),r=arr[i]();r.v=id+'.'+i;return r;};arr.forEach((g,i)=>{QT[id+'~'+i]=()=>{const r=g();r.v=id+'.'+i;return r;};});};
const mk=arr=>arr.map(g=>()=>int(g));
const frac=(n,d)=>`<span class="fr"><i>${n}</i><i>${d}</i></span>`;
const mixed=(w,n,d)=>`${w} ${n}/${d}`;
V('CU',mk([
 ()=>{const a=R(12,48)/10,b=R(12,48)/10,c=R(2,5);return O(ex(`(${a} + ${b}) × ${c}`),`Use a calculator to work out <b>(${a} + ${b}) × ${c}</b>.`,r6((a+b)*c),['Brackets first: use the bracket keys'],String(r6((a+b)*c)),['gp-calc']);},
 ()=>{const a=R(2,9),b=R(2,9);const v=r6(a*b*100/ (a*b));return O(ex(`${a*b*10} ÷ (${a} × ${b})`),`Use a calculator to work out <b>${a*b*10} ÷ (${a} × ${b})</b>.`,r6(10),['Put the bottom in brackets'],'10',['gp-calc']);},
 ()=>{const a=R(2,9),b=R(1,4);return O(ex(`${a}<sup>${b+1}</sup>`),`Use the power key to work out <b>${a}<sup>${b+2}</sup></b>.`,a**(b+2),['Use the x<sup>y</sup> key'],String(a**(b+2)),['gp-calc','gp-pi'].slice(0,1));},
 ()=>{const a=R(2,9)**2;return O(ex(`√${a*a}`),`Use the square root key to work out <b>√${a*a}</b>.`,a,['√ key'],String(a),['gp-calc']);},
 ()=>{const n=R(1,4),d=pick([2,4,5]);const w=R(1,3);const v=w+n/d;if(n>=d)return 0;return O(ex(`${w} + ${n}/${d}`),`Use the fraction key to work out <b>${w} + ${n}/${d}</b> as a decimal.`,v,[`${n} ÷ ${d} = ${n/d}`],String(v),['gp-calc','gp-mixed']);}
]));
V('HV',mk([
 ()=>{const k=pick([[2,3,4],[2,2,3],[2,3,3]]);const a=2**k[0]*3,b=2**k[1]*3**k[2];return O(ex(`${a} = 2<sup>${k[0]}</sup> × 3<br>${b} = 2<sup>${k[1]}</sup> × 3<sup>${k[2]}</sup>`),`<b>${a} = 2<sup>${k[0]}</sup> × 3</b> and <b>${b} = 2<sup>${k[1]}</sup> × 3<sup>${k[2]}</sup></b>. Find the <b>HCF</b>.`,2**Math.min(k[0],k[1])*3,['Take the smaller power of each prime'],String(2**Math.min(k[0],k[1])*3),['gp-venn']);},
 ()=>{const k=pick([[2,3,4],[2,2,3],[1,3,2]]);const a=2**k[0]*3,b=2**k[1]*3**k[2];return O(ex(`${a} = 2<sup>${k[0]}</sup> × 3<br>${b} = 2<sup>${k[1]}</sup> × 3<sup>${k[2]}</sup>`),`<b>${a} = 2<sup>${k[0]}</sup> × 3</b> and <b>${b} = 2<sup>${k[1]}</sup> × 3<sup>${k[2]}</sup></b>. Find the <b>LCM</b>.`,2**Math.max(k[0],k[1])*3**Math.max(1,k[2]),['Take the larger power of each prime'],String(2**Math.max(k[0],k[1])*3**Math.max(1,k[2])),['gp-venn']);},
 ()=>{const a=R(2,4),b=R(2,4);const A=2**a*5,B=2**b*3;return O(ex(`${A} and ${B}`),`<b>${A} = 2<sup>${a}</sup> × 5</b> and <b>${B} = 2<sup>${b}</sup> × 3</b>. Find the <b>HCF</b> of ${A} and ${B}.`,2**Math.min(a,b),['Only the 2s are shared'],String(2**Math.min(a,b)),['gp-venn']);},
 ()=>{const c=pick([[12,18,6,36],[20,30,10,60],[24,36,12,72],[18,24,6,72]]);return O(ex(`${c[0]} and ${c[1]}`),`In a Venn diagram of prime factors of <b>${c[0]}</b> and <b>${c[1]}</b>, the overlap multiplies to <b>${c[2]}</b>. Find the <b>LCM</b> (HCF × the other parts: ${c[0]} × ${c[1]} ÷ ${c[2]}).`,c[3],[`${c[0]} × ${c[1]} ÷ ${c[2]}`],String(c[3]),['gp-venn']);}
]));
V('FO',mk([
 ()=>{const d=pick([[3,4,5,8],[2,3,3,5],[3,5,5,8]]);const a=R(1,2),b=R(1,2);const p=pick([[3,4,5,8],[2,3,7,12],[1,2,5,12]]);const f1=p[0]/p[1],f2=p[2]/p[3];return O(ex(`${p[0]}/${p[1]} and ${p[2]}/${p[3]}`),`Which is <b>bigger</b>: <b>${p[0]}/${p[1]}</b> or <b>${p[2]}/${p[3]}</b>? Type 1 for the first, 2 for the second.`,f1>f2?1:2,[`${p[0]}/${p[1]} = ${r2(f1)}`,`${p[2]}/${p[3]} = ${r2(f2)}`],f1>f2?'first (1)':'second (2)',['gp-order']);},
 ()=>{const x=[[2,3],[3,5],[5,8]];const i=R(0,2);const arr=sh(x);const vals=arr.map(p=>p[0]/p[1]);const mx=vals.indexOf(Math.max(...vals))+1;return O(ex(arr.map(p=>p[0]+'/'+p[1]).join(' , ')),`Which fraction is the <b>largest</b>: <b>${arr.map(p=>p[0]+'/'+p[1]).join(', ')}</b>? Type its position (1, 2 or 3).`,mx,['Change to decimals: '+arr.map(p=>r2(p[0]/p[1])).join(', ')],`position ${mx}`,['gp-order']);},
 ()=>{const x=[[1,2],[3,8],[5,12]];const arr=sh(x);const vals=arr.map(p=>p[0]/p[1]);const mn=vals.indexOf(Math.min(...vals))+1;return O(ex(arr.map(p=>p[0]+'/'+p[1]).join(' , ')),`Which fraction is the <b>smallest</b>: <b>${arr.map(p=>p[0]+'/'+p[1]).join(', ')}</b>? Type its position (1, 2 or 3).`,mn,['Change to decimals: '+arr.map(p=>r2(p[0]/p[1])).join(', ')],`position ${mn}`,['gp-order']);},
 ()=>{const d=pick([4,5,8,10]);const n=R(1,d-2);return O(ex(`${n}/${d} and ${n+1}/${d}`),`Write a fraction with denominator <b>${d}</b> that is between <b>${n}/${d}</b> and <b>${n+2}/${d}</b>. Type the numerator.`,n+1,['Same denominator: pick the numerator in between'],String(n+1),['gp-order']);}
]));
V('MX',mk([
 ()=>{const a=R(1,3),b=R(1,3);return O(ex(`${a}½ + ${b}¼`),`Work out <b>${a}½ + ${b}¼</b>. Give your answer as a decimal.`,a+b+0.75,[`${a+0.5} + ${b+0.25}`],String(a+b+0.75),['gp-mixed']);},
 ()=>{const a=R(3,5),b=R(1,2);return O(ex(`${a}¾ − ${b}½`),`Work out <b>${a}¾ − ${b}½</b>. Give your answer as a decimal.`,a-b+0.25,[`${a+0.75} − ${b+0.5}`],String(a-b+0.25),['gp-mixed']);},
 ()=>{const a=R(1,3),b=R(1,2);return O(ex(`${a}½ × ${b}½`),`Work out <b>${a}½ × ${b}½</b>. Give your answer as a decimal.`,(a+0.5)*(b+0.5),[`${a+0.5} × ${b+0.5}`],String((a+0.5)*(b+0.5)),['gp-mixed']);},
 ()=>{const a=R(2,4),b=R(1,2);const v=(a+0.5)/(b+0.5);if(v!==Math.round(v*100)/100)return 0;return O(ex(`${a}½ ÷ ${b}½`),`Work out <b>${a}½ ÷ ${b}½</b>. Give your answer as a decimal.`,v,[`${a+0.5} ÷ ${b+0.5}`],String(v),['gp-mixed']);},
 ()=>{const a=R(2,4);return O(ex(`${a}½ ÷ ½`),`Work out <b>${a}½ ÷ ½</b>.`,2*a+1,['Dividing by ½ doubles'],String(2*a+1),['gp-mixed']);}
]));
V('FF',mk([
 ()=>{const k=pick([4,5,8,10]),n=R(1,3),t=k*R(2,6);return O(ex(`${n*t/k} out of ${t}`),`Write <b>${n*t/k}</b> as a fraction of <b>${t}</b>, as a decimal.`,n/k,[`${n*t/k} ÷ ${t}`],String(r6(n/k)),['gp-fracof']);},
 ()=>{const k=pick([4,5,10,20]),t=k*R(2,5);return O(ex(`£${t/k*3} of £${t}`),`Write <b>£${t/k*3}</b> as a fraction of <b>£${t}</b>, as a decimal.`,r6(3/k),[`${t/k*3} ÷ ${t}`],String(r6(3/k)),['gp-fracof']);},
 ()=>{const m=R(2,5)*10,k=pick([2,4,5]);return O(ex(`${m/k} min of ${m} min`),`What fraction of <b>${m} minutes</b> is <b>${m/k} minutes</b>? Give it as a decimal.`,r6(1/k),[`${m/k} ÷ ${m}`],String(r6(1/k)),['gp-fracof']);},
 ()=>{const b=R(2,6)*10;return O(ex(`${b} cm of ${2*b} cm`),`What fraction of <b>${2*b} cm</b> is <b>${b} cm</b>? Give it as a decimal.`,0.5,[`${b} ÷ ${2*b}`],'0.5',['gp-fracof']);}
]));
V('FW',mk([
 ()=>{const k=R(2,5),n=k+R(1,3),b=R(3,9);const t=n*b/(n-k)*0+0;const tot=n*b;return O(big('🏫'),`In a class, <b>${n-k}/${n}</b> of the students are girls. There are <b>${k*b}</b> boys. How many students are there altogether?`,tot,[`Boys are ${k}/${n}`,`1/${n} = ${b}`,`${n} × ${b}`],String(tot),['gp-fracword','gp-word']);},
 ()=>{const t=R(2,8)*12;return O(big('🍫'),`Amy eats <b>1/3</b> of a bar and Ben eats <b>1/4</b> of it. The bar has <b>${t}</b> pieces. How many pieces are left?`,t-t/3-t/4,[`${t/3} + ${t/4} eaten`],String(t-t/3-t/4),['gp-fracword','gp-word']);},
 ()=>{const a=R(2,6)*10;return O(big('💰'),`Sam spends <b>2/5</b> of his money and has <b>£${3*a}</b> left. How much did he start with (£)?`,5*a,[`3/5 is £${3*a}`,`1/5 = £${a}`],'£'+5*a,['gp-fracword','gp-word']);},
 ()=>{const t=R(2,6)*20;return O(big('📚'),`A book has <b>${t}</b> pages. Mia reads <b>3/5</b> of it, then <b>1/4</b> of the <b>rest</b>. How many pages has she read in total?`,3*t/5+ (2*t/5)/4,[`3/5 = ${3*t/5}`,`Rest = ${2*t/5}`,`1/4 of rest = ${2*t/20}`],String(3*t/5+2*t/20),['gp-fracword','gp-word']);}
]));
V('PM',mk([
 ()=>{const p=pick([5,10,15,20,25,30,40]);return O(ex(`+${p}%`),`What is the <b>multiplier</b> for an <b>increase of ${p}%</b>?`,r6(1+p/100),['100% + '+p+'% = '+(100+p)+'%'],String(r6(1+p/100)),['gp-mult']);},
 ()=>{const p=pick([5,10,15,20,25,30,40]);return O(ex(`−${p}%`),`What is the <b>multiplier</b> for a <b>decrease of ${p}%</b>?`,r6(1-p/100),['100% − '+p+'% = '+(100-p)+'%'],String(r6(1-p/100)),['gp-mult']);},
 ()=>{const p=pick([5,10,20,25,30,40]);return O(ex(`× ${r6(1+p/100)}`),`A price is multiplied by <b>${r6(1+p/100)}</b>. This is an <b>increase</b> of what percentage?`,p,[`${r6(1+p/100)} = ${100+p}%`],p+'%',['gp-mult']);},
 ()=>{const p=pick([5,10,20,25,30,40]);return O(ex(`× ${r6(1-p/100)}`),`A price is multiplied by <b>${r6(1-p/100)}</b>. This is a <b>decrease</b> of what percentage?`,p,[`${r6(1-p/100)} = ${100-p}%`],p+'%',['gp-mult']);},
 ()=>{const p=pick([10,20,25,50]),P=R(2,9)*20;return O(ex(`£${P} × ${r6(1+p/100)}`),`Increase <b>£${P}</b> by <b>${p}%</b> using a multiplier. What is the new price (£)?`,r6(P*(1+p/100)),[`${P} × ${r6(1+p/100)}`],'£'+r6(P*(1+p/100)),['gp-mult']);}
]));
V('PI',mk([
 ()=>{const r=R(2,9);return O(ex(`r = ${r}`),`A circle has radius <b>${r} cm</b>. Its area is <b>kπ</b> cm². Find <b>k</b>.`,r*r,[`πr² = π × ${r*r}`],`${r*r}π`,['gp-pi']);},
 ()=>{const r=R(2,9);return O(ex(`r = ${r}`),`A circle has radius <b>${r} cm</b>. Its circumference is <b>kπ</b> cm. Find <b>k</b>.`,2*r,[`2πr = ${2*r}π`],`${2*r}π`,['gp-pi']);},
 ()=>{const d=R(2,9)*2;return O(ex(`d = ${d}`),`A circle has diameter <b>${d} cm</b>. Its circumference is <b>kπ</b> cm. Find <b>k</b>.`,d,[`πd = ${d}π`],`${d}π`,['gp-pi']);},
 ()=>{const r=R(2,6);return O(ex(`r = ${r}`),`A semicircle has radius <b>${r} cm</b>. Its area is <b>kπ</b> cm². Find <b>k</b>.`,r*r/2,[`½ × π × ${r*r}`],`${r*r/2}π`,['gp-pi']);},
 ()=>{const a=R(2,9)**2;return O(ex(`area ${a}π`),`A circle has area <b>${a}π cm²</b>. What is its <b>radius</b> (cm)?`,Math.sqrt(a),[`r² = ${a}`],String(Math.sqrt(a)),['gp-pi']);}
]));
V('EB',mk([
 ()=>{const a=R(1,5),b=R(2,6);return O(ex(`(x + ${a})(x + ${b})`),`<b>(x + ${a})(x + ${b}) ≡ x² + px + q</b>. Find <b>p</b>.`,a+b,['Add the numbers'],String(a+b),['gp-expand']);},
 ()=>{const a=R(1,5),b=R(2,6);return O(ex(`(x + ${a})(x + ${b})`),`<b>(x + ${a})(x + ${b}) ≡ x² + px + q</b>. Find <b>q</b>.`,a*b,['Multiply the numbers'],String(a*b),['gp-expand']);},
 ()=>{const a=R(1,5),b=R(1,5);return O(ex(`(x − ${a})(x + ${b})`),`<b>(x − ${a})(x + ${b}) ≡ x² + px + q</b>. Find <b>p</b>.`,b-a,[`${b} − ${a}`],sg(b-a),['gp-expand']);},
 ()=>{const a=R(2,4),b=R(1,4),c=R(1,4);return O(ex(`(${a}x + ${b})(x + ${c})`),`<b>(${a}x + ${b})(x + ${c}) ≡ ${a}x² + px + q</b>. Find <b>p</b>.`,a*c+b,[`${a}x × ${c} + ${b} × x`],String(a*c+b),['gp-expand']);},
 ()=>{const a=R(1,3),b=R(1,3),c=R(1,3);return O(ex(`(x + ${a})(x + ${b})(x + ${c})`),`<b>(x + ${a})(x + ${b})(x + ${c}) ≡ x³ + px² + qx + r</b>. Find <b>p</b>.`,a+b+c,['p = the sum of the three numbers'],String(a+b+c),['gp-expand']);},
 ()=>{const a=R(1,3),b=R(1,3),c=R(1,3);return O(ex(`(x + ${a})(x + ${b})(x + ${c})`),`<b>(x + ${a})(x + ${b})(x + ${c}) ≡ x³ + px² + qx + r</b>. Find <b>r</b>.`,a*b*c,['r = the product of the three numbers'],String(a*b*c),['gp-expand']);},
 ()=>{const a=R(2,6);return O(ex(`(x + ${a})(x − ${a})`),`<b>(x + ${a})(x − ${a}) ≡ x² − k</b>. Find <b>k</b>.`,a*a,['Difference of two squares'],String(a*a),['gp-expand']);}
]));
V('AG',mk([
 ()=>{const k=R(2,5),x=R(2,8);return O(ex(`(x² + ${k}x)/x`),`Simplify <b>(x² + ${k}x) ÷ x</b> to <b>x + k</b>. Find <b>k</b>.`,k,['Divide each term by x'],String(k),['gp-algfrac']);},
 ()=>{const a=R(2,4),x=R(2,8);return O(ex(`(${a}x + ${a*2})/${a}`),`Simplify <b>(${a}x + ${a*2}) ÷ ${a}</b> to <b>x + k</b>. Find <b>k</b>.`,2,['Divide each term by '+a],'2',['gp-algfrac']);},
 ()=>{const x=R(2,9);return O(ex(`x/2 + x/4`),`Work out <b>x/2 + x/4</b> when <b>x = ${4*x}</b>.`,3*x,[`${2*x} + ${x}`],String(3*x),['gp-algfrac']);},
 ()=>{const x=R(2,6)*3;return O(ex(`(2/x) × (x²/6)`),`Work out <b>(2/x) × (x²/6)</b> when <b>x = ${x}</b>.`,x/3,['It simplifies to x/3'],String(x/3),['gp-algfrac']);},
 ()=>{const x=R(2,6)*2;return O(ex(`(x/3) ÷ (x/6)`),`Work out <b>(x/3) ÷ (x/6)</b> when <b>x = ${x}</b>.`,2,['It simplifies to 2'],'2',['gp-algfrac']);},
 ()=>{const x=R(2,6);return O(ex(`1/x + 1/x`),`Simplify <b>1/x + 1/x</b> to <b>k/x</b>. Find <b>k</b>.`,2,['Same denominator: add the tops'],'2',['gp-algfrac']);}
]));
V('TI',mk([
 ()=>{const x=pick([2.5,3.5,1.5,4.5]);const v=x**3+x;return O(ex(`f(x) = x³ + x`),`<b>f(x) = x³ + x</b>. Work out <b>f(${x})</b>.`,v,[`${x**3} + ${x}`],String(v),['gp-trial']);},
 ()=>{const x=pick([2.1,2.2,2.3,2.4]);const v=r6(x*x*x-x);return O(ex(`f(x) = x³ − x`),`<b>f(x) = x³ − x</b>. Work out <b>f(${x})</b>.`,v,[`${r6(x**3)} − ${x}`],String(v),['gp-trial']);},
 ()=>{const k=R(3,8);return O(ex(`x³ + x = ${k**3+k}`),`<b>x³ + x = ${k**3+k}</b> has a whole-number solution. Try values to find it.`,k,[`Try x = ${k}: ${k**3} + ${k}`],String(k),['gp-trial']);},
 ()=>{const k=R(2,6);return O(ex(`x² + x = ${k*k+k}`),`<b>x² + x = ${k*k+k}</b> has a positive whole-number solution. Find it by trial.`,k,[`${k*k} + ${k} = ${k*k+k}`],String(k),['gp-trial']);}
]));
V('IT',mk([
 ()=>{const a=R(1,3),x0=R(1,3);return O(ex(`x<sub>n+1</sub> = 2x<sub>n</sub> + ${a}, x<sub>0</sub> = ${x0}`),`<b>x<sub>n+1</sub> = 2x<sub>n</sub> + ${a}</b> and <b>x<sub>0</sub> = ${x0}</b>. Find <b>x<sub>1</sub></b>.`,2*x0+a,[`2 × ${x0} + ${a}`],String(2*x0+a),['gp-iter']);},
 ()=>{const a=R(1,3),x0=R(1,3);const x1=2*x0+a;return O(ex(`x<sub>n+1</sub> = 2x<sub>n</sub> + ${a}, x<sub>0</sub> = ${x0}`),`<b>x<sub>n+1</sub> = 2x<sub>n</sub> + ${a}</b> and <b>x<sub>0</sub> = ${x0}</b>. Find <b>x<sub>2</sub></b>.`,2*x1+a,[`x₁ = ${x1}`,`2 × ${x1} + ${a}`],String(2*x1+a),['gp-iter']);},
 ()=>{const x0=R(2,6);return O(ex(`x<sub>n+1</sub> = 10 − x<sub>n</sub>`),`<b>x<sub>n+1</sub> = 10 − x<sub>n</sub></b> and <b>x<sub>0</sub> = ${x0}</b>. Find <b>x<sub>2</sub></b>.`,x0,[`x₁ = ${10-x0}`,`x₂ = ${x0}`],String(x0),['gp-iter']);},
 ()=>{const x0=R(1,3);const x1=r6((x0*x0+6)/2);return O(ex(`x<sub>n+1</sub> = (x<sub>n</sub>² + 6)/2, x<sub>0</sub> = ${x0}`),`<b>x<sub>n+1</sub> = (x<sub>n</sub>² + 6) ÷ 2</b> and <b>x<sub>0</sub> = ${x0}</b>. Find <b>x<sub>1</sub></b>.`,x1,[`(${x0*x0} + 6) ÷ 2`],String(x1),['gp-iter']);}
]));
V('SG',mk([
 ()=>{const m=R(1,3),c=R(1,3),n=R(1,3);const x=(n-c)/(m-1);if(m===1)return 0;return O(FG.plane({x0:-2,x1:6,y0:-1,y1:10}).line(m,c,FGc.a).line(1,n,FGc.b).svg(),`The graphs of <b>y = ${m}x + ${c}</b> and <b>y = x + ${n}</b> cross. Find the <b>x-coordinate</b> of the crossing point.`,x,[`${m}x + ${c} = x + ${n}`],String(x),['gp-simgraph']);},
 ()=>{const x=R(1,5),y=R(2,9);return O(FG.plane({x0:-1,x1:x+3,y0:-1,y1:y+3}).vline(x,FGc.a).hline(y,FGc.b).svg(),`Two lines <b>x = ${x}</b> and <b>y = ${y}</b> cross. What is <b>x + y</b> at the crossing point?`,x+y,[`The point is (${x}, ${y})`],String(x+y),['gp-simgraph']);},
 ()=>{const x=R(2,5),m=R(2,3);return O(FG.plane({x0:-1,x1:x+3,y0:-1,y1:m*x+3}).line(m,0,FGc.a).hline(m*x,FGc.b).svg(),`The lines <b>y = ${m}x</b> and <b>y = ${m*x}</b> cross. Find the <b>x-coordinate</b>.`,x,[`${m}x = ${m*x}`],String(x),['gp-simgraph']);},
 ()=>{const x=R(2,5);return O(FG.plane({x0:-1,x1:2*x+2,y0:-1,y1:2*x+3}).line(1,1,FGc.a).line(-1,2*x+1,FGc.b).svg(),`The lines <b>y = x + 1</b> and <b>y = ${2*x+1} − x</b> cross at x = ?`,x,[`x + 1 = ${2*x+1} − x`],String(x),['gp-simgraph']);}
]));
V('SQ',mk([
 ()=>{const x=R(2,5);return O(FG.plane({x0:-2,x1:x+2,y0:-2,y1:x*x+3}).curve(X=>X*X).line(x,0,FGc.b).svg(),`Solve <b>y = x²</b> and <b>y = ${x}x</b>. What is the <b>non-zero</b> x?`,x,[`x² = ${x}x`,`x = ${x}`],String(x),['gp-simquad']);},
 ()=>{const k=R(2,5),c=R(1,6);const x=k+c;return O(FG.plane({x0:-1,x1:2*x+1,y0:-2,y1:x*x+6}).curve(X=>X*X).line(2*x,-x*x,FGc.b).svg(),`The line <b>y = ${2*x}x − ${x*x}</b> touches <b>y = x²</b>. Find the <b>x-coordinate</b> of the touching point.`,x,[`x² − ${2*x}x + ${x*x} = 0`,`(x − ${x})² = 0`],String(x),['gp-simquad']);},
 ()=>{const p=R(1,3),q=R(p+1,5);return O(FG.plane({x0:-2,x1:q+2,y0:-2,y1:q*q+3}).curve(X=>X*X).line(p+q,-p*q,FGc.b).svg(),`The line <b>y = ${p+q}x − ${p*q}</b> crosses <b>y = x²</b> twice. What is the <b>larger x</b>?`,q,[`x² − ${p+q}x + ${p*q} = 0`],String(q),['gp-simquad']);},
 ()=>{const x=R(2,5);return O(ex(`x² + y² = ${2*x*x}<br>y = x`),`Solve <b>x² + y² = ${2*x*x}</b> and <b>y = x</b>. What is the <b>positive</b> x?`,x,[`2x² = ${2*x*x}`],String(x),['gp-simquad']);}
]));
V('GQ',mk([
 ()=>{const x=R(2,5);return O(para(X=>X*X,-x-1,x+1,-1,x*x+3,{}),`From the graph of <b>y = x²</b>, solve <b>x² = ${x*x}</b>. Give the <b>positive</b> solution.`,x,['Read across at y = '+x*x+' and down'],String(x),['gp-quadgraph']);},
 ()=>{const p=R(1,4),q=R(p+1,7);return O(para(X=>X*X-(p+q)*X+p*q,-1,q+2,-Math.ceil(((q-p)/2)**2)-1,Math.min(p*q+1,10),{roots:[p,q]}),`The graph of <b>y = x² − ${p+q}x + ${p*q}</b> crosses the x-axis at <b>${p}</b> and <b>${q}</b>. What is the <b>larger solution</b> of <b>x² − ${p+q}x + ${p*q} = 0</b>?`,q,['Solutions are where the graph meets y = 0'],String(q),['gp-quadgraph']);},
 ()=>{const x=R(2,4),c=R(1,5);return O(para(X=>X*X-c,-x-1,x+1,-c-1,x*x+1,{}),`From the graph of <b>y = x² − ${c}</b>, solve <b>x² − ${c} = ${x*x-c}</b>. Give the <b>positive</b> x.`,x,[`Read where y = ${x*x-c}`],String(x),['gp-quadgraph']);},
 ()=>{const p=R(2,5);return O(para(X=>X*X-p*p,-p-2,p+2,-p*p-2,6,{roots:[-p,p]}),`The graph of <b>y = x² − ${p*p}</b> crosses the x-axis at two points. How far apart are they?`,2*p,[`x = ±${p}`],String(2*p),['gp-quadgraph']);}
]));
V('RG',mk([
 ()=>{const a=R(1,4),b=R(1,4);return O(FG.plane({x0:-1,x1:6,y0:-1,y1:9}).region([[1,-1,-a]],'#74c0fc').line(1,a,FGc.a,true).pt(1,a+1+b,'P',FGc.r).svg(),`Is the point <b>(1, ${a+1+b})</b> in the region <b>y &gt; x + ${a}</b>? Type 1 for yes, 0 for no.`,1,[`${a+1+b} &gt; 1 + ${a}`],'yes (1)',['gp-region']);},
 ()=>{const a=R(2,5);return O(FG.plane({x0:-1,x1:6,y0:-1,y1:8}).region([[0,1,a]],'#74c0fc').hline(a,FGc.a,true).pt(3,a+1,'P',FGc.r).svg(),`Is the point <b>(3, ${a+1})</b> in the region <b>y &lt; ${a}</b>? Type 1 for yes, 0 for no.`,0,[`${a+1} is not less than ${a}`],'no (0)',['gp-region']);},
 ()=>{const a=R(3,6);return O(FG.plane({x0:-1,x1:a+3,y0:-1,y1:a+3}).region([[1,1,a]],'#74c0fc').line(-1,a,FGc.a).pt(a-1,1,'P',FGc.r).svg(),`Is the point <b>(${a-1}, 1)</b> in the region <b>x + y ≤ ${a}</b>? Type 1 for yes, 0 for no.`,1,[`${a-1} + 1 = ${a}`],'yes (1)',['gp-region']);},
 ()=>{const a=R(2,4);return O(FG.plane({x0:-1,x1:11,y0:-1,y1:3}).region([[-1,0,-a]],'#74c0fc').vline(a,FGc.a,true).svg(),`How many <b>whole-number</b> x-values from 1 to 10 satisfy <b>x &gt; ${a}</b>?`,10-a,[`x = ${a+1}, …, 10`],String(10-a),['gp-region']);}
]));
V('CO',mk([
 ()=>{const x=R(1,6),y=-R(1,6);return O(FG.plane({x0:-1,x1:7,y0:-7,y1:7,sq:1}).pt(x,y,'P',FGc.a,'ur').pt(x,-y,'?',FGc.r,'dr').seg(x,y,x,-y,'#adb5bd',true).svg(),`Reflect <b>(${x}, −${-y})</b> in the <b>x-axis</b>. What is the new <b>y</b>-coordinate?`,-y,['The y-coordinate changes sign'],String(-y),['gp-coord']);},
 ()=>{const x=-R(1,6),y=R(1,6);return O(FG.plane({x0:-7,x1:7,y0:-1,y1:7,sq:1}).pt(x,y,'P',FGc.a,'ul').pt(-x,y,'?',FGc.r,'ur').seg(x,y,-x,y,'#adb5bd',true).svg(),`Reflect <b>(−${-x}, ${y})</b> in the <b>y-axis</b>. What is the new <b>x</b>-coordinate?`,-x,['The x-coordinate changes sign'],String(-x),['gp-coord']);},
 ()=>{const a=R(1,4)*2,b=R(1,4)*2;return O(FG.plane({x0:-a-1,x1:a+1,y0:-b-1,y1:b+1,tick:2}).pt(-a,-b,'',FGc.a).pt(a,b,'',FGc.a).seg(-a,-b,a,b,'#adb5bd',true).pt(0,0,'M',FGc.g,'ur').svg(),`Find the <b>x-coordinate of the midpoint</b> of <b>(−${a}, −${b})</b> and <b>(${a}, ${b})</b>.`,0,[`(−${a} + ${a}) ÷ 2`],'0',['gp-coord']);},
 ()=>{const a=R(1,5),b=R(1,5);return O(FG.plane({x0:-6,x1:6,y0:-6,y1:6}).pt(-a,b,'P',FGc.r).text(4,5,'1','#adb5bd','middle',18).text(-4,5,'2','#adb5bd','middle',18).text(-4,-5,'3','#adb5bd','middle',18).text(4,-5,'4','#adb5bd','middle',18).svg(),`Which quadrant is <b>(−${a}, ${b})</b> in? Type 1, 2, 3 or 4 (1 = top right, going anticlockwise).`,2,['Negative x, positive y: top left'],'2',['gp-coord']);}
]));
V('CV',mk([
 ()=>{const x=R(2,4);return O(para(X=>2**X,-2,x+3,-1,2**(x+2)+4,{x:x+2}),`Work out <b>y</b> on the graph of <b>y = 2<sup>x</sup></b> when <b>x = ${x+2}</b>.`,2**(x+2),[`2<sup>${x+2}</sup>`],String(2**(x+2)),['gp-curves']);},
 ()=>{const k=pick([2,4,5,10]);return O(para(X=>1/X,-k-1,k+1,-1.5,1.5,{x:k}),`Work out <b>y</b> on the graph of <b>y = 1/x</b> when <b>x = ${k}</b>.`,1/k,[`1 ÷ ${k}`],String(r6(1/k)),['gp-curves']);},
 ()=>{const x=-R(1,3);return O(para(X=>X**3,-4,4,-30,30,{x}),`Work out <b>y</b> on the graph of <b>y = x³</b> when <b>x = −${-x}</b>.`,x**3,[`(−${-x})³`],sg(x**3),['gp-curves']);},
 ()=>{const x=R(2,4);return O(para(X=>3**X,-2,x+1,-1,3**x+4,{x}),`Work out <b>y</b> on the graph of <b>y = 3<sup>x</sup></b> when <b>x = ${x}</b>.`,3**x,[`3<sup>${x}</sup>`],String(3**x),['gp-curves']);}
]));
V('TC',mk([
 ()=>{const t=pick([[3,4],[6,8],[9,12]]);return O((()=>{const R_=Math.hypot(t[0],t[1]),q=FG.plane({x0:-R_-2,x1:R_+2,y0:-R_-2,y1:R_+2,tick:Math.ceil(R_/6)});q.circle(0,0,R_,FGc.a).seg(0,0,t[0],t[1],FGc.b).line(-t[0]/t[1],R_*R_/t[1],FGc.g).pt(t[0],t[1],'P',FGc.r);return q.svg();})(),`The point <b>(${t[0]}, ${t[1]})</b> is on <b>x² + y² = ${t[0]**2+t[1]**2}</b>. The gradient of the radius to this point is ${t[1]}/${t[0]}. The tangent is perpendicular. Find its gradient as a decimal.`,r6(-t[0]/t[1]),[`−${t[0]}/${t[1]}`],String(r6(-t[0]/t[1])),['gp-tangent']);},
 ()=>{const t=pick([[3,4],[6,8]]);return O((()=>{const R_=Math.hypot(t[0],t[1]),q=FG.plane({x0:-R_-2,x1:R_+2,y0:-R_-2,y1:R_+2,tick:Math.ceil(R_/6)});q.circle(0,0,R_,FGc.a).seg(0,0,t[0],t[1],FGc.b).line(-t[0]/t[1],R_*R_/t[1],FGc.g).pt(t[0],t[1],'P',FGc.r);return q.svg();})(),`The point <b>(${t[0]}, ${t[1]})</b> is on a circle with centre the origin. The gradient of the <b>radius</b> is ${t[1]}/${t[0]}. What is the <b>product</b> of the radius gradient and the tangent gradient?`,-1,['Perpendicular gradients multiply to −1'],'−1',['gp-tangent']);}
]));
V('PT',mk([
 ()=>{const a=R(2,6)*10;return O(FG.protractor([180-a]),`An angle reads <b>${a}°</b> on the <b>inner scale</b> of a protractor. What does the <b>outer scale</b> read?`,180-a,['The scales add up to 180°'],`${180-a}°`,['gp-protractor']);},
 ()=>{const a=R(3,8)*10;return O(FG.protractor([a,a+40]),`A line sits at <b>${a}°</b> and another at <b>${a+40}°</b> on the same scale. What is the <b>angle between</b> them?`,40,[`${a+40} − ${a}`],'40°',['gp-protractor']);},
 ()=>{const a=R(2,8)*10;return O(FG.protractor([180-a]),`A line is at <b>${a}°</b> from the <b>left</b> end of a protractor baseline. How many degrees is it from the <b>right</b> end?`,180-a,['The two readings add up to 180°'],`${180-a}°`,['gp-protractor']);},
 ()=>{const a=R(1,3)*10;return O(FG.protractor([a+90]),`Using a protractor, an angle starting at 0° ends at <b>${a+90}°</b>. How many degrees <b>more than a right angle</b> is it?`,a,[`${a+90} − 90`],`${a}°`,['gp-protractor']);}
]));
V('CB',mk([
 ()=>{const a=R(1,4),b=a+R(1,4);return O(FG.plane({x0:-1,x1:b+a+3,y0:-1,y1:5}).poly([[a-1.5,1],[a-.5,1],[a-1.5,3]],'#d3f9d8','#2f9e44').vline(a,FGc.a,true).vline(b,FGc.b,true).svg(),`Reflect a shape in the line <b>x = ${a}</b> and then in the line <b>x = ${b}</b>. This is the same as a translation. How far does it move?`,2*(b-a),['Distance = 2 × the gap between the mirror lines'],String(2*(b-a)),['gp-combine']);},
 ()=>{const a=R(10,40),b=R(10,40);return O(FG.rays([0,a,a+b],[dg(a),dg(b)],{dash:[1]}),`Rotate a shape <b>${a}°</b> anticlockwise about a point, then <b>${b}°</b> anticlockwise about the <b>same</b> point. What single rotation (degrees) is this?`,a+b,[`${a} + ${b}`],`${a+b}°`,['gp-combine']);},
 ()=>{const a=R(1,5),b=R(1,5),c=R(1,5),d=R(1,5);return O(FG.plane({x0:-1,x1:a+c+1,y0:-1,y1:b+d+1}).arrow(0,0,a,b,FGc.a).arrow(a,b,a+c,b+d,FGc.g).svg(),`Translate a shape by <b>(${a}, ${b})</b> then by <b>(${c}, ${d})</b>. What is the <b>top number</b> of the single translation?`,a+c,[`${a} + ${c}`],String(a+c),['gp-combine']);},
 ()=>{const k=R(2,3),m=R(2,3);return O((()=>{const f=FG.free(220,200),q=(n,fill,st)=>f.poly([[15,15],[15+n,15],[15+n,15+n],[15,15+n]],fill,st);q(20*k*m,'#fff3bf','#f59f00');q(20*k,'#e7f5ff',FGc.a);q(20,'#d3f9d8','#2f9e44');f.text(15+20*k*m-6,15+20*k*m+14,'?',FGc.k,'end',12);return f.svg();})(),`Enlarge a shape by scale factor <b>${k}</b>, then enlarge the result by scale factor <b>${m}</b> (same centre). What is the single scale factor?`,k*m,[`${k} × ${m}`],String(k*m),['gp-combine']);}
]));
V('RF',mk([
 ()=>{const n=R(2,6)*100,s=R(1,4)*10+n/6|0;const six=n/5;return O(big('🎲'),`A dice is rolled <b>${n}</b> times and lands on a six <b>${six}</b> times. What is the <b>relative frequency</b> of a six (decimal)?`,r6(six/n),[`${six} ÷ ${n}`],String(r6(six/n)),['gp-freq']);},
 ()=>{const n=R(3,6)*60;return O(big('🎲'),`A fair dice is rolled <b>${n}</b> times. How many sixes do you <b>expect</b>?`,n/6,[`${n} ÷ 6`],String(n/6),['gp-freq']);},
 ()=>{const n=R(2,5)*100,e=n/4,o=e+R(5,20);return O(big('🪙'),`A spinner has 4 equal sections. It is spun <b>${n}</b> times and red comes up <b>${o}</b> times. How many times <b>more</b> than expected is that?`,o-e,[`Expected ${e}`,`${o} − ${e}`],String(o-e),['gp-freq']);},
 ()=>{const n=R(2,5)*100;return O(big('🪙'),`A coin is flipped <b>${n}</b> times and lands on heads <b>${n/2+n/10}</b> times. What is the relative frequency of heads (decimal)?`,r6((n/2+n/10)/n),[`${n/2+n/10} ÷ ${n}`],String(r6((n/2+n/10)/n)),['gp-freq']);}
]));
V('SN',mk([
 ()=>{const a=R(10,20),b=R(8,15),i=R(2,6);return O(ex(`n(A) = ${a}, n(B) = ${b}, n(A ∩ B) = ${i}`),`<b>n(A) = ${a}</b>, <b>n(B) = ${b}</b> and <b>n(A ∩ B) = ${i}</b>. Find <b>n(A ∪ B)</b>.`,a+b-i,[`${a} + ${b} − ${i}`],String(a+b-i),['gp-set']);},
 ()=>{const t=R(30,50),a=R(10,20);return O(ex(`ξ = ${t}, n(A) = ${a}`),`<b>n(ξ) = ${t}</b> and <b>n(A) = ${a}</b>. Find <b>n(A′)</b>.`,t-a,[`${t} − ${a}`],String(t-a),['gp-set']);},
 ()=>{const a=R(10,20),b=R(8,15),u=a+b-R(2,6);return O(ex(`n(A) = ${a}, n(B) = ${b}, n(A ∪ B) = ${u}`),`<b>n(A) = ${a}</b>, <b>n(B) = ${b}</b> and <b>n(A ∪ B) = ${u}</b>. Find <b>n(A ∩ B)</b>.`,a+b-u,[`${a} + ${b} − ${u}`],String(a+b-u),['gp-set']);},
 ()=>{const a=R(4,9),b=R(3,8);return O(ex(`A = {1…${a}}, B = {…}`),`Set <b>A</b> has <b>${a}</b> members and set <b>B</b> has <b>${b}</b>. They share <b>no</b> members. Find <b>n(A ∪ B)</b>.`,a+b,['No overlap: just add'],String(a+b),['gp-set']);}
]));
V('CP',mk([
 ()=>{const t=R(40,60),a=R(15,25),b=R(5,10);return O(ex(`${t} students, ${a} like maths`),`Of <b>${t}</b> students, <b>${a}</b> like maths and, of those, <b>${b}</b> also like art. Find the number who like <b>maths and art</b>.`,b,['Of those…'],String(b),['gp-cond']);},
 ()=>{const m=R(2,5)*10,b=R(1,3)*m/5;return O(ex(`${m} like maths, ${b} of them like art`),`<b>${m}</b> students like maths and <b>${b}</b> of them also like art. A maths-lover is picked. What is <b>P(also likes art)</b> as a decimal?`,r6(b/m),[`${b} ÷ ${m}`],String(r6(b/m)),['gp-cond']);},
 ()=>{const r=R(3,6),b=R(2,5);const n=r+b;return O(big('🎒'),`A bag has <b>${r}</b> red and <b>${b}</b> blue counters. One <b>red</b> counter is taken out and not replaced. What is the number of counters now left in the bag?`,n-1,[`${n} − 1`],String(n-1),['gp-cond']);},
 ()=>{const r=R(3,6),b=R(2,5);const n=r+b;return O(big('🎒'),`A bag has <b>${r}</b> red and <b>${b}</b> blue counters. One red counter is taken and not replaced. How many <b>red</b> counters are left?`,r-1,[`${r} − 1`],String(r-1),['gp-cond']);}
]));
V('TD',mk([
 ()=>{const k=pick([['number of pets',1],['height',2],['shoe size',1],['time to run 100 m',2],['number of goals',1],['weight',2]]);return O(big('📊'),`Is <b>${k[0]}</b> <b>discrete</b> or <b>continuous</b>? Type <b>1</b> for discrete (counted) or <b>2</b> for continuous (measured).`,k[1],['Counted → discrete, measured → continuous'],k[1]===1?'discrete (1)':'continuous (2)',['gp-data']);},
 ()=>{const k=pick([['favourite colour',1],['number of siblings',2],['eye colour',1],['age in years',2]]);return O(big('📊'),`Is <b>${k[0]}</b> <b>qualitative</b> (words, type 1) or <b>quantitative</b> (numbers, type 2)?`,k[1],['Words → qualitative, numbers → quantitative'],k[1]===1?'qualitative (1)':'quantitative (2)',['gp-data']);},
 ()=>{const n=R(2,5)*20;return O(big('📋'),`A survey asks <b>${n}</b> people one question each. How many <b>responses</b> are there?`,n,['One response per person'],String(n),['gp-data']);},
 ()=>{const n=R(5,10)*10,k=R(2,5);return O(big('📋'),`A school has <b>${n*k}</b> students. A sample takes <b>1 in every ${k}</b>. How many students are in the sample?`,n,[`${n*k} ÷ ${k}`],String(n),['gp-data']);}
]));
V('ML',mk([
 ()=>{const lo=R(1,3)*10;const a=lo+R(1,2)*10,b=a+R(2,4)*10;return O(ex(`bars ${a} and ${b}, axis starts at ${lo}`),`A bar chart's axis starts at <b>${lo}</b> instead of 0. Two bars are <b>${a}</b> and <b>${b}</b>. How many times taller does the second bar <b>look</b> than the first? (Use the heights above ${lo}.)`,r6((b-lo)/(a-lo)),[`(${b} − ${lo}) ÷ (${a} − ${lo})`],String(r6((b-lo)/(a-lo))),['gp-mislead']);},
 ()=>{const a=R(2,5)*10,k=pick([2,3]);return O(ex(`${a} → ${a*k}`),`A pictogram shows <b>${a}</b> sales with 1 symbol and <b>${a*k}</b> with ${k} symbols. If the symbols are drawn <b>${k} times as wide AND tall</b>, how many times bigger in area does the second look?`,k*k,['Area scales with the square'],String(k*k),['gp-mislead']);},
 ()=>{const a=R(20,40),b=a+R(2,6);return O(ex(`${a} and ${b}`),`The values are <b>${a}</b> and <b>${b}</b>. What is the <b>actual</b> percentage increase from the first to the second, to the nearest whole number?`,Math.round((b-a)/a*100),[`(${b} − ${a}) ÷ ${a} × 100`],String(Math.round((b-a)/a*100)),['gp-mislead']);},
 ()=>{const a=R(2,6);return O(ex(`3D pie chart`),`A pie chart sector is <b>${a*10}°</b>. What <b>percentage</b> of the whole is it, to the nearest whole number?`,Math.round(a*10/3.6),[`${a*10} ÷ 360 × 100`],`${Math.round(a*10/3.6)}%`,['gp-mislead']);}
]));
const MIXES={G1:['CU','HV','FO','MX','FF','FW','PM','PI'],G2:['EB','AG','TI','IT','SG','SQ','GQ','RG','CO','CV'],G3:['TC','PT','CB','RF','SN','CP','TD','ML']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});
const SK=[
 ['Calculator skills','CU',[2,2,2,2,3]],['HCF and LCM from prime factors','HV',[5,5,5,6]],['Comparing fractions','FO',[2,3,3,3]],['Mixed numbers','MX',[3,3,4,4,3]],
 ['One quantity as a fraction','FF',[3,3,3,3]],['Fraction problems','FW',[4,4,4,5]],['Percentage multipliers','PM',[2,2,3,3,3]],['Answers in terms of π','PI',[3,3,3,5,5]],
 ['Expanding brackets','EB',[4,4,4,5,6,6,5]],['Algebraic fractions','AG',[6,6,6,7,7,5]],['Trial and improvement','TI',[3,4,4,4]],['Iteration','IT',[6,6,6,7]],
 ['Simultaneous equations from graphs','SG',[4,3,4,4]],['Linear and quadratic simultaneous equations','SQ',[8,8,8,8]],['Solving quadratics from graphs','GQ',[3,4,4,5]],
 ['Inequality regions','RG',[4,3,4,3]],['Coordinates in four quadrants','CO',[2,2,3,2]],['Cubic, reciprocal and exponential graphs','CV',[4,3,4,4]],
 ['Tangents to a circle','TC',[8,7]],['Using a protractor','PT',[2,3,3,2]],['Combining transformations','CB',[6,6,5,5]],['Relative frequency','RF',[3,3,4,3]],
 ['Set notation','SN',[5,5,5,3]],['Conditional probability','CP',[6,6,4,4]],['Types of data','TD',[2,2,2,3]],['Misleading graphs','ML',[5,6,5,5]],
 ['Number gaps boss mix','G1',null,4],['Algebra gaps boss mix','G2',null,6],['Geometry and data gaps boss mix','G3',null,7]
];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k+': '+ds.length+' vs '+VN[k]);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__gp={QT,POOL,ENT,VN};

REG.push({id:'gaps',name:'Gap Closer',emoji:'🧩',color:'#5f3dc4',cat:'Number',qmeta,
 desc:'Mixed GCSE skills that fill the last gaps: calculator use, comparing fractions, mixed numbers, percentage multipliers, answers in terms of pi, expanding brackets, algebraic fractions, trial and improvement, iteration, graph skills, set notation, conditional probability and misleading graphs. Every question is easy, medium or hard.',
 skills:['mixed numbers','multipliers','exact π','expanding','algebraic fractions','iteration','graph skills','sets and data'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'Read the question, tap the box and use the calculator pad to work it out, then press ✓. Use the − key for negative answers. For yes/no questions type 1 for yes and 0 for no. Wrong? Keep trying: after three tries you get a hint.',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20h28v14h14v26H34V46H20z"/><path d="M70 28h30v32H70z"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Gap closer!'});}});
})();
