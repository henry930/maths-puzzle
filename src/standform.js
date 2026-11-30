/* ---------- Standard Form Sprint: numbers in standard form (a × 10ⁿ) ----------
   Converting, comparing, calculating, and standard form in real contexts. One question = one entry (see SK).
   Answers are numbers typed on the calculator pad. Game id: standform. */
(function(){
const TAG={'sf-to':['writing in standard form','寫成標準式'],'sf-from':['standard form to ordinary','標準式轉一般數'],'sf-check':['is it standard form?','是否標準式'],'sf-compare':['comparing standard form','比較標準式'],'sf-mul':['multiplying in standard form','標準式乘法'],'sf-div':['dividing in standard form','標準式除法'],'sf-pow':['powers and roots in standard form','標準式的冪與根'],'sf-add':['adding and subtracting in standard form','標準式加減'],'sf-word':['standard form in context','標準式應用題'],'sf-round':['significant figures','有效數字'],'sf-missing':['missing values','求缺失的值'],'sf-calc':['calculator-style problems','計算機題']};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'number',en:TAG[k][0],zh:TAG[k][1]};});
const r12=x=>Math.round(x*1e12)/1e12;
const int=g=>{let r;for(let i=0;i<400;i++){r=g();if(r)return r;}return g()||{};};
const X=(steps,res)=>steps.join('<br>')+'<br><b>Answer: '+res+'</b>';
const O=(vis,q,ans,steps,res,t)=>({vis,q,ans:r12(ans),ex:X(steps,res),t});
const ex=s=>`<div class="ch-big nn-ex">${s}</div>`;
const sg=n=>n<0?'−'+Math.abs(n):String(n);
const sf=(a,n)=>`${a} × 10<sup>${sg(n)}</sup>`;
const dec=x=>{x=r12(x);let s=x.toFixed(10).replace(/0+$/,'').replace(/\.$/,'');return s;};
const ord=x=>{const s=dec(x);return /^\d{5,}$/.test(s)?s.replace(/\B(?=(\d{3})+(?!\d))/g,'&thinsp;'):s;};
const MA=[1.2,1.5,1.8,2,2.4,2.5,3,3.2,3.6,4,4.5,5,5.6,6,6.4,7,7.5,8,8.2,9,9.5];
const mant=()=>pick(MA),mi=()=>R(2,9);
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
const QT={},VN={};const V=(id,arr)=>{VN[id]=arr.length;QT[id]=()=>{const i=R(0,arr.length-1),r=arr[i]();r.v=id+'.'+i;return r;};arr.forEach((g,i)=>{QT[id+'~'+i]=()=>{const r=g();r.v=id+'.'+i;return r;};});};
const mk=arr=>arr.map(g=>()=>int(g));
const mv=(n)=>n>0?`${n} place${n>1?'s':''} to the left`:`${-n} place${-n>1?'s':''} to the right`;

/* TO: ordinary number -> standard form */
V('TO',mk([
 ()=>{const a=mant(),n=R(3,7),N=r12(a*Math.pow(10,n));return O(ex(ord(N)),`Write <b>${ord(N)}</b> in standard form: ${a} × 10<sup>?</sup>. Find the <b>index</b>.`,n,[`Move the decimal point ${n} places to get ${a}`],`${n}`,['sf-to']);},
 ()=>{const a=mant(),n=R(3,7),N=r12(a*Math.pow(10,n));return O(ex(ord(N)),`<b>${ord(N)}</b> = ? × 10<sup>${n}</sup>. Find the <b>number between 1 and 10</b>.`,a,[`${ord(N)} ÷ 10^${n} = ${a}`],`${a}`,['sf-to']);},
 ()=>{const a=mant(),k=R(2,6),N=r12(a/Math.pow(10,k));return O(ex(dec(N)),`Write <b>${dec(N)}</b> in standard form: ${a} × 10<sup>?</sup>. Find the <b>index</b>.`,-k,[`Move the decimal point ${k} places to the right, so the index is −${k}`],`−${k}`,['sf-to']);},
 ()=>{const a=mant(),k=R(2,6),N=r12(a/Math.pow(10,k));return O(ex(dec(N)),`<b>${dec(N)}</b> = ? × 10<sup>−${k}</sup>. Find the <b>number between 1 and 10</b>.`,a,[`Move the decimal point ${k} places to the right`],`${a}`,['sf-to']);},
 ()=>{const a=mant(),n=R(3,8),N=r12(a*Math.pow(10,n));return O(ex(ord(N)),`How many <b>places</b> must the decimal point move to turn <b>${ord(N)}</b> into a number between 1 and 10?`,n,[`${a} is between 1 and 10, so the point moves ${n} places`],`${n}`,['sf-to']);},
 ()=>{const a=mant(),k=R(2,7),N=r12(a/Math.pow(10,k));return O(ex(dec(N)),`How many <b>places</b> must the decimal point move to turn <b>${dec(N)}</b> into a number between 1 and 10?`,k,[`${a} is between 1 and 10, so the point moves ${k} places`],`${k}`,['sf-to']);},
 ()=>{const a=mi(),n=R(4,9),N=a*Math.pow(10,n);return O(ex(ord(N)),`Write <b>${ord(N)}</b> in standard form: ${a} × 10<sup>?</sup>. Find the <b>index</b>.`,n,[`Count the zeros: ${n}`],`${n}`,['sf-to']);},
 ()=>{const a=R(11,98),n=R(2,6),m=a/10;return O(ex(`${a} × 10<sup>${n}</sup>`),`${a} × 10<sup>${n}</sup> is not in standard form. Write it as ${dec(m)} × 10<sup>?</sup>. Find the <b>index</b>.`,n+1,[`${a} = ${dec(m)} × 10`,`so the index goes up by 1`],`${n+1}`,['sf-to']);},
 ()=>{const a=R(2,9),n=R(3,7);return O(ex(`0.${a} × 10<sup>${n}</sup>`),`0.${a} × 10<sup>${n}</sup> is not in standard form. Write it as ${a} × 10<sup>?</sup>. Find the <b>index</b>.`,n-1,[`0.${a} = ${a} × 10<sup>−1</sup>`,`so the index goes down by 1`],`${n-1}`,['sf-to']);},
 ()=>{const a=R(110,980),n=R(3,8),m=a/100;return O(ex(`${a} × 10<sup>−${n}</sup>`),`${a} × 10<sup>−${n}</sup> = ${dec(m)} × 10<sup>?</sup>. Find the <b>index</b>.`,2-n,[`${a} = ${dec(m)} × 10²`,`so the index is 2 − ${n}`],`${sg(2-n)}`,['sf-to']);},
 ()=>{const a=mi(),k=R(2,6);return O(ex(`0.0${a} × 10<sup>−${k}</sup>`),`0.0${a} × 10<sup>−${k}</sup> = ${a} × 10<sup>?</sup>. Find the <b>index</b>.`,-k-2,[`0.0${a} = ${a} × 10<sup>−2</sup>`,`add the indices: −2 + (−${k})`],`${sg(-k-2)}`,['sf-to']);},
 ()=>{const d=pick([[384000,'distance to the Moon in km',3.84,5],[150000000,'distance to the Sun in km',1.5,8],[40000,'the Earth’s circumference in km',4,4],[7800000000,'the world’s population',7.8,9]]);return O(ex(ord(d[0])),`The ${d[1]} is about <b>${ord(d[0])}</b>. In standard form this is ${d[2]} × 10<sup>?</sup>. Find the <b>index</b>.`,d[3],[`Move the decimal point ${d[3]} places`],`${d[3]}`,['sf-to']);}
]));

