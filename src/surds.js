/* ---------- Surd Squad: surds ----------
   Square roots, simplifying, adding, multiplying, expanding brackets, rationalising, exact geometry. Game id: surds. */
(function(){
const TAG={'sd-root':['square roots and estimating','平方根與估算'],'sd-simp':['simplifying surds','化簡根式'],'sd-addsub':['adding and subtracting surds','根式加減'],'sd-mul':['multiplying and dividing surds','根式乘除'],'sd-exp':['expanding brackets with surds','含根式的括號展開'],'sd-rat':['rationalising the denominator','分母有理化'],'sd-exact':['exact lengths and areas','精確長度與面積'],'sd-solve':['solving with surds','含根式的方程'],'sd-irr':['rational and irrational numbers','有理數與無理數']};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'number',en:TAG[k][0],zh:TAG[k][1]};});
const r6=x=>Math.round(x*1e6)/1e6;
const int=g=>{let r;for(let i=0;i<400;i++){r=g();if(r)return r;}return g()||{};};
const X=(steps,res)=>steps.join('<br>')+'<br><b>Answer: '+res+'</b>';
const O=(vis,q,ans,steps,res,t)=>({vis,q,ans:r6(ans),ex:X(steps,res),t});
const ex=s=>`<div class="ch-big nn-ex">${s}</div>`;
const fr=(n,d)=>`<span class="fr"><i>${n}</i><i>${d}</i></span>`;
const sg=n=>n<0?'−'+(-n):String(n);
const S=(a,b)=>`${a===1?'':a}√${b}`;                   /* a√b */
const SIGN='<br><small>(it may be negative: use the − key)</small>';
const FREE=[2,3,5,6,7,10,11];            /* square-free parts */
const fb=()=>FREE[R(0,FREE.length-1)];
const rp=R;
const QT={},VN={},DS={};
const att=(r,id,i)=>{const k=typeof TM_SD!=='undefined'&&typeof tutBtn!=='undefined'&&(TM_SD[id+'~'+i]||TM_SD[id]);if(k&&r.vis!=null)r.vis+=tutBtn(k);return r;};
const defV=(id,arr)=>{DS[id]=arr.map(a=>a[0]);const g=arr.map(a=>()=>int(a[1]));VN[id]=g.length;QT[id]=()=>{const i=R(0,g.length-1),r=g[i]();r.v=id+'.'+i;return att(r,id,i);};g.forEach((f,i)=>{QT[id+'~'+i]=()=>{const r=f();r.v=id+'.'+i;return att(r,id,i);};});};
const isSq=n=>Number.isInteger(Math.sqrt(n));

