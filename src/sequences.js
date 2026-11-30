/* ---------- Sequence Sprint: GCSE sequences and nth term ----------
   Continue sequences, term-to-term rules, special and geometric sequences, nth term of linear and quadratic sequences, testing terms.
   One question = one entry (see SK). Answers are numbers typed on the calculator pad. Game id: sequences. */
(function(){
const TAG={'sq-continue':['continue a sequence','延續數列'],'sq-term':['term-to-term rule','項與項規則'],'sq-diff':['common difference','公差'],'sq-special':['special sequences','特殊數列'],'sq-geo':['geometric sequences','等比數列'],'sq-pattern':['patterns','圖形規律'],'sq-nth':['nth term','第n項'],'sq-nth-find':['find the nth term','求第n項'],'sq-test':['is it in the sequence','是否屬於數列'],'sq-quad':['quadratic sequences','二次數列'],'sq-missing':['missing terms','缺失項'],'sq-fib':['Fibonacci-type','斐波那契型'],'sq-word':['real-life problem','生活應用']};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'algebra',en:TAG[k][0],zh:TAG[k][1]};});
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


const seq=a=>a.map(sg).join(', ');
const nth=(d,c)=>{const t=d===1?'n':d===-1?'−n':sg(d)+'n';return c===0?t:t+(c>0?' + '+c:' − '+Math.abs(c));};
const nthQ=(a,b,c)=>{let t=(a===1?'':sg(a))+'n<sup>2</sup>';if(b)t+=(b>0?' + ':' − ')+(Math.abs(b)===1?'':Math.abs(b))+'n';if(c)t+=(c>0?' + ':' − ')+Math.abs(c);return t;};
const pr=(f,n)=>Array.from({length:n},(_,i)=>f(i+1));