/* FR: standard form -> ordinary number */
V('FR',mk([
 ()=>{const a=mi(),n=R(3,6);return O(ex(sf(a,n)),`Write <b>${sf(a,n)}</b> as an ordinary number.`,a*Math.pow(10,n),[`${a} followed by ${n} zeros`],ord(a*Math.pow(10,n)),['sf-from']);},
 ()=>{const a=pick([1.5,2.5,3.2,4.5,6.4,7.2,8.5]),n=R(3,6),N=r12(a*Math.pow(10,n));return O(ex(sf(a,n)),`Write <b>${sf(a,n)}</b> as an ordinary number.`,N,[`Move the decimal point ${n} places to the right`],ord(N),['sf-from']);},
 ()=>{const a=mi(),k=R(2,5),N=r12(a/Math.pow(10,k));return O(ex(sf(a,-k)),`Write <b>${sf(a,-k)}</b> as an ordinary number.`,N,[`Move the decimal point ${k} places to the left`],dec(N),['sf-from']);},
 ()=>{const a=pick([1.5,2.5,3.2,4.5,6.4,7.2,8.5]),k=R(2,5),N=r12(a/Math.pow(10,k));return O(ex(sf(a,-k)),`Write <b>${sf(a,-k)}</b> as an ordinary number.`,N,[`Move the decimal point ${k} places to the left`],dec(N),['sf-from']);},
 ()=>{const a=mi(),n=R(4,9);return O(ex(sf(a,n)),`Write <b>${sf(a,n)}</b> out in full. How many <b>zeros</b> does it have?`,n,[`${a} then ${n} zeros`],`${n}`,['sf-from']);},
 ()=>{const a=mant(),n=R(4,9),d=String(a).replace('.','').length;return O(ex(sf(a,n)),`How many <b>digits</b> does <b>${sf(a,n)}</b> have when written as an ordinary number?`,n+1,[`A number between 1 and 10 times 10<sup>${n}</sup> has ${n} + 1 digits`],`${n+1}`,['sf-from']);},
 ()=>{const a=mi(),k=R(3,7);return O(ex(sf(a,-k)),`<b>${sf(a,-k)}</b> is written as a decimal. How many <b>zeros</b> come after the decimal point and before the ${a}?`,k-1,[`10<sup>−${k}</sup> = 0.${'0'.repeat(k-1)}1`],`${k-1}`,['sf-from']);},
 ()=>{const a=mi(),b=mi(),m=R(4,6),n=R(2,3);return O(ex(`${sf(a,m)} + ${sf(b,n)}`),`Work out <b>${sf(a,m)} + ${sf(b,n)}</b> as an ordinary number.`,a*Math.pow(10,m)+b*Math.pow(10,n),[`${ord(a*Math.pow(10,m))} + ${ord(b*Math.pow(10,n))}`],ord(a*Math.pow(10,m)+b*Math.pow(10,n)),['sf-from','sf-add']);},
 ()=>{const a=R(2,9),b=pick([2,3,4,5]),n=R(3,5);return O(ex(`${a}${b} × 10<sup>${n}</sup>`),`Write <b>${a}${b} × 10<sup>${n}</sup></b> as an ordinary number.`,(a*10+b)*Math.pow(10,n),[`${a*10+b} followed by ${n} zeros`],ord((a*10+b)*Math.pow(10,n)),['sf-from']);},
 ()=>{const a=pick([2,4,5,8]),k=R(1,3);const N=r12(a/Math.pow(10,k));return O(ex(`${a} × 10<sup>${sg(-k)}</sup> = ?`),`Write <b>${sf(a,-k)}</b> as an ordinary number.`,N,[`${a} ÷ ${Math.pow(10,k)}`],dec(N),['sf-from']);}
]));

/* CK: is it standard form? */
V('CK',mk([
 ()=>{const a=mant(),n=R(2,8);return O(ex(sf(a,n)),`Is <b>${sf(a,n)}</b> in standard form? Type 1 for yes, 0 for no.`,1,['The number in front is between 1 and 10'],'yes (1)',['sf-check']);},
 ()=>{const a=R(11,99),n=R(2,8);return O(ex(sf(a,n)),`Is <b>${sf(a,n)}</b> in standard form? Type 1 for yes, 0 for no.`,0,[`${a} is not between 1 and 10`],'no (0)',['sf-check']);},
 ()=>{const a=pick([0.2,0.4,0.5,0.8,0.6]),n=R(2,8);return O(ex(sf(a,n)),`Is <b>${sf(a,n)}</b> in standard form? Type 1 for yes, 0 for no.`,0,[`${a} is less than 1`],'no (0)',['sf-check']);},
 ()=>{const ok=R(0,1)===1,n=R(2,7),a=ok?mant():pick([12,25,36,0.5,0.7,45]);return O(ex(sf(a,n)),`Is <b>${sf(a,n)}</b> in standard form? Type 1 for yes, 0 for no.`,ok?1:0,[ok?'The number in front is between 1 and 10':`${a} is not between 1 and 10`],ok?'yes (1)':'no (0)',['sf-check']);},
 ()=>{const n=R(2,6),a=mant(),bad=[`${R(11,60)} × 10<sup>${n}</sup>`,`0.${R(2,9)} × 10<sup>${n}</sup>`],pos=R(1,3),list=bad.concat([sf(a,n)]);const ord2=sh(list.concat([`${R(11,60)} × 10<sup>${sg(-n)}</sup>`]).slice(0,3));if(!ord2.includes(sf(a,n)))ord2[0]=sf(a,n);const where=ord2.indexOf(sf(a,n))+1;return O(ex(ord2.map((t,i)=>`${i+1}:  ${t}`).join('<br>')),`Which of these is in standard form? Type 1, 2 or 3.`,where,[`The number in front must be between 1 and 10`],`${where}`,['sf-check']);},
 ()=>{const a=R(2,9),n=R(3,7);return O(ex(`0.${a} × 10<sup>${n}</sup>`),`Sam writes 0.${a} × 10<sup>${n}</sup> in standard form. What index should the 10 really have?`,n-1,[`0.${a} × 10<sup>${n}</sup> = ${a} × 10<sup>${n-1}</sup>`],`${n-1}`,['sf-check','sf-to']);},
 ()=>{const a=mi(),n=R(2,5),N=a*Math.pow(10,n);return O(ex(`${sf(a,n)} = ${ord(N)}`),`True or false: <b>${sf(a,n)} = ${ord(N)}</b>. Type 1 for true, 0 for false.`,1,[`${a} × ${Math.pow(10,n)} = ${ord(N)}`],'true (1)',['sf-check','sf-from']);},
 ()=>{const a=mant(),n=R(2,5);return O(ex(`${sf(a,-n)} > 1`),`True or false: <b>${sf(a,-n)}</b> is bigger than 1. Type 1 for true, 0 for false.`,0,['A negative index makes the number smaller than 1'],'false (0)',['sf-check']);}
]));

