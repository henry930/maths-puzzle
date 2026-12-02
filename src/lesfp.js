/* ---------- full worked lessons: fractions family. Each step is one idea, so a level can pick just the steps it needs (see lessec.js) ---------- */
(function(){
const H=LH,G=LG,F=LF;
const swap=(pt,old)=>{KPL[pt]=(KPL[pt]||[]).filter(x=>x!==old);};
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const sm=(n,d)=>{const g=gcd(Math.abs(n),d);return[n/g,d/g];};
const FS=(n,d)=>{const[a,b]=sm(n,d);return b===1?String(a):F(a,b);};
const mx=(w,n,d)=>`${w} ${F(n,d)}`;
const bar=(k,n,col)=>{const f=FG.free(280,56),w=240/n;for(let i=0;i<n;i++)f.poly([[20+i*w,10],[20+(i+1)*w,10],[20+(i+1)*w,44],[20+i*w,44]],i<k?(col||'#74c0fc'):'#fff','#343a40');return f.svg();};
const PAIRS=[[2,3],[3,4],[2,5],[3,5],[4,5],[5,6],[3,7],[5,8],[7,10]];
const dec=(n,d)=>{let s=String(Math.round(n/d*1e6)/1e6);return s;};

/* ===== 1. fraction basics: naming, equivalent, simplify, mixed numbers, ordering ===== */
const basicsGen=()=>{const d=R(4,9),k=R(1,d-1),m=R(2,5),h=R(2,6),pr=pick(PAIRS),w=R(2,5),d2=R(3,7),k2=R(1,d2-1);
 let q=pick([3,4,5,6]),s=pick([4,6,8,10,12]);while(q===s)s=pick([4,6,8,10,12]);let p=R(1,q-1),r=R(1,s-1);if(p*s===r*q)r=r===1?2:r-1;
 return{d,k,m,h,a:pr[0],b:pr[1],w,d2,k2,q,s,p,r};};
const basics=({d,k,m,h,a,b,w,d2,k2,q,s,p,r})=>{
 const L=lcm(q,s),x=p*L/q,y=r*L/s;
 return[
 [`Naming a fraction. The BOTTOM says how many equal parts the whole is cut into. The TOP says how many of those parts you have. Here ${k} of ${d} equal parts are shaded.`,[`${F(k,d)} = ${k} parts out of ${d}`],`top = parts taken · bottom = parts in the whole`,bar(k,d)],
 [`Equivalent fractions: multiply the top AND the bottom by the same number. ${F(k,d)} × ${m}/${m} = ${G(F(k*m,d*m))}. It is the same amount cut into smaller pieces. To check: divide both back.`,[`${F(k,d)} = ${F(k*m,d*m)}`,`× ${m} on the top and the bottom`],`same number top and bottom`],
 [`Simplify: divide the top and the bottom by their highest common factor. ${F(a*h,b*h)}: both numbers go into ${h}. ${a*h} ÷ ${h} = ${a} and ${b*h} ÷ ${h} = ${b}, so it simplifies to ${G(F(a,b))}. It is finished when no number divides both.`,[`HCF of ${a*h} and ${b*h} is ${h}`,`${F(a*h,b*h)} = ${F(a,b)}`],`÷ top and bottom by the HCF`],
 [`Mixed number → improper fraction: whole × bottom + top, over the same bottom. ${mx(w,k2,d2)}: ${w} × ${d2} = ${w*d2}, plus ${k2} = ${w*d2+k2}. So ${G(F(w*d2+k2,d2))}.`,[`${w} × ${d2} + ${k2} = ${w*d2+k2}`,`${mx(w,k2,d2)} = ${F(w*d2+k2,d2)}`]],
 [`Improper → mixed number: divide the top by the bottom. ${F(w*d2+k2,d2)}: ${w*d2+k2} ÷ ${d2} = ${w} remainder ${k2}. The whole part is ${w}; the remainder goes over ${d2}. Answer ${G(mx(w,k2,d2))}.`,[`${w*d2+k2} ÷ ${d2} = ${w} r ${k2}`,`= ${mx(w,k2,d2)}`]],
 [`Comparing: give both fractions the SAME bottom. ${F(p,q)} and ${F(r,s)}. The lowest common multiple of ${q} and ${s} is ${L}. ${F(p,q)} = ${F(x,L)} and ${F(r,s)} = ${F(y,L)}. So ${x>y?F(p,q)+' is bigger':F(r,s)+' is bigger'}.`,[`${F(p,q)} = ${F(x,L)}`,`${F(r,s)} = ${F(y,L)}`,`compare ${x} and ${y}`],`same bottom, then compare the tops`]];};
LES('n-frac-name','l-frb-full','fraction basics',basicsGen,basics);
LES('n-frac-equiv','l-frb-full2','equivalent fractions',basicsGen,basics);
LES('n-frac-simplify','l-frb-full3','simplifying fractions',basicsGen,basics);
LES('n-frac-order','l-frb-full4','ordering fractions',basicsGen,basics);
LES('n-frac-mixed','l-frb-full5','mixed numbers',basicsGen,basics);

/* ===== 2. adding and subtracting ===== */
const asGen=()=>{const pr=pick([[3,4],[2,5],[3,5],[4,6],[6,8],[4,5],[2,3]]);const q=pr[0],s=pr[1];let p=R(1,q-1),r=R(1,s-1);const d=R(5,9);
 const w1=R(1,4),w2=R(1,3),a1=R(1,q-1),b1=R(1,s-1);
 return{q,s,p,r,d,a:R(1,d-2),b:R(1,d-2),w1,w2,a1,b1};};
const addsub=({q,s,p,r,d,a,b,w1,w2,a1,b1})=>{
 const L=lcm(q,s),x=p*L/q,y=r*L/s,big=x>=y,hi=big?[x,L,p,q]:[y,L,r,s];
 const sumN=a1*(L/q)+b1*(L/s),whole=w1+w2+Math.floor(sumN/L),rem=sumN%L;
 const A=w1*q+a1,B=w2*s+b1,subx=w1*L/q*q/q;
 return[
 [`Same bottom: add the TOPS and keep the bottom the same. ${F(a,d)} + ${F(b,d)} = ${F(a+'+'+b,d)} = ${G(FS(a+b,d))}. Never add the bottoms: the pieces stay the same size.`,[`${F(a,d)} + ${F(b,d)}`,`= ${F(a+b,d)}`,`= ${FS(a+b,d)}`],`add the tops, keep the bottom`,bar(a,d)],
 [`Different bottoms: first make them the SAME. ${F(p,q)} + ${F(r,s)}: the lowest common multiple of ${q} and ${s} is ${L}. Change both: ${F(p,q)} = ${F(x,L)} and ${F(r,s)} = ${F(y,L)}.`,[`LCM of ${q} and ${s} = ${L}`,`${F(p,q)} = ${F(x,L)}`,`${F(r,s)} = ${F(y,L)}`]],
 [`Then add the tops: ${F(x,L)} + ${F(y,L)} = ${F(x+y,L)}. Simplify (or write as a mixed number if the top is bigger): ${G(FS(x+y,L))}.`,[`${x} + ${y} = ${x+y}`,`${F(x+y,L)} = ${FS(x+y,L)}`]],
 [`Subtracting is the same, with the common bottom first. ${F(hi[2],hi[3])} − ${F(big?r:p,big?s:q)} = ${F(hi[0],L)} − ${F(big?y:x,L)} = ${F(hi[0]-(big?y:x),L)} = ${G(FS(hi[0]-(big?y:x),L))}. Put the larger fraction first.`,[`${F(hi[0],L)} − ${F(big?y:x,L)}`,`= ${F(hi[0]-(big?y:x),L)}`]],
 [`Adding mixed numbers: add the WHOLE numbers, then the fractions. ${mx(w1,a1,q)} + ${mx(w2,b1,s)}. Wholes: ${w1} + ${w2} = ${w1+w2}. Fractions: ${F(a1,q)} + ${F(b1,s)} = ${F(a1*(L/q),L)} + ${F(b1*(L/s),L)} = ${F(sumN,L)}${sumN>=L?'. That is more than 1, so carry 1 to the wholes.':'.'} Answer ${G(rem?mx(whole,...sm(rem,L)):String(whole))}.`,[`wholes ${w1+w2}`,`fractions ${F(sumN,L)}`,`total ${rem?mx(whole,...sm(rem,L)):whole}`]],
 [`Mixed subtraction, the safe way: turn both into improper fractions. ${mx(w1+2,a1,q)} − ${F(b1,s)}: ${mx(w1+2,a1,q)} = ${F((w1+2)*q+a1,q)}. Then subtract with a common bottom ${L}: ${F(((w1+2)*q+a1)*(L/q),L)} − ${F(b1*(L/s),L)} = ${F(((w1+2)*q+a1)*(L/q)-b1*(L/s),L)} = ${G(FS(((w1+2)*q+a1)*(L/q)-b1*(L/s),L))}.`,[`${mx(w1+2,a1,q)} = ${F((w1+2)*q+a1,q)}`,`common bottom ${L}`]]];};
LES('n-frac-add-same','l-fras-full','adding fractions',asGen,addsub);
LES('n-frac-add-diff','l-fras-full2','adding and subtracting fractions',asGen,addsub);
LES('n-frac-mixed-addsub','l-fras-full3','adding and subtracting mixed numbers',asGen,addsub);

/* ===== 3. multiplying and dividing ===== */
const mdGen=()=>{const a=R(1,5),b=R(a+1,8),c=R(1,5),d=R(c+1,8),w1=R(1,3),n1=R(1,3),m1=R(n1+1,5),w2=R(1,3),n2=R(1,3),m2=R(n2+1,5);return{a,b,c,d,w1,n1,m1,w2,n2,m2};};
const muldiv=({a,b,c,d,w1,n1,m1,w2,n2,m2})=>{
 const A=w1*m1+n1,B=w2*m2+n2;
 return[
 [`Multiply fractions: TOP × TOP and BOTTOM × BOTTOM. ${F(a,b)} × ${F(c,d)} = ${F(a+' × '+c,b+' × '+d)} = ${F(a*c,b*d)} = ${G(FS(a*c,b*d))}. Simplify at the end. (Or cancel first: a top and a bottom with a common factor can be divided down before multiplying.)`,[`${a} × ${c} = ${a*c}`,`${b} × ${d} = ${b*d}`,`${FS(a*c,b*d)}`],`tops × tops, bottoms × bottoms`],
 [`Mixed numbers: turn them into improper fractions FIRST. ${mx(w1,n1,m1)} × ${mx(w2,n2,m2)} = ${F(A,m1)} × ${F(B,m2)} = ${F(A*B,m1*m2)} = ${G(FS(A*B,m1*m2))}. Never multiply the wholes and fractions separately.`,[`${mx(w1,n1,m1)} = ${F(A,m1)}`,`${mx(w2,n2,m2)} = ${F(B,m2)}`,`${F(A*B,m1*m2)} = ${FS(A*B,m1*m2)}`]],
 [`The reciprocal of a fraction is the fraction flipped: the reciprocal of ${F(a,b)} is ${G(F(b,a))}. A whole number is a fraction over 1, so the reciprocal of ${b} is ${F(1,b)}.`,[`${F(a,b)} → ${F(b,a)}`,`${b} → ${F(1,b)}`],`flip it`],
 [`Divide fractions: KEEP the first, CHANGE ÷ to ×, FLIP the second. ${F(a,b)} ÷ ${F(c,d)} = ${F(a,b)} × ${F(d,c)} = ${F(a*d,b*c)} = ${G(FS(a*d,b*c))}.`,[`${F(a,b)} ÷ ${F(c,d)}`,`= ${F(a,b)} × ${F(d,c)}`,`= ${FS(a*d,b*c)}`],`keep · change · flip`],
 [`Divide mixed numbers: improper fractions, then keep-change-flip. ${mx(w1,n1,m1)} ÷ ${mx(w2,n2,m2)} = ${F(A,m1)} ÷ ${F(B,m2)} = ${F(A,m1)} × ${F(m2,B)} = ${G(FS(A*m2,m1*B))}.`,[`${F(A,m1)} × ${F(m2,B)}`,`= ${FS(A*m2,m1*B)}`]],
 [`A fraction of a fraction means MULTIPLY. ${F(a,b)} of ${F(c,d)} = ${F(a,b)} × ${F(c,d)} = ${G(FS(a*c,b*d))}. A unit fraction has top 1: ${F(1,b)} of ${F(c,d)} = ${F(c,d*b)}.`,[`"of" → ×`,`${F(a,b)} × ${F(c,d)} = ${FS(a*c,b*d)}`]]];};
LES('n-frac-mul','l-frmd-full','multiplying fractions',mdGen,muldiv);
LES('n-frac-div','l-frmd-full2','dividing fractions',mdGen,muldiv);
LES('n-frac-mixed-muldiv','l-frmd-full3','multiplying and dividing mixed numbers',mdGen,muldiv);

/* ===== 4. fractions of amounts and word problems ===== */
const amGen=()=>{const d=pick([3,4,5,6,8]),n=R(1,d-1),t=R(3,12),x=R(2,9),y=pick([20,25,30,40,50,60]);
 const a2=pick([3,4,5]),b2=pick([3,4,5,6]);return{d,n,t,x:R(5,40),y:pick([50,60,80,120]),a2,b2,v:R(2,9)};};
const amounts=({d,n,t,x,y,a2,b2,v})=>{
 const N=d*t,part=n*t,tot=N*2,spent=tot/4,left=tot-spent,second=left/3;
 const Y=y,X=Math.floor(Math.random()*0)+Math.min(x,Y-1);
 return[
 [`Fraction of an amount: DIVIDE by the bottom, then MULTIPLY by the top. ${F(n,d)} of ${N}: ${N} ÷ ${d} = ${t}, then × ${n} = ${G(part)}. The divide finds one part; the multiply takes the number of parts you want.`,[`${N} ÷ ${d} = ${t}`,`${t} × ${n} = ${part}`],`÷ bottom, × top`,bar(n,d)],
 [`One quantity as a fraction of another: put "the part" over "the whole" and simplify. ${X} out of ${Y} is ${F(X,Y)} = ${G(FS(X,Y))}. Both quantities must be in the same units first.`,[`${F(X,Y)}`,`= ${FS(X,Y)}`],`part over whole, then simplify`],
 [`Find the whole: ${F(n,d)} of a number is ${part}. ${n} parts are worth ${part}, so ONE part is ${part} ÷ ${n} = ${t}. The whole is ${d} parts: ${t} × ${d} = ${G(N)}. Check: ${F(n,d)} of ${N} = ${part} ✓.`,[`${n} parts = ${part}`,`1 part = ${t}`,`${d} parts = ${N}`],`÷ top, × bottom`],
 [`Two-stage problems: do them in order, working with what is LEFT. A shop has £${tot}. It spends ${F(1,4)}: £${spent}, leaving £${left}. Then it spends ${F(1,3)} of what is left: £${second}. Left now: £${left-second}. The second fraction is of the NEW amount.`,[`${F(1,4)} of ${tot} = ${spent}, left ${left}`,`${F(1,3)} of ${left} = ${second}, left ${left-second}`]],
 [`Fractions and ratio. A ratio ${a2} : ${b2} splits a whole into ${a2+b2} equal parts. The first share is ${F(a2,a2+b2)} of the whole and the second is ${F(b2,a2+b2)}. So ${F(a2,a2+b2)} of ${(a2+b2)*v*3} is ${G(a2*v*3)}.`,[`${a2} + ${b2} = ${a2+b2} parts`,`${F(a2,a2+b2)} and ${F(b2,a2+b2)}`]]];};
LES('n-frac-of','l-fram-full','fraction of an amount',amGen,amounts);
LES('n-frac-express','l-fram-full2','one quantity as a fraction of another',amGen,amounts);
LES('n-frac-reverse','l-fram-full3','finding the whole from a fraction',amGen,amounts);
LES('n-frac-problems','l-fram-full4','worded fraction problems',amGen,amounts);

/* ===== 5. fractions, decimals, percentages ===== */
const fdGen=()=>{const q=pick([2,4,5,8,10,20,25]),p=R(1,q-1),rp=pick([[1,3],[2,3],[1,6],[5,6],[4,9],[1,7],[5,12]]),t=R(1,8),a=R(1,8),dd=pick([[4,11],[7,11],[3,11]]);return{q,p,rp,a,t};};
const fdec=({q,p,rp,a,t})=>{
 const dp=dec(p,q),pc=Math.round(p/q*1000)/10;
 const isT=n=>{let m=n;while(m%2===0)m/=2;while(m%5===0)m/=5;return m===1;};
 const q2=[12,15,16,25,30,40,9,7][R(0,7)];
 return[
 [`Fraction → decimal: divide the top by the bottom. ${F(p,q)} = ${p} ÷ ${q} = ${G(dp)}. If it will not divide neatly, use a calculator and keep the digits.`,[`${p} ÷ ${q}`,`= ${dp}`],`top ÷ bottom`],
 [`Fraction → percentage: turn it into a decimal and multiply by 100 (or make the bottom 100). ${F(p,q)} = ${dp} = ${G(pc+'%')}. Going back: ${pc}% = ${F(pc,100)}, then simplify.`,[`${dp} × 100 = ${pc}`,`${F(p,q)} = ${pc}%`],`÷ then × 100`],
 [`Terminating or recurring? Simplify the fraction. Look at the BOTTOM's prime factors. Only 2s and 5s → the decimal STOPS (terminating). Any other prime factor → it repeats forever. ${F(1,q2)}: ${q2} = ${[2,3,5,7].filter(f=>q2%f===0).join(' × ')}… ${isT(q2)?'only 2s and 5s, so terminating':'has another prime, so recurring'}.`,[`${F(7,20)}: 20 = 2×2×5 → terminating`,`${F(5,12)}: 12 = 2×2×3 → recurring`],`bottom only 2s and 5s ⇒ terminating`],
 [`A recurring decimal: ${F(rp[0],rp[1])} = ${dec(rp[0],rp[1])}… The dots mean the pattern repeats forever: ${F(1,3)} = 0.333… = 0.3̇.`,[`${F(1,3)} = 0.333…`,`${F(5,6)} = 0.8333…`],`repeating digits get a dot`],
 [`Recurring → fraction (one repeating digit). x = 0.${t}${t}${t}… Multiply by 10: 10x = ${t}.${t}${t}… Subtract: 9x = ${t}. So x = ${G(FS(t,9))}. For two repeating digits multiply by 100 and subtract to get 99x.`,[`x = 0.${t}${t}${t}…`,`10x − x = ${t}`,`x = ${FS(t,9)}`],`subtract to cancel the repeat`]];};
LES('n-frac-dec','l-frd-full','fractions and decimals',fdGen,fdec);
LES('n-dec-recurring','l-frd-full2','recurring decimals',fdGen,fdec);
LES('n-dec-rec-frac','l-frd-full3','recurring decimals to fractions',fdGen,fdec);
['n-frac-name','n-frac-equiv','n-frac-simplify','n-frac-order','n-frac-mixed','n-frac-add-same','n-frac-add-diff','n-frac-mixed-addsub','n-frac-mul','n-frac-div','n-frac-mixed-muldiv','n-frac-of','n-frac-express','n-frac-reverse','n-frac-problems','n-frac-dec','n-dec-recurring','n-dec-rec-frac'].forEach(pt=>{const k=(KPL[pt]||[]).filter(id=>id.includes('-full'));if(k.length)KPL[pt]=k;});
})();