const QT={},VN={};const V=(id,arr)=>{VN[id]=arr.length;QT[id]=()=>{const i=R(0,arr.length-1),r=arr[i]();r.v=id+'.'+i;return r;};arr.forEach((g,i)=>{QT[id+'~'+i]=()=>{const r=g();r.v=id+'.'+i;return r;};});};
const mk=arr=>arr.map(g=>()=>int(g));
const LS=(d,a)=>pr(n=>a+(n-1)*d,4);
V('NX',mk([
 ()=>{const d=R(2,9),a=R(1,12),s=LS(d,a);return O(ex(seq(s)+', …'),`Find the <b>next term</b>: <b>${seq(s)}, …</b>`,a+4*d,[`The sequence goes up by ${d} each time`,`${s[3]} + ${d}`],String(a+4*d),['sq-continue','sq-diff']);},
 ()=>{const d=R(3,12),a=R(2,9),s=LS(d,a);return O(ex(seq(s)+', …'),`What is the <b>5th term</b> of <b>${seq(s)}, …</b>?`,a+4*d,[`Add ${d} each time`],String(a+4*d),['sq-continue','sq-diff']);},
 ()=>{const d=R(2,9),a=R(30,60),s=LS(-d,a);return O(ex(seq(s)+', …'),`Find the <b>next term</b>: <b>${seq(s)}, …</b>`,a-4*d,[`The sequence goes down by ${d} each time`],String(a-4*d),['sq-continue','sq-diff']);},
 ()=>{const d=R(3,9),a=R(1,8),s=LS(d,a).map(x=>x/10);const n=(a+4*d)/10;return O(ex(seq(s)+', …'),`Find the <b>next term</b>: <b>${seq(s)}, …</b>`,n,[`Add ${d/10} each time`],String(n),['sq-continue','sq-diff']);}
]));
V('NG',mk([
 ()=>{const d=R(3,8),a=R(2,6),s=LS(-d,a);return O(ex(seq(s)+', …'),`Find the <b>next term</b>: <b>${seq(s)}, …</b>`,a-4*d,[`Subtract ${d} each time`,`${sg(s[3])} − ${d}`],sg(a-4*d),['sq-continue','sq-diff']);},
 ()=>{const d=R(2,6),a=-R(10,25),s=LS(d,a);return O(ex(seq(s)+', …'),`Find the <b>next term</b>: <b>${seq(s)}, …</b>`,a+4*d,[`Add ${d} each time`],sg(a+4*d),['sq-continue','sq-diff']);},
 ()=>{const d=R(4,9),a=R(1,5),s=LS(-d,a);return O(ex(seq(s)+', …'),`What is the <b>6th term</b> of <b>${seq(s)}, …</b>?`,a-5*d,[`Go down by ${d} each time`,`5th term ${sg(a-4*d)}`],sg(a-5*d),['sq-continue','sq-diff']);}
]));
V('TT',mk([
 ()=>{const d=R(3,11),a=R(1,9),s=LS(d,a);return O(ex(seq(s)+', …'),`Find the <b>common difference</b> of <b>${seq(s)}, …</b>`,d,['Subtract one term from the next',`${s[1]} − ${s[0]}`],String(d),['sq-term','sq-diff']);},
 ()=>{const d=R(3,9),a=R(40,70),s=LS(-d,a);return O(ex(seq(s)+', …'),`The rule is “<b>subtract k</b>”. Find <b>k</b> for <b>${seq(s)}, …</b>`,d,[`${s[0]} − ${s[1]}`],String(d),['sq-term','sq-diff']);},
 ()=>{const m=R(2,4),a=R(1,4),s=pr(n=>a*m**(n-1),4);return O(ex(seq(s)+', …'),`The rule is “<b>multiply by k</b>”. Find <b>k</b> for <b>${seq(s)}, …</b>`,m,[`${s[1]} ÷ ${s[0]}`],String(m),['sq-term','sq-geo']);}
]));
V('MS',mk([
 ()=>{const d=R(3,9),a=R(2,9),s=LS(d,a);return O(ex(`${s[0]}, ${s[1]}, ?, ${s[3]}`),`Find the <b>missing term</b>: <b>${s[0]}, ${s[1]}, __, ${s[3]}</b>`,s[2],[`Common difference ${d}`,`${s[1]} + ${d}`],String(s[2]),['sq-missing','sq-diff']);},
 ()=>{const d=R(3,9),a=R(2,9),s=LS(d,a);return O(ex(`${s[0]}, ?, ${s[2]}, ${s[3]}`),`Find the <b>missing term</b>: <b>${s[0]}, __, ${s[2]}, ${s[3]}</b>`,s[1],[`Common difference ${d}`,`${s[0]} + ${d}`],String(s[1]),['sq-missing','sq-diff']);},
 ()=>{const d=R(3,9),a=R(2,9);const s=pr(n=>a+(n-1)*d,6);return O(ex(`${s[0]}, ?, ?, ?, ${s[4]}`),`Find the <b>middle</b> missing term (3rd term): <b>${s[0]}, __, __, __, ${s[4]}</b>`,s[2],[`4 steps from ${s[0]} to ${s[4]}: ${s[4]-s[0]} ÷ 4 = ${d}`,`${s[0]} + 2 × ${d}`],String(s[2]),['sq-missing','sq-diff']);},
 ()=>{const d=R(3,8),a=R(2,9);const s=pr(n=>a+(n-1)*d,6);return O(ex(`${s[0]}, ?, ?, ${s[3]}`),`Find the <b>2nd term</b>: <b>${s[0]}, __, __, ${s[3]}</b>`,s[1],[`3 steps: ${s[3]-s[0]} ÷ 3 = ${d}`,`${s[0]} + ${d}`],String(s[1]),['sq-missing','sq-diff']);}
]));
V('SP',mk([
 ()=>{const n=R(5,12);return O(ex('1, 4, 9, 16, …'),`The <b>square numbers</b> are 1, 4, 9, 16, … What is the <b>${n}th</b> square number?`,n*n,[`${n} × ${n}`],String(n*n),['sq-special']);},
 ()=>{const n=R(3,8);return O(ex('1, 8, 27, 64, …'),`The <b>cube numbers</b> are 1, 8, 27, 64, … What is the <b>${n}th</b> cube number?`,n**3,[`${n} × ${n} × ${n}`],String(n**3),['sq-special']);},
 ()=>{const n=R(5,12);return O(ex('1, 3, 6, 10, …'),`The <b>triangular numbers</b> are 1, 3, 6, 10, … What is the <b>${n}th</b> triangular number?`,n*(n+1)/2,['Each time you add one more than before: add 2, add 3, add 4, …',`n(n+1)/2 = ${n}×${n+1}÷2`],String(n*(n+1)/2),['sq-special']);},
 ()=>{const a=R(1,3),b=R(1,4),s=[a,b];for(let i=0;i<4;i++)s.push(s[i]+s[i+1]);return O(ex(seq(s)+', …'),`Each term is the <b>sum of the two before</b>. Find the next term: <b>${seq(s)}, …</b>`,s[4]+s[5],[`${s[4]} + ${s[5]}`],String(s[4]+s[5]),['sq-special','sq-fib']);},
 ()=>{const n=R(5,9);return O(ex('2, 4, 8, 16, …'),`The sequence <b>2, 4, 8, 16, …</b> doubles each time. What is the <b>${n}th</b> term?`,2**n,[`2<sup>${n}</sup>`],String(2**n),['sq-special','sq-geo']);}
]));
V('GE',mk([
 ()=>{const m=R(2,4),a=R(1,5),s=pr(n=>a*m**(n-1),4);return O(ex(seq(s)+', …'),`Find the <b>next term</b>: <b>${seq(s)}, …</b>`,a*m**4,[`Multiply by ${m} each time`],String(a*m**4),['sq-geo','sq-continue']);},
 ()=>{const m=R(2,3),a=R(2,6),s=pr(n=>a*m**(n-1),4);return O(ex(seq(s)+', …'),`What is the <b>6th term</b> of <b>${seq(s)}, …</b>?`,a*m**5,[`Multiply by ${m} each time`,`5th term: ${a*m**4}`],String(a*m**5),['sq-geo']);},
 ()=>{const a=R(2,6)*16,s=pr(n=>a/2**(n-1),4);return O(ex(seq(s)+', …'),`Find the <b>next term</b>: <b>${seq(s)}, …</b>`,a/16,['Halve each time (÷ 2)'],String(a/16),['sq-geo','sq-continue']);},
 ()=>{const m=-2,a=R(1,4),s=pr(n=>a*m**(n-1),4);return O(ex(seq(s)+', …'),`Find the <b>next term</b>: <b>${seq(s)}, …</b>`,a*m**4,['Multiply by −2 each time'],sg(a*m**4),['sq-geo','sq-continue']);},
 ()=>{const m=R(2,4),a=R(2,5);const s=pr(n=>a*m**(n-1),3);return O(ex(`${s[0]}, ${s[1]}, ?, …`),`A sequence goes ${s[0]}, ${s[1]}, __, … by multiplying by the same number each time. Find the <b>3rd term</b>.`,a*m*m,[`Multiplier ${m}`],String(a*m*m),['sq-geo','sq-missing']);},
 ()=>{const m=R(2,3),a=R(1,3);return O(ex(`${a}, ${a*m}, ${a*m*m}, …`),`A <b>geometric sequence</b> starts ${a}, ${a*m}, ${a*m*m}, … Which <b>term number</b> is ${a*m**5}?`,6,[`${a}, ${a*m}, ${a*m*m}, ${a*m**3}, ${a*m**4}, ${a*m**5}`],'6th term',['sq-geo','sq-test']);}
]));
V('PT',mk([
 ()=>{const a=R(3,6),d=R(2,4),n=R(5,9);return O(FG.rowsq([a,a+d,a+2*d]),`Pattern 1 has <b>${a}</b> matchsticks. Each new pattern adds <b>${d}</b> more. How many matchsticks in <b>pattern ${n}</b>?`,a+(n-1)*d,[`${a} + ${n-1} × ${d}`],String(a+(n-1)*d),['sq-pattern','sq-nth','sq-word']);},
 ()=>{const d=R(3,5),n=R(5,10);return O(FG.rowsq([d+1,2*d+1,3*d+1]),`Pattern <b>n</b> is made of <b>${d}n + 1</b> squares. How many squares in pattern <b>${n}</b>?`,d*n+1,[`${d} × ${n} + 1`],String(d*n+1),['sq-pattern','sq-nth']);},
 ()=>{const d=R(3,6),c=R(1,4),n=R(1,4);const t=pr(k=>d*k+c,3);return O(FG.rowsq(t),`Pattern 1, 2, 3 use <b>${seq(t)}</b> counters. The rule is <b>${d}n + ${c}</b>. How many counters in pattern <b>${n+10}</b>?`,d*(n+10)+c,[`${d} × ${n+10} + ${c}`],String(d*(n+10)+c),['sq-pattern','sq-nth','sq-word']);},
 ()=>{const d=R(2,4),a=R(5,9),b=d*R(6,9)+a-d;const n=(b-a)/d+1;return O(FG.rowsq([a,a+d,a+2*d]),`Pattern 1 has <b>${a}</b> matches and each pattern adds <b>${d}</b>. Which <b>pattern</b> has <b>${b}</b> matches?`,n,[`${b} = ${a} + ${d}(n − 1)`,`n = ${n}`],`pattern ${n}`,['sq-pattern','sq-test','sq-word']);}
]));
V('NV',mk([
 ()=>{const d=R(2,9),c=R(1,9),n=R(5,10);return O(ex('nth term = '+nth(d,c)),`The <b>nth term</b> of a sequence is <b>${nth(d,c)}</b>. Find the <b>${n}th term</b>.`,d*n+c,[`Replace n with ${n}`,`${d} × ${n} + ${c}`],String(d*n+c),['sq-nth']);},
 ()=>{const d=R(2,8),c=-R(1,9),n=R(4,9);return O(ex('nth term = '+nth(d,c)),`The <b>nth term</b> of a sequence is <b>${nth(d,c)}</b>. Find the <b>${n}th term</b>.`,d*n+c,[`${d} × ${n} − ${-c}`],String(d*n+c),['sq-nth']);},
 ()=>{const d=R(3,9),c=R(2,9);return O(ex('nth term = '+nth(d,c)),`The <b>nth term</b> is <b>${nth(d,c)}</b>. Find the <b>50th term</b>.`,50*d+c,[`${d} × 50 + ${c}`],String(50*d+c),['sq-nth']);},
 ()=>{const d=-R(2,6),c=R(30,60),n=R(3,8);return O(ex('nth term = '+nth(d,c)),`The <b>nth term</b> is <b>${nth(d,c)}</b>. Find the <b>${n}th term</b>.`,d*n+c,[`${c} − ${-d} × ${n}`],String(d*n+c),['sq-nth']);},
 ()=>{const d=R(3,7),c=R(1,6),n=R(2,5);return O(ex('nth term = '+nth(d,c)),`The <b>nth term</b> is <b>${nth(d,c)}</b>. What is the <b>${n}nd/th term</b> minus the first term?`.replace('nd/th','th'),d*(n-1),['Each step adds the same amount',`${n-1} × ${d}`],String(d*(n-1)),['sq-nth','sq-diff']);}
]));
V('NC',mk([
 ()=>{const d=R(2,9),a=R(1,9),s=LS(d,a);return O(ex(seq(s)+', …'),`The <b>nth term</b> of <b>${seq(s)}, …</b> is <b>dn + c</b>. Find <b>d</b>.`,d,['d is the common difference'],String(d),['sq-nth-find','sq-diff']);},
 ()=>{const d=R(2,9),c=R(1,9),s=LS(d,d+c);return O(ex(seq(s)+', …'),`The <b>nth term</b> of <b>${seq(s)}, …</b> is <b>${d}n + c</b>. Find <b>c</b>.`,c,[`Term 1 = ${d} × 1 + c = ${d+c}`,`c = ${d+c} − ${d}`],String(c),['sq-nth-find']);},
 ()=>{const d=R(3,8),c=-R(1,7),s=LS(d,d+c);return O(ex(seq(s)+', …'),`The <b>nth term</b> of <b>${seq(s)}, …</b> is <b>${d}n + c</b>. Find <b>c</b>.`,c,[`Term 1 = ${d} + c = ${s[0]}`,`c = ${s[0]} − ${d}`],sg(c),['sq-nth-find']);},
 ()=>{const d=-R(2,6),c=R(15,30),s=LS(d,d+c);return O(ex(seq(s)+', …'),`The <b>nth term</b> of <b>${seq(s)}, …</b> is <b>dn + ${c}</b>. Find <b>d</b>.`,d,['d is the common difference (negative as the numbers go down)'],sg(d),['sq-nth-find','sq-diff']);},
 ()=>{const d=R(2,7),c=R(1,8),s=LS(d,d+c);return O(ex(seq(s)+', …'),`Find the <b>10th term</b> of <b>${seq(s)}, …</b>`,10*d+c,[`nth term = ${nth(d,c)}`,`${d} × 10 + ${c}`],String(10*d+c),['sq-nth-find','sq-nth']);},
 ()=>{const d=R(2,7),c=-R(1,6),s=LS(d,d+c);return O(ex(seq(s)+', …'),`Find the <b>20th term</b> of <b>${seq(s)}, …</b>`,20*d+c,[`nth term = ${nth(d,c)}`,`${d} × 20 − ${-c}`],String(20*d+c),['sq-nth-find','sq-nth']);},
 ()=>{const d=R(3,8),c=R(1,9),s=LS(d,d+c);return O(ex(seq(s)+', …'),`The <b>nth term</b> of <b>${seq(s)}, …</b> is <b>dn + c</b>. Find <b>d + c</b>.`,d+c,[`d = ${d}, c = ${c}`],String(d+c),['sq-nth-find']);}
]));
V('IT',mk([
 ()=>{const d=R(2,7),c=R(1,6),n=R(8,20);return O(ex(nth(d,c)),`Which <b>term number</b> of <b>${nth(d,c)}</b> equals <b>${d*n+c}</b>?`,n,[`${d}n + ${c} = ${d*n+c}`,`${d}n = ${d*n}`,`n = ${n}`],`term ${n}`,['sq-test','sq-nth']);},
 ()=>{const d=R(3,8),c=-R(1,6),n=R(6,15);return O(ex(nth(d,c)),`Which <b>term number</b> of <b>${nth(d,c)}</b> equals <b>${d*n+c}</b>?`,n,[`${d}n − ${-c} = ${d*n+c}`,`${d}n = ${d*n}`],`term ${n}`,['sq-test','sq-nth']);},
 ()=>{const d=R(3,7),c=R(1,5),n=R(8,20),yes=R(0,1);const v=yes?d*n+c:d*n+c+R(1,d-1);return O(ex(nth(d,c)),`Is <b>${v}</b> in the sequence with nth term <b>${nth(d,c)}</b>? Type <b>1</b> for yes or <b>0</b> for no.`,yes,[`${d}n + ${c} = ${v}`,`n = ${(v-c)/d}`,yes?'n is a whole number, so yes':'n is not a whole number, so no'],yes?'yes (1)':'no (0)',['sq-test','sq-nth']);},
 ()=>{const d=R(2,6),a=R(1,9),n=R(10,25),yes=R(0,1);const v=yes?a+(n-1)*d:a+(n-1)*d+1;if(yes===0&&d===1)return 0;return O(ex(seq(LS(d,a))+', …'),`Is <b>${v}</b> in the sequence <b>${seq(LS(d,a))}, …</b>? Type <b>1</b> for yes or <b>0</b> for no.`,yes,[`The sequence goes up by ${d} from ${a}`,`(${v} − ${a}) ÷ ${d} = ${(v-a)/d}`],yes?'yes (1)':'no (0)',['sq-test','sq-diff']);},
 ()=>{const d=R(3,8),c=R(1,6),L=R(10,30);const n=Math.floor((L-c)/d);return O(ex(nth(d,c)),`How many terms of <b>${nth(d,c)}</b> are <b>less than ${L*3}</b>?`,Math.ceil((L*3-c)/d)-1,[`${d}n + ${c} &lt; ${L*3}`,`n &lt; ${(L*3-c)/d}`],String(Math.ceil((L*3-c)/d)-1),['sq-test','sq-nth']);}
]));
V('FB',mk([
 ()=>{const a=R(1,3),b=R(2,5),s=[a,b];for(let i=0;i<5;i++)s.push(s[i]+s[i+1]);return O(ex(`${s[0]}, ${s[1]}, ${s[2]}, ${s[3]}, ?`),`Each term is the <b>sum of the two before</b>: <b>${s[0]}, ${s[1]}, ${s[2]}, ${s[3]}, __</b>. Find the missing term.`,s[4],[`${s[2]} + ${s[3]}`],String(s[4]),['sq-fib','sq-missing']);},
 ()=>{const a=R(1,4),b=R(2,6),s=[a,b];for(let i=0;i<4;i++)s.push(s[i]+s[i+1]);return O(ex(`${s[0]}, ${s[1]}, ?, ${s[3]}, ${s[4]}`),`Each term is the <b>sum of the two before</b>: <b>${s[0]}, ${s[1]}, __, ${s[3]}, ${s[4]}</b>. Find the missing term.`,s[2],[`${s[0]} + ${s[1]}`],String(s[2]),['sq-fib','sq-missing']);},
 ()=>{const a=R(1,4),b=R(2,6),s=[a,b];for(let i=0;i<4;i++)s.push(s[i]+s[i+1]);return O(ex(`${s[0]}, ?, ${s[2]}, ${s[3]}`),`Each term is the <b>sum of the two before</b>: <b>${s[0]}, __, ${s[2]}, ${s[3]}</b>. Find the 2nd term.`,s[1],[`${s[2]} − ${s[0]}`,'Work backwards: the 3rd term is the 1st + 2nd'],String(s[1]),['sq-fib','sq-missing']);}
]));
V('QA',mk([
 ()=>{const a=R(1,4),b=R(0,5),c=R(0,5),s=pr(n=>a*n*n+b*n+c,5);const d2=2*a;return O(ex(seq(s)+', …'),`The first differences of <b>${seq(s)}, …</b> are ${s[1]-s[0]}, ${s[2]-s[1]}, ${s[3]-s[2]}, … The <b>second difference</b> is the same each time. What is it?`,d2,['Subtract the first differences'],String(d2),['sq-quad','sq-diff']);},
 ()=>{const a=R(1,5),b=R(0,4),c=R(0,5),s=pr(n=>a*n*n+b*n+c,5);return O(ex(seq(s)+', …'),`A quadratic sequence <b>${seq(s)}, …</b> has nth term <b>an² + bn + c</b>. The second difference is ${2*a}. Find <b>a</b>.`,a,['a = second difference ÷ 2',`${2*a} ÷ 2`],String(a),['sq-quad','sq-nth-find']);},
 ()=>{const a=R(1,4),b=R(0,5),c=R(-3,5),s=pr(n=>a*n*n+b*n+c,5);const d1=s[1]-s[0];return O(ex(seq(s)+', …'),`The <b>nth term</b> of <b>${seq(s)}, …</b> is <b>${a}n² + bn + c</b>. Take away ${a}n² from each term and find <b>b</b>.`,b,[`Subtract ${a}n²: ${seq(s.map((x,i)=>x-a*(i+1)**2))}`,`This is linear with difference ${b}`],String(b),['sq-quad','sq-nth-find']);},
 ()=>{const a=R(1,4),b=R(0,4),c=R(-3,6),s=pr(n=>a*n*n+b*n+c,5);return O(ex(seq(s)+', …'),`The <b>nth term</b> of <b>${seq(s)}, …</b> is <b>${a}n² + ${b}n + c</b>. Find <b>c</b>.`,c,[`Put n = 1: ${a} + ${b} + c = ${s[0]}`,`c = ${s[0]} − ${a+b}`],sg(c),['sq-quad','sq-nth-find']);}
]));
V('QV',mk([
 ()=>{const a=R(1,4),b=R(0,5),c=R(-3,5),n=R(5,9);return O(ex('nth term = '+nthQ(a,b,c)),`The <b>nth term</b> of a sequence is <b>${nthQ(a,b,c)}</b>. Find the <b>${n}th term</b>.`,a*n*n+b*n+c,[`${a} × ${n}² ${b?'+ '+b+' × '+n:''} ${c?(c>0?'+ ':'− ')+Math.abs(c):''}`.replace(/\s+/g,' ')],String(a*n*n+b*n+c),['sq-quad','sq-nth']);},
 ()=>{const a=R(1,3),b=R(0,4),c=R(-2,5),s=pr(n=>a*n*n+b*n+c,5);return O(ex(seq(s)+', …'),`The <b>nth term</b> of <b>${seq(s)}, …</b> is <b>${nthQ(a,b,c)}</b>. Find the <b>10th term</b>.`,100*a+10*b+c,[`${a} × 100 + ${b} × 10 ${c>=0?'+':'−'} ${Math.abs(c)}`],String(100*a+10*b+c),['sq-quad','sq-nth']);},
 ()=>{const a=R(1,4),c=R(-4,6),n=R(5,12);return O(ex('nth term = '+nthQ(a,0,c)),`The <b>nth term</b> of a sequence is <b>${nthQ(a,0,c)}</b>. Find the <b>${n}th term</b>.`,a*n*n+c,[`${a} × ${n*n} ${c>=0?'+':'−'} ${Math.abs(c)}`],String(a*n*n+c),['sq-quad','sq-nth']);},
 ()=>{const a=R(1,3),b=R(1,4),c=R(0,5);const n=R(6,12);const s=pr(k=>a*k*k+b*k+c,3);return O(ex(seq(s)+', …'),`A quadratic sequence has nth term <b>${nthQ(a,b,c)}</b>. Find the <b>${n}th term</b>.`,a*n*n+b*n+c,[`${a} × ${n*n} + ${b} × ${n} + ${c}`],String(a*n*n+b*n+c),['sq-quad','sq-nth']);}
]));
V('QN',mk([
 ()=>{const a=R(1,3),b=R(0,3),c=R(0,4),s=pr(n=>a*n*n+b*n+c,5);const d1=s[4]-s[3];return O(ex(seq(s.slice(0,4))+', …'),`Find the <b>next term</b>: <b>${seq(s.slice(0,4))}, …</b> (a quadratic sequence).`,s[4],[`First differences: ${s[1]-s[0]}, ${s[2]-s[1]}, ${s[3]-s[2]}`,`Next first difference ${d1}`,`${s[3]} + ${d1}`],String(s[4]),['sq-quad','sq-continue']);},
 ()=>{const a=R(1,3),b=R(0,3),c=R(0,4),s=pr(n=>a*n*n+b*n+c,6);return O(ex(seq(s.slice(0,4))+', …'),`Find the <b>6th term</b> of this quadratic sequence: <b>${seq(s.slice(0,4))}, …</b>`,s[5],[`Differences go up by ${2*a} each time`,`5th term ${s[4]}`],String(s[5]),['sq-quad','sq-continue']);},
 ()=>{const a=R(1,3),s=pr(n=>a*n*n,6);return O(ex(seq(s.slice(0,4))+', …'),`Find the <b>next term</b>: <b>${seq(s.slice(0,4))}, …</b>`,s[4],[`These are ${a} × square numbers`],String(s[4]),['sq-quad','sq-special']);}
]));