/* CP: comparing */
V('CP',mk([
 ()=>{const n=R(3,7);let a=mant(),b=mant();while(b===a)b=mant();return O(ex(`1:  ${sf(a,n)}<br>2:  ${sf(b,n)}`),`Which is <b>bigger</b>? Type 1 or 2.`,a>b?1:2,['Same power of 10, so compare the numbers in front'],`${a>b?1:2}`,['sf-compare']);},
 ()=>{const a=mant(),n=R(3,7),m=n+R(1,3);const sw=R(0,1);const A=sw?[a,m]:[a,n],B=sw?[a,n]:[a,m];return O(ex(`1:  ${sf(A[0],A[1])}<br>2:  ${sf(B[0],B[1])}`),`Which is <b>bigger</b>? Type 1 or 2.`,A[1]>B[1]?1:2,['Same number in front: the bigger index is bigger'],`${A[1]>B[1]?1:2}`,['sf-compare']);},
 ()=>{const a=mant(),b=mant(),n=R(3,6),m=n+R(1,3);const sw=R(0,1);const A=sw?[a,m]:[b,n],B=sw?[b,n]:[a,m];return O(ex(`1:  ${sf(A[0],A[1])}<br>2:  ${sf(B[0],B[1])}`),`Which is <b>bigger</b>? Type 1 or 2.`,A[1]>B[1]?1:2,['Compare the powers of 10 first: a bigger index wins'],`${A[1]>B[1]?1:2}`,['sf-compare']);},
 ()=>{const a=mant(),b=mant(),n=R(3,6),m=n+R(1,3);const sw=R(0,1);const A=sw?[a,-n]:[b,-m],B=sw?[b,-m]:[a,-n];const sm=A[1]<B[1]?1:2;return O(ex(`1:  ${sf(A[0],A[1])}<br>2:  ${sf(B[0],B[1])}`),`Which is <b>smaller</b>? Type 1 or 2.`,sm,['A more negative index means a smaller number'],`${sm}`,['sf-compare']);},
 ()=>{const ns=sh([R(2,4),R(5,7),R(8,10)]),as=[mant(),mant(),mant()];const L=ns.map((n,i)=>sf(as[i],n));const big=ns.indexOf(Math.max(...ns))+1;return O(ex(L.map((t,i)=>`${i+1}:  ${t}`).join('<br>')),`Which of the three is the <b>largest</b>? Type 1, 2 or 3.`,big,['The biggest index wins'],`${big}`,['sf-compare']);},
 ()=>{const a=mant(),n=R(5,9),m=n-R(1,4);return O(ex(`${sf(a,n)} and ${sf(a,m)}`),`How many <b>times bigger</b> is ${sf(a,n)} than ${sf(a,m)}?`,Math.pow(10,n-m),[`The indices differ by ${n-m}`,`so one is 10<sup>${n-m}</sup> times the other`],`${Math.pow(10,n-m)}`,['sf-compare']);},
 ()=>{const ns=sh([-R(2,4),-R(5,7),-R(8,10)]),as=[mant(),mant(),mant()];const L=ns.map((n,i)=>sf(as[i],n));const sm=ns.indexOf(Math.min(...ns))+1;return O(ex(L.map((t,i)=>`${i+1}:  ${t}`).join('<br>')),`Which of the three is the <b>smallest</b>? Type 1, 2 or 3.`,sm,['The most negative index is the smallest'],`${sm}`,['sf-compare']);},
 ()=>{const a=mant(),n=R(2,5);return O(ex(`${sf(a,-n)} and ${sf(a,-(n+1))}`),`Is ${sf(a,-n)} bigger than ${sf(a,-(n+1))}? Type 1 for yes, 0 for no.`,1,[`−${n} is bigger than −${n+1}`],'yes (1)',['sf-compare']);}
]));