defV('SQ',[
 [1,()=>{const k=rp(2,15);return O(ex(`√${k*k}`),`Work out <b>√${k*k}</b>.`,k,[`${k} × ${k} = ${k*k}`],`${k}`,['sd-root']);}],
 [1,()=>{const k=rp(2,11),r=rp(1,2*k);return O(ex(`√${k*k+r}`),`<b>√${k*k+r}</b> is between two whole numbers. What is the <b>smaller</b> one?`,k,[`${k}² = ${k*k} and ${(k+1)**2} = ${(k+1)**2}`],`${k}`,['sd-root']);}],
 [2,()=>{const k=rp(2,12),yes=R(0,1);const n=yes?k*k:k*k+rp(1,2);return O(ex(`√${n}`),`Is <b>√${n}</b> a rational number? Type 1 for yes, 0 for no.`,isSq(n)?1:0,[isSq(n)?`${n} is a square number`:`${n} is not a square number`],isSq(n)?'yes (1)':'no (0)',['sd-root','sd-irr']);}],
 [2,()=>{const k=rp(3,12),r=R(0,1)?rp(1,Math.floor(k/2)):-rp(1,Math.floor(k/2));const n=k*k+r;return O(ex(`√${n}`),`What is <b>√${n}</b> to the nearest whole number?`,k,[`${k}² = ${k*k}`,`${n} is close to ${k*k}`],`${k}`,['sd-root']);}],
 [2,()=>{const a=rp(2,9),b=a+rp(2,4);return O(ex(`√${a*a} < ? < √${b*b}`),`How many whole numbers are strictly between <b>√${a*a}</b> and <b>√${b*b}</b>?`,b-a-1,[`${a} and ${b}`,`The whole numbers between are ${b-a-1}`],`${b-a-1}`,['sd-root']);}],
 [3,()=>{const k=rp(3,10);return O(ex(`√n > ${k}`),`Find the <b>smallest whole number n</b> so that <b>√n > ${k}</b>.`,k*k+1,[`√${k*k} = ${k}, so n must be bigger than ${k*k}`],`${k*k+1}`,['sd-root']);}]
 ,[3,()=>{const k=rp(2,9);return O(ex(`${k}² and √${k*k}`),`Work out <b>(√${k*k})²</b>.`,k*k,[`Squaring undoes the square root`],`${k*k}`,['sd-root']);}]
]);
defV('SM',[
 [2,()=>{const a=rp(2,3),b=fb();return O(ex(`√${a*a*b} = ?√${b}`),`Simplify <b>√${a*a*b}</b> to <b>?√${b}</b>. Find <b>?</b>.`,a,[`${a*a*b} = ${a*a} × ${b}`,`√${a*a} = ${a}`],`${a}`,['sd-simp']);}],
 [2,()=>{const a=rp(2,3),b=fb();return O(ex(`√${a*a*b} = ${a}√?`),`Simplify <b>√${a*a*b}</b> to <b>${a}√?</b>. Find <b>?</b>.`,b,[`${a*a*b} = ${a*a} × ${b}`],`${b}`,['sd-simp']);}],
 [3,()=>{const a=rp(4,6),b=fb();return O(ex(`√${a*a*b} = ?√${b}`),`Simplify <b>√${a*a*b}</b> to <b>?√${b}</b>. Find <b>?</b>.`,a,[`${a*a*b} = ${a*a} × ${b}`],`${a}`,['sd-simp']);}],
 [3,()=>{const a=rp(4,6),b=fb();return O(ex(`√${a*a*b} = ${a}√?`),`Simplify <b>√${a*a*b}</b> to <b>${a}√?</b>. Find <b>?</b>.`,b,[`${a*a*b} = ${a*a} × ${b}`],`${b}`,['sd-simp']);}],
 [3,()=>{const a=rp(2,5),b=fb();return O(ex(`√${a*a*b} = a√b`),`<b>√${a*a*b}</b> simplifies to <b>a√b</b> where b is as small as possible. Find <b>a + b</b>.`,a+b,[`√${a*a*b} = ${a}√${b}`],`${a+b}`,['sd-simp']);}],
 [4,()=>{const c=rp(2,4),a=rp(2,3),b=fb();return O(ex(`${c}√${a*a*b} = ?√${b}`),`Simplify <b>${c}√${a*a*b}</b> to <b>?√${b}</b>. Find <b>?</b>.`,c*a,[`√${a*a*b} = ${a}√${b}`,`${c} × ${a}`],`${c*a}`,['sd-simp']);}],
 [4,()=>{const a=rp(2,5),b=fb();return O(ex(`${a*a*b}`),`When <b>√${a*a*b}</b> is simplified to <b>a√${b}</b>, what is <b>a</b>?`,a,[`${a*a*b} = ${a*a} × ${b}`],`${a}`,['sd-simp']);}],
 [5,()=>{const a=rp(6,9),b=fb();return O(ex(`√${a*a*b} = ?√${b}`),`Simplify <b>√${a*a*b}</b> to <b>?√${b}</b>. Find <b>?</b>.`,a,[`${a*a*b} = ${a*a} × ${b}`],`${a}`,['sd-simp']);}],
 [5,()=>{const a=rp(3,9),b=fb();return O(ex(`${a*a*b}`),`What is the <b>largest square number</b> that divides <b>${a*a*b}</b>?`,a*a,[`${a*a*b} = ${a*a} × ${b}`],`${a*a}`,['sd-simp']);}],
 [6,()=>{const c=rp(2,5),a=rp(2,6),b=fb();return O(ex(`${c}√${a*a*b} = ?√${b}`),`Simplify <b>${c}√${a*a*b}</b> to <b>?√${b}</b>. Find <b>?</b>.`,c*a,[`√${a*a*b} = ${a}√${b}`,`${c} × ${a}`],`${c*a}`,['sd-simp']);}],
 [6,()=>{const a=rp(2,5),c=rp(2,4),b=fb();return O(ex(`${fr(`√${a*a*b}`,c)}`),`<b>${fr(`√${a*a*b*c*c}`,c)}</b> simplifies to <b>?√${b}</b>. Find <b>?</b>.`,a,[`√${a*a*b*c*c} = ${a*c}√${b}`,`${a*c} ÷ ${c}`],`${a}`,['sd-simp']);}]
]);
defV('SW',[
 [3,()=>{const a=rp(2,5),b=fb();return O(ex(`${S(a,b)} = √?`),`Write <b>${S(a,b)}</b> as a single square root <b>√?</b>. Find <b>?</b>.`,a*a*b,[`${a} = √${a*a}`,`${a*a} × ${b}`],`${a*a*b}`,['sd-simp']);}],
 [4,()=>{const a=rp(2,9),b=fb();return O(ex(`${S(a,b)} = √?`),`Write <b>${S(a,b)}</b> as a single square root <b>√?</b>. Find <b>?</b>.`,a*a*b,[`${a}² × ${b}`],`${a*a*b}`,['sd-simp']);}],
 [5,()=>{const a=rp(2,6),b=fb(),c=rp(2,6);if(a===c)return null;return O(ex(`${S(a,b)}  and  ${S(c,b)}`),`Which is bigger, <b>${S(a,b)}</b> or <b>${S(c,b)}</b>? Type the bigger number in front of the root.`,Math.max(a,c),[`Same root, so compare ${a} and ${c}`],`${Math.max(a,c)}`,['sd-simp']);}],
 [6,()=>{const a=rp(2,5),b=fb(),d=rp(2,5);if(a*a*b===d*d*b)return null;const n=a*a*b;return O(ex(`${S(a,b)}  and  √${n+rp(1,3)}`),`<b>${S(a,b)}</b> is equal to <b>√?</b>. Find <b>?</b>.`,n,[`${a}² × ${b}`],`${n}`,['sd-simp']);}]
]);
defV('AD',[
 [2,()=>{const b=fb(),a=rp(2,8),c=rp(2,8);return O(ex(`${S(a,b)} + ${S(c,b)} = ?√${b}`),`Simplify <b>${S(a,b)} + ${S(c,b)}</b> to <b>?√${b}</b>. Find <b>?</b>.`,a+c,[`Like terms: ${a} + ${c}`],`${a+c}`,['sd-addsub']);}],
 [2,()=>{const b=fb(),a=rp(5,9),c=rp(2,4);return O(ex(`${S(a,b)} − ${S(c,b)} = ?√${b}`),`Simplify <b>${S(a,b)} − ${S(c,b)}</b> to <b>?√${b}</b>. Find <b>?</b>.`,a-c,[`${a} − ${c}`],`${a-c}`,['sd-addsub']);}],
 [3,()=>{const b=fb(),a=rp(4,9),c=rp(2,5),d=rp(1,3);return O(ex(`${S(a,b)} + ${S(c,b)} − ${S(d,b)} = ?√${b}`),`Simplify <b>${S(a,b)} + ${S(c,b)} − ${S(d,b)}</b> to <b>?√${b}</b>. Find <b>?</b>.`,a+c-d,[`${a} + ${c} − ${d}`],`${a+c-d}`,['sd-addsub']);}],
 [4,()=>{const b=fb(),a=rp(2,5);return O(ex(`√${a*a*b} + √${b} = ?√${b}`),`Simplify <b>√${a*a*b} + √${b}</b> to <b>?√${b}</b>. Find <b>?</b>.`,a+1,[`√${a*a*b} = ${a}√${b}`,`${a}√${b} + √${b}`],`${a+1}`,['sd-addsub','sd-simp']);}],
 [4,()=>{const b=fb(),a=rp(2,4),c=rp(2,4);return O(ex(`√${a*a*b} + √${c*c*b} = ?√${b}`),`Simplify <b>√${a*a*b} + √${c*c*b}</b> to <b>?√${b}</b>. Find <b>?</b>.`,a+c,[`${a}√${b} + ${c}√${b}`],`${a+c}`,['sd-addsub','sd-simp']);}],
 [5,()=>{const b=fb(),a=rp(3,6),c=rp(2,a-1);return O(ex(`√${a*a*b} − √${c*c*b} = ?√${b}`),`Simplify <b>√${a*a*b} − √${c*c*b}</b> to <b>?√${b}</b>. Find <b>?</b>.`,a-c,[`${a}√${b} − ${c}√${b}`],`${a-c}`,['sd-addsub','sd-simp']);}],
 [5,()=>{const b=fb(),a=rp(2,4),c=rp(2,3),d=rp(1,6);return O(ex(`${a}√${c*c*b} + ${S(d,b)} = ?√${b}`),`Simplify <b>${a}√${c*c*b} + ${S(d,b)}</b> to <b>?√${b}</b>. Find <b>?</b>.`,a*c+d,[`${a}√${c*c*b} = ${a*c}√${b}`],`${a*c+d}`,['sd-addsub','sd-simp']);}],
 [5,()=>{const b=fb(),a=rp(2,4),c=rp(2,4);return O(ex(`√${a*a*b} + √${c*c*b} − √${b} = ?√${b}`),`Simplify <b>√${a*a*b} + √${c*c*b} − √${b}</b> to <b>?√${b}</b>. Find <b>?</b>.`,a+c-1,[`${a}√${b} + ${c}√${b} − √${b}`],`${a+c-1}`,['sd-addsub','sd-simp']);}],
 [6,()=>{const b=fb(),a=rp(2,5),c=rp(2,5),d=rp(2,4);return O(ex(`${d}√${a*a*b} − ${S(c,b)} = ?√${b}`),`Simplify <b>${d}√${a*a*b} − ${S(c,b)}</b> to <b>?√${b}</b>. Find <b>?</b>.${SIGN}`,d*a-c,[`${d}√${a*a*b} = ${d*a}√${b}`],sg(d*a-c),['sd-addsub','sd-simp']);}],
 [6,()=>{const b=fb(),a=rp(2,4),c=rp(2,4),k=rp(2,4);return O(ex(`${k}(${S(a,b)} + ${S(c,b)}) = ?√${b}`),`Simplify <b>${k}(${S(a,b)} + ${S(c,b)})</b> to <b>?√${b}</b>. Find <b>?</b>.`,k*(a+c),[`${k} × ${a+c}`],`${k*(a+c)}`,['sd-addsub']);}]
 ,[5,()=>{const b=fb(),a=rp(2,5),c=rp(2,4);return O(ex(`${S(a,b)} + ${S(c,b)} + ${S(c,b)} = ?√${b}`),`Simplify <b>${S(a,b)} + ${S(c,b)} + ${S(c,b)}</b> to <b>?√${b}</b>. Find <b>?</b>.`,a+2*c,[`${a} + ${c} + ${c}`],`${a+2*c}`,['sd-addsub']);}]
 ,[6,()=>{const b=fb(),a=rp(2,4),c=rp(2,4);return O(ex(`√${a*a*b} + √${c*c*b} + √${b} = ?√${b}`),`Simplify <b>√${a*a*b} + √${c*c*b} + √${b}</b> to <b>?√${b}</b>. Find <b>?</b>.`,a+c+1,[`${a}√${b} + ${c}√${b} + √${b}`],`${a+c+1}`,['sd-addsub','sd-simp']);}]
]);
defV('MU',[
 [2,()=>{const a=fb();return O(ex(`√${a} × √${a} = ?`),`Work out <b>√${a} × √${a}</b>.`,a,[`A square root times itself gives the number`],`${a}`,['sd-mul']);}],
 [2,()=>{const a=rp(2,9),b=rp(2,9);if(a===b)return null;return O(ex(`√${a} × √${b} = √?`),`Write <b>√${a} × √${b}</b> as <b>√?</b>. Find <b>?</b>.`,a*b,[`√a × √b = √(ab)`],`${a*b}`,['sd-mul']);}],
 [3,()=>{const c=fb(),x=rp(1,4),y=rp(1,4);if(x===y)return null;return O(ex(`√${c*x*x} × √${c*y*y} = ?`),`Work out <b>√${c*x*x} × √${c*y*y}</b>. The answer is a whole number.`,c*x*y,[`√(${c*x*x} × ${c*y*y}) = √${c*c*x*x*y*y}`],`${c*x*y}`,['sd-mul']);}],
 [3,()=>{const b=fb(),a=rp(2,5),c=rp(2,5);return O(ex(`(${S(a,b)}) × (${S(c,b)}) = ?`),`Work out <b>${S(a,b)} × ${S(c,b)}</b>. The answer is a whole number.`,a*c*b,[`${a} × ${c} × ${b}`],`${a*c*b}`,['sd-mul']);}],
 [4,()=>{const a=rp(2,5),c=rp(2,5),b=fb(),d=fb();if(b===d)return null;return O(ex(`${S(a,b)} × ${S(c,d)} = ?√${b*d}`),`Simplify <b>${S(a,b)} × ${S(c,d)}</b> to <b>?√${b*d}</b>. Find <b>?</b>.`,a*c,[`${a} × ${c} = ${a*c}`,`√${b} × √${d} = √${b*d}`],`${a*c}`,['sd-mul']);}],
 [4,()=>{const a=rp(2,5),b=fb();return O(ex(`(${S(a,b)})² = ?`),`Work out <b>(${S(a,b)})²</b>.`,a*a*b,[`${a}² × ${b}`],`${a*a*b}`,['sd-mul']);}],
 [5,()=>{const a=rp(2,5),b=fb();return O(ex(`(√${b})³ = ?√${b}`),`Simplify <b>(√${b})³</b> to <b>?√${b}</b>. Find <b>?</b>.`,b,[`(√${b})³ = ${b} × √${b}`],`${b}`,['sd-mul']);}],
 [5,()=>{const k=rp(2,4),m=rp(2,3);return O(ex(`√${2*k*k} × √${3*m*m} = ?√6`),`Simplify <b>√${2*k*k} × √${3*m*m}</b> to <b>?√6</b>. Find <b>?</b>.`,k*m,[`√${2*k*k} = ${S(k,2)}`,`√${3*m*m} = ${S(m,3)}`,`${k} × ${m}`],`${k*m}`,['sd-mul','sd-simp']);}],
 [6,()=>{const b=fb();return O(ex(`(√${b})⁴ = ?`),`Work out <b>(√${b})⁴</b>.`,b*b,[`(√${b})² = ${b}, and ${b} × ${b}`],`${b*b}`,['sd-mul']);}],
 [6,()=>{const a=rp(2,4),c=rp(2,4),b=fb();return O(ex(`${S(a,b)} × ${S(c,b)} × √${b}= ?√${b}`),`Simplify <b>${S(a,b)} × ${S(c,b)} × √${b}</b> to <b>?√${b}</b>. Find <b>?</b>.`,a*c*b,[`${a*c} × ${b} × √${b}`],`${a*c*b}`,['sd-mul']);}],
 [5,()=>{const c=fb(),x=rp(2,4);return O(ex(`√${c} × √${c*x*x} = ?`),`Work out <b>√${c} × √${c*x*x}</b>. The answer is a whole number.`,c*x,[`√${c*c*x*x} = ${c*x}`],`${c*x}`,['sd-mul']);}]
 ,[4,()=>{const a=rp(2,5),b=fb();return O(ex(`${S(a,b)} × √${b} = ?`),`Work out <b>${S(a,b)} × √${b}</b>.`,a*b,[`${a} × ${b}`],`${a*b}`,['sd-mul']);}]
]);
defV('DV',[
 [3,()=>{const k=rp(2,6),b=fb();return O(ex(`${fr(`√${k*k*b}`,`√${b}`)} = ?`),`Work out <b>${fr(`√${k*k*b}`,`√${b}`)}</b>.`,k,[`√(${k*k*b} ÷ ${b}) = √${k*k}`],`${k}`,['sd-mul']);}],
 [3,()=>{const a=rp(2,9),b=fb();return O(ex(`${fr(S(a,b),`√${b}`)} = ?`),`Work out <b>${fr(S(a,b),`√${b}`)}</b>.`,a,[`The √${b} cancels`],`${a}`,['sd-mul']);}],
 [4,()=>{const a=rp(2,5),k=rp(2,5),b=fb();return O(ex(`${fr(S(a*k,b),S(a,b))} = ?`),`Work out <b>${fr(S(a*k,b),S(a,b))}</b>.`,k,[`${a*k} ÷ ${a}`],`${k}`,['sd-mul']);}],
 [5,()=>{const k=rp(2,6),m=fb();return O(ex(`${fr(`√${k*k*m}`,`√${m}`)} = ?`),`Work out <b>${fr(`√${k*k*m}`,`√${m}`)}</b>.`,k,[`${k*k*m} ÷ ${m} = ${k*k}`],`${k}`,['sd-mul']);}],
 [5,()=>{const a=rp(2,4),n=rp(2,4);return O(ex(`${fr(`√${a*a*n*n*n}`,`√${n}`)} = ?`),`Work out <b>${fr(`√${a*a*n*n*n}`,`√${n}`)}</b>. The answer is a whole number.`,a*n,[`${a*a*n*n*n} ÷ ${n} = ${a*a*n*n}`,`√${a*a*n*n} = ${a*n}`],`${a*n}`,['sd-mul']);}]
]);
defV('EB',[
 [4,()=>{const a=rp(2,6),b=rp(2,a*a-1);if(isSq(b))return null;return O(ex(`(${a} + √${b})(${a} − √${b}) = ?`),`Expand <b>(${a} + √${b})(${a} − √${b})</b>.`,a*a-b,[`Difference of two squares: ${a}² − (√${b})²`],`${a*a-b}`,['sd-exp']);}],
 [4,()=>{const a=rp(5,12),b=rp(2,a-1);if(a===b)return null;return O(ex(`(√${a} + √${b})(√${a} − √${b}) = ?`),`Expand <b>(√${a} + √${b})(√${a} − √${b})</b>.${SIGN}`,a-b,[`${a} − ${b}`],sg(a-b),['sd-exp']);}],
 [5,()=>{const a=rp(2,5),b=fb();return O(ex(`(${a} + √${b})² = p + q√${b}`),`Expand <b>(${a} + √${b})²</b> as <b>p + q√${b}</b>. Find <b>p</b>.`,a*a+b,[`${a}² + 2 × ${a} × √${b} + ${b}`],`${a*a+b}`,['sd-exp']);}],
 [5,()=>{const a=rp(2,5),b=fb();return O(ex(`(${a} + √${b})² = p + q√${b}`),`Expand <b>(${a} + √${b})²</b> as <b>p + q√${b}</b>. Find <b>q</b>.`,2*a,[`The middle term is 2 × ${a} × √${b}`],`${2*a}`,['sd-exp']);}],
 [5,()=>{const a=rp(2,5),b=fb();return O(ex(`(${a} − √${b})² = p − q√${b}`),`Expand <b>(${a} − √${b})²</b> as <b>p − q√${b}</b>. Find <b>p</b>.`,a*a+b,[`${a}² + ${b}`],`${a*a+b}`,['sd-exp']);}],
 [5,()=>{const b=rp(2,9);if(isSq(b))return null;return O(ex(`(1 + √${b})(1 − √${b}) = ?`),`Expand <b>(1 + √${b})(1 − √${b})</b>.${SIGN}`,1-b,[`1 − ${b}`],sg(1-b),['sd-exp']);}],
 [6,()=>{const a=rp(1,4),c=rp(1,4),b=fb();return O(ex(`(${a} + √${b})(${c} + √${b}) = p + q√${b}`),`Expand <b>(${a} + √${b})(${c} + √${b})</b> as <b>p + q√${b}</b>. Find <b>p</b>.`,a*c+b,[`${a}×${c} + √${b}×√${b}`],`${a*c+b}`,['sd-exp']);}],
 [6,()=>{const a=rp(1,4),c=rp(1,4),b=fb();return O(ex(`(${a} + √${b})(${c} + √${b}) = p + q√${b}`),`Expand <b>(${a} + √${b})(${c} + √${b})</b> as <b>p + q√${b}</b>. Find <b>q</b>.`,a+c,[`${a}√${b} + ${c}√${b}`],`${a+c}`,['sd-exp']);}],
 [6,()=>{const a=rp(3,6),d=rp(2,3),c=fb();const v=a*a-d*d*c;if(v===0)return null;return O(ex(`(${a} + ${S(d,c)})(${a} − ${S(d,c)}) = ?`),`Expand <b>(${a} + ${S(d,c)})(${a} − ${S(d,c)})</b>.${SIGN}`,v,[`${a}² − (${S(d,c)})² = ${a*a} − ${d*d*c}`],sg(v),['sd-exp']);}],
 [7,()=>{const x=rp(1,3),y=rp(2,4);if(x===y)return null;return O(ex(`(√${2*x*x} + √${2*y*y})² = ?`),`Work out <b>(√${2*x*x} + √${2*y*y})²</b>. The answer is a whole number.`,2*(x+y)**2,[`√${2*x*x} + √${2*y*y} = ${x+y}√2`,`(${x+y}√2)² = ${(x+y)**2} × 2`],`${2*(x+y)**2}`,['sd-exp','sd-simp']);}]
]);
defV('RT',[
 [4,()=>{const a=fb(),m=rp(2,5);return O(ex(`${fr(a*m,`√${a}`)} = ?√${a}`),`Rationalise <b>${fr(a*m,`√${a}`)}</b> to <b>?√${a}</b>. Find <b>?</b>.`,m,[`${a*m} ÷ ${a} = ${m}`,`${fr(a*m,`√${a}`)} × ${fr(`√${a}`,`√${a}`)} = ${fr(`${a*m}√${a}`,a)}`],`${m}`,['sd-rat']);}],
 [4,()=>{const a=fb();return O(ex(`${fr(1,`√${a}`)} = ${fr(`√${a}`,'?')}`),`Rationalise <b>${fr(1,`√${a}`)}</b> to <b>${fr(`√${a}`,'?')}</b>. Find <b>?</b>.`,a,[`Multiply top and bottom by √${a}`],`${a}`,['sd-rat']);}],
 [4,()=>{const a=rp(2,6),b=fb();return O(ex(`${fr(a,`√${b}`)} = ${fr(`${a}√${b}`,'?')}`),`Rationalise <b>${fr(a,`√${b}`)}</b> to <b>${fr(`${a}√${b}`,'?')}</b>. Find <b>?</b>.`,b,[`Multiply top and bottom by √${b}`],`${b}`,['sd-rat']);}],
 [5,()=>{const k=rp(2,5),a=fb(),c=rp(2,4);return O(ex(`${fr(k,`${c}√${a}`)} = ${fr(`${k}√${a}`,'?')}`),`Rationalise <b>${fr(k,`${c}√${a}`)}</b> to <b>${fr(`${k}√${a}`,'?')}</b>. Find <b>?</b>.`,c*a,[`Multiply top and bottom by √${a}`,`${c}√${a} × √${a} = ${c*a}`],`${c*a}`,['sd-rat']);}],
 [5,()=>{const a=fb();return O(ex(`${fr(a,`√${a}`)} = √?`),`Simplify <b>${fr(a,`√${a}`)}</b> to <b>√?</b>. Find <b>?</b>.`,a,[`${a} = √${a} × √${a}`],`${a}`,['sd-rat']);}],
 [6,()=>{const a=rp(2,5),b=rp(2,a*a-1);if(isSq(b)||a*a-b<=0)return null;return O(ex(`${fr(1,`${a} + √${b}`)} = ${fr(`${a} − √${b}`,'?')}`),`Rationalise <b>${fr(1,`${a} + √${b}`)}</b> to <b>${fr(`${a} − √${b}`,'?')}</b>. Find <b>?</b>.`,a*a-b,[`Multiply by ${fr(`${a} − √${b}`,`${a} − √${b}`)}`,`Bottom: ${a}² − ${b}`],`${a*a-b}`,['sd-rat']);}],
 [6,()=>{const a=rp(2,5),b=rp(2,a*a-1);if(isSq(b)||a*a-b<=0)return null;return O(ex(`${fr(1,`${a} − √${b}`)} = ${fr(`${a} + √${b}`,'?')}`),`Rationalise <b>${fr(1,`${a} − √${b}`)}</b> to <b>${fr(`${a} + √${b}`,'?')}</b>. Find <b>?</b>.`,a*a-b,[`Bottom: ${a}² − ${b}`],`${a*a-b}`,['sd-rat']);}],
 [6,()=>{const a=rp(5,12),b=rp(2,a-1);if(isSq(a)&&isSq(b))return null;return O(ex(`${fr(1,`√${a} + √${b}`)} = ${fr(`√${a} − √${b}`,'?')}`),`Rationalise <b>${fr(1,`√${a} + √${b}`)}</b> to <b>${fr(`√${a} − √${b}`,'?')}</b>. Find <b>?</b>.`,a-b,[`Bottom: ${a} − ${b}`],`${a-b}`,['sd-rat']);}],
 [7,()=>{const a=rp(2,4),b=rp(2,a*a-1);if(isSq(b)||a*a-b<=0)return null;const m=rp(2,4),k=m*(a*a-b);return O(ex(`${fr(k,`${a} + √${b}`)} = ?(${a} − √${b})`),`Rationalise <b>${fr(k,`${a} + √${b}`)}</b> to <b>?(${a} − √${b})</b>. Find <b>?</b>.`,m,[`Bottom becomes ${a*a} − ${b} = ${a*a-b}`,`${k} ÷ ${a*a-b}`],`${m}`,['sd-rat']);}],
 [7,()=>{const k=rp(1,3);return O(ex(`${fr(1,`√${k+1} − √${k}`)} = √${k+1} + √?`),`Rationalise <b>${fr(1,`√${k+1} − √${k}`)}</b> to <b>√${k+1} + √?</b>. Find <b>?</b>.`,k,[`Bottom: ${k+1} − ${k} = 1`],`${k}`,['sd-rat']);}]
]);
defV('EX',[
 [3,()=>{const a=rp(2,6);return O(ex(`square, side ${S(a,2)}`),`A square has side <b>${S(a,2)}</b>. What is its <b>area</b>?`,2*a*a,[`(${a}√2)² = ${a*a} × 2`],`${2*a*a}`,['sd-exact']);}],
 [4,()=>{const m=rp(2,6),n=Math.floor(Math.sqrt(m*m-1))||1;return O(ex(`right-angled triangle, legs 1 and √${m*m-1}`),`A right-angled triangle has two shorter sides <b>1</b> and <b>√${m*m-1}</b>. How long is the hypotenuse?`,m,[`1² + (√${m*m-1})² = ${m*m}`,`√${m*m} = ${m}`],`${m}`,['sd-exact']);}],
 [4,()=>{const a=rp(2,6);return O(ex(`equilateral triangle, side ${2*a}`),`An equilateral triangle has side <b>${2*a}</b> cm. Its height is <b>?√3</b> cm. Find <b>?</b>.`,a,[`Height = √(${2*a}² − ${a}²) = √${3*a*a}`,`= ${a}√3`],`${a}`,['sd-exact']);}],
 [5,()=>{const b=fb(),a=rp(2,4),c=rp(2,4);return O(ex(`rectangle ${S(a,b)} by ${S(c,b)}`),`A rectangle is <b>${S(a,b)}</b> cm by <b>${S(c,b)}</b> cm. Find its area in cm².`,a*c*b,[`${a} × ${c} × ${b}`],`${a*c*b}`,['sd-exact']);}],
 [5,()=>{const x=rp(2,6),y=rp(1,x-1);const h=x*x+y*y;return O(ex(`hypotenuse √${h}, one side √${y*y}`),`A right-angled triangle has hypotenuse <b>√${h}</b> and one shorter side <b>${y}</b>. The other shorter side is <b>√?</b>. Find <b>?</b>.`,x*x,[`${h} − ${y*y} = ${x*x}`],`${x*x}`,['sd-exact']);}],
 [5,()=>{const a=rp(2,6);return O(ex(`square, side ${a}`),`A square has side <b>${a}</b>. Its diagonal is <b>${a}√?</b>. Find <b>?</b>.`,2,[`Diagonal² = ${a}² + ${a}² = ${2*a*a}`],`2`,['sd-exact']);}],
 [6,()=>{const a=rp(2,5);return O(ex(`cube, side ${a}`),`A cube has side <b>${a}</b>. The space diagonal is <b>${a}√?</b>. Find <b>?</b>.`,3,[`Diagonal² = 3 × ${a}²`],`3`,['sd-exact']);}],
 [6,()=>{const a=rp(2,5),b=rp(2,5);if((a*b)%2)return null;return O(ex(`triangle, base ${S(a,3)}, height ${S(b,3)}`),`A triangle has base <b>${S(a,3)}</b> and height <b>${S(b,3)}</b>. Find its area.`,a*b*3/2,[`½ × ${a}√3 × ${b}√3 = ½ × ${a*b} × 3`],`${a*b*3/2}`,['sd-exact']);}]
]);
defV('PA',[
 [4,()=>{const a=rp(2,5),b=fb();return O(ex(`square, area ${a*a*b}`),`A square has area <b>${a*a*b}</b>. Its side is <b>?√${b}</b>. Find <b>?</b>.`,a,[`√${a*a*b} = ${a}√${b}`],`${a}`,['sd-exact','sd-simp']);}],
 [5,()=>{const a=rp(2,5),b=fb();return O(ex(`square, area ${a*a*b}`),`A square has area <b>${a*a*b}</b>. Its perimeter is <b>?√${b}</b>. Find <b>?</b>.`,4*a,[`Side = ${a}√${b}`,`4 × ${a}`],`${4*a}`,['sd-exact']);}],
 [5,()=>{const a=rp(2,5),c=rp(2,5),b=fb();return O(ex(`rectangle ${S(a,b)} by ${S(c,b)}`),`A rectangle is <b>${S(a,b)}</b> by <b>${S(c,b)}</b>. Its perimeter is <b>?√${b}</b>. Find <b>?</b>.`,2*(a+c),[`2 × (${a} + ${c})`],`${2*(a+c)}`,['sd-exact','sd-addsub']);}],
 [6,()=>{const a=rp(2,5);return O(ex(`right-angled isosceles, hypotenuse ${2*a}`),`A right-angled isosceles triangle has hypotenuse <b>${2*a}</b>. Each short side is <b>?√2</b>. Find <b>?</b>.`,a,[`Side = ${2*a} ÷ √2 = ${2*a}√2 ÷ 2`],`${a}`,['sd-exact','sd-rat']);}],
 [6,()=>{const a=rp(2,6),b=fb();if((a*a*b)%2)return null;return O(ex(`right-angled isosceles, short side ${S(a,b)}`),`A right-angled isosceles triangle has both short sides <b>${S(a,b)}</b>. Find its area.`,a*a*b/2,[`½ × ${a}√${b} × ${a}√${b} = ½ × ${a*a*b}`],`${a*a*b/2}`,['sd-exact']);}],
 [6,()=>{const a=rp(2,4),b=fb();return O(ex(`rectangle ${S(a,b)} by √${b}`),`A rectangle is <b>${S(a,b)}</b> by <b>√${b}</b>. Find its area.`,a*b,[`${a} × √${b} × √${b} = ${a} × ${b}`],`${a*b}`,['sd-exact']);}]
]);
defV('ST',[
 [3,()=>{const k=rp(2,12);return O(ex(`x² = ${k*k}, x > 0`),`Solve <b>x² = ${k*k}</b> for <b>x > 0</b>.`,k,[`x = √${k*k}`],`${k}`,['sd-solve']);}],
 [4,()=>{const a=rp(2,5),b=fb();return O(ex(`x² = ${a*a*b}, x > 0`),`Solve <b>x² = ${a*a*b}</b> for <b>x > 0</b>. Write x as <b>?√${b}</b>. Find <b>?</b>.`,a,[`x = √${a*a*b} = ${a}√${b}`],`${a}`,['sd-solve','sd-simp']);}],
 [5,()=>{const a=rp(2,5),b=fb();return O(ex(`√x = ${S(a,b)}`),`<b>√x = ${S(a,b)}</b>. Find <b>x</b>.`,a*a*b,[`Square both sides: ${a}² × ${b}`],`${a*a*b}`,['sd-solve']);}],
 [5,()=>{const a=rp(2,5),b=fb();return O(ex(`x√${b} = ${a*b}`),`Solve <b>x√${b} = ${a*b}</b>. Write x as <b>?√${b}</b>. Find <b>?</b>.`,a,[`x = ${a*b} ÷ √${b} = ${a}√${b}`],`${a}`,['sd-solve','sd-rat']);}],
 [6,()=>{const a=rp(2,4),b=fb();return O(ex(`2x² = ${2*a*a*b}, x > 0`),`Solve <b>2x² = ${2*a*a*b}</b> for <b>x > 0</b>. Write x as <b>?√${b}</b>. Find <b>?</b>.`,a,[`x² = ${a*a*b}`],`${a}`,['sd-solve','sd-simp']);}],
 [6,()=>{const a=rp(2,4),b=rp(1,3);return O(ex(`x² + ${b} = ${a*a+b}, x > 0`),`Solve <b>x² + ${b} = ${a*a+b}</b> for <b>x > 0</b>.`,a,[`x² = ${a*a}`],`${a}`,['sd-solve']);}]
]);
defV('RA',[
 [2,()=>{const b=fb();return O(ex(`(√${b})²`),`Is <b>(√${b})²</b> rational? Type 1 for yes, 0 for no.`,1,[`(√${b})² = ${b}`],'yes (1)',['sd-irr']);}],
 [3,()=>{const c=fb(),x=rp(2,4);return O(ex(`√${c} × √${c*x*x}`),`Is <b>√${c} × √${c*x*x}</b> rational? Type 1 for yes, 0 for no.`,1,[`= √${c*c*x*x} = ${c*x}`],'yes (1)',['sd-irr']);}],
 [3,()=>{const a=fb(),b=fb();if(a===b)return null;return O(ex(`√${a} × √${b}`),`Is <b>√${a} × √${b}</b> rational? Type 1 for yes, 0 for no.`,0,[`= √${a*b}, which is not a whole number`],'no (0)',['sd-irr']);}],
 [4,()=>{const a=rp(2,5),b=fb();return O(ex(`(${a} + √${b})(${a} − √${b})`),`Is <b>(${a} + √${b})(${a} − √${b})</b> rational? Type 1 for yes, 0 for no.`,1,[`= ${a*a} − ${b}`],'yes (1)',['sd-irr','sd-exp']);}],
 [4,()=>{const a=rp(2,5),b=fb();return O(ex(`(${a} + √${b})²`),`Is <b>(${a} + √${b})²</b> rational? Type 1 for yes, 0 for no.`,0,[`It contains ${2*a}√${b}`],'no (0)',['sd-irr','sd-exp']);}],
 [5,()=>{const a=fb(),b=fb();if(a===b)return null;return O(ex(`√${a} + √${b}`),`Is <b>√${a} + √${b}</b> rational? Type 1 for yes, 0 for no.`,0,[`Two different surds do not combine`],'no (0)',['sd-irr']);}],
 [5,()=>{const k=rp(2,5),b=fb();return O(ex(`${fr(`√${k*k*b}`,`√${b}`)}`),`Is <b>${fr(`√${k*k*b}`,`√${b}`)}</b> rational? Type 1 for yes, 0 for no.`,1,[`= ${k}`],'yes (1)',['sd-irr']);}],
 [6,()=>{const b=fb();return O(ex(`${fr(1,`√${b}`)}`),`Is <b>${fr(1,`√${b}`)}</b> rational? Type 1 for yes, 0 for no.`,0,[`= √${b}/${b}`],'no (0)',['sd-irr']);}]
]);
const MIXES={B1:['SQ','SM','AD','MU'],B2:['DV','EB','RT','ST','RA'],B3:['SM','SW','AD','MU','DV','EB','RT','EX','PA','ST','RA']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});
const SK=[
 ['Square roots','SQ',DS.SQ],['Simplifying surds','SM',DS.SM],['Writing as one root','SW',DS.SW],['Adding and subtracting surds','AD',DS.AD],
 ['Multiplying surds','MU',DS.MU],['Dividing surds','DV',DS.DV],['Expanding brackets with surds','EB',DS.EB],['Rationalising the denominator','RT',DS.RT],
 ['Exact lengths and areas','EX',DS.EX],['Perimeter and area with surds','PA',DS.PA],['Solving with surds','ST',DS.ST],['Rational or irrational?','RA',DS.RA],
 ['Basics boss mix','B1',null,3],['Surd skills boss mix','B2',null,6],['All surds boss mix','B3',null,7]
];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k+': '+ds.length+' vs '+VN[k]);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__sd={QT,POOL,ENT,VN};

REG.push({id:'surds',name:'Surd Squad',emoji:'√',color:'#364fc7',cat:'Number',qmeta,
 desc:'GCSE surds: square roots, simplify surds, add, multiply and divide them, expand brackets with surds, rationalise the denominator, exact lengths and areas, and spot rational and irrational numbers. Every question is easy, medium or hard.',
 skills:['simplifying','adding and subtracting','multiplying and dividing','expanding brackets','rationalising','exact answers'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 44l10 -4 12 26 20 -52h50"/><path d="M64 44h28" stroke-width="4"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Surds simplified!'});}});
})();