V('WD',mk([
 ()=>{const f=R(3,8),p=R(2,5),n=R(4,12);return O(big('🚕'),`A taxi costs <b>£${f}</b> plus <b>£${p}</b> for each mile. The cost of <b>n</b> miles is <b>${p}n + ${f}</b> pounds. How much (in £) does a <b>${n}-mile</b> trip cost?`,p*n+f,[`${p} × ${n} + ${f}`],'£'+(p*n+f),['sq-nth','sq-word']);},
 ()=>{const f=R(10,25),p=R(3,9),n=R(3,9);return O(big('📱'),`A phone plan costs <b>£${f}</b> a month plus <b>£${p}</b> for each extra gigabyte. The cost for <b>n</b> extra GB is <b>${p}n + ${f}</b>. What is the cost for <b>${n}</b> GB?`,p*n+f,[`${p} × ${n} + ${f}`],'£'+(p*n+f),['sq-nth','sq-word']);},
 ()=>{const f=R(5,12),p=R(2,6),n=R(5,12);const cost=p*n+f;return O(big('🚕'),`A trip costs <b>£${f}</b> plus <b>£${p}</b> per mile. A trip costs <b>£${cost}</b>. How many miles was it?`,n,[`${p}n + ${f} = ${cost}`,`${p}n = ${cost-f}`],`${n} miles`,['sq-nth','sq-test','sq-word']);},
 ()=>{const a=R(20,60),d=R(3,8),n=R(5,10);return O(big('💰'),`Sam saves <b>£${a}</b> in week 1 and <b>£${d}</b> more each week than the week before. How much does Sam save in <b>week ${n}</b>?`,a+(n-1)*d,[`${a} + ${n-1} × ${d}`],'£'+(a+(n-1)*d),['sq-nth','sq-word']);},
 ()=>{const a=R(2,6),d=R(2,5),rows=R(6,12);return O(big('🧱'),`The bottom row of a wall has <b>${a+(rows-1)*d}</b> bricks and each row above has <b>${d}</b> fewer. The top row has <b>${a}</b>. How many rows are there?`,rows,[`${a+(rows-1)*d} − ${a} = ${(rows-1)*d}`,`÷ ${d} = ${rows-1} steps`,`${rows-1} + 1`],String(rows),['sq-nth','sq-test','sq-word']);}
]));
V('DF',mk([
 ()=>{const d=R(3,8),a=R(2,9),s=pr(n=>a+(n-1)*d,10),i=R(3,5);return O(ex(`term ${i} = ${s[i-1]}, term ${i+3} = ${s[i+2]}`),`The <b>${i}th term</b> of an arithmetic sequence is <b>${s[i-1]}</b> and the <b>${i+3}th term</b> is <b>${s[i+2]}</b>. Find the <b>common difference</b>.`,d,[`3 steps: ${s[i+2]} − ${s[i-1]} = ${3*d}`,`${3*d} ÷ 3`],String(d),['sq-diff','sq-missing']);},
 ()=>{const d=R(3,8),a=R(2,9),s=pr(n=>a+(n-1)*d,10);return O(ex(`term 3 = ${s[2]}, term 6 = ${s[5]}`),`The <b>3rd term</b> of an arithmetic sequence is <b>${s[2]}</b> and the <b>6th term</b> is <b>${s[5]}</b>. Find the <b>1st term</b>.`,a,[`Common difference ${d}`,`${s[2]} − 2 × ${d}`],String(a),['sq-diff','sq-missing']);},
 ()=>{const d=R(2,7),a=R(2,9),s=pr(n=>a+(n-1)*d,12);return O(ex(`term 2 = ${s[1]}, term 5 = ${s[4]}`),`The <b>2nd term</b> of an arithmetic sequence is <b>${s[1]}</b> and the <b>5th</b> is <b>${s[4]}</b>. Find the <b>10th term</b>.`,s[9],[`Common difference ${d}`,`${s[4]} + 5 × ${d}`],String(s[9]),['sq-diff','sq-nth']);},
 ()=>{const d=R(3,8),a=R(2,9),s=pr(n=>a+(n-1)*d,10);return O(ex(`${s[3]} and ${s[7]}`),`<b>${s[3]}</b> is the 4th term and <b>${s[7]}</b> is the 8th term of an arithmetic sequence. Find the <b>6th term</b>.`,s[5],[`Halfway between the terms: (${s[3]} + ${s[7]}) ÷ 2`],String(s[5]),['sq-diff','sq-missing']);}
]));
V('FT',mk([
 ()=>{const d=R(3,9),c=R(1,8),L=R(60,120);const n=Math.floor((L-c)/d)+1;return O(ex(nth(d,c)),`The <b>nth term</b> is <b>${nth(d,c)}</b>. What is the <b>first term</b> that is bigger than <b>${L}</b>?`,d*n+c,[`${d}n + ${c} &gt; ${L}`,`n &gt; ${(L-c)/d}, so n = ${n}`,`${d} × ${n} + ${c}`],String(d*n+c),['sq-test','sq-nth']);},
 ()=>{const d=R(3,8),c=R(1,6),n=R(8,20);return O(ex(nth(d,c)),`The <b>nth term</b> is <b>${nth(d,c)}</b>. Which term is <b>${d*n+c}</b>? (Give the value of n.)`,n,[`${d}n = ${d*n}`],String(n),['sq-test','sq-nth']);},
 ()=>{const d=R(2,6),c=R(1,5),n=R(10,25);return O(ex(nth(d,c)),`The <b>nth term</b> is <b>${nth(d,c)}</b>. Find the <b>difference</b> between the <b>${n+1}th</b> and <b>${n}th</b> terms.`,d,['The difference is always the number in front of n'],String(d),['sq-nth','sq-diff']);},
 ()=>{const d=R(5,9),c=R(1,4),n=R(5,10);const e=n+R(2,5);return O(ex(nth(d,c)),`The <b>nth term</b> is <b>${nth(d,c)}</b>. How much bigger is the <b>${e}th</b> term than the <b>${n}th</b>?`,d*(e-n),[`${e-n} steps of ${d}`],String(d*(e-n)),['sq-nth','sq-diff']);}
]));
V('ZR',mk([
 ()=>{const k=R(2,6),n=R(5,10);return O(ex(`${k}n`),`The <b>nth term</b> of a sequence is <b>${k}n</b>. Find the <b>${n}th term</b>.`,k*n,['These are the multiples of '+k],String(k*n),['sq-nth']);},
 ()=>{const c=R(1,9),n=R(4,12);return O(ex(`n + ${c}`),`The <b>nth term</b> of a sequence is <b>n + ${c}</b>. Find the <b>${n}th term</b>.`,n+c,[`${n} + ${c}`],String(n+c),['sq-nth']);},
 ()=>{const n=R(4,12),c=R(1,9);return O(ex(`n<sup>2</sup> + ${c}`),`The <b>nth term</b> of a sequence is <b>n² + ${c}</b>. Find the <b>${n}th term</b>.`,n*n+c,[`${n}² = ${n*n}`],String(n*n+c),['sq-nth','sq-special']);},
 ()=>{const n=R(3,6);return O(ex(`n<sup>3</sup>`),`The <b>nth term</b> of a sequence is <b>n³</b>. Find the <b>${n}th term</b>.`,n**3,[`${n} × ${n} × ${n}`],String(n**3),['sq-nth','sq-special']);},
 ()=>{const k=R(2,4),n=R(3,7);return O(ex(`${k}<sup>n</sup>`),`The <b>nth term</b> of a sequence is <b>${k}<sup>n</sup></b>. Find the <b>${n}th term</b>.`,k**n,[`${k} multiplied by itself ${n} times`],String(k**n),['sq-nth','sq-geo']);}
]));
V('QT',mk([
 ()=>{const a=R(1,3),c=R(0,5),n=R(3,9),yes=R(0,1);const v=yes?a*n*n+c:a*n*n+c+1;if(!yes&&a===1&&Math.sqrt(v-c)===Math.round(Math.sqrt(v-c)))return 0;return O(ex(nthQ(a,0,c)),`Is <b>${v}</b> a term of the sequence with nth term <b>${nthQ(a,0,c)}</b>? Type <b>1</b> for yes or <b>0</b> for no.`,yes,[`${a}n² ${c?'+ '+c:''} = ${v}`.replace(/\s+/g,' '),`n² = ${(v-c)/a}`,yes?`n = ${n}, a whole number: yes`:'n² is not a square number: no'],yes?'yes (1)':'no (0)',['sq-quad','sq-test']);},
 ()=>{const n=R(3,10),c=R(1,6);return O(ex(nthQ(1,0,c)),`The <b>nth term</b> is <b>${nthQ(1,0,c)}</b>. Which term number equals <b>${n*n+c}</b>?`,n,[`n² = ${n*n}`,`n = ${n}`],String(n),['sq-quad','sq-test']);},
 ()=>{const a=R(2,4),n=R(3,8);return O(ex(nthQ(a,0,0)),`The <b>nth term</b> is <b>${nthQ(a,0,0)}</b>. Which term number equals <b>${a*n*n}</b>?`,n,[`n² = ${n*n}`],String(n),['sq-quad','sq-test']);},
 ()=>{const a=R(1,3),b=R(1,4),c=R(0,4);const s=pr(n=>a*n*n+b*n+c,5);return O(ex(seq(s)+', …'),`In the sequence <b>${seq(s)}, …</b> the first differences are ${s[1]-s[0]}, ${s[2]-s[1]}, ${s[3]-s[2]}, … What is the <b>first difference between the 5th and 6th terms</b>?`,s[4]-s[3]+2*a,[`The first differences go up by ${2*a}`,`${s[4]-s[3]} + ${2*a}`],String(s[4]-s[3]+2*a),['sq-quad','sq-diff']);}
]));