/* ML: multiplying */
V('ML',mk([
 ()=>{const a=pick([1,2,3]),b=pick([2,3]),m=R(2,6),n=R(2,6);return O(ex(`(${sf(a,m)}) × (${sf(b,n)})`),`<b>(${sf(a,m)}) × (${sf(b,n)}) = ${a*b} × 10<sup>?</sup></b>. Find the <b>index</b>.`,m+n,[`Multiply the numbers: ${a} × ${b} = ${a*b}`,`Add the indices: ${m} + ${n}`],`${m+n}`,['sf-mul']);},
 ()=>{const a=pick([1.5,2,2.5,3]),b=pick([2,3,4]),m=R(2,6),n=R(2,6);const p=r12(a*b);return O(ex(`(${sf(a,m)}) × (${sf(b,n)})`),`<b>(${sf(a,m)}) × (${sf(b,n)}) = ? × 10<sup>${m+n}</sup></b>. Find the <b>number in front</b>.`,p,[`${a} × ${b} = ${p}`,`Add the indices: ${m} + ${n} = ${m+n}`],`${p}`,['sf-mul']);},
 ()=>{const a=pick([4,5,6,7]),b=pick([3,4,5,6]),m=R(2,6),n=R(2,6);const p=a*b;return O(ex(`(${sf(a,m)}) × (${sf(b,n)})`),`Write <b>(${sf(a,m)}) × (${sf(b,n)})</b> in standard form. Find the <b>index</b>.`,m+n+1,[`${a} × ${b} = ${p}, which is too big`,`${p} × 10<sup>${m+n}</sup> = ${dec(p/10)} × 10<sup>${m+n+1}</sup>`],`${m+n+1}`,['sf-mul']);},
 ()=>{const a=pick([4,5,6,7]),b=pick([3,4,5,6]),m=R(2,6),n=R(2,6);const p=a*b;return O(ex(`(${sf(a,m)}) × (${sf(b,n)})`),`Write <b>(${sf(a,m)}) × (${sf(b,n)})</b> in standard form. Find the <b>number in front</b>.`,p/10,[`${a} × ${b} = ${p}, which is too big`,`${p} × 10<sup>${m+n}</sup> = ${dec(p/10)} × 10<sup>${m+n+1}</sup>`],`${dec(p/10)}`,['sf-mul']);},
 ()=>{const a=pick([1,2,3]),b=pick([2,3]),m=-R(2,5),n=R(4,8);return O(ex(`(${sf(a,m)}) × (${sf(b,n)})`),`<b>(${sf(a,m)}) × (${sf(b,n)}) = ${a*b} × 10<sup>?</sup></b>. Find the <b>index</b>.`,m+n,[`Add the indices: ${sg(m)} + ${n}`],`${m+n}`,['sf-mul']);},
 ()=>{const a=pick([1,2,3]),b=pick([2,3]),m=-R(2,5),n=-R(2,5);return O(ex(`(${sf(a,m)}) × (${sf(b,n)})`),`<b>(${sf(a,m)}) × (${sf(b,n)}) = ${a*b} × 10<sup>?</sup></b>. Find the <b>index</b>.`,m+n,[`Add the indices: ${sg(m)} + ${sg(n)}`],`${sg(m+n)}`,['sf-mul']);},
 ()=>{const a=pick([2,3,4]),b=pick([2,3]),m=R(1,2),n=R(1,2);const v=a*b*Math.pow(10,m+n);return O(ex(`(${sf(a,m)}) × (${sf(b,n)})`),`Work out <b>(${sf(a,m)}) × (${sf(b,n)})</b> as an ordinary number.`,v,[`${a*b} × 10<sup>${m+n}</sup>`],ord(v),['sf-mul','sf-from']);},
 ()=>{const k=R(2,8),a=pick([1.2,1.5,2,2.5,3]),n=R(3,7);const p=r12(k*a);if(p>=10)return null;return O(ex(`${k} × (${sf(a,n)})`),`Write <b>${k} × (${sf(a,n)})</b> in standard form: ? × 10<sup>${n}</sup>. Find the <b>number in front</b>.`,p,[`${k} × ${a} = ${p}`],`${p}`,['sf-mul']);},
 ()=>{const a=2,b=pick([2,3]),c=pick([1,2]),m=R(1,4),n=R(1,4),l=R(1,4);return O(ex(`(${sf(a,m)}) × (${sf(b,n)}) × (${sf(c,l)})`),`<b>(${sf(a,m)}) × (${sf(b,n)}) × (${sf(c,l)}) = ${a*b*c} × 10<sup>?</sup></b>. Find the <b>index</b>.`,m+n+l,[`Add the indices: ${m} + ${n} + ${l}`],`${m+n+l}`,['sf-mul']);},
 ()=>{const a=pick([1.5,2.5,3.5]),b=2,m=R(3,7),n=R(3,7);const p=r12(a*b);return O(ex(`(${sf(a,m)}) × (${sf(b,n)})`),`Write <b>(${sf(a,m)}) × (${sf(b,n)})</b> in standard form. Find the <b>index</b>.`,p>=10?m+n+1:m+n,[`${a} × ${b} = ${p}`,p>=10?`${p} × 10<sup>${m+n}</sup> = ${dec(p/10)} × 10<sup>${m+n+1}</sup>`:`Add the indices: ${m+n}`],`${p>=10?m+n+1:m+n}`,['sf-mul']);}
]));

/* DV: dividing */
V('DV',mk([
 ()=>{const a=pick([2,3,4,5]),b=pick([2,3]),m=R(6,10),n=R(2,5);return O(ex(`(${sf(a*b,m)}) ÷ (${sf(b,n)})`),`<b>(${sf(a*b,m)}) ÷ (${sf(b,n)}) = ${a} × 10<sup>?</sup></b>. Find the <b>index</b>.`,m-n,[`${a*b} ÷ ${b} = ${a}`,`Subtract the indices: ${m} − ${n}`],`${m-n}`,['sf-div']);},
 ()=>{const a=pick([2,3,4,5]),b=pick([2,3]),m=R(6,10),n=R(2,5);return O(ex(`(${sf(a*b,m)}) ÷ (${sf(b,n)})`),`<b>(${sf(a*b,m)}) ÷ (${sf(b,n)}) = ? × 10<sup>${m-n}</sup></b>. Find the <b>number in front</b>.`,a,[`${a*b} ÷ ${b} = ${a}`,`Subtract the indices: ${m} − ${n}`],`${a}`,['sf-div']);},
 ()=>{const a=pick([2,3,4]),b=pick([5,6,8,9]),m=R(7,10),n=R(2,5);if(a>=b)return null;const q=r12(a/b);const mm=r12(q*10);return O(ex(`(${sf(a,m)}) ÷ (${sf(b,n)})`),`Write <b>(${sf(a,m)}) ÷ (${sf(b,n)})</b> in standard form. Find the <b>index</b>.`,m-n-1,[`${a} ÷ ${b} = ${dec(q)}, which is too small`,`${dec(q)} × 10<sup>${m-n}</sup> = ${dec(mm)} × 10<sup>${m-n-1}</sup>`],`${m-n-1}`,['sf-div']);},
 ()=>{const q=pick([0.2,0.25,0.4,0.5,0.8]),b=pick([5,10]),a=r12(q*b);if(!Number.isInteger(a))return null;const m=R(7,10),n=R(2,5);return O(ex(`(${sf(a,m)}) ÷ (${sf(b,n)})`),`Write <b>(${sf(a,m)}) ÷ (${sf(b,n)})</b> in standard form. Find the <b>number in front</b>.`,r12(q*10),[`${a} ÷ ${b} = ${dec(q)}`,`${dec(q)} × 10<sup>${m-n}</sup> = ${dec(q*10)} × 10<sup>${m-n-1}</sup>`],`${dec(q*10)}`,['sf-div']);},
 ()=>{const a=pick([2,3,4]),b=pick([2,3]),m=-R(2,5),n=-R(2,5);return O(ex(`(${sf(a*b,m)}) ÷ (${sf(b,n)})`),`<b>(${sf(a*b,m)}) ÷ (${sf(b,n)}) = ${a} × 10<sup>?</sup></b>. Find the <b>index</b>.`,m-n,[`Subtract the indices: ${sg(m)} − (${sg(n)})`],`${sg(m-n)}`,['sf-div']);},
 ()=>{const a=pick([2,3,4]),b=pick([2,3]),m=R(3,6),n=R(1,2);const v=a*Math.pow(10,m-n);return O(ex(`(${sf(a*b,m)}) ÷ (${sf(b,n)})`),`Work out <b>(${sf(a*b,m)}) ÷ (${sf(b,n)})</b> as an ordinary number.`,v,[`${a} × 10<sup>${m-n}</sup>`],ord(v),['sf-div','sf-from']);},
 ()=>{const a=pick([2,3,4,5,6]),k=pick([2,3,4]),m=R(3,8);const q=r12(a*k/k);return O(ex(`(${sf(a*k,m)}) ÷ ${k}`),`<b>(${sf(a*k,m)}) ÷ ${k} = ? × 10<sup>${m}</sup></b>. Find the <b>number in front</b>.`,a,[`${a*k} ÷ ${k} = ${a}`],`${a}`,['sf-div']);},
 ()=>{const a=pick([2,3,4]),b=pick([2,3,5]),m=R(4,5),n=R(2,3);const v=a*Math.pow(10,m-n);return O(ex(`(${sf(a*b,m)}) ÷ (${sf(b,n)})`),`How many times does <b>${sf(b,n)}</b> go into <b>${sf(a*b,m)}</b>? Give the answer as an ordinary number.`,v,[`${a} × 10<sup>${m-n}</sup>`],ord(v),['sf-div','sf-from']);}
]));

