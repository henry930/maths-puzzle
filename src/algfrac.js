/* ---------- Fraction Fusion: algebraic fractions ----------
   Simplify, add, subtract, multiply, divide, solve equations, excluded values, substitution and word problems.
   Answers are numbers typed on the calculator pad. Game id: algfrac. */
(function(){
const TAG={'af-simp':['simplifying algebraic fractions','化簡代數分式'],'af-addsub':['adding and subtracting algebraic fractions','代數分式加減'],'af-muldiv':['multiplying and dividing algebraic fractions','代數分式乘除'],'af-eq':['equations with fractions','分式方程'],'af-excl':['values that are not allowed','不容許的值'],'af-lcd':['common denominators','公分母'],'af-eval':['substituting into fractions','代入分式'],'af-word':['algebraic fractions in context','分式應用題']};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'algebra',en:TAG[k][0],zh:TAG[k][1]};});
const r6=x=>Math.round(x*1e6)/1e6;
const int=g=>{let r;for(let i=0;i<400;i++){r=g();if(r)return r;}return g()||{};};
const X=(steps,res)=>steps.join('<br>')+'<br><b>Answer: '+res+'</b>';
const O=(vis,q,ans,steps,res,t)=>({vis,q,ans:r6(ans),ex:X(steps,res),t});
const fr=(n,d)=>`<span class="fr"><i>${n}</i><i>${d}</i></span>`;
const ex=s=>`<div class="ch-big nn-ex">${s}</div>`;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);const lcm=(a,b)=>a/gcd(a,b)*b;
const xa=a=>a>=0?`x + ${a}`:`x − ${-a}`;           /* x + a */
const br=a=>`(${xa(a)})`;
const Qd=(b,c)=>`x²${b?(b<0?' − ':' + ')+(Math.abs(b)===1?'':Math.abs(b))+'x':''}${c?(c<0?' − ':' + ')+Math.abs(c):''}`;
const lin=(a,b)=>`${a===1?'':a===-1?'−':a}x${b?(b<0?' − ':' + ')+Math.abs(b):''}`;
const rs=(a,b)=>{let v=0;while(!v)v=R(a,b)*(R(0,1)?1:-1);return v;};   /* nonzero signed */
const sg=n=>n<0?'−'+(-n):String(n);
const SIGN='<br><small>(it may be negative: use the − key)</small>';
const QT={},VN={},DS={};
const att=(r,id,i)=>{const k=typeof TM_AF!=='undefined'&&typeof tutBtn!=='undefined'&&(TM_AF[id+'~'+i]||TM_AF[id]);if(k&&r.vis!=null)r.vis+=tutBtn(k);return r;};
const defV=(id,arr)=>{DS[id]=arr.map(a=>a[0]);const g=arr.map(a=>()=>int(a[1]));VN[id]=g.length;QT[id]=()=>{const i=R(0,g.length-1),r=g[i]();r.v=id+'.'+i;return att(r,id,i);};g.forEach((f,i)=>{QT[id+'~'+i]=()=>{const r=f();r.v=id+'.'+i;return att(r,id,i);};});};
const rp=R;
/* SM: simplifying */
const fq=(sa,sb)=>()=>{const a=sa*rp(1,5),b=sb*rp(1,5);if(a===b)return null;return O(ex(`${fr(Qd(a+b,a*b),xa(a))} = x + ?`),`Simplify ${fr(Qd(a+b,a*b),xa(a))}. It equals <b>x + ?</b>. Find <b>?</b>.${SIGN}`,b,[`${Qd(a+b,a*b)} = ${br(a)}${br(b)}`,`Cancel ${br(a)}`],sg(b),['af-simp']);};
const fq2=(sa,sb,sc)=>()=>{const a=sa*rp(1,5),b=sb*rp(1,5),c=sc*rp(1,5);if(a===b||a===c||b===c)return null;return O(ex(`${fr(Qd(a+b,a*b),Qd(a+c,a*c))} = ${fr('x + ?',xa(c))}`),`Simplify ${fr(Qd(a+b,a*b),Qd(a+c,a*c))}. It equals <b>${fr('x + ?',xa(c))}</b>. Find <b>?</b>.${SIGN}`,b,[`Top = ${br(a)}${br(b)}`,`Bottom = ${br(a)}${br(c)}`,`Cancel ${br(a)}`],sg(b),['af-simp']);};
defV('SM',[
 [2,()=>{const k=rp(2,6),m=rp(2,9);return O(ex(`${fr(`${k}x + ${k*m}`,k)} = x + ?`),`Simplify ${fr(`${k}x + ${k*m}`,k)}. It equals <b>x + ?</b>. Find <b>?</b>.`,m,[`Divide every term by ${k}`],`${m}`,['af-simp']);}],
 [2,()=>{const k=rp(2,5),a=rp(2,5),b=rp(1,7);return O(ex(`${fr(`${k*a}x + ${k*b}`,k)} = ?x + ${b}`),`Simplify ${fr(`${k*a}x + ${k*b}`,k)}. It equals <b>?x + ${b}</b>. Find the number in front of x.`,a,[`${k*a} ÷ ${k}`],`${a}`,['af-simp']);}],
 [2,()=>{const m=rp(2,6),k=rp(2,5);return O(ex(`${fr(`${k}x − ${k*m}`,k)} = x − ?`),`Simplify ${fr(`${k}x − ${k*m}`,k)}. It equals <b>x − ?</b>. Find <b>?</b>.`,m,[`${k*m} ÷ ${k}`],`${m}`,['af-simp']);}],
 [3,()=>{const m=rp(2,9);return O(ex(`${fr(`x² + ${m}x`,'x')} = x + ?`),`Simplify ${fr(`x² + ${m}x`,'x')}. It equals <b>x + ?</b>. Find <b>?</b>.`,m,[`Factorise the top: x(x + ${m})`,`Cancel the x`],`${m}`,['af-simp']);}],
 [3,()=>{const c=rp(2,6),m=rp(2,4);return O(ex(`${fr(`${c*m}x²`,`${m}x`)} = ?x`),`Simplify ${fr(`${c*m}x²`,`${m}x`)}. It equals <b>?x</b>. Find <b>?</b>.`,c,[`${c*m} ÷ ${m} = ${c}`,`x² ÷ x = x`],`${c}`,['af-simp']);}],
 [3,()=>{const a=rp(2,5);return O(ex(`${fr(`x² + ${a}x`,`x²`)} = ${fr('x + ?','x')}`),`Simplify ${fr(`x² + ${a}x`,`x²`)}. It equals <b>${fr('x + ?','x')}</b>. Find <b>?</b>.`,a,[`Top: x(x + ${a})`,`Cancel one x`],`${a}`,['af-simp']);}],
 [3,()=>{const k=rp(2,5),m=rp(2,6);return O(ex(`${fr(`${k}x + ${k*m}`,xa(m))} = ?`),`Simplify ${fr(`${k}x + ${k*m}`,xa(m))}. The answer is a number. Find it.`,k,[`${k}(x + ${m})`,`Cancel (x + ${m})`],`${k}`,['af-simp']);}],
 [3,()=>{const a=rp(1,4);return O(ex(`${fr(`${a+1}x² + ${(a+1)*3}x`,`${a+1}x`)} = x + ?`),`Simplify ${fr(`${a+1}x² + ${(a+1)*3}x`,`${a+1}x`)}. It equals <b>x + ?</b>. Find <b>?</b>.`,3,[`Factorise: ${a+1}x(x + 3)`],`3`,['af-simp']);}],
 [4,()=>{const m=rp(2,9);return O(ex(`${fr(`x² − ${m*m}`,`x − ${m}`)} = x + ?`),`Simplify ${fr(`x² − ${m*m}`,`x − ${m}`)}. It equals <b>x + ?</b>. Find <b>?</b>.`,m,[`x² − ${m*m} = (x − ${m})(x + ${m})`,`Cancel (x − ${m})`],`${m}`,['af-simp']);}],
 [4,()=>{const m=rp(2,9);return O(ex(`${fr(`x² − ${m*m}`,`x + ${m}`)} = x − ?`),`Simplify ${fr(`x² − ${m*m}`,`x + ${m}`)}. It equals <b>x − ?</b>. Find <b>?</b>.`,m,[`(x − ${m})(x + ${m})`,`Cancel (x + ${m})`],`${m}`,['af-simp']);}],
 [4,fq(1,1)],[4,fq(1,-1)],[5,fq(-1,1)],[5,fq(-1,-1)],
 [4,()=>{const a=rp(2,6),k=rp(2,8);return O(ex(`${fr(`${k*a}x + ${k*a}`,`x + 1`)} = ?`),`Simplify ${fr(`${k*a}x + ${k*a}`,`x + 1`)}. The answer is a number. Find it.`,k*a,[`${k*a}(x + 1)`,`Cancel (x + 1)`],`${k*a}`,['af-simp']);}],
 [5,()=>{const m=rp(2,5),k=rp(2,4);return O(ex(`${fr(`${k}x² − ${k*m*m}`,`${k}x − ${k*m}`)} = x + ?`),`Simplify ${fr(`${k}x² − ${k*m*m}`,`${k}x − ${k*m}`)}. It equals <b>x + ?</b>. Find <b>?</b>.`,m,[`Top: ${k}(x − ${m})(x + ${m})`,`Bottom: ${k}(x − ${m})`],`${m}`,['af-simp']);}],
 [4,()=>{const ok=R(0,1)===1,a=rp(2,5),b=rp(1,5);const top=ok?`${a}x + ${a*b}`:`${a}x + ${a*b+1}`;return O(ex(`${fr(top,`x + ${b}`)}`),`Does ${fr(top,`x + ${b}`)} simplify to a number? Type 1 for yes, 0 for no.`,ok?1:0,[ok?`${top} = ${a}(x + ${b})`:`${top} has no factor (x + ${b})`],ok?'yes (1)':'no (0)',['af-simp']);}],
 [5,()=>{const m=rp(3,9),t=rp(2,8);return O(ex(`${fr(`x² − ${m*m}`,`x − ${m}`)}  when x = ${t+m}`),`Simplify ${fr(`x² − ${m*m}`,`x − ${m}`)}, then find its value when <b>x = ${t+m}</b>.`,t+2*m,[`It simplifies to x + ${m}`,`${t+m} + ${m}`],`${t+2*m}`,['af-simp','af-eval']);}],
 [5,()=>{const a=rp(1,4),b=rp(2,5),t=rp(1,6);return O(ex(`${fr(Qd(a+b,a*b),xa(a))}  when x = ${t}`),`Simplify ${fr(Qd(a+b,a*b),xa(a))}, then find its value when <b>x = ${t}</b>.`,t+b,[`It simplifies to x + ${b}`],`${t+b}`,['af-simp','af-eval']);}],
 [6,fq2(1,1,1)],[6,fq2(1,-1,1)],[7,fq2(-1,1,-1)],
 [6,()=>{const k=rp(2,5),m=rp(2,4);return O(ex(`${fr(`${k*k}x² − ${m*m}`,`${k}x + ${m}`)} = ${k}x − ?`),`Simplify ${fr(`${k*k}x² − ${m*m}`,`${k}x + ${m}`)}. It equals <b>${k}x − ?</b>. Find <b>?</b>.`,m,[`${k*k}x² − ${m*m} = (${k}x − ${m})(${k}x + ${m})`,`Cancel (${k}x + ${m})`],`${m}`,['af-simp']);}],
 [7,()=>{const a=rp(2,6);return O(ex(`${fr(`x² − ${a}x`,`x² − ${a*a}`)} = ${fr('x',`x + ?`)}`),`Simplify ${fr(`x² − ${a}x`,`x² − ${a*a}`)}. It equals <b>${fr('x','x + ?')}</b>. Find <b>?</b>.`,a,[`Top: x(x − ${a})`,`Bottom: (x − ${a})(x + ${a})`,`Cancel (x − ${a})`],`${a}`,['af-simp']);}]
]);
/* AS: add and subtract */
const pq=(sub,askConst)=>()=>{const a=rs(1,4),b=rs(1,4),p=rp(2,5),q=rp(1,5);if(a===b||(sub&&p===q))return null;const cx=sub?p-q:p+q,cc=sub?p*b-q*a:p*b+q*a;const op=sub?'−':'+';return O(ex(`${fr(p,xa(a))} ${op} ${fr(q,xa(b))} = ${fr(askConst?`${sg(cx)}x + ?`:`?x ${cc<0?'−':'+'} ${Math.abs(cc)}`,`${br(a)}${br(b)}`)}`),`Write ${fr(p,xa(a))} ${op} ${fr(q,xa(b))} as one fraction over <b>${br(a)}${br(b)}</b>. The top is <b>${askConst?sg(cx)+'x + ?':'?x '+(cc<0?'− ':'+ ')+Math.abs(cc)}</b>. Find <b>?</b>.${SIGN}`,askConst?cc:cx,[`Top = ${p}${br(b)} ${op} ${q}${br(a)}`,`= ${sg(cx)}x ${cc<0?'−':'+'} ${Math.abs(cc)}`],sg(askConst?cc:cx),['af-addsub']);};
defV('AS',[
 [3,()=>{const a=rp(2,4),b=rp(a+1,6);if(gcd(a,b)>1)return null;const L=lcm(a,b);return O(ex(`${fr('x',a)} + ${fr('x',b)} = ${fr('?x',L)}`),`Write ${fr('x',a)} + ${fr('x',b)} as ${fr('?x',L)}. Find <b>?</b>.`,L/a+L/b,[`Common denominator ${L}`,`${L/a}x + ${L/b}x`],`${L/a+L/b}`,['af-addsub','af-lcd']);}],
 [3,()=>{const a=rp(2,4),b=rp(a+1,6);if(gcd(a,b)>1)return null;const L=lcm(a,b);return O(ex(`${fr('x',a)} − ${fr('x',b)} = ${fr('?x',L)}`),`Write ${fr('x',a)} − ${fr('x',b)} as ${fr('?x',L)}. Find <b>?</b>.${SIGN}`,L/a-L/b,[`Common denominator ${L}`,`${L/a}x − ${L/b}x`],sg(L/a-L/b),['af-addsub','af-lcd']);}],
 [3,()=>{const a=rp(2,9),b=rp(2,9),c=rp(2,6);return O(ex(`${fr(a,'x')} + ${fr(b,'x')} = ${fr('?','x')}`),`Write ${fr(a,'x')} + ${fr(b,'x')} as one fraction. The top is <b>?</b>.`,a+b,[`Same denominator: add the tops`],`${a+b}`,['af-addsub']);}],
 [4,()=>{const a=rp(2,4),b=rp(a+1,6);if(gcd(a,b)>1)return null;const L=lcm(a,b),p=rp(1,5),q=rp(1,5);return O(ex(`${fr(xa(p),a)} + ${fr(xa(q),b)} = ${fr(`?x + ${p*L/a+q*L/b}`,L)}`),`Write ${fr(xa(p),a)} + ${fr(xa(q),b)} as ${fr(`?x + ${p*L/a+q*L/b}`,L)}. Find <b>?</b>.`,L/a+L/b,[`Common denominator ${L}`,`${L/a}(x + ${p}) + ${L/b}(x + ${q})`],`${L/a+L/b}`,['af-addsub','af-lcd']);}],
 [4,()=>{const a=rp(2,4),b=rp(a+1,6);if(gcd(a,b)>1)return null;const L=lcm(a,b),p=rp(1,5),q=rp(1,5);return O(ex(`${fr(xa(p),a)} + ${fr(xa(q),b)} = ${fr(`${L/a+L/b}x + ?`,L)}`),`Write ${fr(xa(p),a)} + ${fr(xa(q),b)} as ${fr(`${L/a+L/b}x + ?`,L)}. Find <b>?</b>.`,p*L/a+q*L/b,[`Common denominator ${L}`,`${L/a}(x + ${p}) + ${L/b}(x + ${q})`],`${p*L/a+q*L/b}`,['af-addsub','af-lcd']);}],
 [5,()=>{const a=rp(2,4),b=rp(a+1,6);if(gcd(a,b)>1)return null;const L=lcm(a,b),p=rp(1,5),q=rp(1,5);const c=p*L/a-q*L/b;return O(ex(`${fr(xa(p),a)} − ${fr(xa(q),b)} = ${fr(`${L/a-L/b}x + ?`,L)}`),`Write ${fr(xa(p),a)} − ${fr(xa(q),b)} as ${fr(`${sg(L/a-L/b)}x + ?`,L)}. Find <b>?</b>.${SIGN}`,c,[`Common denominator ${L}`,`${L/a}(x + ${p}) − ${L/b}(x + ${q})`],sg(c),['af-addsub','af-lcd']);}],
 [5,()=>{const a=rp(1,5),b=rp(1,5);if(a===b)return null;return O(ex(`${fr(1,xa(a))} + ${fr(1,xa(b))} = ${fr(`2x + ?`,`${br(a)}${br(b)}`)}`),`Write ${fr(1,xa(a))} + ${fr(1,xa(b))} as one fraction. The top is <b>2x + ?</b>. Find <b>?</b>.`,a+b,[`Top = (x + ${b}) + (x + ${a})`],`${a+b}`,['af-addsub']);}],
 [6,pq(false,false)],[6,pq(false,true)],[7,pq(true,false)],[7,pq(true,true)],
 [5,()=>{const p=rp(1,4),q=rp(1,4),a=rp(2,3);const t=rp(1,4);return O(ex(`${fr(p,'x')} + ${fr(q,xa(1))} = ${fr('?x + '+p,`x(x + 1)`)}`),`Write ${fr(p,'x')} + ${fr(q,'x + 1')} as one fraction over <b>x(x + 1)</b>. The top is <b>?x + ${p}</b>. Find <b>?</b>.`,p+q,[`Top = ${p}(x + 1) + ${q}x`],`${p+q}`,['af-addsub']);}],
 [5,()=>{const a=rp(1,5),b=rp(1,5);if(a===b)return null;const t=rp(1,5);return O(ex(`Lowest common denominator of ${fr(1,xa(a))} and ${fr(1,xa(b))}  at x = ${t}`),`The lowest common denominator of ${fr(1,xa(a))} and ${fr(1,xa(b))} is ${br(a)}${br(b)}. Find its value when <b>x = ${t}</b>.`,(t+a)*(t+b),[`(${t} + ${a})(${t} + ${b})`],`${(t+a)*(t+b)}`,['af-lcd','af-eval']);}],
 [4,()=>{const a=rp(2,4),b=rp(a+1,7);const L=lcm(a,b);return O(ex(`${fr(1,`${a}x`)} + ${fr(1,`${b}x`)} = ${fr('?',`${L}x`)}`),`Write ${fr(1,`${a}x`)} + ${fr(1,`${b}x`)} as ${fr('?',`${L}x`)}. Find <b>?</b>.`,L/a+L/b,[`Common denominator ${L}x`,`${L/a} + ${L/b}`],`${L/a+L/b}`,['af-addsub','af-lcd']);}],
 [3,()=>{const a=rp(2,4),b=rp(a+1,6);const L=lcm(a,b);return O(ex(`Lowest common denominator of ${fr('x',a)} and ${fr('x',b)}`),`Find the lowest common multiple of the denominators of ${fr('x',a)} and ${fr('x',b)}.`,L,[`LCM of ${a} and ${b}`],`${L}`,['af-lcd']);}],
 [6,()=>{const a=rp(2,4),b=rp(a+1,6);const u=rp(1,5),v=rp(1,5),t=rp(2,6);const p=a*u-t,q=b*v-t;if(!p||!q)return null;return O(ex(`${fr(xa(p),a)} + ${fr(xa(q),b)}  at x = ${t}`),`Work out ${fr(xa(p),a)} + ${fr(xa(q),b)} when <b>x = ${t}</b>.`,u+v,[`(${t} ${p<0?'−':'+'} ${Math.abs(p)}) ÷ ${a} = ${u}`,`(${t} ${q<0?'−':'+'} ${Math.abs(q)}) ÷ ${b} = ${v}`],`${u+v}`,['af-addsub','af-eval']);}]
 ,[4,()=>{const a=rp(2,9),b=rp(2,6);return O(ex(`${fr(`${b}x²`,`${b}x² + ${b*a}x`)} = ${fr('x',`x + ?`)}`),`Simplify ${fr(`${b}x²`,`${b}x² + ${b*a}x`)}. It equals <b>${fr('x','x + ?')}</b>. Find <b>?</b>.`,a,[`Bottom: ${b}x(x + ${a})`,`Cancel ${b}x`],`${a}`,['af-simp']);}]
 ,[6,()=>{const a=rp(2,6),m=rp(2,6);return O(ex(`${fr(`${m}x² − ${m*a*a}`,`x − ${a}`)} = ${m}x + ?`),`Simplify ${fr(`${m}x² − ${m*a*a}`,`x − ${a}`)}. It equals <b>${m}x + ?</b>. Find <b>?</b>.`,m*a,[`${m}(x − ${a})(x + ${a}) ÷ (x − ${a})`,`= ${m}(x + ${a})`],`${m*a}`,['af-simp']);}]
]);
/* MD: multiply and divide */
defV('MD',[
 [3,()=>{const a=rp(2,5),b=rp(2,5),c=rp(2,4);return O(ex(`${fr(`${a}x`,b)} × ${fr(b*c,'x')} = ?`),`Simplify ${fr(`${a}x`,b)} × ${fr(b*c,'x')}. The answer is a number.`,a*c,[`Cancel x and ${b}`],`${a*c}`,['af-muldiv']);}],
 [3,()=>{const a=rp(2,5),b=rp(2,5);return O(ex(`${fr('x',a)} × ${fr('x',b)} = ${fr('x²','?')}`),`Simplify ${fr('x',a)} × ${fr('x',b)} = ${fr('x²','?')}. Find <b>?</b>.`,a*b,[`Multiply the bottoms`],`${a*b}`,['af-muldiv']);}],
 [3,()=>{const a=rp(2,4),k=rp(2,5);return O(ex(`${fr('x',a)} ÷ ${fr('x',a*k)} = ?`),`Simplify ${fr('x',a)} ÷ ${fr('x',a*k)}. The answer is a number.`,k,[`Flip and multiply: ${fr('x',a)} × ${fr(a*k,'x')}`],`${k}`,['af-muldiv']);}],
 [4,()=>{const a=rp(2,4),e=rp(2,5);return O(ex(`${fr('x²',a)} × ${fr(a*e,'x')} = ?x`),`Simplify ${fr('x²',a)} × ${fr(a*e,'x')} = <b>?x</b>. Find <b>?</b>.`,e,[`Cancel ${a} and one x`],`${e}`,['af-muldiv']);}],
 [4,()=>{const b=rp(2,4),e=rp(2,5),t=rp(2,8);return O(ex(`${fr(`x ${'+'} ${t}`,b)} ÷ ${fr(`x + ${t}`,b*e)} = ?`),`Simplify ${fr(`x + ${t}`,b)} ÷ ${fr(`x + ${t}`,b*e)}. The answer is a number.`,e,[`Flip and multiply, then cancel (x + ${t}) and ${b}`],`${e}`,['af-muldiv']);}],
 [4,()=>{const k=rp(2,6),a=rp(1,6);return O(ex(`${fr(`${k}x`,xa(a))} × ${fr(xa(a),'x')} = ?`),`Simplify ${fr(`${k}x`,xa(a))} × ${fr(xa(a),'x')}. The answer is a number.`,k,[`Cancel (x + ${a}) and x`],`${k}`,['af-muldiv']);}],
 [5,()=>{const m=rp(2,6),t=rp(1,8);const x=t+m+1;return O(ex(`${fr(`x² − ${m*m}`,'x')} × ${fr('x',xa(m))}  at x = ${x}`),`Simplify ${fr(`x² − ${m*m}`,'x')} × ${fr('x',xa(m))}, then find its value when <b>x = ${x}</b>.`,x-m,[`It simplifies to x − ${m}`],`${x-m}`,['af-muldiv','af-eval']);}],
 [5,()=>{const m=rp(2,6),n=rp(2,6),t=rp(1,8);const x=t+m;return O(ex(`${fr(`x² − ${m*m}`,xa(n))} ÷ ${fr(`x − ${m}`,xa(n))}  at x = ${x}`),`Simplify ${fr(`x² − ${m*m}`,xa(n))} ÷ ${fr(`x − ${m}`,xa(n))}, then find its value when <b>x = ${x}</b>.`,x+m,[`It simplifies to x + ${m}`],`${x+m}`,['af-muldiv','af-eval']);}],
 [6,()=>{const a=rs(1,5),c=rp(2,4),e=rp(2,4),t=rp(1,5);if((t+a)<=0)return null;const d=c*e;return O(ex(`${fr(`(${xa(a)})(x + 1)`,c)} × ${fr(d,'x + 1')}  at x = ${t}`),`Simplify ${fr(`(${xa(a)})(x + 1)`,c)} × ${fr(d,'x + 1')}, then find its value when <b>x = ${t}</b>.`,e*(t+a),[`Cancel (x + 1) and ${c}`,`${e}(x ${a<0?'−':'+'} ${Math.abs(a)}) at x = ${t}`],`${e*(t+a)}`,['af-muldiv','af-eval']);}],
 [6,()=>{const a=rp(2,4),e=rp(2,5),t=rp(2,6);return O(ex(`${fr(a*e,'x')} ÷ ${fr(a,'x²')}  at x = ${t}`),`Simplify ${fr(a*e,'x')} ÷ ${fr(a,'x²')}, then find its value when <b>x = ${t}</b>.`,e*t,[`${fr(a*e,'x')} × ${fr('x²',a)} = ${e}x`],`${e*t}`,['af-muldiv','af-eval']);}],
 [7,()=>{const a=rp(1,5),b=rp(1,5);if(a===b)return null;const e=rp(2,4);return O(ex(`${fr(Qd(a+b,a*b),xa(b))} × ${fr(e,xa(a))} = ?`),`Simplify ${fr(Qd(a+b,a*b),xa(b))} × ${fr(e,xa(a))}. The answer is a number.`,e,[`Top: (x + ${a})(x + ${b})`,`Cancel both brackets`],`${e}`,['af-muldiv']);}],
 [7,()=>{const a=rp(2,5),b=rp(2,5);if(a===b)return null;const t=rp(2,6);return O(ex(`${fr(`x² − ${a*a}`,`x + ${b}`)} ÷ ${fr(`x + ${a}`,`x + ${b}`)}  at x = ${t+a}`),`Simplify ${fr(`x² − ${a*a}`,`x + ${b}`)} ÷ ${fr(`x + ${a}`,`x + ${b}`)}, then find its value when <b>x = ${t+a}</b>.`,t,[`It simplifies to x − ${a}`],`${t}`,['af-muldiv','af-eval']);}]
 ,[4,()=>{const a=rp(2,5),b=rp(2,5),c=rp(2,5);return O(ex(`${fr(`${a}x`,b)} ÷ ${fr(a,`${b*c}x`)} = ?x²`),`Simplify ${fr(`${a}x`,b)} ÷ ${fr(a,`${b*c}x`)}. It equals <b>?x²</b>. Find <b>?</b>.`,c,[`${fr(`${a}x`,b)} × ${fr(`${b*c}x`,a)}`,`= ${b*c}x² ÷ ${b} = ${c}x²`],`${c}`,['af-muldiv']);}]
 ,[5,()=>{const m=rp(2,6),a=rp(2,5);return O(ex(`${fr(`${a}x + ${a*m}`,`x − ${m}`)} × ${fr(`x − ${m}`,`${a}`)} = x + ?`),`Simplify ${fr(`${a}x + ${a*m}`,`x − ${m}`)} × ${fr(`x − ${m}`,a)}. It equals <b>x + ?</b>. Find <b>?</b>.`,m,[`${a}(x + ${m}) × (x − ${m}) ÷ (x − ${m}) ÷ ${a}`],`${m}`,['af-muldiv']);}]
]);
/* EQ: equations */
defV('EQ',[
 [3,()=>{const a=rp(2,6),b=rp(2,6),s=rp(1,12);return O(ex(`${fr('x',a)} = ${s}`),`Solve ${fr('x',a)} = ${s}`,a*s,[`Multiply both sides by ${a}`],`${a*s}`,['af-eq']);}],
 [3,()=>{const a=rp(2,9),s=rp(2,8);const b=1;return O(ex(`${fr(a*s,'x')} = ${a}`),`Solve ${fr(a*s,'x')} = ${a}`,s,[`x = ${a*s} ÷ ${a}`],`${s}`,['af-eq']);}],
 [4,()=>{const a=rp(2,5),p=rs(1,6),q=rp(2,6);return O(ex(`${fr(xa(p),a)} = ${q}`),`Solve ${fr(xa(p),a)} = ${q}${SIGN}`,a*q-p,[`Multiply by ${a}: ${xa(p)} = ${a*q}`],sg(a*q-p),['af-eq']);}],
 [4,()=>{const a=rp(2,6),b=rp(2,6);if(a===b)return null;const L=lcm(a,b),s=L*rp(1,3);return O(ex(`${fr('x',a)} + ${fr('x',b)} = ${s/a+s/b}`),`Solve ${fr('x',a)} + ${fr('x',b)} = ${s/a+s/b}`,s,[`Multiply by ${L}`,`${L/a}x + ${L/b}x = ${L*(s/a+s/b)}`],`${s}`,['af-eq']);}],
 [5,()=>{const a=rp(2,6),b=rp(a+1,8),L=lcm(a,b),s=L*rp(1,3);return O(ex(`${fr('x',a)} − ${fr('x',b)} = ${s/a-s/b}`),`Solve ${fr('x',a)} − ${fr('x',b)} = ${s/a-s/b}`,s,[`Multiply by ${L}`],`${s}`,['af-eq']);}],
 [4,()=>{const b=rp(2,6),u=rp(2,9),s=u;return O(ex(`${fr(b*u,xa(1))} = ${b}`),`Solve ${fr(b*u,'x + 1')} = ${b}`,u-1,[`x + 1 = ${b*u} ÷ ${b} = ${u}`],`${u-1}`,['af-eq']);}],
 [5,()=>{const b=rp(2,5),u=rp(3,9),p=rs(1,5);return O(ex(`${fr(b*u,xa(p))} = ${b}`),`Solve ${fr(b*u,xa(p))} = ${b}${SIGN}`,u-p,[`${xa(p)} = ${u}`],sg(u-p),['af-eq']);}],
 [5,()=>{const a=rp(2,4),b=rp(2,4);if(a===b)return null;const u=rp(2,4),s=rp(2,8),p=a*u-s,q=b*u-s;if(!p||!q)return null;return O(ex(`${fr(xa(p),a)} = ${fr(xa(q),b)}`),`Solve ${fr(xa(p),a)} = ${fr(xa(q),b)}${SIGN}`,s,[`Cross-multiply: ${b}(${xa(p)}) = ${a}(${xa(q)})`],sg(s),['af-eq']);}],
 [6,()=>{const a=rp(2,4),b=rp(2,4);const u=rp(1,4),v=rp(1,4),s=rp(2,8),p=a*u-s,q=b*v-s;if(!p||!q)return null;return O(ex(`${fr(xa(p),a)} + ${fr(xa(q),b)} = ${u+v}`),`Solve ${fr(xa(p),a)} + ${fr(xa(q),b)} = ${u+v}${SIGN}`,s,[`Multiply by ${lcm(a,b)}`],sg(s),['af-eq']);}],
 [6,()=>{const a=rp(2,3),b=rp(4,6);const u=rp(1,3),s=rp(2,7),p=a*u-s,q=b*u-s;if(!p||!q)return null;return O(ex(`${fr(a,xa(p))} = ${fr(b,xa(q))}`),`Solve ${fr(a,xa(p))} = ${fr(b,xa(q))}`,s,[`Cross-multiply`,`${a}(${xa(q)}) = ${b}(${xa(p)})`],sg(s),['af-eq']);}],
 [6,()=>{const p=rp(1,3),d=rp(1,3),e=rp(1,4);const q=p+d;return O(ex(`${fr('x',`x + ${e*d}`)} = ${fr(p,q)}`),`Solve ${fr('x',`x + ${e*d}`)} = ${fr(p,q)}`,p*e,[`Cross-multiply: ${q}x = ${p}(x + ${e*d})`],`${p*e}`,['af-eq']);}],
 [7,()=>{const r=rp(1,6),t=rp(r+1,9);return O(ex(`x + ${fr(r*t,'x')} = ${r+t}`),`Solve x + ${fr(r*t,'x')} = ${r+t}. Give the larger solution.`,t,[`Multiply by x: x² − ${r+t}x + ${r*t} = 0`,`(x − ${r})(x − ${t}) = 0`],`${t}`,['af-eq']);}],
 [5,()=>{const p=rp(2,8),q=rp(1,4);if(p===q)return null;return O(ex(`${fr(xa(p),xa(q))} = 2`),`Solve ${fr(xa(p),xa(q))} = 2${SIGN}`,p-2*q,[`${xa(p)} = 2(${xa(q)})`],sg(p-2*q),['af-eq']);}]
 ,[4,()=>{const a=rp(2,5),b=rp(1,6),c=rp(b+1,b+6);return O(ex(`${fr(`x − ${b}`,a)} = ${c-b}`),`Solve ${fr(`x − ${b}`,a)} = ${c-b}`,a*(c-b)+b,[`x − ${b} = ${a*(c-b)}`],`${a*(c-b)+b}`,['af-eq']);}]
 ,[6,()=>{const a=rp(2,5),s2=rp(2,6),k=rp(2,4);return O(ex(`${fr(k,'x')} + ${fr(k*a,'x')} = ${fr(k*(a+1),s2)}`),`Solve ${fr(k,'x')} + ${fr(k*a,'x')} = ${fr(k*(a+1),s2)}`,s2,[`${fr(k*(a+1),'x')} = ${fr(k*(a+1),s2)}`],`${s2}`,['af-eq']);}]
]);
/* EX: not allowed */
defV('EX',[
 [3,()=>{const a=rp(1,9);return O(ex(`${fr(1,`x − ${a}`)}`),`Which value of x is <b>not allowed</b> in ${fr(1,`x − ${a}`)}?`,a,[`The bottom would be 0`],`${a}`,['af-excl']);}],
 [3,()=>{const a=rp(1,9);return O(ex(`${fr(1,`x + ${a}`)}`),`Which value of x is <b>not allowed</b> in ${fr(1,`x + ${a}`)}?${SIGN}`,-a,[`x + ${a} = 0`],sg(-a),['af-excl']);}],
 [4,()=>{const a=rp(2,5),s=rp(1,5);return O(ex(`${fr(3,`${a}x − ${a*s}`)}`),`Which value of x is <b>not allowed</b> in ${fr(3,`${a}x − ${a*s}`)}?`,s,[`${a}x − ${a*s} = 0`],`${s}`,['af-excl']);}],
 [4,()=>{const a=rp(2,5),s=rp(1,5);return O(ex(`${fr('x + 3',`${a}x + ${a*s}`)}`),`Which value of x is <b>not allowed</b> in ${fr('x + 3',`${a}x + ${a*s}`)}?${SIGN}`,-s,[`${a}x + ${a*s} = 0`],sg(-s),['af-excl']);}],
 [5,()=>{const a=rp(2,7);return O(ex(`${fr(1,`x² − ${a*a}`)}`),`${fr(1,`x² − ${a*a}`)} has two values of x that are not allowed. Give the <b>positive</b> one.`,a,[`x² = ${a*a}`],`${a}`,['af-excl']);}],
 [4,()=>{const a=rp(2,7),b=rp(1,7);if(a===b)return null;return O(ex(`${fr(5,`(x − ${a})(x − ${b})`)}`),`${fr(5,`(x − ${a})(x − ${b})`)} has two values of x that are not allowed. What is their <b>sum</b>?`,a+b,[`x = ${a} or x = ${b}`],`${a+b}`,['af-excl']);}],
 [5,()=>{const a=rp(2,7),b=rp(2,7);return O(ex(`${fr(1,`(x − ${a})(x + ${b})`)}`),`${fr(1,`(x − ${a})(x + ${b})`)} has two values of x that are not allowed. What is their <b>product</b>?${SIGN}`,-a*b,[`x = ${a} or x = −${b}`],sg(-a*b),['af-excl']);}],
 [5,()=>{const a=rp(2,8);return O(ex(`${fr(1,`x² + ${a}x`)}`),`${fr(1,`x² + ${a}x`)} has two values of x that are not allowed. What is their <b>sum</b>?${SIGN}`,-a,[`x(x + ${a}) = 0`,`x = 0 or x = −${a}`],sg(-a),['af-excl']);}],
 [4,()=>{const a=rp(2,5),b=rp(2,5);const k=rp(2,3);return O(ex(`${fr(k,`x(x − ${a})(x + ${b})`)}`),`How many values of x are <b>not allowed</b> in ${fr(k,`x(x − ${a})(x + ${b})`)}?`,3,[`x = 0, ${a}, −${b}`],`3`,['af-excl']);}],
 [5,()=>{const a=rp(2,8);return O(ex(`${fr(1,`x² + ${a*a}`)}`),`How many values of x are <b>not allowed</b> in ${fr(1,`x² + ${a*a}`)}?`,0,[`x² + ${a*a} is never 0`],`0`,['af-excl']);}],
 [6,()=>{const m=rp(2,5),k=rp(6,9);return O(ex(`${fr(1,`x² − ${m*m}`)} + ${fr(1,`x + ${k}`)}`),`How many different values of x are <b>not allowed</b> in ${fr(1,`x² − ${m*m}`)} + ${fr(1,`x + ${k}`)}?`,3,[`x = ${m}, −${m}, −${k}`],`3`,['af-excl']);}]
 ,[4,()=>{const a=rp(2,6),k=rp(2,4);return O(ex(`${fr(1,`${k}x − ${k*a}`)} + ${fr(1,'x + 1')}`),`How many different values of x are <b>not allowed</b> in ${fr(1,`${k}x − ${k*a}`)} + ${fr(1,'x + 1')}?`,2,[`x = ${a} and x = −1`],`2`,['af-excl']);}]
]);
/* EV: substitution */
defV('EV',[
 [3,()=>{const d=rp(2,5),e=rp(2,5),t=rp(2,8),q=t-d,p=d*e-t;if(!p||!q)return null;return O(ex(`${fr(xa(p),`x ${q<0?'+':'−'} ${Math.abs(q)}`)}  at x = ${t}`),`Work out ${fr(xa(p),`x ${q<0?'+':'−'} ${Math.abs(q)}`)} when <b>x = ${t}</b>.`,e,[`Top: ${t} ${p<0?'−':'+'} ${Math.abs(p)} = ${d*e}`,`Bottom: ${d}`],`${e}`,['af-eval']);}],
 [3,()=>{const c=rp(2,5),w=rp(2,6),a=rp(2,4),t=rp(2,5),b=c*w-a*t;if(!b)return null;return O(ex(`${fr(lin(a,b),c)}  at x = ${t}`),`Work out ${fr(lin(a,b),c)} when <b>x = ${t}</b>.`,w,[`${a} × ${t} ${b<0?'−':'+'} ${Math.abs(b)} = ${c*w}`,`${c*w} ÷ ${c}`],`${w}`,['af-eval']);}],
 [3,()=>{const t=rp(2,6),w=rp(2,5),a=rp(1,t*w-1),b=t*w-a;return O(ex(`${fr(a,'x')} + ${fr(b,'x')}  at x = ${t}`),`Work out ${fr(a,'x')} + ${fr(b,'x')} when <b>x = ${t}</b>.`,w,[`(${a} + ${b}) ÷ ${t}`],`${w}`,['af-eval']);}],
 [4,()=>{const a=rp(2,6),k=R(0,1)?1:3;return O(ex(`${fr('x',`x + ${a}`)}  at x = ${a*k}`),`Work out ${fr('x',`x + ${a}`)} when <b>x = ${a*k}</b>. Give a decimal.`,k/(k+1),[`${a*k} ÷ ${a*k+a}`],`${k/(k+1)}`,['af-eval']);}],
 [5,()=>{const d1=rp(2,4),d2=rp(2,4),u=rp(2,5),v=rp(1,4),t=rp(5,8),p=t-d1,q=d2-t;if(!p||!q)return null;return O(ex(`${fr(d1*u,`x − ${p}`)} − ${fr(d2*v,`x ${q<0?'−':'+'} ${Math.abs(q)}`)}  at x = ${t}`),`Work out ${fr(d1*u,`x − ${p}`)} − ${fr(d2*v,`x ${q<0?'−':'+'} ${Math.abs(q)}`)} when <b>x = ${t}</b>.${SIGN}`,u-v,[`Bottoms: ${d1} and ${d2}`,`${u} − ${v}`],sg(u-v),['af-eval']);}],
 [4,()=>{const k=rp(1,4);return O(ex(`${fr('x',2)} + ${fr('x',3)}  at x = ${6*k}`),`Work out ${fr('x',2)} + ${fr('x',3)} when <b>x = ${6*k}</b>.`,5*k,[`${3*k} + ${2*k}`],`${5*k}`,['af-eval']);}]
 ,[5,()=>{const a=rp(2,5),b=rp(2,5),t=rp(2,5);return O(ex(`${fr(a*t,'x')} + ${fr(b*t,'x')}  at x = ${t}`),`Work out ${fr(a*t,'x')} + ${fr(b*t,'x')} when <b>x = ${t}</b>.`,a+b,[`(${a*t} + ${b*t}) ÷ ${t}`],`${a+b}`,['af-eval']);}]
]);
/* WD: in context */
defV('WD',[
 [3,()=>{const s=rp(6,15),T=rp(2,5);return O(ex(`${fr(s*T,'x')} = ${T}`),`A cyclist rides ${s*T} km at <b>x</b> km/h. The ride takes ${T} hours, so ${fr(s*T,'x')} = ${T}. Find x.`,s,[`x = ${s*T} ÷ ${T}`],`${s}`,['af-word','af-eq']);}],
 [4,()=>{const v1=rp(2,6),v2=rp(2,6);if(v1===v2)return null;const t1=rp(1,4),t2=rp(1,4);return O(ex(`${fr(v1*t1,v1)} + ${fr(v2*t2,v2)}`),`A runner goes ${v1*t1} km at ${v1} km/h, then ${v2*t2} km at ${v2} km/h. How many hours does it take in total?`,t1+t2,[`${t1} h + ${t2} h`],`${t1+t2}`,['af-word']);}],
 [4,()=>{const P=[[3,6,2],[4,12,3],[6,12,4],[10,15,6],[12,24,8],[20,30,12],[15,30,10]],[a,b,r]=pick(P);return O(ex(`${fr(1,a)} + ${fr(1,b)} = ${fr(1,'?')}`),`One pipe fills a tank in ${a} hours, another in ${b} hours. Together, they fill ${fr(1,a)} + ${fr(1,b)} = ${fr(1,'?')} of the tank each hour. How many hours do they take together?`,r,[`${fr(1,a)} + ${fr(1,b)} = ${fr(1,r)}`],`${r}`,['af-word','af-addsub']);}],
 [4,()=>{const per=rp(4,12),n=rp(3,9);return O(ex(`${fr(per*n,'x')} = ${per}`),`${'A bill of £'+per*n} is shared equally between <b>x</b> people. Each pays £${per}, so ${fr(per*n,'x')} = ${per}. Find x.`,n,[`x = ${per*n} ÷ ${per}`],`${n}`,['af-word','af-eq']);}],
 [5,()=>{const P=[[2,3],[3,4],[2,5],[3,5],[4,6]],[a,b]=pick(P),L=lcm(a,b),s=L*rp(1,3);return O(ex(`${fr('x',a)} + ${fr('x',b)} = ${s/a+s/b}`),`A number, divided by ${a}, plus the same number divided by ${b}, makes ${s/a+s/b}. Find the number.`,s,[`${fr('x',a)} + ${fr('x',b)} = ${s/a+s/b}`,`Multiply by ${L}`],`${s}`,['af-word','af-eq']);}],
 [4,()=>{const a=rp(2,6),b=rp(2,9),c=rp(b+1,b+9);return O(ex(`${fr('x',a)} + ${b} = ${c}`),`A number is divided by ${a}, then ${b} is added. The answer is ${c}. Find the number.`,a*(c-b),[`${fr('x',a)} = ${c-b}`],`${a*(c-b)}`,['af-word','af-eq']);}],
 [5,()=>{const b=rp(2,4),e=rp(2,6),c=rp(2,5);return O(ex(`${fr(b*e,'x')} = ${fr(b,c)}`),`The fraction ${fr(b*e,'x')} is equal to ${fr(b,c)}. Find x.`,c*e,[`Cross-multiply`],`${c*e}`,['af-word','af-eq']);}],
 [6,()=>{const P=[[1,2],[2,3],[3,4],[3,5],[2,5]],[r,t]=pick(P),e=rp(2,5),s=rp(1,6),p=r*e-s,q=t*e-s;if(p<=0||q<=0)return null;return O(ex(`${fr(`${p} + x`,`${q} + x`)} = ${fr(r,t)}`),`The same number x is added to the top and bottom of ${fr(p,q)}. The new fraction is equal to ${fr(r,t)}. Find x.`,s,[`${t}(${p} + x) = ${r}(${q} + x)`],`${s}`,['af-word','af-eq']);}]
 ,[5,()=>{const a=rp(2,6),k=rp(2,8);return O(ex(`${fr(`${k*a}`,'x')} = ${k}`),`A prize of £${k*a} is split equally between <b>x</b> winners. Each gets £${k}. Find x.`,a,[`x = ${k*a} ÷ ${k}`],`${a}`,['af-word','af-eq']);}]
]);
/* boss mixes */
const MIXES={B1:['SM','AS','MD'],B2:['EQ','EX','EV','WD'],B3:['SM','AS','MD','EQ','EX','EV','WD']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});
const SK=[
 ['Simplifying fractions','SM',DS.SM],['Adding and subtracting','AS',DS.AS],['Multiplying and dividing','MD',DS.MD],['Solving equations','EQ',DS.EQ],
 ['Values not allowed','EX',DS.EX],['Substituting into fractions','EV',DS.EV],['Fractions in context','WD',DS.WD],
 ['Simplify, add and multiply boss mix','B1',null,5],['Equations and values boss mix','B2',null,6],['All fractions boss mix','B3',null,7]
];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k+': '+ds.length+' vs '+VN[k]);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__af={QT,POOL,ENT,VN};

REG.push({id:'algfrac',name:'Fraction Fusion',emoji:'🧪',color:'#9c36b5',cat:'Algebra',qmeta,
 desc:'GCSE algebraic fractions: simplify by factorising, add and subtract with a common denominator, multiply and divide, solve equations with fractions, find values that are not allowed, and use fractions in word problems. Every question is easy, medium or hard.',
 skills:['simplifying','adding and subtracting','multiplying and dividing','equations','values not allowed','word problems'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M20 28h30M35 14v28M20 60h30M70 28h30M70 60h30M85 46v28"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Fused!'});}});
})();