V('NQ',mk([
 ()=>{const d=R(2,6),c=R(3,9),n=R(c+2,c+9);const v=c-d*n;return O(ex('nth term = '+c+' − '+d+'n'),`The <b>nth term</b> of a sequence is <b>${c} − ${d}n</b>. Find the <b>${n}th term</b>.`,v,[`${c} − ${d} × ${n}`],sg(v),['sq-nth']);},
 ()=>{const d=R(2,5),a=R(1,4),s=LS(-d,a);return O(ex(seq(s)+', …'),`The <b>nth term</b> of <b>${seq(s)}, …</b> is <b>c − ${d}n</b>. Find <b>c</b>.`,a+d,[`Term 1 = c − ${d} = ${a}`,`c = ${a} + ${d}`],String(a+d),['sq-nth-find']);},
 ()=>{const d=R(3,7),c=R(10,40);const s=pr(n=>c-d*n,4);return O(ex(seq(s)+', …'),`Find the <b>8th term</b> of <b>${seq(s)}, …</b>`,c-8*d,[`nth term = ${c} − ${d}n`,`${c} − ${d} × 8`],sg(c-8*d),['sq-nth-find','sq-nth']);}
]));
V('TS',mk([
 ()=>{const d=R(2,6),c=R(1,5),n=R(2,6);return O(ex(nth(d,c)),`The <b>nth term</b> is <b>${nth(d,c)}</b>. Add the <b>${n}th</b> term and the <b>${n+1}th</b> term.`,d*n+c+d*(n+1)+c,[`${d*n+c} + ${d*(n+1)+c}`],String(d*n+c+d*(n+1)+c),['sq-nth']);},
 ()=>{const d=R(2,6),c=R(1,5),n=R(2,6);return O(ex(nth(d,c)),`The <b>nth term</b> is <b>${nth(d,c)}</b>. Find the <b>sum of the first 3 terms</b>.`,3*d+3*c+3*d,[`Terms: ${d+c}, ${2*d+c}, ${3*d+c}`],String(d+c+2*d+c+3*d+c),['sq-nth']);},
 ()=>{const a=R(3,9),d=R(2,5);const s=pr(n=>a+(n-1)*d,5);return O(ex(seq(s)+', …'),`Find the <b>sum of the first 4 terms</b> of <b>${seq(s)}, …</b>`,s[0]+s[1]+s[2]+s[3],[`${s[0]} + ${s[1]} + ${s[2]} + ${s[3]}`],String(s[0]+s[1]+s[2]+s[3]),['sq-continue','sq-diff']);},
 ()=>{const a=R(2,5),m=R(2,3);const s=pr(n=>a*m**(n-1),5);return O(ex(seq(s)+', …'),`Find the <b>sum of the first 4 terms</b> of <b>${seq(s)}, …</b>`,s[0]+s[1]+s[2]+s[3],[`${s[0]} + ${s[1]} + ${s[2]} + ${s[3]}`],String(s[0]+s[1]+s[2]+s[3]),['sq-geo','sq-continue']);}
]));
V('PX',mk([
 ()=>{const d=R(3,6),a=R(2,5),n=R(10,20);return O(FG.rowsq([a,a+d,a+2*d],'#ffd8a8'),`Pattern 1 has <b>${a}</b> tiles. Each pattern has <b>${d}</b> more tiles than the one before. How many tiles in <b>pattern ${n}</b>?`,a+(n-1)*d,[`${a} + ${n-1} × ${d}`],String(a+(n-1)*d),['sq-pattern','sq-nth']);},
 ()=>{const d=R(4,6),n=R(5,10);return O(FG.rowsq([d+2,2*d+2,3*d+2]),`A pattern of squares uses <b>${d}n + 2</b> matchsticks for pattern <b>n</b>. How many matchsticks for pattern <b>${n}</b>?`,d*n+2,[`${d} × ${n} + 2`],String(d*n+2),['sq-pattern','sq-nth']);},
 ()=>{const d=R(3,5),c=R(1,3),n=R(8,15);return O(FG.rowsq([d-c,2*d-c,3*d-c],'#ffd8a8'),`Pattern <b>n</b> has <b>${d}n − ${c}</b> dots. Which pattern has <b>${d*n-c}</b> dots?`,n,[`${d}n − ${c} = ${d*n-c}`,`${d}n = ${d*n}`],`pattern ${n}`,['sq-pattern','sq-test']);},
 ()=>{const n=R(4,9);return O(FG.gridsq([1,2,3]),`Pattern <b>n</b> is a square of tiles with <b>n</b> tiles along each side. How many tiles in pattern <b>${n}</b>?`,n*n,[`${n} × ${n}`],String(n*n),['sq-pattern','sq-special']);}
]));
V('GX',mk([
 ()=>{const a=R(1,3)*2,s=pr(n=>a*3**(n-1),4);return O(ex(seq(s)+', …'),`Find the <b>common ratio</b> of <b>${seq(s)}, …</b>`,3,[`${s[1]} ÷ ${s[0]}`],'3',['sq-geo','sq-term']);},
 ()=>{const a=R(1,4)*100,s=pr(n=>a/10**(n-1),3);return O(ex(seq(s)+', …'),`Find the <b>next term</b>: <b>${seq(s)}, …</b>`,a/1000,['Divide by 10 each time'],String(a/1000),['sq-geo','sq-continue']);},
 ()=>{const m=R(2,3),a=R(2,4),s=pr(n=>a*m**(n-1),5);return O(ex(`${s[0]}, ?, ${s[2]}`),`A geometric sequence goes <b>${s[0]}, __, ${s[2]}, …</b> and the multiplier is positive. Find the <b>missing term</b>.`,s[1],[`${s[1-1]} × ${m}`],String(s[1]),['sq-geo','sq-missing']);}
]));