/* PW: powers and roots */
V('PW',mk([
 ()=>{const a=pick([1,2,3]),n=R(2,6);return O(ex(`(${sf(a,n)})²`),`<b>(${sf(a,n)})² = ${a*a} × 10<sup>?</sup></b>. Find the <b>index</b>.`,2*n,[`Square the ${a}: ${a*a}`,`Double the index: 2 × ${n}`],`${2*n}`,['sf-pow']);},
 ()=>{const a=pick([1,2,3]),n=R(2,6);return O(ex(`(${sf(a,n)})²`),`<b>(${sf(a,n)})² = ? × 10<sup>${2*n}</sup></b>. Find the <b>number in front</b>.`,a*a,[`${a}² = ${a*a}`],`${a*a}`,['sf-pow']);},
 ()=>{const n=R(2,5);return O(ex(`(${sf(2,n)})³`),`<b>(${sf(2,n)})³ = 8 × 10<sup>?</sup></b>. Find the <b>index</b>.`,3*n,[`2³ = 8`,`Multiply the index by 3: 3 × ${n}`],`${3*n}`,['sf-pow']);},
 ()=>{const a=pick([2,3,4,5]),n=R(2,6);return O(ex(`√(${sf(a*a,2*n)})`),`<b>√(${sf(a*a,2*n)}) = ${a} × 10<sup>?</sup></b>. Find the <b>index</b>.`,n,[`√${a*a} = ${a}`,`Halve the index: ${2*n} ÷ 2`],`${n}`,['sf-pow']);},
 ()=>{const a=pick([4,5,6,7]),n=R(2,5);const p=a*a;return O(ex(`(${sf(a,n)})²`),`Write <b>(${sf(a,n)})²</b> in standard form. Find the <b>index</b>.`,2*n+1,[`${a}² = ${p}, which is too big`,`${p} × 10<sup>${2*n}</sup> = ${dec(p/10)} × 10<sup>${2*n+1}</sup>`],`${2*n+1}`,['sf-pow']);},
 ()=>{const a=pick([2,3]),n=R(2,5);return O(ex(`(${sf(a,-n)})²`),`<b>(${sf(a,-n)})² = ${a*a} × 10<sup>?</sup></b>. Find the <b>index</b>.`,-2*n,[`Double the index: 2 × (−${n})`],`${sg(-2*n)}`,['sf-pow']);}
]));

/* AD: adding and subtracting */
V('AD',mk([
 ()=>{const a=R(11,49)/10,b=R(11,49)/10,n=R(3,8);const s=r12(a+b);return O(ex(`${sf(a,n)} + ${sf(b,n)}`),`<b>${sf(a,n)} + ${sf(b,n)} = ? × 10<sup>${n}</sup></b>. Find the <b>number in front</b>.`,s,[`Same power of 10, so add ${a} + ${b} = ${s}`],`${s}`,['sf-add']);},
 ()=>{const a=R(52,89)/10,b=R(52,89)/10,n=R(3,8);const s=r12(a+b);return O(ex(`${sf(a,n)} + ${sf(b,n)}`),`Write <b>${sf(a,n)} + ${sf(b,n)}</b> in standard form. Find the <b>index</b>.`,n+1,[`${a} + ${b} = ${s}, which is too big`,`${s} × 10<sup>${n}</sup> = ${dec(s/10)} × 10<sup>${n+1}</sup>`],`${n+1}`,['sf-add']);},
 ()=>{const a=R(52,98)/10,b=R(11,49)/10,n=R(3,8);const s=r12(a-b);return O(ex(`${sf(a,n)} − ${sf(b,n)}`),`<b>${sf(a,n)} − ${sf(b,n)} = ? × 10<sup>${n}</sup></b>. Find the <b>number in front</b>.`,s,[`Same power of 10, so subtract ${a} − ${b} = ${s}`],`${s}`,['sf-add']);},
 ()=>{const a=R(2,9),b=R(1,9),n=R(4,8);const s=r12(a+b/10);if(s>=10)return null;return O(ex(`${sf(a,n)} + ${sf(b,n-1)}`),`<b>${sf(a,n)} + ${sf(b,n-1)} = ? × 10<sup>${n}</sup></b>. Find the <b>number in front</b>.`,s,[`${sf(b,n-1)} = ${dec(b/10)} × 10<sup>${n}</sup>`,`${a} + ${dec(b/10)} = ${s}`],`${s}`,['sf-add']);},
 ()=>{const a=R(2,8),b=R(1,9),n=R(5,9);const s=r12(a+b/100);return O(ex(`${sf(a,n)} + ${sf(b,n-2)}`),`<b>${sf(a,n)} + ${sf(b,n-2)} = ? × 10<sup>${n}</sup></b>. Find the <b>number in front</b>.`,s,[`${sf(b,n-2)} = ${dec(b/100)} × 10<sup>${n}</sup>`,`${a} + ${dec(b/100)} = ${s}`],`${s}`,['sf-add']);},
 ()=>{const a=R(3,9),b=R(1,9),n=R(4,8);const s=r12(a-b/10);return O(ex(`${sf(a,n)} − ${sf(b,n-1)}`),`<b>${sf(a,n)} − ${sf(b,n-1)} = ? × 10<sup>${n}</sup></b>. Find the <b>number in front</b>.`,s,[`${sf(b,n-1)} = ${dec(b/10)} × 10<sup>${n}</sup>`,`${a} − ${dec(b/10)} = ${s}`],`${s}`,['sf-add']);},
 ()=>{const a=pick([2,3,4]),m=R(3,4),b=pick([125,250,450,640,800]);const v=a*Math.pow(10,m)+b;return O(ex(`${sf(a,m)} + ${b}`),`Work out <b>${sf(a,m)} + ${b}</b> as an ordinary number.`,v,[`${ord(a*Math.pow(10,m))} + ${b}`],ord(v),['sf-add','sf-from']);},
 ()=>{const a=pick([6,7,8,9]),b=pick([6,7,8,9]),n=R(2,6);const s=a+b;return O(ex(`${sf(a,-n)} + ${sf(b,-n)}`),`Write <b>${sf(a,-n)} + ${sf(b,-n)}</b> in standard form. Find the <b>index</b>.`,-n+1,[`${a} + ${b} = ${s}`,`${s} × 10<sup>−${n}</sup> = ${dec(s/10)} × 10<sup>${sg(1-n)}</sup>`],`${sg(1-n)}`,['sf-add']);},
 ()=>{const a=pick([1.2,1.5,1.8]),b=pick([6,7,8,9]),n=R(3,6);const v=r12(a*10-b);return O(ex(`${sf(a,n)} − ${sf(b,n-1)}`),`<b>${sf(a,n)} − ${sf(b,n-1)}</b> = ? × 10<sup>${n-1}</sup>. Find the <b>number in front</b>.`,v,[`${sf(a,n)} = ${dec(a*10)} × 10<sup>${n-1}</sup>`,`${dec(a*10)} − ${b} = ${v}`],`${v}`,['sf-add']);},
 ()=>{const a=R(2,9),b=R(2,9),m=R(3,5);if(a<=b)return null;const v=(a-b)*Math.pow(10,m);return O(ex(`${sf(a,m)} − ${sf(b,m)}`),`Work out <b>${sf(a,m)} − ${sf(b,m)}</b> as an ordinary number.`,v,[`(${a} − ${b}) × 10<sup>${m}</sup>`],ord(v),['sf-add','sf-from']);}
]));

