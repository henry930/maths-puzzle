/* ---------- Equation Engine: solving equations, functions and graphs ----------
   Simultaneous and quadratic equations, quadratic graphs, functions, lines, and real-life graphs.
   One question = one entry (see SK). Answers are numbers typed on the calculator pad. Game id: solving. */
(function(){
const TAG={'sv-simul':['simultaneous equations','聯立方程'],'sv-quad':['quadratic equations','二次方程'],'sv-formula':['quadratic formula','二次公式'],'sv-square':['completing the square','配方'],'sv-graph':['quadratic graphs','二次函數圖像'],'sv-func':['functions','函數'],'sv-comp':['composite functions','複合函數'],'sv-inv':['inverse functions','反函數'],'sv-line':['straight lines','直線'],'sv-mid':['midpoint and length','中點與長度'],'sv-real':['real-life graphs','生活圖像'],'sv-rate':['rates of change','變化率'],'sv-ineq':['quadratic inequalities','二次不等式'],'sv-form':['form an equation','列方程'],'sv-word':['real-life problem','生活應用']};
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



const T_=(c,v)=>c===0?'':(c>0?' + ':' − ')+(Math.abs(c)===1?'':Math.abs(c))+v;const lin=(a,b,v='x')=>{let t=(a===1?'':a===-1?'−':sg(a))+v;return b?t+(b>0?' + ':' − ')+Math.abs(b):t;};
const pr=(f,n)=>Array.from({length:n},(_,i)=>f(i+1));



const QT={},VN={};const V=(id,arr)=>{VN[id]=arr.length;QT[id]=()=>{const i=R(0,arr.length-1),r=arr[i]();r.v=id+'.'+i;return r;};arr.forEach((g,i)=>{QT[id+'~'+i]=()=>{const r=g();r.v=id+'.'+i;return r;};});};
const mk=arr=>arr.map(g=>()=>int(g));
const FGc=FG.C;
const {lns,para,twoP}=FG;
const qd=(b,c)=>'x<sup>2</sup>'+(b?(b>0?' + ':' − ')+(Math.abs(b)===1?'':Math.abs(b))+'x':'')+(c?(c>0?' + ':' − ')+Math.abs(c):'');
const nz=a=>a.filter(x=>x!==0);
V('SA',mk([
 ()=>{const x=R(2,9),y=R(1,8);return O(lns([[1,1,x+y],[1,-1,x-y]],x,y),`<b>x + y = ${x+y}</b> and <b>x − y = ${x-y}</b>. Find <b>x</b>.`,x,['Add the equations: 2x = '+2*x],String(x),['sv-simul']);},
 ()=>{const x=R(5,12),y=R(1,4);return O(lns([[1,1,x+y],[1,-1,x-y]],x,y),`<b>x + y = ${x+y}</b> and <b>x − y = ${x-y}</b>. Find <b>y</b>.`,y,['Subtract the equations: 2y = '+2*y],String(y),['sv-simul']);},
 ()=>{const x=R(2,7),y=R(2,7);return O(lns([[2,1,2*x+y],[1,1,x+y]],x,y),`<b>2x + y = ${2*x+y}</b> and <b>x + y = ${x+y}</b>. Find <b>x</b>.`,x,[`Subtract: x = ${2*x+y} − ${x+y}`],String(x),['sv-simul']);},
 ()=>{const x=R(2,7),y=R(2,7);return O(lns([[1,2,x+2*y],[1,1,x+y]],x,y),`<b>x + 2y = ${x+2*y}</b> and <b>x + y = ${x+y}</b>. Find <b>y</b>.`,y,[`Subtract: y = ${x+2*y} − ${x+y}`],String(y),['sv-simul']);},
 ()=>{const x=R(2,6),y=R(2,6);return O(lns([[3,2,3*x+2*y],[1,2,x+2*y]],x,y),`<b>3x + 2y = ${3*x+2*y}</b> and <b>x + 2y = ${x+2*y}</b>. Find <b>x</b>.`,x,[`Subtract: 2x = ${2*x}`],String(x),['sv-simul']);},
 ()=>{const x=R(2,6),y=R(2,6);return O(lns([[2,3,2*x+3*y],[4,1,4*x+y]],x,y),`<b>2x + 3y = ${2*x+3*y}</b> and <b>4x + y = ${4*x+y}</b>. Find <b>x</b>.`,x,[`Multiply the first by 2: 4x + 6y = ${4*x+6*y}`,`Subtract: 5y = ${5*y}`,`y = ${y}, so 4x = ${4*x}`],String(x),['sv-simul']);},
 ()=>{const x=R(2,6),y=R(2,6);return O(lns([[3,2,3*x+2*y],[2,5,2*x+5*y]],x,y),`<b>3x + 2y = ${3*x+2*y}</b> and <b>2x + 5y = ${2*x+5*y}</b>. Find <b>y</b>.`,y,[`Multiply the first by 2 and the second by 3`,`6x + 4y = ${6*x+4*y}`,`6x + 15y = ${6*x+15*y}`,`Subtract: 11y = ${11*y}`],String(y),['sv-simul']);},
 ()=>{const x=R(2,6),k=R(2,4),y=k*x;return O(lns([[k,-1,0],[1,1,x+y]],x,y),`<b>y = ${k}x</b> and <b>x + y = ${x+y}</b>. Find <b>x</b>.`,x,[`Substitute: x + ${k}x = ${x+y}`,`${k+1}x = ${x+y}`],String(x),['sv-simul']);},
 ()=>{const x=R(2,7),a=R(2,4),b=R(1,5),y=a*x+b;return O(lns([[a,-1,-b],[1,1,x+y]],x,y),`<b>y = ${a}x + ${b}</b> and <b>x + y = ${x+y}</b>. Find <b>x</b>.`,x,[`x + ${a}x + ${b} = ${x+y}`,`${a+1}x = ${x+y-b}`],String(x),['sv-simul']);}
]));
V('SW',mk([
 ()=>{const a=R(2,5),c=R(2,6),x=R(2,6),y=R(2,6);return O(big('🛒'),`<b>${a}</b> apples and <b>${c}</b> pears cost <b>£${a*x+c*y}</b>. <b>${a}</b> apples and <b>${c+1}</b> pears cost <b>£${a*x+(c+1)*y}</b>. How much is one pear (in £)?`,y,['Subtract the two bills'],'£'+y,['sv-simul','sv-word']);},
 ()=>{const x=R(3,9),y=R(2,6);return O(big('🎟️'),`Adult ticket <b>a</b> and child ticket <b>c</b>: <b>a + c = ${x+y}</b> and <b>a − c = ${x-y}</b>. Find the adult ticket price <b>a</b> (in £).`,x,['Add the equations'],'£'+x,['sv-simul','sv-word']);},
 ()=>{const x=R(2,6),y=R(2,6);return O(big('🛒'),`<b>2</b> pens and <b>1</b> pencil cost <b>£${2*x+y}</b>. <b>1</b> pen and <b>1</b> pencil cost <b>£${x+y}</b>. How much is one pen (in £)?`,x,['Subtract the two bills'],'£'+x,['sv-simul','sv-word']);},
 ()=>{const x=R(3,9),y=R(1,5);return O(big('🔢'),`Two numbers add up to <b>${x+y}</b> and differ by <b>${x-y}</b>. What is the <b>larger</b> number?`,x,[`(${x+y} + ${x-y}) ÷ 2`],String(x),['sv-simul','sv-word']);}
]));
V('QF',mk([
 ()=>{const p=R(1,6),q=R(p+1,9);return O(ex(`${qd(-(p+q),p*q)} = 0`),`Solve <b>${qd(-(p+q),p*q)} = 0</b>. What is the <b>larger</b> solution?`,q,[`(x − ${p})(x − ${q}) = 0`],String(q),['sv-quad']);},
 ()=>{const p=R(1,6),q=R(p+1,9);return O(ex(`${qd(-(p+q),p*q)} = 0`),`Solve <b>${qd(-(p+q),p*q)} = 0</b>. What is the <b>smaller</b> solution?`,p,[`(x − ${p})(x − ${q}) = 0`],String(p),['sv-quad']);},
 ()=>{const p=R(2,8);return O(ex(`x² + ${p}x = 0`),`Solve <b>x² + ${p}x = 0</b>. What is the <b>larger</b> solution?`,0,[`x(x + ${p}) = 0`,`x = 0 or x = −${p}`],'0',['sv-quad']);},
 ()=>{const p=R(2,8);return O(ex(`x² − ${p}x = 0`),`Solve <b>x² − ${p}x = 0</b>. What is the <b>non-zero</b> solution?`,p,[`x(x − ${p}) = 0`],String(p),['sv-quad']);},
 ()=>{const p=R(2,12);return O(ex(`x² = ${p*p}`),`Solve <b>x² = ${p*p}</b>. What is the <b>positive</b> solution?`,p,[`x = ±${p}`],String(p),['sv-quad']);},
 ()=>{const p=R(1,6),q=R(p+1,9);return O(ex(`(x − ${p})(x − ${q}) = 0`),`Solve <b>(x − ${p})(x − ${q}) = 0</b>. What is the <b>sum</b> of the solutions?`,p+q,[`x = ${p} or x = ${q}`],String(p+q),['sv-quad']);},
 ()=>{const p=R(2,6),q=R(2,6);if(p===q)return 0;return O(ex(`${qd(p+q,p*q)} = 0`),`Solve <b>${qd(p+q,p*q)} = 0</b>. What is the <b>larger</b> solution?`,-Math.min(p,q),[`(x + ${p})(x + ${q}) = 0`,`x = −${p} or x = −${q}`],sg(-Math.min(p,q)),['sv-quad']);},
 ()=>{const a=R(2,3),p=R(1,4),q=R(1,4);return O(ex(`${a}x² − ${a*(p+q)}x + ${a*p*q} = 0`),`Solve <b>${a}x² − ${a*(p+q)}x + ${a*p*q} = 0</b>. What is the <b>larger</b> solution?`,Math.max(p,q),[`Divide by ${a}: x² − ${p+q}x + ${p*q} = 0`],String(Math.max(p,q)),['sv-quad']);}
]));
V('QM',mk([
 ()=>{const p=R(1,5),q=R(1,6);return O(ex(`${qd(-(p+q),p*q)} = 0`),`The solutions of <b>${qd(-(p+q),p*q)} = 0</b> are <b>p</b> and <b>q</b>. Find <b>p + q</b>.`,p+q,['The sum of the roots is −b'],String(p+q),['sv-quad']);},
 ()=>{const p=R(1,5),q=R(2,6);return O(ex(`${qd(-(p+q),p*q)} = 0`),`The solutions of <b>${qd(-(p+q),p*q)} = 0</b> are <b>p</b> and <b>q</b>. Find <b>pq</b> (their product).`,p*q,['The product of the roots is c'],String(p*q),['sv-quad']);},
 ()=>{const b=R(2,8),c=R(1,6);return O(ex(`${qd(b,c)}`),`Work out the <b>discriminant</b> <b>b² − 4ac</b> for <b>${qd(b,c)} = 0</b> (a = 1).`,b*b-4*c,[`b = ${b}, c = ${c}`,`${b}² − 4 × ${c}`],String(b*b-4*c),['sv-formula']);},
 ()=>{const p=R(1,5),q=R(1,5),a=R(1,3);const B=-a*(p+q),C=a*p*q;return O(ex(`${a}x² ${B<0?'−':'+'} ${Math.abs(B)}x + ${C}`),`Work out <b>b² − 4ac</b> for <b>${a}x² − ${-B}x + ${C} = 0</b>.`,B*B-4*a*C,[`${B*B} − ${4*a*C}`],String(B*B-4*a*C),['sv-formula']);},
 ()=>{const p=R(1,5),q=R(p+1,8);const b=-(p+q),c=p*q,d=b*b-4*c;return O(ex(`${qd(b,c)} = 0`),`Use the formula x = (−b ± √(b² − 4ac)) ÷ 2a to find the <b>larger</b> solution of <b>${qd(b,c)} = 0</b>.`,q,[`b² − 4ac = ${d}, √${d} = ${q-p}`,`x = (${-b} + ${q-p}) ÷ 2`],String(q),['sv-formula','sv-quad']);},
 ()=>{const k=R(1,9);return O(ex(`x² + ${k}`),`The equation <b>x² + ${k} = 0</b> has <b>b² − 4ac = −${4*k}</b>. How many real solutions does it have?`,0,['A negative discriminant means no real solutions'],'0',['sv-formula','sv-quad']);}
]));
V('QC',mk([
 ()=>{const p=R(1,6);return O(ex(`x² + ${2*p}x`),`<b>x² + ${2*p}x + 1 ≡ (x + p)² + q</b>. Find <b>p</b>.`,p,['p is half of the x coefficient'],String(p),['sv-square']);},
 ()=>{const p=R(1,6),c=R(1,12);return O(ex(`x² + ${2*p}x + ${c}`),`<b>x² + ${2*p}x + ${c} ≡ (x + ${p})² + q</b>. Find <b>q</b>.`,c-p*p,[`(x + ${p})² = x² + ${2*p}x + ${p*p}`,`q = ${c} − ${p*p}`],sg(c-p*p),['sv-square']);},
 ()=>{const p=R(1,6),c=R(1,12);return O(ex(`x² − ${2*p}x + ${c}`),`<b>x² − ${2*p}x + ${c} ≡ (x − ${p})² + q</b>. Find <b>q</b>.`,c-p*p,[`(x − ${p})² = x² − ${2*p}x + ${p*p}`],sg(c-p*p),['sv-square']);},
 ()=>{const p=R(1,6),q=R(1,9);return O(ex(`(x + ${p})² − ${q}`),`The minimum value of <b>(x + ${p})² − ${q}</b> is <b>m</b>. Find <b>m</b>.`,-q,['A square is never less than 0'],sg(-q),['sv-square','sv-graph']);},
 ()=>{const p=R(1,6),c=R(1,12);return O(ex(`x² + ${2*p}x + ${c}`),`The minimum of <b>x² + ${2*p}x + ${c}</b> is found using <b>(x + ${p})² + q</b>. Find the <b>minimum value</b>.`,c-p*p,[`q = ${c} − ${p*p}`],sg(c-p*p),['sv-square','sv-graph']);}
]));
V('QP',mk([
 ()=>{const x=R(3,8),d=R(2,4);return O(big('📐'),`A rectangle has sides <b>x</b> and <b>x + ${d}</b>. Its area is <b>${x*(x+d)}</b>. Find <b>x</b>.`,x,[`x(x + ${d}) = ${x*(x+d)}`,`x² + ${d}x − ${x*(x+d)} = 0`],String(x),['sv-quad','sv-form','sv-word']);},
 ()=>{const n=R(3,9);return O(big('🔢'),`Two consecutive positive integers multiply to <b>${n*(n+1)}</b>. What is the <b>smaller</b>?`,n,[`n(n + 1) = ${n*(n+1)}`],String(n),['sv-quad','sv-form']);},
 ()=>{const x=R(3,7);return O(big('⬜'),`A square has side <b>x</b> and a smaller square of side <b>2</b> is cut out. The area left is <b>${x*x-4}</b>. Find <b>x</b>.`,x,[`x² − 4 = ${x*x-4}`,`x² = ${x*x}`],String(x),['sv-quad','sv-form']);},
 ()=>{const n=R(2,6);return O(big('🔢'),`A number multiplied by 3 more than itself gives <b>${n*(n+3)}</b>. What is the <b>positive</b> number?`,n,[`n(n + 3) = ${n*(n+3)}`],String(n),['sv-quad','sv-form']);},
 ()=>{const b=R(3,9),h=R(2,5);return O(big('🔺'),`A triangle has base <b>x</b> and height <b>x − ${h}</b>. Its area is <b>${b*(b-h)/2}</b>. Find <b>x</b>.`,b,[`½ x(x − ${h}) = ${b*(b-h)/2}`,`x(x − ${h}) = ${b*(b-h)}`],String(b),['sv-quad','sv-form']);}
]));
V('QG',mk([
 ()=>{const p=R(1,5),q=R(p+1,8);return O(para(x=>x*x-(p+q)*x+p*q,-1,q+2,-Math.ceil(((q-p)/2)**2)-1,Math.min(p*q+1,10),{roots:[p,q]}),`The graph of <b>y = ${qd(-(p+q),p*q)}</b> crosses the x-axis at two points. What is the <b>larger x-value</b>?`,q,[`Solve ${qd(-(p+q),p*q)} = 0`],String(q),['sv-graph','sv-quad']);},
 ()=>{const b=R(1,6),c=R(1,9);return O(para(x=>x*x+b*x+c,-b-3,4,-1,c+8,{y0:1}),`Where does <b>y = ${qd(b,c)}</b> cross the <b>y-axis</b>? Give the y-value.`,c,['Put x = 0'],String(c),['sv-graph']);},
 ()=>{const p=R(1,5)*2;return O(para(x=>x*x-p*x,-1,p+1,-Math.ceil(p*p/4)-1,6,{roots:[0,p]}),`Find the <b>x-coordinate of the turning point</b> of <b>y = ${qd(-p,0)}</b>.`,p/2,['Halfway between the roots 0 and '+p],String(p/2),['sv-graph']);},
 ()=>{const p=R(1,4),c=R(1,9);return O(para(x=>(x-p)**2+c,-1,2*p+2,-1,c+8),`The graph of <b>y = (x − ${p})² + ${c}</b> has a minimum point. What is its <b>y-coordinate</b>?`,c,['The square is smallest (0) when x = '+p],String(c),['sv-graph','sv-square']);},
 ()=>{const p=R(1,4),c=R(1,9);return O(para(x=>(x-p)**2+c,-1,2*p+2,-1,c+8),`The graph of <b>y = (x − ${p})² + ${c}</b> has a minimum point. What is its <b>x-coordinate</b>?`,p,['The square is 0 when x = '+p],String(p),['sv-graph','sv-square']);},
 ()=>{const x=R(2,5),a=R(1,3),c=R(1,6);return O(para(X=>a*X*X+c,-x-1,x+1,-1,Math.min(a*x*x+c+2,30),{x}),`Work out <b>y</b> when <b>x = ${x}</b> on the graph of <b>y = ${a}x² + ${c}</b>.`,a*x*x+c,[`${a} × ${x*x} + ${c}`],String(a*x*x+c),['sv-graph']);},
 ()=>{const p=R(1,5),q=R(p+1,8);return O(para(x=>x*x-(p+q)*x+p*q,-1,q+2,-Math.ceil(((q-p)/2)**2)-1,Math.min(p*q+1,10),{roots:[p,q]}),`The graph of <b>y = ${qd(-(p+q),p*q)}</b> crosses the x-axis at <b>${p}</b> and <b>${q}</b>. What is the <b>x-coordinate of its turning point</b>?`,(p+q)/2,['Halfway between the roots'],String((p+q)/2),['sv-graph']);}
]));
V('FN',mk([
 ()=>{const a=R(2,6),b=R(1,9),x=R(2,8);return O(ex(`f(x) = ${a}x + ${b}`),`<b>f(x) = ${a}x + ${b}</b>. Find <b>f(${x})</b>.`,a*x+b,[`${a} × ${x} + ${b}`],String(a*x+b),['sv-func']);},
 ()=>{const a=R(2,5),b=R(1,9),x=-R(1,5);return O(ex(`f(x) = ${a}x + ${b}`),`<b>f(x) = ${a}x + ${b}</b>. Find <b>f(−${-x})</b>.`,a*x+b,[`${a} × (−${-x}) + ${b}`],sg(a*x+b),['sv-func','al-neg'].slice(0,1)); },
 ()=>{const a=R(2,6),b=R(1,9),x=R(2,8);return O(ex(`f(x) = ${a}x + ${b}`),`<b>f(x) = ${a}x + ${b}</b>. Find <b>x</b> when <b>f(x) = ${a*x+b}</b>.`,x,[`${a}x + ${b} = ${a*x+b}`],String(x),['sv-func']);},
 ()=>{const x=R(2,7),c=R(1,9);return O(ex(`g(x) = x² − ${c}`),`<b>g(x) = x² − ${c}</b>. Find <b>g(${x})</b>.`,x*x-c,[`${x*x} − ${c}`],sg(x*x-c),['sv-func']);},
 ()=>{const a=R(2,4),x=R(2,5);return O(ex(`f(x) = ${a}x²`),`<b>f(x) = ${a}x²</b>. Find <b>f(${x})</b>.`,a*x*x,[`${a} × ${x}²`],String(a*x*x),['sv-func']);},
 ()=>{const x=R(2,9);return O(ex(`f(x) = x + 3`),`<b>f(x) = x + 3</b> and <b>g(x) = 2x</b>. Find <b>f(${x}) + g(${x})</b>.`,x+3+2*x,[`f = ${x+3}, g = ${2*x}`],String(3*x+3),['sv-func']);},
 ()=>{const a=R(2,4),b=R(1,6),x=R(2,6);return O(ex(`f(x) = ${a}x − ${b}`),`<b>f(x) = ${a}x − ${b}</b>. For which value of <b>x</b> does <b>f(x) = f(${x}) + ${a}</b>?`,x+1,['f goes up by '+a+' when x goes up by 1'],String(x+1),['sv-func']);}
]));
V('FC',mk([
 ()=>{const a=R(2,4),b=R(1,5),c=R(1,6),x=R(2,5);return O(ex(`f(x) = ${a}x, g(x) = x + ${b}`),`<b>f(x) = ${a}x</b> and <b>g(x) = x + ${b}</b>. Find <b>f(g(${x}))</b>.`,a*(x+b),[`g(${x}) = ${x+b}`,`f(${x+b}) = ${a*(x+b)}`],String(a*(x+b)),['sv-comp','sv-func']);},
 ()=>{const a=R(2,4),b=R(1,5),x=R(2,5);return O(ex(`f(x) = ${a}x, g(x) = x + ${b}`),`<b>f(x) = ${a}x</b> and <b>g(x) = x + ${b}</b>. Find <b>g(f(${x}))</b>.`,a*x+b,[`f(${x}) = ${a*x}`,`g(${a*x}) = ${a*x+b}`],String(a*x+b),['sv-comp','sv-func']);},
 ()=>{const x=R(2,5),b=R(1,6);return O(ex(`f(x) = x², g(x) = x − ${b}`),`<b>f(x) = x²</b> and <b>g(x) = x − ${b}</b>. Find <b>f(g(${x+b}))</b>.`,x*x,[`g(${x+b}) = ${x}`,`f(${x}) = ${x*x}`],String(x*x),['sv-comp','sv-func']);},
 ()=>{const a=R(2,4),b=R(1,5);return O(ex(`f(x) = ${a}x + 1, g(x) = x + ${b}`),`<b>f(x) = ${a}x + 1</b> and <b>g(x) = x + ${b}</b>. <b>fg(x) = ${a}x + k</b>. Find <b>k</b>.`,a*b+1,[`fg(x) = ${a}(x + ${b}) + 1`],String(a*b+1),['sv-comp']);},
 ()=>{const a=R(2,4),b=R(1,5);return O(ex(`f(x) = ${a}x + 1, g(x) = x + ${b}`),`<b>f(x) = ${a}x + 1</b> and <b>g(x) = x + ${b}</b>. <b>gf(x) = ${a}x + k</b>. Find <b>k</b>.`,1+b,[`gf(x) = (${a}x + 1) + ${b}`],String(1+b),['sv-comp']);},
 ()=>{const x=R(2,5);return O(ex(`f(x) = x + 2, g(x) = x²`),`<b>f(x) = x + 2</b> and <b>g(x) = x²</b>. Find <b>fg(${x})</b>.`,x*x+2,[`g(${x}) = ${x*x}`,`f(${x*x}) = ${x*x+2}`],String(x*x+2),['sv-comp','sv-func']);}
]));
V('FI',mk([
 ()=>{const a=R(2,5),b=R(1,6),x=R(2,6);return O(ex(`f(x) = ${a}x + ${b}`),`<b>f(x) = ${a}x + ${b}</b>. Find <b>f⁻¹(${a*x+b})</b>.`,x,[`Solve ${a}x + ${b} = ${a*x+b}`],String(x),['sv-inv','sv-func']);},
 ()=>{const b=R(2,9),x=R(2,9);return O(ex(`f(x) = x + ${b}`),`<b>f(x) = x + ${b}</b>. Find <b>f⁻¹(${x+b})</b>.`,x,['The inverse subtracts '+b],String(x),['sv-inv']);},
 ()=>{const a=R(2,6),x=R(2,9);return O(ex(`f(x) = ${a}x`),`<b>f(x) = ${a}x</b>. Find <b>f⁻¹(${a*x})</b>.`,x,['The inverse divides by '+a],String(x),['sv-inv']);},
 ()=>{const a=R(2,5),b=R(1,6);return O(ex(`f(x) = ${a}x − ${b}`),`<b>f(x) = ${a}x − ${b}</b>. <b>f⁻¹(x) = (x + p) ÷ ${a}</b>. Find <b>p</b>.`,b,['Swap x and y, then rearrange'],String(b),['sv-inv']);},
 ()=>{const a=R(2,5),b=R(1,6),x=R(2,6);return O(ex(`f(x) = (x + ${b}) / ${a}`),`<b>f(x) = (x + ${b}) ÷ ${a}</b>. Find <b>f⁻¹(${x})</b>.`,a*x-b,[`x = ${a} × ${x} − ${b}`],sg(a*x-b),['sv-inv']);}
]));
V('LM',mk([
 ()=>{const a=R(1,5)*2,b=R(1,5)*2;return O(twoP(a,3,a+b,9,'','').pt(a+b/2,6,'M',FGc.g,'dr').svg(),`Find the <b>x-coordinate of the midpoint</b> of <b>(${a}, 3)</b> and <b>(${a+b}, 9)</b>.`,a+b/2,[`(${a} + ${a+b}) ÷ 2`],String(a+b/2),['sv-mid','sv-line']);},
 ()=>{const c=R(1,5)*2,d=R(1,5)*2;return O(twoP(2,c,8,c+d,'','').pt(5,c+d/2,'M',FGc.g,'dr').svg(),`Find the <b>y-coordinate of the midpoint</b> of <b>(2, ${c})</b> and <b>(8, ${c+d})</b>.`,c+d/2,[`(${c} + ${c+d}) ÷ 2`],String(c+d/2),['sv-mid','sv-line']);},
 ()=>{const t=pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17]]);return O((()=>{const q=twoP(1,2,1+t[0],2+t[1],'','');q.seg(1,2,1+t[0],2,FGc.b,true).seg(1+t[0],2,1+t[0],2+t[1],FGc.b,true);return q.svg();})(),`Find the <b>length</b> of the line from <b>(1, 2)</b> to <b>(${1+t[0]}, ${2+t[1]})</b>.`,t[2],[`Across ${t[0]}, up ${t[1]}`,`√(${t[0]}² + ${t[1]}²) = √${t[0]**2+t[1]**2}`],String(t[2]),['sv-mid','sv-line']);},
 ()=>{const m=R(2,5),x1=R(1,3),y1=R(1,5),dx=R(2,4);return O(twoP(x1,y1,x1+dx,y1+m*dx,'','').svg(),`Find the <b>gradient</b> of the line through <b>(${x1}, ${y1})</b> and <b>(${x1+dx}, ${y1+m*dx})</b>.`,m,[`${m*dx} ÷ ${dx}`],String(m),['sv-line']);},
 ()=>{const m=R(2,4),c=R(1,6),x1=R(1,3),dx=R(1,3);return O((()=>{const q=twoP(x1,m*x1+c,x1+dx,m*(x1+dx)+c,'','');q.line(m,c,FGc.a);return q.svg();})(),`A line passes through <b>(${x1}, ${m*x1+c})</b> and <b>(${x1+dx}, ${m*(x1+dx)+c})</b>. Its equation is <b>y = mx + c</b>. Find <b>c</b>.`,c,[`m = ${m}`,`${m*x1+c} = ${m} × ${x1} + c`],String(c),['sv-line']);},
 ()=>{const m=R(2,5),c=R(1,6),k=R(1,6);return O((()=>{const q=FG.plane({x0:-2,x1:6,y0:-1,y1:Math.max(c+m*4,k+m*4)+2});q.line(m,c,FGc.a).line(m,k,FGc.b,true).pt(0,k,'',FGc.r);return q.svg();})(),`A line is <b>parallel</b> to <b>y = ${m}x + ${c}</b> and passes through <b>(0, ${k})</b>. Its equation is <b>y = mx + ${k}</b>. Find <b>m</b>.`,m,['Parallel lines have the same gradient'],String(m),['sv-line']);},
 ()=>{const m=pick([2,4,5]);return O((()=>{const q=FG.plane({x0:-5,x1:5,y0:-5,y1:5});q.line(m>3?1.4:m,1,FGc.a).line(-1/(m>3?1.4:m),1,FGc.b).ra(0,1,0,.4);return q.svg();})(),`Find the <b>gradient of a line perpendicular</b> to <b>y = ${m}x + 1</b>. Give it as a decimal.`,r6(-1/m),['Perpendicular gradient = −1 ÷ '+m],String(r6(-1/m)),['sv-line']);},
 ()=>{const m=pick([2,4,5]);return O((()=>{const q=FG.plane({x0:-5,x1:5,y0:-5,y1:5});q.line(m>3?1.4:m,0,FGc.a).line(-1/(m>3?1.4:m),0,FGc.b);return q.svg();})(),`A line has gradient <b>${m}</b>. A second line is <b>perpendicular</b> to it. What is the <b>product</b> of the two gradients?`,-1,['Perpendicular gradients multiply to −1'],'−1',['sv-line']);}
]));
V('RG',mk([
 ()=>{const v=R(2,9)*5,t1=R(1,3),t2=t1+R(2,4);return O((()=>{const q=FG.plane({x0:0,x1:t2+1,y0:0,y1:v*t2+10,step:1,tick:1,xl:'t (h)',yl:'d (km)'});q.seg(t1,v*t1,t2,v*t2).pt(t1,v*t1,'',FGc.r).pt(t2,v*t2,'',FGc.r);return q.svg();})(),`On a distance-time graph the line goes from <b>(${t1} h, ${v*t1} km)</b> to <b>(${t2} h, ${v*t2} km)</b>. What is the <b>speed</b> in km/h?`,v,['Speed = gradient',`${v*(t2-t1)} ÷ ${t2-t1}`],String(v),['sv-real','sv-rate']);},
 ()=>{const d=R(2,6)*10,t=R(2,5);return O((()=>{const q=FG.plane({x0:0,x1:t+2,y0:0,y1:d+10,xl:'t (h)',yl:'d (km)'});q.seg(1,d,1+t,d);return q.svg();})(),`A distance-time graph is <b>flat</b> for <b>${t} hours</b>. What is the speed during this time (km/h)?`,0,['A flat line means not moving'],'0',['sv-real']);},
 ()=>{const a=R(2,5),t=R(3,8);return O((()=>{const q=FG.plane({x0:0,x1:t+1,y0:0,y1:a*t+2,xl:'t (s)',yl:'v'});q.seg(0,0,t,a*t).pt(t,a*t,'',FGc.r);return q.svg();})(),`On a velocity-time graph the line goes from <b>(0 s, 0 m/s)</b> to <b>(${t} s, ${a*t} m/s)</b>. What is the <b>acceleration</b> in m/s²?`,a,['Acceleration = gradient'],String(a),['sv-real','sv-rate']);},
 ()=>{const v=R(2,6)*2,t=R(3,8);return O((()=>{const q=FG.plane({x0:0,x1:t+1,y0:0,y1:v+2,xl:'t (s)',yl:'v'});q.region([[-1,0,0],[0,1,v],[1,0,t]],'#74c0fc').seg(0,v,t,v).seg(t,0,t,v,FGc.a,true);return q.svg();})(),`A velocity-time graph is a flat line at <b>${v} m/s</b> for <b>${t} seconds</b>. How far is travelled (in m)? (Area under the graph.)`,v*t,[`${v} × ${t}`],String(v*t),['sv-real','sv-rate']);},
 ()=>{const v=R(2,6)*2,t=R(2,6)*2;return O((()=>{const q=FG.plane({x0:0,x1:t+1,y0:0,y1:v+2,xl:'t (s)',yl:'v'});q.region([[-v,t,0],[1,0,t],[0,-1,0]],'#74c0fc').seg(0,0,t,v);return q.svg();})(),`A velocity-time graph goes in a straight line from <b>0</b> to <b>${v} m/s</b> in <b>${t} s</b>. How far is travelled (in m)? (The area is a triangle.)`,v*t/2,[`½ × ${t} × ${v}`],String(v*t/2),['sv-real','sv-rate']);},
 ()=>{const p=R(2,5),f=R(3,9);return O(big('💧'),`A tank is filled so the volume is <b>${p}t</b> litres after <b>t</b> minutes. What is the <b>rate</b> of filling in litres per minute?`,p,['The gradient of the graph'],String(p),['sv-real','sv-rate']);},
 ()=>{const x=R(1,4),m=R(2,5);return O(ex(`y = x²`),`The gradient of <b>y = x²</b> at <b>x = ${x}</b> is <b>2x</b>. What is the gradient at <b>x = ${x}</b>?`,2*x,['This is the rate of change at that point'],String(2*x),['sv-rate']);}
]));
V('QI',mk([
 ()=>{const k=R(2,6);return O(para(x=>x*x-k*k,-k-2,k+2,-k*k-1,5),`<b>x</b> is an integer and <b>x² &lt; ${k*k}</b>. How many values can x take?`,2*k-1,[`−${k} &lt; x &lt; ${k}`],String(2*k-1),['sv-ineq']);},
 ()=>{const p=R(1,4),q=R(p+2,p+5);const c=[];for(let x=p+1;x<q;x++)c.push(x);return O(para(x=>x*x-(p+q)*x+p*q,-1,q+2,-Math.ceil(((q-p)/2)**2)-1,Math.min(p*q+1,10),{roots:[p,q]}),`<b>x</b> is an integer and <b>${qd(-(p+q),p*q)} &lt; 0</b>. How many values can x take?`,c.length,[`(x − ${p})(x − ${q}) &lt; 0`,`${p} &lt; x &lt; ${q}`],String(c.length),['sv-ineq','sv-quad']);},
 ()=>{const k=R(2,5);return O(para(x=>x*x-k*k,-1,k+3,-k*k-1,k*k+3),`<b>x²  ≥ ${k*k}</b> and <b>x &gt; 0</b>. What is the <b>smallest</b> integer x?`,k,[`x ≥ ${k}`],String(k),['sv-ineq']);},
 ()=>{const p=R(1,3),q=R(p+3,p+6);let s=0;for(let x=p+1;x<q;x++)s+=x;return O(para(x=>x*x-(p+q)*x+p*q,-1,q+2,-Math.ceil(((q-p)/2)**2)-1,Math.min(p*q+1,10),{roots:[p,q]}),`<b>x</b> is an integer and <b>${qd(-(p+q),p*q)} &lt; 0</b>. Find the <b>sum</b> of the possible values.`,s,[`${p} &lt; x &lt; ${q}`],String(s),['sv-ineq','sv-quad']);}
]));
V('CI',mk([
 ()=>{const t=pick([[3,4,5],[6,8,10],[5,12,13]]);return O((()=>{const R_=t[2],q=FG.plane({x0:-R_-1,x1:R_+1,y0:-R_-1,y1:R_+1,tick:Math.ceil(R_/6)});q.circle(0,0,R_,FGc.a);return q.svg();})(),`A circle has equation <b>x² + y² = ${t[2]**2}</b>. What is its <b>radius</b>?`,t[2],[`r² = ${t[2]**2}`],String(t[2]),['sv-graph']);},
 ()=>{const t=pick([[3,4,5],[6,8,10],[5,12,13]]);return O((()=>{const R_=t[2],q=FG.plane({x0:-R_-1,x1:R_+1,y0:-R_-1,y1:R_+1,tick:Math.ceil(R_/6)});q.circle(0,0,R_,FGc.a).vline(t[0],'#adb5bd',true).pt(t[0],t[1],'(x, y)',FGc.r);return q.svg();})(),`The point <b>(${t[0]}, y)</b> is on the circle <b>x² + y² = ${t[2]**2}</b> with y &gt; 0. Find <b>y</b>.`,t[1],[`${t[0]}² + y² = ${t[2]**2}`,`y² = ${t[1]**2}`],String(t[1]),['sv-graph']);},
 ()=>{const r=R(2,9);return O((()=>{const q=FG.plane({x0:-r-1,x1:r+1,y0:-r-1,y1:r+1});q.circle(0,0,r,FGc.a).seg(0,0,r,0,FGc.b).pt(0,0,'O','#343a40','ul');return q.svg();})(),`A circle with centre the origin has radius <b>${r}</b>. Its equation is <b>x² + y² = k</b>. Find <b>k</b>.`,r*r,['k = r²'],String(r*r),['sv-graph']);},
 ()=>{const t=pick([[3,4,5],[6,8,10]]);return O((()=>{const R_=t[2],q=FG.plane({x0:-R_-1,x1:R_+1,y0:-R_-1,y1:R_+1,tick:Math.ceil(R_/6)});q.circle(0,0,R_,FGc.a).pt(t[0],t[1],'',FGc.r);return q.svg();})(),`Is the point <b>(${t[0]}, ${t[1]})</b> on <b>x² + y² = ${t[2]**2}</b>? Type <b>1</b> for yes, <b>0</b> for no.`,1,[`${t[0]**2} + ${t[1]**2} = ${t[2]**2}`],'yes (1)',['sv-graph']);}
]));
V('TG',mk([
 ()=>{const f=R(1,5),c=-R(1,5),x=R(3,8);return O((()=>{const q=FG.plane({x0:-1,x1:x+2,y0:-6,y1:f*x+c+3});q.line(f,c,FGc.a).vline(x,'#adb5bd',true);return q.svg();})(),`Complete the table for <b>y = ${f}x − ${-c}</b>: find <b>y</b> when <b>x = ${x}</b>.`,f*x+c,[`${f} × ${x} − ${-c}`],String(f*x+c),['sv-line','sv-graph']);},
 ()=>{const x=R(-3,-1),a=R(1,3);return O(para(X=>X*X+a,-4,4,-1,12,{x}),`Complete the table for <b>y = x² + ${a}</b>: find <b>y</b> when <b>x = −${-x}</b>.`,x*x+a,[`(−${-x})² = ${x*x}`],String(x*x+a),['sv-graph']);},
 ()=>{const x=R(-3,-1);return O(para(X=>X*X-2*X,-4,4,-2,12,{x}),`Complete the table for <b>y = x² − 2x</b>: find <b>y</b> when <b>x = −${-x}</b>.`,x*x-2*x,[`${x*x} − 2 × (−${-x}) = ${x*x} + ${-2*x}`],String(x*x-2*x),['sv-graph']);},
 ()=>{const x=R(2,4);return O(para(X=>X**3-X,-3,x+1,-8,x**3-x+3,{x}),`Complete the table for <b>y = x³ − x</b>: find <b>y</b> when <b>x = ${x}</b>.`,x**3-x,[`${x**3} − ${x}`],String(x**3-x),['sv-graph']);}
]));
V('AF',mk([
 ()=>{const k=R(2,5),a=R(1,4),b=R(1,4);return O(ex(`(${k*a}x + ${k*b}) / ${k}`),`Simplify <b>(${k*a}x + ${k*b}) ÷ ${k}</b> to <b>px + q</b>. Find <b>p + q</b>.`,a+b,[`${a}x + ${b}`],String(a+b),['sv-simul']);},
 ()=>{const x=R(2,9),k=R(2,6);if((x+k)%2)return 0;return O(ex(`(x + ${k}) / 2 = ${(x+k)/2}`),`Solve <b>(x + ${k}) ÷ 2 = ${(x+k)/2}</b>.`,x,['Multiply both sides by 2'],String(x),['sv-form']);},
 ()=>{const x=R(2,6)*6;return O(ex(`x/3 + x/2 = ${x/3+x/2}`),`Solve <b>x/3 + x/2 = ${x/3+x/2}</b>.`,x,[`5x/6 = ${x/3+x/2}`],String(x),['sv-form']);},
 ()=>{const x=R(2,9),k=R(2,5);return O(ex(`${k*x}/x = ${k}`),`Solve <b>${k*x} ÷ x = ${k}</b>.`,x,[`x = ${k*x} ÷ ${k}`],String(x),['sv-form']);},
 ()=>{const x=R(2,8),a=R(2,4);return O(ex(`${a}/(x + 1) = ${a}/${x+1}`),`Solve <b>${a} ÷ (x + 1) = ${a} ÷ ${x+1}</b>.`,x,['The denominators must be equal'],String(x),['sv-form']);},
 ()=>{const x=R(2,9),a=R(2,5);if((a*x+1)%3)return 0;return O(ex(`(${a}x + 1)/3 = ${(a*x+1)/3}`),`Solve <b>(${a}x + 1) ÷ 3 = ${(a*x+1)/3}</b>.`.replace(/(\d+\.\d+)/,m=>m),x,['Multiply by 3'],String(x),['sv-form']);}
]));
V('TF',mk([
 ()=>{const k=R(1,5),x=R(2,6);return O((()=>{const q=FG.plane({x0:0,x1:x+3,y0:0,y1:2*x+k+3});q.pt(x,2*x,'f',FGc.a,'dr').arrow(x,2*x,x,2*x+k-.3,FGc.b,2.5).pt(x,2*x+k,'?',FGc.r);return q.svg();})(),`The graph of <b>y = f(x)</b> passes through <b>(${x}, ${x*2})</b>. The graph is moved up by <b>${k}</b>. What is the new <b>y</b> at <b>x = ${x}</b>?`,2*x+k,[`${2*x} + ${k}`],String(2*x+k),['sv-func','sv-graph']);},
 ()=>{const k=R(1,4),x=R(5,9);return O((()=>{const q=FG.plane({x0:0,x1:x+k+3,y0:0,y1:13});q.pt(x,10,'f',FGc.a,'dl').arrow(x,10,x+k-.3,10,FGc.b,2.5).pt(x+k,10,'?',FGc.r);return q.svg();})(),`<b>y = f(x)</b> passes through <b>(${x}, 10)</b>. The graph of <b>y = f(x − ${k})</b> passes through <b>(a, 10)</b>. Find <b>a</b>.`,x+k,['Shift right by '+k],String(x+k),['sv-func','sv-graph']);},
 ()=>{const k=R(1,4),x=R(5,9);return O((()=>{const q=FG.plane({x0:0,x1:x+3,y0:0,y1:13});q.pt(x,10,'f',FGc.a,'dr').arrow(x,10,x-k+.3,10,FGc.b,2.5).pt(x-k,10,'?',FGc.r);return q.svg();})(),`<b>y = f(x)</b> passes through <b>(${x}, 10)</b>. The graph of <b>y = f(x + ${k})</b> passes through <b>(a, 10)</b>. Find <b>a</b>.`,x-k,['Shift left by '+k],String(x-k),['sv-func','sv-graph']);},
 ()=>{const y=R(2,9);return O((()=>{const q=FG.plane({x0:-1,x1:6,y0:-y-2,y1:y+2});q.pt(3,y,'f',FGc.a).pt(3,-y,'?',FGc.r).seg(3,y,3,-y,'#adb5bd',true);return q.svg();})(),`<b>y = f(x)</b> passes through <b>(3, ${y})</b>. The graph of <b>y = −f(x)</b> passes through <b>(3, b)</b>. Find <b>b</b>.`,-y,['A reflection in the x-axis'],sg(-y),['sv-func','sv-graph']);}
]));
const MIXES={W1:['SA','SW','QF','QM'],W2:['QC','QP','QG','FN','FC','FI'],W3:['LM','RG','QI','SA','QM','FC']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});
const SK=[
 ['Simultaneous equations','SA',[4,4,5,5,5,6,7,5,6]],['Simultaneous equations in context','SW',[5,4,4,4]],
 ['Solving quadratics by factorising','QF',[4,4,4,4,4,5,5,6]],['Quadratic formula and roots','QM',[5,5,6,7,8,7]],
 ['Completing the square','QC',[7,8,8,8,8]],['Forming quadratic equations','QP',[6,6,6,6,7]],['Quadratic graphs','QG',[4,3,5,6,6,3,5]],
 ['Function notation','FN',[3,3,4,4,3,4,5]],['Composite functions','FC',[7,7,7,8,8,7]],['Inverse functions','FI',[7,6,6,8,8]],
 ['Lines: midpoints, lengths, gradients','LM',[4,4,5,5,6,6,7,7]],['Real-life graphs','RG',[3,2,4,4,5,4,7]],['Quadratic inequalities','QI',[7,8,7,8]],
 ['Circle equations','CI',[8,8,7,8]],['Tables for graphs','TG',[3,4,4,4]],['Algebraic fractions','AF',[5,4,6,5,5,6]],['Transforming graphs','TF',[8,8,8,7]],
 ['Simultaneous and quadratic boss mix','W1',null,6],['Graphs and functions boss mix','W2',null,7],['Higher algebra boss mix','W3',null,9]
];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k+': '+ds.length+' vs '+VN[k]);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__sv={QT,POOL,ENT,VN};

REG.push({id:'solving',name:'Equation Engine',emoji:'⚙️',color:'#c2255c',cat:'Algebra',qmeta,
 desc:'GCSE equations, functions and graphs: simultaneous equations, quadratic equations, completing the square, quadratic graphs, function notation, composite and inverse functions, straight lines and real-life graphs. Every question is easy, medium or hard.',
 skills:['simultaneous equations','quadratic equations','quadratic graphs','functions','lines','real-life graphs'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'Read the question, tap the box and use the calculator pad to work it out, then press ✓. Use the − key for negative answers. Wrong? Keep trying: after three tries you get a hint.',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><circle cx="60" cy="40" r="14"/><path d="M60 10v10M60 60v10M30 40h10M80 40h10M39 19l7 7M74 54l7 7M81 19l-7 7M46 54l-7 7"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Equation engine!'});}});
})();