V('RV',mk([
 ()=>{const d=R(3,9),a=R(2,9),k=R(10,30);return O(ex(`first term ${a}, difference ${d}`),`A sequence starts at <b>${a}</b> and goes up by <b>${d}</b> each time. What is the <b>${k}th term</b>?`,a+(k-1)*d,[`${a} + ${k-1} × ${d}`],String(a+(k-1)*d),['sq-continue','sq-nth']);},
 ()=>{const d=R(3,9),a=R(60,90),k=R(5,9);return O(ex(`first term ${a}, difference −${d}`),`A sequence starts at <b>${a}</b> and goes <b>down</b> by <b>${d}</b> each time. What is the <b>${k}th term</b>?`,a-(k-1)*d,[`${a} − ${k-1} × ${d}`],String(a-(k-1)*d),['sq-continue','sq-nth']);},
 ()=>{const a=R(2,6),m=R(2,3),k=R(5,7);return O(ex(`first term ${a}, ×${m}`),`A sequence starts at <b>${a}</b> and is multiplied by <b>${m}</b> each time. What is the <b>${k}th term</b>?`,a*m**(k-1),[`${a} × ${m}<sup>${k-1}</sup>`],String(a*m**(k-1)),['sq-geo','sq-nth']);},
 ()=>{const a=R(1,3),b=R(1,3),n=R(6,9);let x=a,y=b;for(let i=2;i<n;i++){[x,y]=[y,x+y];}return O(ex(`${a}, ${b}, …`),`A sequence starts <b>${a}, ${b}</b> and each term is the <b>sum of the two before</b>. What is the <b>${n}th term</b>?`,y,['Keep adding the last two terms'],String(y),['sq-fib','sq-continue']);}
]));
const MIXES={S1:['NX','NG','TT','MS','SP'],S2:['GE','PT','NV','NC','FB'],S3:['IT','QA','QV','QN','NC']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});
const SK=[
 ['Continuing sequences','NX',[1,1,2,2]],['Sequences with negatives','NG',[2,2,3]],['Term-to-term rules','TT',[1,2,2]],['Missing terms','MS',[2,2,3,3]],
 ['Special sequences','SP',[2,2,3,3,3]],['Geometric sequences','GE',[3,3,4,4,4,5]],['Pattern problems','PT',[2,3,3,4]],
 ['Using the nth term','NV',[3,3,4,4,4]],['Finding the nth term','NC',[3,4,4,4,5,5,4]],['Is it in the sequence?','IT',[5,5,6,6,6]],['Fibonacci-type sequences','FB',[3,4,4]],
 ['Second differences','QA',[6,6,7,7]],['Using a quadratic nth term','QV',[6,7,6,7]],['Quadratic sequences: next terms','QN',[6,6,7]],
 ['Sequences in context','WD',[3,3,4,4,5]],['Arithmetic sequences from two terms','DF',[3,4,4,4]],['Terms of an nth term rule','FT',[4,4,4,4]],['Simple nth term rules','ZR',[2,2,3,3,3]],['Quadratic sequences: testing terms','QT',[7,6,6,7]],
 ['Nth terms with minus signs','NQ',[4,4,5]],['Sums of terms','TS',[3,4,3,4]],['Pattern problems 2','PX',[2,3,4,3]],['More geometric sequences','GX',[4,4,5]],
 ['Longer sequences','RV',[3,3,4,4]],
 ['Foundation sequences boss mix','S1',null,3],['Nth term boss mix','S2',null,5],['Higher sequences boss mix','S3',null,8]
];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k+': '+ds.length+' vs '+VN[k]);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__sq={QT,POOL,ENT,VN};

REG.push({id:'sequences',name:'Sequence Sprint',emoji:'🔢',color:'#7048e8',cat:'Algebra',qmeta,
 desc:'GCSE sequences: continue patterns, term-to-term rules, special and geometric sequences, the nth term of linear and quadratic sequences, and testing whether a number is in a sequence. Every question is easy, medium or hard.',
 skills:['continue sequences','term-to-term rules','special sequences','geometric sequences','nth term','quadratic sequences'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'Read the question, tap the box and use the calculator pad to work it out, then press ✓. Use the − key for negative answers. For yes/no questions type 1 for yes and 0 for no. Wrong? Keep trying: after three tries you get a hint.',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><circle cx="16" cy="60" r="6"/><circle cx="42" cy="48" r="6"/><circle cx="68" cy="34" r="6"/><circle cx="94" cy="18" r="6"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Sequence sprint!'});}});
})();