/* WD: real-life contexts */
V('WD',mk([
 ()=>{const t=pick([2,3]);return O(ex(`Speed of light<br>${sf(3,8)} m/s`),`Light travels <b>${sf(3,8)}</b> metres each second. How far does it go in <b>${t} seconds</b>? Give the <b>number in front</b>: ? × 10<sup>8</sup>.`,3*t>=10?3*t/10:3*t,[`${3} × ${t} = ${3*t}`],`${3*t}`,['sf-word','sf-mul']);},
 ()=>{const k=pick([2,3,4]);return O(ex(`Speed of light<br>${sf(3,8)} m/s`),`Light travels <b>${sf(3,8)}</b> metres each second. How far in <b>${k} seconds</b>, written as ${3*k} × 10<sup>?</sup>? Find the <b>index</b>.`,8,[`${3} × ${k} = ${3*k}`,`The index stays 8`],`8`,['sf-word','sf-mul']);},
 ()=>{const m=R(2,5),n=R(2,4),a=pick([2,3,4]),b=pick([2,3]);return O(ex(`${sf(a,m)} sweets per box<br>${sf(b,n)} boxes`),`A box holds <b>${sf(a,m)}</b> sweets. A shop has <b>${sf(b,n)}</b> boxes. Total sweets = ${a*b} × 10<sup>?</sup>. Find the <b>index</b>.`,m+n,[`Multiply: ${a} × ${b} = ${a*b}`,`Add the indices: ${m} + ${n}`],`${m+n}`,['sf-word','sf-mul']);},
 ()=>{const a=pick([2.4,3.6,4.8]),n=R(5,7),k=pick([2,5]);const v=r12(a*k);const idx=v>=10?n+1:n;return O(ex(`${sf(a,n)} pounds a month<br>${k} months`),`A company earns <b>${sf(a,n)}</b> pounds a month. Write its income over <b>${k} months</b> in standard form. Find the <b>index</b>.`,idx,[`${a} × ${k} = ${v}`,v>=10?`${v} × 10<sup>${n}</sup> = ${dec(v/10)} × 10<sup>${n+1}</sup>`:`The index stays ${n}`],`${idx}`,['sf-word','sf-mul']);},
 ()=>{const d=pick([[2,5],[4,5],[5,4],[8,4]]);const a=d[0],n=d[1];const N=r12(Math.pow(10,n)/a);return O(ex(`Cell width: ${sf(a,-n)} m`),`A cell is <b>${sf(a,-n)}</b> m wide. How many cells fit in a line <b>1 m</b> long? Give the answer as an ordinary number.`,N,[`1 ÷ ${sf(a,-n)} = ${dec(1/a)} × 10<sup>${n}</sup>`],ord(N),['sf-word','sf-div']);},
 ()=>{const ab=pick([[3,5],[4,5],[2,5],[8,5],[6,5]]),a=ab[0],b=ab[1],m=R(8,9);const t=r12(a/b*Math.pow(10,m-4));return O(ex(`Distance: ${sf(a,m)} km<br>Speed: ${sf(b,4)} km/h`),`A probe travels <b>${sf(a,m)}</b> km at <b>${sf(b,4)}</b> km/h. How many hours does it take? Give the answer as an ordinary number.`,t,[`${sf(a,m)} ÷ ${sf(b,4)}`,`= ${dec(a/b)} × 10<sup>${m-4}</sup> = ${ord(t)}`],ord(t),['sf-word','sf-div']);},
 ()=>{const a=pick([2,4,5,8]),n=R(2,4);return O(ex(`Width of a hair: ${sf(a,-n-1)} m`),`A hair is <b>${sf(a,-n-1)}</b> m wide. How wide are <b>10<sup>${n}</sup></b> hairs side by side? Write it as an ordinary number.`,a/10,[`${a} × 10<sup>${sg(-n-1)}</sup> × 10<sup>${n}</sup> = ${a} × 10<sup>−1</sup>`],dec(a/10),['sf-word','sf-mul']);},
 ()=>{const a=pick([2.5,4,5]),k=pick([4,6]),n=R(5,8);const v=r12(a*k),idx=v>=10?n+1:n;return O(ex(`Planet mass: ${sf(a,n)} kg<br>Star mass: ${k} times heavier`),`A planet has mass <b>${sf(a,n)}</b> kg. A star is <b>${k}</b> times heavier. Write the star’s mass in standard form. Find the <b>index</b>.`,idx,[`${a} × ${k} = ${v}`,v>=10?`${v} × 10<sup>${n}</sup> = ${dec(v/10)} × 10<sup>${n+1}</sup>`:`The index stays ${n}`],`${idx}`,['sf-word','sf-mul']);},
 ()=>{const a=pick([2.5,4,5]),n=R(4,7);const g=Math.pow(10,3)/ (a/Math.pow(10,2));const tot=r12(1000/(a/100));const idx=Math.floor(Math.log10(tot)+1e-9);return O(ex(`1 grain of rice: ${sf(a,-2)} g<br>1 kg = 1000 g`),`A grain of rice has mass <b>${sf(a,-2)}</b> g. How many grains are in <b>1 kg</b> (1000 g)? Write it as ? × 10<sup>${idx}</sup>. Find the <b>number in front</b>.`,r12(tot/Math.pow(10,idx)),[`${tot}`,`= ${dec(tot/Math.pow(10,idx))} × 10<sup>${idx}</sup>`],`${dec(tot/Math.pow(10,idx))}`,['sf-word','sf-div']);},
 ()=>{const a=mant(),b=mant();let A=a,B=b;const n=R(2,4);const bigger=a>b?1:2;if(a===b)return null;return O(ex(`1:  ${sf(a,-n)} m<br>2:  ${sf(b,-n)} m`),`Two insects have lengths <b>${sf(a,-n)}</b> m and <b>${sf(b,-n)}</b> m. Which is <b>longer</b>? Type 1 or 2.`,bigger,['Same power of 10, so compare the numbers in front'],`${bigger}`,['sf-word','sf-compare']);},
 ()=>{const a=pick([1,2,3]),n=R(5,9),m=n-R(2,4);return O(ex(`Population A: ${sf(a,n)}<br>Population B: ${sf(a,m)}`),`Town A has <b>${sf(a,n)}</b> people and town B has <b>${sf(a,m)}</b>. How many <b>times bigger</b> is town A?`,Math.pow(10,n-m),[`The indices differ by ${n-m}`],`${Math.pow(10,n-m)}`,['sf-word','sf-compare']);}
]));

