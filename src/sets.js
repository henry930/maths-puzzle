/* ---------- Set Sorter: sets and Venn diagrams ----------
   Perpendicular and angle bisectors, compass arcs, loci (circles, lines, regions), garden and range areas, scale drawings,
   equidistant points on coordinate grids. Answers are numbers typed on the calculator pad. Game id: sets. */
(function(){
const TAG={'st-notat':['set notation from a Venn diagram','集合符號'],'st-incl':['union, intersection and counting','聯集與交集'],'st-list':['listing sets','列出集合'],'st-subs':['subsets and elements','子集'],'st-three':['three-set Venn diagrams','三集合文氏圖'],'st-word':['worded set problems','文字集合題'],'st-prob':['probability from Venn diagrams','文氏圖機率'],'st-alg':['algebra with sets','集合與代數'],'st-mem':['membership','屬於']};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'probability',en:TAG[k][0],zh:TAG[k][1]};});
const r6=x=>Math.round(x*1e6)/1e6;
const int=g=>{let r;for(let i=0;i<400;i++){r=g();if(r)return r;}return g()||{};};
const X=(steps,res)=>steps.join('<br>')+'<br><b>Answer: '+res+'</b>';
const O=(vis,q,ans,steps,res,t,dp)=>{const r={vis,q,ans:r6(ans),ex:X(steps,res),t};if(dp!=null){r.dp=dp;r.ans=+(+ans).toFixed(dp);}return r;};
const sg=n=>n<0?'−'+(-n):String(n);
const SIGN='<br><small>(it may be negative: use the − key)</small>';
const ex=s=>`<div class="ch-big nn-ex">${s}</div>`;
const C=FG.C;
const TRI=[[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[4,3,5],[12,5,13],[7,24,25]];
const trip=()=>TRI[R(0,TRI.length-1)];
const rp=R;
const QT={},VN={},DS={};
const defV=(id,arr)=>{DS[id]=arr.map(a=>a[0]);const g=arr.map(a=>()=>int(a[1]));VN[id]=g.length;QT[id]=()=>{const i=R(0,g.length-1),r=g[i]();r.v=id+'.'+i;return r;};g.forEach((f,i)=>{QT[id+'~'+i]=()=>{const r=f();r.v=id+'.'+i;return r;};});};
const pl=(x0,x1,y0,y1)=>FG.plane({x0,x1,y0,y1});
const pt=(x,y)=>`(${sg(x)}, ${sg(y)})`;


const V2=(r,o)=>{o=o||{};const f=FG.free(260,175);f.poly([[8,8],[252,8],[252,167],[8,167]],'#fff',C.k);f.circle(98,88,55,C.a,null);f.circle(165,88,55,C.r,null);
 f.text(16,152,o.xi||'ξ',C.k,'start',15);f.text(70,150,o.A||'A',C.a,'middle',15);f.text(193,150,o.B||'B',C.r,'middle',15);
 f.text(70,84,String(r.a),C.k,'middle',15);f.text(131,84,String(r.ab),C.k,'middle',15);f.text(195,84,String(r.b),C.k,'middle',15);f.text(26,30,String(r.o),C.k,'middle',15);return f.svg();};
const V3=(r)=>{const f=FG.free(250,200);f.poly([[6,6],[244,6],[244,194],[6,194]],'#fff',C.k);f.circle(92,118,52,C.a,null);f.circle(158,118,52,C.r,null);f.circle(125,70,52,C.g,null);
 f.text(14,178,'ξ',C.k,'start',15);f.text(48,170,'A',C.a,'middle',15);f.text(202,170,'B',C.r,'middle',15);f.text(205,40,'C',C.g,'middle',15);
 const L=(x,y,v)=>f.text(x,y,String(v),C.k,'middle',14);L(62,128,r.a);L(188,128,r.b);L(125,38,r.c);L(125,142,r.ab);L(94,82,r.ac);L(156,82,r.bc);L(125,104,r.abc);L(26,30,r.o);return f.svg();};
const rr2=()=>({a:rp(2,12),ab:rp(1,10),b:rp(2,12),o:rp(1,9)});
const rr3=()=>({a:rp(2,9),b:rp(2,9),c:rp(2,9),ab:rp(1,6),ac:rp(1,6),bc:rp(1,6),abc:rp(1,5),o:rp(1,8)});
const T2=[['A',1,r=>r.a+r.ab,'A is both the "A only" and "both" regions'],['B',1,r=>r.b+r.ab,'B is the "B only" and "both" regions'],['A ∩ B',1,r=>r.ab,'A ∩ B is the overlap'],['ξ',1,r=>r.a+r.ab+r.b+r.o,'ξ is everything, so add all four numbers'],
 ['A ∪ B',2,r=>r.a+r.ab+r.b,'A ∪ B is all of both circles'],['A′',2,r=>r.b+r.o,'A′ is everything outside circle A'],['B′',2,r=>r.a+r.o,'B′ is everything outside circle B'],['(A ∪ B)′',2,r=>r.o,'(A ∪ B)′ is outside both circles'],
 ['A ∩ B′',3,r=>r.a,'A ∩ B′ is in A but not in B'],['A′ ∩ B',3,r=>r.b,'A′ ∩ B is in B but not in A'],['(A ∩ B)′',4,r=>r.a+r.b+r.o,'(A ∩ B)′ is everything except the overlap'],['A′ ∪ B',5,r=>r.b+r.ab+r.o,'A′ ∪ B is everything outside A, together with all of B'],['A ∪ B′',5,r=>r.a+r.ab+r.o,'A ∪ B′ is everything outside B, together with all of A'],['A′ ∩ B′',3,r=>r.o,'A′ ∩ B′ is outside both circles']];
defV('SN',T2.map(q=>[q[1],()=>{const r=rr2();return O(V2(r),`The numbers show how many elements are in each region. Find <b>n(${q[0]})</b>.`,q[2](r),[q[3]],`${q[2](r)}`,['st-notat']);}]).concat([
 [3,()=>{const r=rr2();return O(V2(r),`How many elements are in <b>A only</b> (in A but not B)?`,r.a,[`The left-hand part`],`${r.a}`,['st-notat']);}],
 [3,()=>{const r=rr2();return O(V2(r),`How many elements are in <b>B only</b>?`,r.b,[`The right-hand part`],`${r.b}`,['st-notat']);}],
 [5,()=>{const r=rr2();return O(V2(r),`Find <b>n(A ∩ B′) + n(A′ ∩ B)</b>, the number in exactly one set.`,r.a+r.b,[`${r.a} + ${r.b}`],`${r.a+r.b}`,['st-notat']);}],
 [6,()=>{const r=rr2();return O(V2(r),`Find <b>n(A ∪ B)′ + n(A ∩ B)</b>.`,r.o+r.ab,[`${r.o} + ${r.ab}`],`${r.o+r.ab}`,['st-notat']);}],
 [2,()=>{const r=rr2();return O(V2(r,{A:'X',B:'Y'}),`Find <b>n(X ∩ Y)</b>.`,r.ab,[`The overlap`],`${r.ab}`,['st-notat']);}],
 [3,()=>{const r=rr2();return O(V2(r,{A:'X',B:'Y'}),`Find <b>n(X ∪ Y)′</b>, the number in neither set.`,r.o,[`Outside both circles`],`${r.o}`,['st-notat']);}],
 [4,()=>{const r=rr2();return O(V2(r),`Find <b>n(A) + n(B) − n(A ∩ B)</b>.`,r.a+r.ab+r.b,[`n(A) = ${r.a+r.ab}`,`n(B) = ${r.b+r.ab}`,`${r.a+r.ab} + ${r.b+r.ab} − ${r.ab}`],`${r.a+r.ab+r.b}`,['st-notat','st-incl']);}]
]));
const U=(d,f)=>[d,f];
defV('UN',[
 [2,()=>{const p=rp(8,20),q=rp(8,20),r=rp(2,6);return O(ex(`n(A) = ${p}, n(B) = ${q}, n(A ∩ B) = ${r}`),`<b>n(A) = ${p}</b>, <b>n(B) = ${q}</b> and <b>n(A ∩ B) = ${r}</b>. Find <b>n(A ∪ B)</b>.`,p+q-r,[`n(A ∪ B) = ${p} + ${q} − ${r}`],`${p+q-r}`,['st-incl']);}],
 [3,()=>{const p=rp(8,20),q=rp(8,20),r=rp(2,6);return O(ex(`n(A) = ${p}, n(B) = ${q}, n(A ∪ B) = ${p+q-r}`),`<b>n(A) = ${p}</b>, <b>n(B) = ${q}</b> and <b>n(A ∪ B) = ${p+q-r}</b>. Find <b>n(A ∩ B)</b>.`,r,[`${p} + ${q} − ${p+q-r}`],`${r}`,['st-incl']);}],
 [3,()=>{const p=rp(8,20),r=rp(2,6),q=rp(8,20);return O(ex(`n(B) = ${q}, n(A ∩ B) = ${r}, n(A ∪ B) = ${p+q-r}`),`<b>n(B) = ${q}</b>, <b>n(A ∩ B) = ${r}</b> and <b>n(A ∪ B) = ${p+q-r}</b>. Find <b>n(A)</b>.`,p,[`n(A) = ${p+q-r} − ${q} + ${r}`],`${p}`,['st-incl']);}],
 [2,()=>{const N=rp(30,50),u=rp(15,28);return O(ex(`n(ξ) = ${N}, n(A ∪ B)′ = ${N-u}`),`<b>n(ξ) = ${N}</b> and <b>n(A ∪ B)′ = ${N-u}</b>. Find <b>n(A ∪ B)</b>.`,u,[`${N} − ${N-u}`],`${u}`,['st-incl']);}],
 [3,()=>{const p=rp(10,25),r=rp(2,8);return O(ex(`n(A) = ${p}, n(A ∩ B) = ${r}`),`<b>n(A) = ${p}</b> and <b>n(A ∩ B) = ${r}</b>. How many are in A but <b>not</b> in B?`,p-r,[`${p} − ${r}`],`${p-r}`,['st-incl']);}],
 [4,()=>{const p=rp(10,20),q=rp(10,20),r=rp(2,8);return O(ex(`n(A) = ${p}, n(B) = ${q}, n(A ∩ B) = ${r}`),`<b>n(A) = ${p}</b>, <b>n(B) = ${q}</b> and <b>n(A ∩ B) = ${r}</b>. How many are in <b>exactly one</b> of the two sets?`,p+q-2*r,[`${p} − ${r} = ${p-r}`,`${q} − ${r} = ${q-r}`,`Add them`],`${p+q-2*r}`,['st-incl']);}],
 [3,()=>{const p=rp(5,15),q=rp(5,15);return O(ex(`A ∩ B = ∅, n(A) = ${p}, n(B) = ${q}`),`A and B have <b>no elements in common</b>. <b>n(A) = ${p}</b> and <b>n(B) = ${q}</b>. Find <b>n(A ∪ B)</b>.`,p+q,[`No overlap, so just add`],`${p+q}`,['st-incl']);}],
 [4,()=>{const q=rp(10,20),p=rp(2,9);return O(ex(`A ⊂ B, n(B) = ${q}`),`<b>A is a subset of B</b> (A ⊂ B). <b>n(B) = ${q}</b> and <b>n(A) = ${p}</b>. Find <b>n(A ∪ B)</b>.`,q,[`Everything in A is already in B`],`${q}`,['st-incl']);}],
 [4,()=>{const q=rp(10,20),p=rp(2,9);return O(ex(`A ⊂ B, n(B) = ${q}`),`<b>A is a subset of B</b>. <b>n(B) = ${q}</b> and <b>n(A) = ${p}</b>. Find <b>n(A ∩ B)</b>.`,p,[`Everything in A is also in B`],`${p}`,['st-incl']);}],
 [4,()=>{const N=rp(25,40),p=rp(10,22),q=rp(10,22),r=rp(2,6);if(p+q-r>=N)return null;return O(ex(`${N} people: ${p} like tea, ${q} like coffee, ${r} like both`),`In a group of <b>${N}</b> people, <b>${p}</b> like tea, <b>${q}</b> like coffee and <b>${r}</b> like both. How many like <b>neither</b>?`,N-(p+q-r),[`At least one = ${p} + ${q} − ${r} = ${p+q-r}`,`${N} − ${p+q-r}`],`${N-(p+q-r)}`,['st-incl','st-word']);}],
 [5,()=>{const N=rp(30,50),p=rp(20,28),q=rp(20,28);const m=Math.max(0,p+q-N);if(m<1)return null;return O(ex(`${N} people: ${p} and ${q}`),`In a group of <b>${N}</b> people, <b>${p}</b> like tea and <b>${q}</b> like coffee, and everyone likes at least one. What is the <b>smallest</b> number who like both?`,p+q-N,[`${p} + ${q} = ${p+q}, which is ${p+q-N} more than ${N}`],`${p+q-N}`,['st-incl','st-word']);}],
 [5,()=>{const p=rp(10,25),q=rp(10,25);return O(ex(`n(A) = ${p}, n(B) = ${q}`),`<b>n(A) = ${p}</b> and <b>n(B) = ${q}</b>. What is the <b>largest</b> possible value of <b>n(A ∩ B)</b>?`,Math.min(p,q),[`The overlap can be no bigger than the smaller set`],`${Math.min(p,q)}`,['st-incl']);}],
 [6,()=>{const x=rp(2,6),k=rp(2,3);const N=(k*x)+x+(x+3)+rp(2,6)*0+4;return O(ex(`${k}x, x, x + 3, 4`),`A Venn diagram has <b>A only = ${k}x</b>, <b>both = x</b>, <b>B only = x + 3</b> and <b>${4}</b> outside. The total is <b>${N}</b>. Find <b>x</b>.`,x,[`${k}x + x + (x + 3) + 4 = ${N}`,`${k+2}x + 7 = ${N}`],`${x}`,['st-incl','st-alg']);}]
]);
const LU=[['multiples of 3',x=>x%3===0],['even numbers',x=>x%2===0],['odd numbers',x=>x%2===1],['multiples of 4',x=>x%4===0],['square numbers',x=>Number.isInteger(Math.sqrt(x))],['prime numbers',x=>x>1&&[...Array(x).keys()].slice(2).every(d=>x%d)],['multiples of 5',x=>x%5===0],['numbers greater than 10',x=>x>10],['factors of 24',x=>24%x===0],['multiples of 2',x=>x%2===0]];
const lp=()=>{const N=20,i=R(0,LU.length-1);let j=R(0,LU.length-1);while(j===i)j=R(0,LU.length-1);const U=[...Array(N)].map((_,k)=>k+1);return{N,A:LU[i],B:LU[j],U,a:U.filter(LU[i][1]),b:U.filter(LU[j][1])};};
const lq=(d,txt,calc,tag)=>[d,()=>{const s=lp();const r=calc(s);if(r==null||r<0)return null;return O(ex(`ξ = {1, 2, 3, …, 20}<br>A = ${s.A[0]}<br>B = ${s.B[0]}`),`ξ = {1, 2, …, 20}. <b>A</b> = ${s.A[0]}. <b>B</b> = ${s.B[0]}. ${txt}`,r,[`A = {${s.a.join(', ')}}`,`B = {${s.b.join(', ')}}`],`${r}`,[tag||'st-list']);}];
const inn=(s,x)=>s.a.includes(x)&&s.b.includes(x);
defV('LS',[
 lq(1,'Find <b>n(A)</b>.',s=>s.a.length),
 lq(1,'Find <b>n(B)</b>.',s=>s.b.length),
 lq(2,'Find <b>n(A ∩ B)</b>.',s=>{const r=s.U.filter(x=>inn(s,x)).length;return r?r:null;}),
 lq(3,'Find <b>n(A ∪ B)</b>.',s=>s.U.filter(x=>s.a.includes(x)||s.b.includes(x)).length),
 lq(3,'Find <b>n(A′)</b>.',s=>s.N-s.a.length),
 lq(4,'Find <b>n(A ∩ B′)</b>.',s=>{const r=s.U.filter(x=>s.a.includes(x)&&!s.b.includes(x)).length;return r?r:null;}),
 lq(4,'Find <b>n(A ∪ B)′</b>.',s=>{const r=s.U.filter(x=>!s.a.includes(x)&&!s.b.includes(x)).length;return r?r:null;}),
 lq(4,'Find the <b>largest</b> element of <b>A ∩ B</b>.',s=>{const r=s.U.filter(x=>inn(s,x));return r.length?r[r.length-1]:null;}),
 lq(5,'Find the <b>sum</b> of the elements of <b>A ∩ B</b>.',s=>{const r=s.U.filter(x=>inn(s,x));return r.length?r.reduce((p,c)=>p+c,0):null;}),
 lq(5,'Find <b>n(A′ ∩ B′)</b>.',s=>{const r=s.U.filter(x=>!s.a.includes(x)&&!s.b.includes(x)).length;return r?r:null;}),
 lq(5,'Find <b>n((A ∩ B)′)</b>.',s=>s.N-s.U.filter(x=>inn(s,x)).length),
 lq(6,'Find <b>n(A′ ∪ B)</b>.',s=>s.U.filter(x=>!s.a.includes(x)||s.b.includes(x)).length)
]);
defV('SB',[
 [2,()=>{const n=rp(10,30),p=rp(3,9);return O(ex(`n(ξ) = ${n}, n(A) = ${p}`),`<b>n(ξ) = ${n}</b> and <b>n(A) = ${p}</b>. Find <b>n(A′)</b>.`,n-p,[`${n} − ${p}`],`${n-p}`,['st-subs']);}],
 [2,()=>{return O(ex(`∅ = { }`),`How many elements are in the <b>empty set ∅</b>?`,0,[`It has none`],`0`,['st-subs']);}],
 [3,()=>{const n=rp(2,5);return O(ex(`A has ${n} elements`),`A set has <b>${n}</b> elements. How many <b>subsets</b> does it have (including ∅ and the set itself)?`,2**n,[`2^${n}`],`${2**n}`,['st-subs']);}],
 [4,()=>{const n=rp(3,6);return O(ex(`A has ${n} elements`),`A set has <b>${n}</b> elements. How many <b>proper subsets</b> does it have (every subset except the whole set)?`,2**n-1,[`2^${n} − 1`],`${2**n-1}`,['st-subs']);}],
 [4,()=>{const n=rp(3,6);return O(ex(`A has ${n} elements`),`A set has <b>${n}</b> elements. How many of its subsets have <b>exactly 1 element</b>?`,n,[`One for each element`],`${n}`,['st-subs']);}],
 [5,()=>{const n=rp(4,7);return O(ex(`A has ${n} elements`),`A set has <b>${n}</b> elements. How many of its subsets have <b>exactly 2 elements</b>?`,n*(n-1)/2,[`${n} × ${n-1} ÷ 2`],`${n*(n-1)/2}`,['st-subs']);}],
 [5,()=>{const n=rp(3,6);return O(ex(`A has ${n} elements`),`A set has <b>${n}</b> elements, one of which is the number 7. How many subsets <b>contain 7</b>?`,2**(n-1),[`Each other element is in or out: 2^${n-1}`],`${2**(n-1)}`,['st-subs']);}],
 [3,()=>{const a=rp(2,5),b=rp(a+2,a+8);return O(ex(`{x : ${a} < x ≤ ${b}, x integer}`),`How many integers are in the set <b>{x : ${a} &lt; x ≤ ${b}, x is an integer}</b>?`,b-a,[`${a+1}, …, ${b}`],`${b-a}`,['st-subs']);}],
 [4,()=>{const a=rp(-4,0),b=rp(3,8);return O(ex(`{x : ${sg(a)} ≤ x &lt; ${b}}`),`How many integers are in the set <b>{x : ${sg(a)} ≤ x &lt; ${b}, x is an integer}</b>?`,b-a,[`${sg(a)}, …, ${b-1}`],`${b-a}`,['st-subs']);}],
 [5,()=>{const a=rp(2,6),b=a+rp(5,9),c=rp(a+1,b-1),d=b+rp(2,5);const lo=Math.max(a+1,c),hi=Math.min(b,d);return O(ex(`A = {x : ${a} &lt; x ≤ ${b}}, B = {x : x ≥ ${c}}`),`Integers: <b>A = {x : ${a} &lt; x ≤ ${b}}</b> and <b>B = {x : x ≥ ${c}}</b>. How many elements are in <b>A ∩ B</b>?`,hi-lo+1,[`A ∩ B is ${lo} to ${hi}`],`${hi-lo+1}`,['st-subs']);}]
]);
defV('MB',[
 [1,()=>{const k=rp(2,6),n=k*rp(2,8);return O(ex(`A = multiples of ${k}`),`<b>A</b> is the set of multiples of ${k}. Is <b>${n}</b> ∈ A? Type 1 for yes, 0 for no.`,1,[`${n} ÷ ${k} = ${n/k}`],`1`,['st-mem']);}],
 [1,()=>{const k=rp(2,6),n=k*rp(2,8)+rp(1,k-1);return O(ex(`A = multiples of ${k}`),`<b>A</b> is the set of multiples of ${k}. Is <b>${n}</b> ∈ A? Type 1 for yes, 0 for no.`,0,[`${n} ÷ ${k} is not a whole number`],`0`,['st-mem']);}],
 [2,()=>{const k=rp(3,9),n=rp(k+2,k+9);return O(ex(`B = {x : x > ${k}}`),`Is <b>${n}</b> ∈ <b>{x : x &gt; ${k}}</b>? Type 1 for yes, 0 for no.`,1,[`${n} &gt; ${k}`],`1`,['st-mem']);}],
 [2,()=>{const p=[2,3,5,7,11,13][R(0,5)];return O(ex(`P = prime numbers`),`Is <b>${p+0}</b> ∈ P, where P is the set of prime numbers? Type 1 for yes, 0 for no.`,1,[`${p} is prime`],`1`,['st-mem']);}],
 [3,()=>{const n=[9,15,21,25,27,33,35,49][R(0,7)];return O(ex(`P = prime numbers`),`Is <b>${n}</b> ∈ P, where P is the set of prime numbers? Type 1 for yes, 0 for no.`,0,[`${n} has other factors`],`0`,['st-mem']);}],
 [3,()=>{const s=rp(3,9);return O(ex(`{x : x² = ${s*s}}`),`How many elements are in <b>{x : x² = ${s*s}}</b> (x any real number)?`,2,[`x = ${s} or x = −${s}`],`2`,['st-mem']);}],
 [4,()=>{const a=rp(2,6);return O(ex(`A ∩ A′`),`How many elements are in <b>A ∩ A′</b>, for any set A?`,0,[`Nothing can be in A and not in A`],`0`,['st-mem']);}],
 [4,()=>{const n=rp(12,30),p=rp(3,9);return O(ex(`n(A ∪ A′) = n(ξ) = ${n}`),`<b>n(ξ) = ${n}</b>. Find <b>n(A ∪ A′)</b>.`,n,[`A ∪ A′ is everything`],`${n}`,['st-mem']);}]
]);
const q3=[['A',2,r=>r.a+r.ab+r.ac+r.abc,'A is its four regions'],['B ∩ C',3,r=>r.bc+r.abc,'B ∩ C is the two regions inside both B and C'],['A ∩ B ∩ C',2,r=>r.abc,'A ∩ B ∩ C is the centre'],['A ∪ B ∪ C',3,r=>r.a+r.b+r.c+r.ab+r.ac+r.bc+r.abc,'Add every region inside a circle'],['(A ∪ B ∪ C)′',2,r=>r.o,'Outside all three circles'],['A only',3,r=>r.a,'In A but not in B or C'],['A ∩ B only (not C)',4,r=>r.ab,'In A and B but not in C'],['A ∩ B',4,r=>r.ab+r.abc,'The A and B overlap includes the centre'],['A ∪ B',5,r=>r.a+r.b+r.ab+r.ac+r.bc+r.abc+r.c-r.c,'Everything inside A or B'],['(A ∩ B ∩ C)′',5,r=>r.a+r.b+r.c+r.ab+r.ac+r.bc+r.o,'Everything except the centre'],['A ∩ (B ∪ C)',6,r=>r.ab+r.ac+r.abc,'The part of A that is also inside B or C'],['ξ',2,r=>r.a+r.b+r.c+r.ab+r.ac+r.bc+r.abc+r.o,'Add all eight numbers'],['A′',5,r=>r.b+r.c+r.bc+r.o,'Everything outside circle A'],['(A ∩ B) ∪ C',7,r=>r.ab+r.abc+r.c+r.ac+r.bc,'The A ∩ B overlap together with all of C']];
q3[8][2]=r=>r.a+r.b+r.ab+r.ac+r.bc+r.abc;
defV('TH',q3.map(q=>[q[1]+1>7?7:q[1]+1,()=>{const r=rr3();return O(V3(r),`The numbers show how many are in each region. Find <b>n(${q[0]})</b>.`,q[2](r),[q[3]],`${q[2](r)}`,['st-three','st-notat']);}]).concat([
 [5,()=>{const r=rr3();const nA=r.a+r.ab+r.ac+r.abc;return O(V3(r),`Find <b>n(A) + n(B) + n(C)</b>. (Count each region as many times as it is inside circles.)`,nA+r.b+r.ab+r.bc+r.abc+r.c+r.ac+r.bc+r.abc,[`Add the three totals`],`${nA+r.b+r.ab+r.bc+r.abc+r.c+r.ac+r.bc+r.abc}`,['st-three']);}],
 [6,()=>{const r=rr3();const tot=r.a+r.b+r.c+r.ab+r.ac+r.bc+r.abc;return O(V3(r),`How many are in <b>exactly one</b> of A, B and C?`,r.a+r.b+r.c,[`${r.a} + ${r.b} + ${r.c}`],`${r.a+r.b+r.c}`,['st-three']);}],
 [7,()=>{const r=rr3();return O(V3(r),`How many are in <b>exactly two</b> of A, B and C?`,r.ab+r.ac+r.bc,[`${r.ab} + ${r.ac} + ${r.bc}`],`${r.ab+r.ac+r.bc}`,['st-three']);}],
 [7,()=>{const r=rr3();return O(V3(r),`How many are in <b>at least two</b> of A, B and C?`,r.ab+r.ac+r.bc+r.abc,[`Add the three overlaps and the centre`],`${r.ab+r.ac+r.bc+r.abc}`,['st-three']);}]
]));
const wq=(d,f)=>[d,f];
defV('WD',[
 [3,()=>{const b=rp(2,8),f=rp(6,14),c=rp(6,14),n=rp(1,5);const N=f+c-b+n;return O(ex(`${N} pupils: ${f} football, ${c} cricket, ${n} neither`),`In a class of <b>${N}</b> pupils, <b>${f}</b> play football, <b>${c}</b> play cricket and <b>${n}</b> play neither. How many play <b>both</b>?`,b,[`Play at least one = ${N} − ${n} = ${N-n}`,`${f} + ${c} − ${N-n}`],`${b}`,['st-word']);}],
 [3,()=>{const b=rp(2,8),f=rp(8,16),c=rp(8,16),n=rp(1,5);const N=f+c-b+n;return O(ex(`${N} pupils: ${f} and ${c}, both ${b}`),`<b>${N}</b> pupils: <b>${f}</b> like art, <b>${c}</b> like music and <b>${b}</b> like both. How many like <b>neither</b>?`,n,[`Like at least one: ${f} + ${c} − ${b} = ${f+c-b}`,`${N} − ${f+c-b}`],`${n}`,['st-word']);}],
 [3,()=>{const b=rp(2,8),f=rp(8,16),c=rp(8,16),n=rp(1,5);const N=f+c-b+n;return O(ex(`${N} pupils`),`<b>${N}</b> pupils: <b>${f}</b> like art, <b>${c}</b> like music and <b>${b}</b> like both. How many like <b>art only</b>?`,f-b,[`${f} − ${b}`],`${f-b}`,['st-word']);}],
 [4,()=>{const b=rp(2,8),f=rp(8,16),c=rp(8,16),n=rp(1,5);const N=f+c-b+n;return O(ex(`${N} pupils`),`<b>${N}</b> pupils: <b>${f}</b> like art, <b>${c}</b> like music and <b>${b}</b> like both. How many like <b>exactly one</b> subject?`,f+c-2*b,[`${f-b} + ${c-b}`],`${f+c-2*b}`,['st-word']);}],
 [4,()=>{const b=rp(2,8),f=rp(8,16),c=rp(8,16),n=rp(1,5);const N=f+c-b+n;return O(ex(`${N} pupils`),`<b>${N}</b> pupils: <b>${f}</b> like art, <b>${c}</b> like music and <b>${n}</b> like neither. How many like <b>music only</b>?`,c-b,[`Both = ${f} + ${c} − ${N-n} = ${b}`,`${c} − ${b}`],`${c-b}`,['st-word']);}],
 [5,()=>{const b=rp(3,8),u=rp(8,14),v=rp(8,14);const N=u+b+v+rp(2,6);const o=N-u-b-v;return O(V2({a:u,ab:b,b:v,o},{}),`There are <b>${N}</b> pupils in total, shown as a Venn diagram. How many do <b>not</b> belong to B?`,u+o,[`A only + outside = ${u} + ${o}`],`${u+o}`,['st-word','st-notat']);}],
 [5,()=>{const x=rp(2,7);const r={a:`2x`,ab:`x`,b:`x + 4`,o:`3`};const N=2*x+x+x+4+3;return O(V2(r),`The Venn diagram shows 2x, x, x + 4 and 3. There are <b>${N}</b> in total. Find <b>x</b>.`,x,[`2x + x + (x + 4) + 3 = ${N}`,`4x + 7 = ${N}`],`${x}`,['st-alg']);}],
 [6,()=>{const x=rp(2,6);const r={a:`x + 2`,ab:`x`,b:`2x − 1`,o:`4`};const N=x+2+x+2*x-1+4;return O(V2(r),`The diagram shows <b>x + 2</b>, <b>x</b>, <b>2x − 1</b> and <b>4</b>. There are <b>${N}</b> in total. Find <b>x</b>.`,x,[`4x + 5 = ${N}`],`${x}`,['st-alg']);}],
 [6,()=>{const x=rp(2,6);const r={a:`x + 3`,ab:`x`,b:`x + 5`,o:`2`};const nA=2*x+3;return O(V2(r),`The diagram shows <b>x + 3</b>, <b>x</b>, <b>x + 5</b> and <b>2</b>. <b>n(A) = ${nA}</b>. Find <b>x</b>, then work out the <b>total number</b>.`,x+3+x+x+5+2,[`n(A) = (x + 3) + x = 2x + 3 = ${nA}`,`x = ${x}`,`Total = ${x+3} + ${x} + ${x+5} + 2`],`${3*x+10}`,['st-alg']);}],
 [7,()=>{const x=rp(2,5);const r={a:`2x`,b:`x + 1`,c:`3`,ab:`x`,ac:`2`,bc:`1`,abc:`2`,o:`4`};const nB=x+1+x+1+2;return O(V3(r),`The diagram shows <b>2x, x + 1, 3, x, 2, 1, 2</b> and <b>4</b> (outside). <b>n(B) = ${nB}</b> where B is the right-hand circle. Find <b>x</b>.`,x,[`n(B) = (x + 1) + x + 1 + 2 = 2x + 4`,`2x + 4 = ${nB}`],`${x}`,['st-alg','st-three']);}]
]);
const PQ=[['A',2,r=>r.a+r.ab,'P(A)'],['A ∩ B',3,r=>r.ab,'P(A ∩ B)'],['A ∪ B',3,r=>r.a+r.ab+r.b,'P(A ∪ B)'],['A′',3,r=>r.b+r.o,'P(A′)'],['neither A nor B',4,r=>r.o,'P(neither)']];
defV('PR',PQ.map(q=>[q[1]+2,()=>{const N=[20,25,50][R(0,2)];let r;for(let i=0;i<300;i++){const a=rp(1,N/2),ab=rp(1,N/3),b=rp(1,N/2);const o=N-a-ab-b;if(o>=1){r={a,ab,b,o};break;}}if(!r)return null;const pc=q[2](r)*100/N;return O(V2(r),`A pupil is picked at random from the <b>${N}</b> shown. Find <b>${q[3]}</b> as a <b>percentage</b>.`,pc,[`${q[2](r)} out of ${N}`,`${q[2](r)} ÷ ${N} × 100`],`${pc}`,['st-prob']);}]).concat([
 [6,()=>{let r=null;for(let i=0;i<200;i++){const ab=rp(2,9),b=rp(1,9),a=rp(2,10);if((ab*100)%(ab+b)===0&&ab+b>0){r={a,ab,b,o:rp(2,8)};break;}}if(!r)return null;const pc=r.ab*100/(r.ab+r.b);return O(V2(r),`A pupil is picked at random from <b>B</b>. Find the probability they are also in <b>A</b>, as a <b>percentage</b>.`,pc,[`Pupils in B: ${r.ab+r.b}`,`${r.ab} out of ${r.ab+r.b}`],`${pc}`,['st-prob']);}],
 [7,()=>{let r=null;for(let i=0;i<300;i++){const ab=rp(2,9),a=rp(1,9);if((ab*100)%(ab+a)===0){r={a,ab,b:rp(2,9),o:rp(2,8)};break;}}if(!r)return null;const pc=r.ab*100/(r.ab+r.a);return O(V2(r),`A pupil is picked at random from <b>A</b>. Find the probability they are also in <b>B</b>, as a <b>percentage</b>.`,pc,[`Pupils in A: ${r.a+r.ab}`,`${r.ab} out of ${r.a+r.ab}`],`${pc}`,['st-prob']);}]
]));
const MIXES={B1:['SN','UN','MB'],B2:['LS','SB','WD'],B3:['SN','UN','LS','SB','MB','TH','WD','PR']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});
const SK=[['Set notation on a Venn diagram','SN',DS.SN],['Union and intersection counting','UN',DS.UN],['Listing sets','LS',DS.LS],['Subsets and set-builder','SB',DS.SB],['Membership','MB',DS.MB],['Three-set Venn diagrams','TH',DS.TH],['Worded and algebra problems','WD',DS.WD],['Probability from Venn diagrams','PR',DS.PR],
 ['Notation boss mix','B1',null,3],['Sets boss mix','B2',null,5],['All sets boss mix','B3',null,7]];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k+': '+ds.length+' vs '+VN[k]);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__st={QT,POOL,ENT,VN};

REG.push({id:'sets',name:'Set Sorter',emoji:'⭕',color:'#862e9c',cat:'Probability',qmeta,
 desc:'GCSE sets and Venn diagrams: set notation (A ∪ B, A ∩ B, A′), counting with two and three sets, listing sets, subsets, worded problems, algebra on Venn diagrams and probability from a Venn diagram. Every question is easy, medium or hard.',
 skills:['set notation','Venn diagrams','union and intersection','subsets','three sets','probability'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="4"><circle cx="46" cy="40" r="26"/><circle cx="74" cy="40" r="26"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Sorted!'});}});
})();