/* SF: significant figures */
V('SF',mk([
 ()=>{const d=pick([[45678,4.6],[67342,6.7],[28190,2.8],[83617,8.4],[51240,5.1],[39450,3.9]]);return O(ex(ord(d[0])),`Write <b>${ord(d[0])}</b> in standard form to <b>2 significant figures</b>: ? × 10<sup>4</sup>. Find the <b>number in front</b>.`,d[1],[`${d[0]} = ${d[0]/10000} × 10<sup>4</sup>`,`Round to 2 s.f.`],`${d[1]}`,['sf-round']);},
 ()=>{const d=pick([[345678,3.46],[672914,6.73],[281904,2.82],[836170,8.36],[512409,5.12]]);return O(ex(ord(d[0])),`Write <b>${ord(d[0])}</b> in standard form to <b>3 significant figures</b>: ? × 10<sup>5</sup>. Find the <b>number in front</b>.`,d[1],[`${d[0]} = ${d[0]/100000} × 10<sup>5</sup>`,`Round to 3 s.f.`],`${d[1]}`,['sf-round']);},
 ()=>{const d=pick([[0.00456,4.6],[0.00372,3.7],[0.000618,6.2],[0.00821,8.2],[0.000284,2.8]]);return O(ex(dec(d[0])),`Write <b>${dec(d[0])}</b> in standard form to <b>2 significant figures</b>: ? × 10<sup>${Math.floor(Math.log10(d[0]))}</sup>. Find the <b>number in front</b>.`,d[1],[`Move the point to get ${d[0]/Math.pow(10,Math.floor(Math.log10(d[0])))}`,`Round to 2 s.f.`],`${d[1]}`,['sf-round','sf-to']);},
 ()=>{const d=pick([[`3.40 × 10<sup>5</sup>`,3],[`2.5 × 10<sup>4</sup>`,2],[`6.07 × 10<sup>3</sup>`,3],[`8 × 10<sup>6</sup>`,1],[`1.200 × 10<sup>2</sup>`,4],[`9.05 × 10<sup>−2</sup>`,3]]);return O(ex(d[0]),`How many <b>significant figures</b> are in <b>${d[0]}</b>?`,d[1],['Count the digits in the number in front'],`${d[1]}`,['sf-round']);},
 ()=>{const d=pick([[6.4782,6.5],[3.1416,3.1],[2.7183,2.7],[8.2641,8.3],[5.5555,5.6]]);const n=R(3,8);return O(ex(sf(d[0],n)),`Round <b>${sf(d[0],n)}</b> to <b>2 significant figures</b>. Find the <b>number in front</b>.`,d[1],[`Round ${d[0]} to 1 decimal place`],`${d[1]}`,['sf-round']);},
 ()=>{const d=pick([[4.567,4.57],[3.142,3.14],[8.2649,8.26],[1.4142,1.41],[6.0071,6.01]]);const n=R(3,8);return O(ex(sf(d[0],n)),`Round <b>${sf(d[0],n)}</b> to <b>3 significant figures</b>. Find the <b>number in front</b>.`,d[1],[`Round ${d[0]} to 2 decimal places`],`${d[1]}`,['sf-round']);}
]));

/* IV: missing values */
V('IV',mk([
 ()=>{const a=pick([1,2,3]),b=pick([2,3]),m=R(2,6),k=R(8,12),n=k-m;return O(ex(`(${sf(a,m)}) × (${b} × 10<sup>?</sup>) = ${sf(a*b,k)}`),`(${sf(a,m)}) × (${b} × 10<sup>?</sup>) = ${sf(a*b,k)}. Find the missing <b>index</b>.`,n,[`${m} + ? = ${k}`],`${n}`,['sf-missing','sf-mul']);},
 ()=>{const a=mant(),n=R(3,6),N=r12(a*Math.pow(10,n));return O(ex(`? × 10<sup>${n}</sup> = ${ord(N)}`),`<b>? × 10<sup>${n}</sup> = ${ord(N)}</b>. Find the missing <b>number</b>.`,a,[`${ord(N)} ÷ 10<sup>${n}</sup> = ${a}`],`${a}`,['sf-missing']);},
 ()=>{const a=mant(),k=R(2,5),N=r12(a/Math.pow(10,k));return O(ex(`? × 10<sup>−${k}</sup> = ${dec(N)}`),`<b>? × 10<sup>−${k}</sup> = ${dec(N)}</b>. Find the missing <b>number</b>.`,a,[`Move the decimal point ${k} places to the right`],`${a}`,['sf-missing','sf-to']);},
 ()=>{const a=pick([2,3,4]),n=R(2,5);return O(ex(`(${a} × 10<sup>?</sup>)² = ${a*a} × 10<sup>${2*n}</sup>`),`(${a} × 10<sup>?</sup>)² = ${a*a} × 10<sup>${2*n}</sup>. Find the missing <b>index</b>.`,n,[`Double the index: ? × 2 = ${2*n}`],`${n}`,['sf-missing','sf-pow']);},
 ()=>{const a=pick([2,3,4]),k=pick([2,3]),m=R(3,6),n=R(2,m-1);return O(ex(`(${sf(a,n)}) × ? = ${sf(a*k,m)}`),`<b>(${sf(a,n)}) × ? = ${sf(a*k,m)}</b>. Find the missing number as an ordinary number.`,k*Math.pow(10,m-n),[`${k} × 10<sup>${m-n}</sup>`],ord(k*Math.pow(10,m-n)),['sf-missing','sf-div']);},
 ()=>{const n=R(5,9);const a=mant();return O(ex(`${sf(a,n)} has ? digits`),`<b>${sf(a,n)}</b> written out has ${n+1} digits. What is the index?`,n,[`${n+1} digits = ${n} + 1`],`${n}`,['sf-missing','sf-from']);},
 ()=>{const a=pick([2,4,6,8]),n=R(4,8),b=pick([2,4]);if(a<b)return null;const m=R(1,3);return O(ex(`(${sf(a,n)}) ÷ (${b} × 10<sup>?</sup>) = ${a/b} × 10<sup>${n-m}</sup>`),`(${sf(a,n)}) ÷ (${b} × 10<sup>?</sup>) = ${a/b} × 10<sup>${n-m}</sup>. Find the missing <b>index</b>.`,m,[`${n} − ? = ${n-m}`],`${m}`,['sf-missing','sf-div']);},
 ()=>{const a=R(2,5),n=R(2,5);return O(ex(`${sf(a,n)} + ${sf('?',n)} = ${sf(a+3,n)}`),`<b>${sf(a,n)} + ? × 10<sup>${n}</sup> = ${sf(a+3,n)}</b>. Find the missing <b>number</b>.`,3,[`${a+3} − ${a} = 3`],'3',['sf-missing','sf-add']);}
]));

/* CA: calculator-style */
V('CA',mk([
 ()=>{const a=pick([3.2,1.6,2.4]),b=pick([2.5,1.25,0.5,4]);const p=r12(a*b);if(p>=10||p<1||!Number.isFinite(p))return null;const n=R(3,6),k=R(1,3);const v=r12(p*Math.pow(10,n-k));return O(ex(`(${sf(a,n)}) × (${sf(b,-k)})`),`Use a calculator: <b>(${sf(a,n)}) × (${sf(b,-k)})</b>. Give the answer as an ordinary number.`,v,[`${a} × ${b} = ${p}`,`${p} × 10<sup>${n-k}</sup> = ${ord(v)}`],ord(v),['sf-calc','sf-mul']);},
 ()=>{const d=pick([[6.4,1.6,4],[9,3,3],[8,2,4],[7.5,2.5,3],[4.8,1.2,4]]);const m=R(5,7),n=R(2,3);const q=r12(d[0]/d[1]);const v=q*Math.pow(10,m-n);return O(ex(`(${sf(d[0],m)}) ÷ (${sf(d[1],n)})`),`Use a calculator: <b>(${sf(d[0],m)}) ÷ (${sf(d[1],n)})</b>. Give the answer as an ordinary number.`,v,[`${d[0]} ÷ ${d[1]} = ${q}`,`${q} × 10<sup>${m-n}</sup> = ${ord(v)}`],ord(v),['sf-calc','sf-div']);},
 ()=>{const a=pick([1.5,2.5,3.5]),b=pick([2.5,4.5]),m=4,n=3;const v=r12(a*Math.pow(10,m)+b*Math.pow(10,n));return O(ex(`${sf(a,m)} + ${sf(b,n)}`),`Use a calculator: <b>${sf(a,m)} + ${sf(b,n)}</b>. Give the answer as an ordinary number.`,v,[`${ord(a*Math.pow(10,m))} + ${ord(b*Math.pow(10,n))}`],ord(v),['sf-calc','sf-add']);},
 ()=>{const a=pick([2,3,4]),k=R(2,4);return O(ex(`(${sf(a,-k)})²`),`Use a calculator: <b>(${sf(a,-k)})²</b> = ? × 10<sup>${-2*k}</sup>. Find the <b>number in front</b>.`,a*a,[`${a}² = ${a*a}`],`${a*a}`,['sf-calc','sf-pow']);},
 ()=>{const a=pick([3.6,2.5,6.4,1.6]),n=pick([5,7]);const r=Math.sqrt(a*Math.pow(10,n));const v=r12(Math.round(r));if(Math.abs(r-v)>1e-9)return null;return O(ex(`√(${sf(a,n)})`),`Use a calculator: <b>√(${sf(a,n)})</b>. Give the answer as an ordinary number.`,v,[`${ord(a*Math.pow(10,n))}`,`√ = ${ord(v)}`],ord(v),['sf-calc','sf-pow']);},
 ()=>{const d=pick([[2.4,3,8,-2,9],[1.2,3,6,-3,9],[4.5,9,7,-2,9],[6.4,8,9,-3,9]]);const a=d[0],b=d[1],m=d[2],n=d[3];const q=r12(a/b);return O(ex(`(${sf(a,m)}) ÷ (${sf(b,n)})`),`Use a calculator: <b>(${sf(a,m)}) ÷ (${sf(b,n)})</b>. Write the answer in standard form: ${dec(q)} × 10<sup>?</sup>. Find the <b>index</b>.`,m-n,[`${a} ÷ ${b} = ${dec(q)}`,`Subtract the indices: ${m} − (${n})`],`${m-n}`,['sf-calc','sf-div']);}
]));

/* boss mixes */
const MIXES={F1:['TO','FR','CK','CP'],F2:['ML','DV','AD','SF','WD'],F3:['PW','IV','CA','WD','DV','AD','ML']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});

const SK=[
 ['Into standard form','TO',[2,2,3,3,2,3,2,4,4,5,5,2]],['Standard form to ordinary','FR',[1,2,3,3,2,3,3,4,3,3]],['Is it standard form?','CK',[1,2,2,3,3,4,2,3]],
 ['Comparing numbers','CP',[2,3,4,4,4,4,4,3]],['Multiplying','ML',[3,3,4,4,4,4,3,4,4,5]],['Dividing','DV',[4,4,5,5,5,3,3,4]],
 ['Powers and roots','PW',[4,4,5,5,6,6]],['Adding and subtracting','AD',[3,4,3,5,6,5,3,5,6,3]],['In real life','WD',[3,4,4,5,5,5,5,6,5,3,3]],
 ['Significant figures','SF',[5,6,6,4,4,5]],['Missing values','IV',[4,3,5,5,6,4,6,4]],['Calculator questions','CA',[5,5,5,5,6,6]],
 ['Basics boss mix','F1',null,4],['Calculations boss mix','F2',null,6],['Higher standard form boss mix','F3',null,8]
];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k+': '+ds.length+' vs '+VN[k]);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__sf={QT,POOL,ENT,VN};

REG.push({id:'standform',name:'Standard Form Sprint',emoji:'🔭',color:'#e8590c',cat:'Number',qmeta,
 desc:'GCSE standard form: write big and tiny numbers as a × 10ⁿ, convert back, compare, add, subtract, multiply, divide, use powers and roots, and solve real problems about space, cells and money. Every question is easy, medium or hard.',
 skills:['writing in standard form','standard form to ordinary numbers','comparing','calculating','real-life problems'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'Read the question, tap the box and use the calculator pad to work it out, then press ✓. Use the − key for negative answers and the dot for decimals. Wrong? Keep trying: after three tries you get a hint.',
 art:'<div class="minibal" style="font-size:34px;color:#fff;font-weight:800">a×10<sup>n</sup></div>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Standard form star!'});}});
})();
