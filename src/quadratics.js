/* ---------- Quadratic Quest: everything about quadratics ----------
   Expanding, factorising, roots, turning points, completing the square, the formula, graphs, word problems and inequalities.
   One question = one entry (see SK). Answers are numbers typed on the calculator pad. Game id: quadratics. */
(function(){
const TAG={'qd-expand':['expanding brackets','展開括號'],'qd-fact':['factorising quadratics','二次式因式分解'],'qd-solve':['solving by factorising','因式分解解方程'],'qd-roots':['roots','根'],'qd-vertex':['turning points','轉折點'],'qd-square':['completing the square','配方'],'qd-formula':['quadratic formula','二次公式'],'qd-disc':['the discriminant','判別式'],'qd-graph':['quadratic graphs','二次函數圖像'],'qd-word':['quadratic problems','二次應用題'],'qd-ineq':['quadratic inequalities','二次不等式'],'qd-trans':['transforming graphs','圖像變換'],'qd-sym':['symmetry and sum/product of roots','對稱與根的和積'],'qd-func':['function values','函數值']};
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




const QT={},VN={};const att=(r,id,i)=>{const k=typeof TM_QQ!=='undefined'&&typeof tutBtn!=='undefined'&&(TM_QQ[id+'~'+i]||TM_QQ[id]);if(k&&r.vis!=null)r.vis+=tutBtn(k);return r;};const V=(id,arr)=>{VN[id]=arr.length;QT[id]=()=>{const i=R(0,arr.length-1),r=arr[i]();r.v=id+'.'+i;return att(r,id,i);};arr.forEach((g,i)=>{QT[id+'~'+i]=()=>{const r=g();r.v=id+'.'+i;return att(r,id,i);};});};
const mk=arr=>arr.map(g=>()=>int(g));
const FGc=FG.C;const {para}=FG;
const poly=(a,b,c)=>{let t=(a===1?'':a===-1?'−':sg(a))+'x<sup>2</sup>';if(b)t+=(b>0?' + ':' − ')+(Math.abs(b)===1?'':Math.abs(b))+'x';if(c)t+=(c>0?' + ':' − ')+Math.abs(c);return t;};
const br=v=>v===0?'x':`(x ${v<0?'−':'+'} ${Math.abs(v)})`;
const fn=(a,b,c)=>x=>a*x*x+b*x+c;
const Gx=(a,b,c)=>{const vx=-b/(2*a),vy=c-b*b/(4*a),D=b*b-4*a*c;const xs=[0,vx];if(D>=0)xs.push((-b-Math.sqrt(D))/(2*a),(-b+Math.sqrt(D))/(2*a));const ys=[0,c,vy];return [Math.floor(Math.min(...xs))-2,Math.ceil(Math.max(...xs))+2,Math.floor(Math.min(...ys))-2,Math.ceil(Math.max(...ys))+2];};
const G=(a,b,c,o)=>{const w=Gx(a,b,c);return para(fn(a,b,c),w[0],w[1],w[2],w[3],o);};
const nz=(lo,hi)=>{let v=0;while(v===0)v=R(lo,hi);return v;};
const T1=['qd-expand'],T2=['qd-fact'],T3=['qd-solve'],T4=['qd-roots','qd-graph'];

V('EX',mk([
 ()=>{const p=R(1,6),q=R(1,6);return O(ex(`${br(p)}${br(q)}`),`<b>${br(p)}${br(q)} = x<sup>2</sup> + bx + c</b>. Find <b>b</b>.`,p+q,[`Add the numbers: ${p} + ${q}`],String(p+q),['qd-expand']);},
 ()=>{const p=R(2,7),q=R(2,7);return O(ex(`${br(p)}${br(q)}`),`<b>${br(p)}${br(q)} = x<sup>2</sup> + bx + c</b>. Find <b>c</b>.`,p*q,[`Multiply the numbers: ${p} × ${q}`],String(p*q),['qd-expand']);},
 ()=>{const p=nz(-7,7),q=nz(-7,7);return O(ex(`${br(p)}${br(q)}`),`<b>${br(p)}${br(q)} = x<sup>2</sup> + bx + c</b>. Find <b>b</b>.`,p+q,[`${sg(p)} + ${par(q)}`],sg(p+q),['qd-expand']);},
 ()=>{const p=nz(-7,7),q=nz(-7,7);return O(ex(`${br(p)}${br(q)}`),`<b>${br(p)}${br(q)} = x<sup>2</sup> + bx + c</b>. Find <b>c</b>.`,p*q,[`${sg(p)} × ${par(q)}`],sg(p*q),['qd-expand']);},
 ()=>{const p=nz(-8,8);return O(ex(`${br(p)}<sup>2</sup>`),`<b>${br(p)}<sup>2</sup> = x<sup>2</sup> + bx + c</b>. Find <b>b</b>.`,2*p,['Double the number: 2 × '+par(p)],sg(2*p),['qd-expand']);},
 ()=>{const p=R(2,9);return O(ex(`(x − ${p})(x + ${p})`),`<b>(x − ${p})(x + ${p}) = x<sup>2</sup> + c</b>. Find <b>c</b>.`,-p*p,['Difference of two squares: −'+p+'²'],sg(-p*p),['qd-expand']);},
 ()=>{const p=R(1,5),q=R(1,5);return O(ex(`(2x + ${p})(x + ${q})`),`<b>(2x + ${p})(x + ${q}) = 2x<sup>2</sup> + bx + c</b>. Find <b>b</b>.`,2*q+p,[`2x × ${q} + ${p} × x`],String(2*q+p),['qd-expand']);},
 ()=>{const p=R(1,5),q=R(1,5);return O(G(1,-(p+q),p*q,{y0:1}),`The graph of <b>y = ${br(-p)}${br(-q)}</b> crosses the y-axis at <b>(0, c)</b>. Find <b>c</b>.`,p*q,['Put x = 0: (−'+p+') × (−'+q+')'],String(p*q),['qd-expand','qd-graph']);}
]));
V('FC',mk([
 ()=>{const p=R(1,6),q=R(p,8);return O(ex(poly(1,p+q,p*q)),`<b>${poly(1,p+q,p*q)} = (x + a)(x + b)</b> with <b>a ≤ b</b>. Find <b>b</b>.`,q,[`Two numbers that add to ${p+q} and multiply to ${p*q}`],String(q),['qd-fact']);},
 ()=>{const p=R(1,6),q=R(p,8);return O(ex(poly(1,-(p+q),p*q)),`<b>${poly(1,-(p+q),p*q)} = (x − a)(x − b)</b> with <b>a ≤ b</b>. Find <b>a</b>.`,p,[`Numbers that add to ${p+q} and multiply to ${p*q}`],String(p),['qd-fact']);},
 ()=>{const p=R(1,8),q=R(p+1,10);return O(ex(poly(1,q-p,-p*q)),`<b>${poly(1,q-p,-p*q)} = (x + a)(x − b)</b>. Find <b>b</b>.`,q,[`The numbers multiply to −${p*q} and add to ${q-p}`,`They are ${p} and −${q}`],String(q),['qd-fact']);},
 ()=>{const k=R(2,12);return O(ex(poly(1,0,-k*k)),`<b>${poly(1,0,-k*k)} = (x − k)(x + k)</b>. Find <b>k</b>.`,k,['Difference of two squares'],String(k),['qd-fact']);},
 ()=>{const k=R(2,8),a=R(2,6);return O(ex(`${a*a}x<sup>2</sup> − ${k*k}`),`<b>${a*a}x<sup>2</sup> − ${k*k} = (${a}x − k)(${a}x + k)</b>. Find <b>k</b>.`,k,['Difference of two squares'],String(k),['qd-fact']);},
 ()=>{const p=R(1,4),q=R(1,5);return O(ex(poly(2,2*q+p,p*q)),`<b>${poly(2,2*q+p,p*q)} = (2x + a)(x + b)</b>. Find <b>a</b> + <b>b</b>.`,p+q,[`(2x + ${p})(x + ${q}) = 2x² + ${2*q+p}x + ${p*q}`],String(p+q),['qd-fact']);},
 ()=>{const a=R(2,7),k=R(1,6);return O(ex(`${a}x<sup>2</sup> + ${a*k}x`),`<b>${a}x<sup>2</sup> + ${a*k}x = ${a}x(x + k)</b>. Find <b>k</b>.`,k,['Take out the common factor '+a+'x'],String(k),['qd-fact']);}
]));
V('SV',mk([
 ()=>{const p=R(1,6),q=R(p+1,9);return O(ex(`${poly(1,-(p+q),p*q)} = 0`),`Solve <b>${poly(1,-(p+q),p*q)} = 0</b>. What is the <b>larger</b> solution?`,q,[`(x − ${p})(x − ${q}) = 0`],String(q),['qd-solve']);},
 ()=>{const p=R(1,6),q=R(p+1,9);return O(ex(`${poly(1,p+q,p*q)} = 0`),`Solve <b>${poly(1,p+q,p*q)} = 0</b>. What is the <b>smaller</b> solution?`,-q,[`(x + ${p})(x + ${q}) = 0`,`x = −${p} or −${q}`],sg(-q),['qd-solve']);},
 ()=>{const p=R(2,9);return O(ex(`x<sup>2</sup> = ${p}x`),`Solve <b>x<sup>2</sup> = ${p}x</b>. What is the <b>non-zero</b> solution?`,p,[`x² − ${p}x = 0`,`x(x − ${p}) = 0`],String(p),['qd-solve']);},
 ()=>{const k=R(2,12);return O(ex(`x<sup>2</sup> − ${k*k} = 0`),`Solve <b>x<sup>2</sup> − ${k*k} = 0</b>. What is the <b>positive</b> solution?`,k,[`x² = ${k*k}`],String(k),['qd-solve']);},
 ()=>{const p=nz(-6,6),q=nz(-6,6);if(p===q)return 0;const L=Math.max(p,q);return O(ex(`${poly(1,-(p+q),p*q)} = 0`),`Solve <b>${poly(1,-(p+q),p*q)} = 0</b>. What is the <b>larger</b> solution?`,L,[`(x − ${par(p)})(x − ${par(q)}) = 0`],sg(L),['qd-solve']);},
 ()=>{const p=nz(-6,6),q=nz(-6,6);if(p===q)return 0;return O(ex(`${poly(1,-(p+q),p*q)} = 0`),`The solutions of <b>${poly(1,-(p+q),p*q)} = 0</b> are added together. What is their <b>sum</b>?`,p+q,['Solve, then add: '+sg(p)+' + '+par(q)],sg(p+q),['qd-solve','qd-sym']);},
 ()=>{const p=R(1,6),q=R(p+1,9);return O(ex(`x<sup>2</sup> + ${p*q} = ${p+q}x`),`Solve <b>x<sup>2</sup> + ${p*q} = ${p+q}x</b>. What is the <b>larger</b> solution?`,q,['Rearrange to '+poly(1,-(p+q),p*q)+' = 0'],String(q),['qd-solve']);},
 ()=>{const r1=R(1,5),r2=R(r1+1,6),a=R(2,3);return O(ex(`${poly(a,-a*(r1+r2),a*r1*r2)} = 0`),`Solve <b>${poly(a,-a*(r1+r2),a*r1*r2)} = 0</b>. What is the <b>larger</b> solution?`,r2,[`Divide by ${a}: ${poly(1,-(r1+r2),r1*r2)} = 0`],String(r2),['qd-solve']);},
 ()=>{const r=R(1,5),s=R(1,5);return O(ex(`(2x − ${2*r})(x + ${s}) = 0`),`Solve <b>(2x − ${2*r})(x + ${s}) = 0</b>. What is the <b>positive</b> solution?`,r,[`2x − ${2*r} = 0`],String(r),['qd-solve']);}
]));
V('RT',mk([
 ()=>{const p=R(-4,0),q=R(p+2,6);return O(G(1,-(p+q),p*q,{roots:[p,q]}),`The graph of <b>y = ${poly(1,-(p+q),p*q)}</b> crosses the x-axis at two points. What is the <b>larger</b> x-value?`,q,['Roots are where y = 0'],sg(q),['qd-roots','qd-graph']);},
 ()=>{const k=pick([1,0,-1]);const c=k===1?3:k===0?0:-3;const nr=k===1?0:k===0?1:2;return O(G(1,0,c,nr===1?{roots:[0]}:nr===2?{roots:[-Math.sqrt(3),Math.sqrt(3)]}:{}),`How many times does the graph of <b>y = ${poly(1,0,c)}</b> cross or touch the <b>x-axis</b>?`,nr,[nr===0?'The lowest point is above the x-axis':nr===1?'The lowest point is on the x-axis':'The lowest point is below the x-axis'],String(nr),['qd-roots','qd-graph']);},
 ()=>{const p=R(-5,-1),q=R(2,6);return O(G(1,-(p+q),p*q,{roots:[p,q]}),`The graph of <b>y = ${poly(1,-(p+q),p*q)}</b> crosses the x-axis at two points. How far apart are they?`,q-p,[`Roots ${p} and ${q}`,`${q} − ${par(p)}`],String(q-p),['qd-roots','qd-graph']);},
 ()=>{const p=R(-6,-1),q=R(1,6);return O(G(1,-(p+q),p*q,{roots:[p,q]}),`A quadratic graph crosses the x-axis at <b>${sg(p)}</b> and <b>${q}</b>. What is the <b>x-coordinate of its turning point</b>?`,(p+q)/2,['The turning point is halfway between the roots','('+sg(p)+' + '+q+') ÷ 2'],String((p+q)/2),['qd-roots','qd-vertex']);},
 ()=>{const p=R(1,5),q=R(1,5);return O(G(1,-(p+q),p*q,{roots:[p,q],y0:1}),`<b>y = (x − ${p})(x − ${q})</b> has roots at ${p} and ${q}. Where does it cross the <b>y-axis</b>? Give the y-value.`,p*q,['Put x = 0'],String(p*q),['qd-roots','qd-graph']);},
 ()=>{const p=R(1,4),q=R(p+1,5),a=R(2,3);return O(G(a,-a*(p+q),a*p*q,{roots:[p,q],y0:1}),`The graph of <b>y = a(x − ${p})(x − ${q})</b> crosses the y-axis at <b>(0, ${a*p*q})</b>. Find <b>a</b>.`,a,[`Put x = 0: a × ${p} × ${q} = ${a*p*q}`],String(a),['qd-roots','qd-graph']);},
 ()=>{const p=R(-6,-1),q=R(1,6);return O(G(1,-(p+q),p*q,{roots:[p,q]}),`A quadratic graph crosses the x-axis at <b>${sg(p)}</b> and <b>${q}</b>. What is the equation of its <b>line of symmetry</b>, <b>x = ?</b>`,(p+q)/2,['Halfway between the roots'],String((p+q)/2),['qd-roots','qd-sym']);},
 ()=>{const p=R(-5,5),h=R(1,6);return O(G(1,-2*p,p*p,{roots:[p]}),`The graph of <b>y = ${poly(1,-2*p,p*p)}</b> touches the x-axis once. At what <b>x</b> does it touch?`,p,[`${poly(1,-2*p,p*p)} = (x − ${par(p)})²`],sg(p),['qd-roots','qd-graph']);}
]));
V('TP',mk([
 ()=>{const p=R(-5,5),q=R(-6,6);return O(G(1,-2*p,p*p+q),`The graph of <b>y = (x ${p<0?'+':'−'} ${Math.abs(p)})<sup>2</sup> ${q<0?'−':'+'} ${Math.abs(q)}</b> has a turning point. What is its <b>x-coordinate</b>?`,p,['The bracket is 0 when x = '+sg(p)],sg(p),['qd-vertex']);},
 ()=>{const p=R(-5,5),q=nz(-6,6);return O(G(1,-2*p,p*p+q),`The graph of <b>y = (x ${p<0?'+':'−'} ${Math.abs(p)})<sup>2</sup> ${q<0?'−':'+'} ${Math.abs(q)}</b> has a turning point. What is its <b>y-coordinate</b>?`,q,['The square is smallest (0), so y = '+sg(q)],sg(q),['qd-vertex']);},
 ()=>{const p=R(1,6),c=R(1,12);return O(G(1,-2*p,c),`What is the <b>minimum value</b> of <b>${poly(1,-2*p,c)}</b>? (Hint: it equals (x − ${p})² + ${c-p*p}.)`,c-p*p,[`(x − ${p})² + ${c-p*p}`,`The square is at least 0`],sg(c-p*p),['qd-vertex','qd-square']);},
 ()=>{const p=R(-4,4),q=R(1,9);return O(G(-1,2*p,q-p*p),`The graph of <b>y = −(x ${p<0?'+':'−'} ${Math.abs(p)})<sup>2</sup> + ${q}</b> has a <b>maximum</b>. What is the maximum <b>y</b>?`,q,['−(…)² is at most 0'],String(q),['qd-vertex']);},
 ()=>{const m=R(1,5);const b=2*m;return O(G(-1,b,0),`Find the <b>maximum value</b> of <b>y = ${b}x − x<sup>2</sup></b>.`,m*m,[`Turning point at x = ${m} (halfway between 0 and ${b})`,`y = ${b} × ${m} − ${m}²`],String(m*m),['qd-vertex']);},
 ()=>{const m=R(1,6),c=R(-5,5);return O(G(1,2*m,c),`Find the <b>x-coordinate of the turning point</b> of <b>y = ${poly(1,2*m,c)}</b>.`,-m,['x = −b ÷ (2a) = −'+2*m+' ÷ 2'],sg(-m),['qd-vertex']);},
 ()=>{const a=R(2,3),m=R(1,4);return O(G(a,-4*a*m,R(0,3)),`Find the <b>x-coordinate of the turning point</b> of <b>y = ${a}x<sup>2</sup> − ${4*a*m}x + 3</b>.`,2*m,[`x = ${4*a*m} ÷ (2 × ${a})`],String(2*m),['qd-vertex']);},
 ()=>{const up=R(0,1),a=up?R(1,3):-R(1,3),b=R(-3,3),c=R(-3,3);return O(G(a,b,c),`The graph of <b>y = ${poly(a,b,c)}</b> has a turning point. Is it a <b>minimum</b> (type 1) or a <b>maximum</b> (type 0)?`,a>0?1:0,[a>0?'The x² term is positive: a U shape, so a minimum':'The x² term is negative: an upside-down U, so a maximum'],a>0?'minimum (1)':'maximum (0)',['qd-vertex']);}
]));
V('CS',mk([
 ()=>{const p=R(1,6),q=R(-6,6);return O(ex(`${poly(1,2*p,p*p+q)} = (x + a)<sup>2</sup> + b`),`<b>${poly(1,2*p,p*p+q)} = (x + a)<sup>2</sup> + b</b>. Find <b>a</b>.`,p,['Halve the coefficient of x: '+2*p+' ÷ 2'],String(p),['qd-square']);},
 ()=>{const p=R(1,6),q=nz(-9,9);return O(ex(`${poly(1,2*p,p*p+q)} = (x + a)<sup>2</sup> + b`),`<b>${poly(1,2*p,p*p+q)} = (x + a)<sup>2</sup> + b</b>. Find <b>b</b>.`,q,[`a = ${p}`,`b = ${p*p+q} − ${p*p}`],sg(q),['qd-square']);},
 ()=>{const p=R(1,6),c=R(0,5);return O(ex(`${poly(1,-2*p,c)} = (x − a)<sup>2</sup> + b`),`<b>${poly(1,-2*p,c)} = (x − a)<sup>2</sup> + b</b>. Find <b>b</b>.`,c-p*p,[`a = ${p}`,`b = ${c} − ${p*p}`],sg(c-p*p),['qd-square']);},
 ()=>{const p=R(1,6),k=R(2,5);return O(ex(`(x − ${p})<sup>2</sup> = ${k*k}`),`Solve <b>(x − ${p})<sup>2</sup> = ${k*k}</b>. What is the <b>larger</b> solution?`,p+k,[`x − ${p} = ±${k}`],String(p+k),['qd-square','qd-solve']);},
 ()=>{const p=R(1,6),k=R(2,5);return O(ex(`(x + ${p})<sup>2</sup> = ${k*k}`),`Solve <b>(x + ${p})<sup>2</sup> = ${k*k}</b>. What is the <b>smaller</b> solution?`,-p-k,[`x + ${p} = ±${k}`],sg(-p-k),['qd-square','qd-solve']);},
 ()=>{const p=R(1,5),k=R(1,5);return O(ex(`${poly(1,2*p,p*p-k*k)} = 0`),`Solve <b>${poly(1,2*p,p*p-k*k)} = 0</b> by completing the square. What is the <b>larger</b> solution?`,k-p,[`(x + ${p})² − ${k*k} = 0`,`x + ${p} = ±${k}`],sg(k-p),['qd-square','qd-solve']);}
]));
V('QF',mk([
 ()=>{const a=R(1,3),b=R(-6,6),c=R(-5,5);return O(ex(poly(a,b,c)+' = 0'),`Find the <b>discriminant b² − 4ac</b> of <b>${poly(a,b,c)} = 0</b>.`,b*b-4*a*c,[`${b}² − 4 × ${a} × ${par(c)}`],sg(b*b-4*a*c),['qd-formula','qd-disc']);},
 ()=>{const a=R(1,3),b=R(-6,6),c=R(-5,5);const D=b*b-4*a*c;const n=D>0?2:D===0?1:0;return O(ex(poly(a,b,c)+' = 0'),`How many <b>real solutions</b> does <b>${poly(a,b,c)} = 0</b> have? (Use b² − 4ac: it is ${D}.)`,n,[`Discriminant ${D}`,D>0?'Positive: two solutions':D===0?'Zero: one solution':'Negative: none'],String(n),['qd-disc']);},
 ()=>{const r1=nz(-5,5),r2=nz(-5,5);if(r1>=r2)return 0;const b=-(r1+r2),c=r1*r2;return O(ex(poly(1,b,c)+' = 0'),`Use the formula to solve <b>${poly(1,b,c)} = 0</b>. What is the <b>larger</b> solution?`,r2,[`b² − 4ac = ${b*b-4*c}`,`x = (${sg(-b)} ± ${Math.abs(r2-r1)}) ÷ 2`],sg(r2),['qd-formula']);},
 ()=>{const r1=R(-4,3),r2=R(r1+1,5),a=R(2,3);const b=-a*(r1+r2),c=a*r1*r2;return O(ex(poly(a,b,c)+' = 0'),`Use the formula to solve <b>${poly(a,b,c)} = 0</b>. What is the <b>larger</b> solution?`,r2,[`b² − 4ac = ${b*b-4*a*c}`,`√${b*b-4*a*c} = ${a*(r2-r1)}`,`x = (${sg(-b)} + ${a*(r2-r1)}) ÷ ${2*a}`],sg(r2),['qd-formula']);},
 ()=>{const h=R(1,6);return O(ex(`x<sup>2</sup> + ${2*h}x + k = 0`),`<b>x<sup>2</sup> + ${2*h}x + k = 0</b> has exactly <b>one</b> solution. Find <b>k</b>.`,h*h,['b² − 4ac = 0',`${4*h*h} − 4k = 0`],String(h*h),['qd-disc']);},
 ()=>{const a=R(2,4),r1=nz(-5,5),r2=nz(-5,5);return O(ex(poly(a,-a*(r1+r2),a*r1*r2)+' = 0'),`The solutions of <b>${poly(a,-a*(r1+r2),a*r1*r2)} = 0</b> add up to? (Sum of roots = −b ÷ a.)`,r1+r2,[`−(${sg(-a*(r1+r2))}) ÷ ${a}`],sg(r1+r2),['qd-sym']);},
 ()=>{const a=R(2,4),r1=nz(-5,5),r2=nz(-5,5);return O(ex(poly(a,-a*(r1+r2),a*r1*r2)+' = 0'),`The solutions of <b>${poly(a,-a*(r1+r2),a*r1*r2)} = 0</b> are multiplied together. What is the <b>product</b>? (Product = c ÷ a.)`,r1*r2,[`${sg(a*r1*r2)} ÷ ${a}`],sg(r1*r2),['qd-sym']);},
 ()=>{const k=R(1,5),m=R(1,6);const D=k*k+4*m*0;const a=1,b=-2*k,c=k*k-m*m;return O(ex(poly(a,b,c)+' = 0'),`For <b>${poly(a,b,c)} = 0</b> the discriminant is a perfect square. Find <b>√(b² − 4ac)</b>.`,2*m,[`b² − 4ac = ${b*b-4*c}`],String(2*m),['qd-formula','qd-disc']);}
]));
V('GR',mk([
 ()=>{const a=1,b=R(-2,2),c=R(-4,2),x=R(2,3);return O(G(1,b,c,{x}),`Work out <b>y</b> when <b>x = ${x}</b> on the graph of <b>y = ${poly(1,b,c)}</b>.`,x*x+b*x+c,[`${x}² + ${par(b)} × ${x} + ${par(c)}`],sg(x*x+b*x+c),['qd-graph']);},
 ()=>{const a=R(1,3),b=R(-4,4),c=nz(-6,6);return O(G(a,b,c,{y0:1}),`Where does the graph of <b>y = ${poly(a,b,c)}</b> cross the <b>y-axis</b>? Give the y-value.`,c,['Put x = 0'],sg(c),['qd-graph']);},
 ()=>{const k=R(1,6),c=R(0,4);return O(G(1,0,c,{}),`How many solutions does <b>x<sup>2</sup> + ${c} = ${c+k}</b> have? (Think of the graph of y = x<sup>2</sup> + ${c} and the line y = ${c+k}.)`,2,['The line cuts the U shape twice'],'2',['qd-graph']);},
 ()=>{const c=R(1,4),k=R(2,5);const L=(()=>{const w=Gx(1,0,c);const q=FG.plane({x0:-k-1,x1:k+1,y0:-1,y1:k*k+c+2});q.curve(x=>x*x+c).hline(k*k+c,FGc.b,true);return q.svg();})();return O(L,`The graph of <b>y = x<sup>2</sup> + ${c}</b> meets the line <b>y = ${k*k+c}</b>. What is the <b>positive</b> x-value?`,k,[`x² + ${c} = ${k*k+c}`,`x² = ${k*k}`],String(k),['qd-graph','qd-solve']);},
 ()=>{const p=R(1,5);return O(G(1,2*p,p*p),`The graph of <b>y = (x + ${p})<sup>2</sup></b> is the graph of <b>y = x<sup>2</sup></b> moved sideways. What is the <b>x-coordinate of its turning point</b>?`,-p,['The bracket is 0 when x = −'+p],sg(-p),['qd-trans','qd-vertex']);},
 ()=>{const k=R(1,6);return O(G(1,0,-k),`The graph of <b>y = x<sup>2</sup> − ${k}</b> is <b>y = x<sup>2</sup></b> moved down. What is its <b>minimum y-value</b>?`,-k,['The lowest point moves from 0 to −'+k],sg(-k),['qd-trans','qd-vertex']);},
 ()=>{const a=R(1,4),b=R(-3,3);return O(G(1,0,0),`The point <b>(${a}, ${a*a})</b> is on <b>y = x<sup>2</sup></b>. The graph is reflected in the x-axis to make <b>y = −x<sup>2</sup></b>. What is the <b>y-coordinate</b> of the image of the point?`,-a*a,['Reflection in the x-axis changes the sign of y'],sg(-a*a),['qd-trans']);}
]));
V('WP',mk([
 ()=>{const x=R(2,8),k=R(1,5);return O(FG.free(240,130).poly([[30,30],[200,30],[200,100],[30,100]]).text(115,12,`x + ${k}`,FGc.k,'middle',14).text(214,66,'x',FGc.k,'start',14).text(115,66,'area '+x*(x+k),FGc.b,'middle',14).svg(),`A rectangle has width <b>x cm</b> and length <b>(x + ${k}) cm</b>. Its area is <b>${x*(x+k)} cm²</b>. Find <b>x</b>.`,x,[`x(x + ${k}) = ${x*(x+k)}`,`${poly(1,k,-x*(x+k))} = 0`],String(x),['qd-word','qd-solve']);},
 ()=>{const n=R(2,9);return O(big('🔢'),`Two consecutive positive integers multiply to <b>${n*(n+1)}</b>. What is the <b>smaller</b> integer?`,n,[`n(n + 1) = ${n*(n+1)}`,`${n} × ${n+1}`],String(n),['qd-word','qd-solve']);},
 ()=>{const m=R(1,4);const b=10*m;return O(G(-5,b,0,{roots:[0,b/5]}),`A ball's height is <b>h = ${b}t − 5t<sup>2</sup></b> metres after <b>t</b> seconds. After how many seconds does it land (h = 0 again)?`,b/5,[`t(${b} − 5t) = 0`,`t = ${b/5}`],String(b/5),['qd-word','qd-solve']);},
 ()=>{const m=R(1,4);const b=10*m;return O(G(-5,b,0,{roots:[0,b/5]}),`A ball's height is <b>h = ${b}t − 5t<sup>2</sup></b> metres. What is its <b>maximum height</b> (m)?`,5*m*m,[`Turning point at t = ${m} (halfway between 0 and ${2*m})`,`h = ${b} × ${m} − 5 × ${m*m}`],String(5*m*m),['qd-word','qd-vertex']);},
 ()=>{const k=R(3,9);return O(FG.free(240,130).poly([[30,30],[200,30],[200,100],[30,100]]).text(115,12,'x',FGc.k,'middle',14).text(214,66,`${k*2-0} − x`.replace(/^\d+ − x$/,`${k} − x`),FGc.k,'start',14).svg(),`A farmer has <b>${2*k} m</b> of fence for a rectangle with sides <b>x</b> and <b>${k} − x</b>. The area is <b>x(${k} − x)</b>. What is the <b>greatest area</b>? (Try x = ${k}/2.)`,k*k/4,[`Maximum at x = ${k/2}`,`${k/2} × ${k/2}`],String(k*k/4),['qd-word','qd-vertex']);},
 ()=>{const n=R(3,9);return O(big('🔢'),`A number squared plus the number itself equals <b>${n*n+n}</b>. Find the <b>positive</b> number.`,n,[`n² + n = ${n*n+n}`],String(n),['qd-word','qd-solve']);},
 ()=>{const x=R(2,7);return O(FG.free(240,150).poly([[30,30],[120,30],[120,120],[30,120]],'#d3f9d8','#2f9e44').poly([[120,30],[200,30],[200,120],[120,120]]).text(75,12,'x',FGc.k,'middle',14).text(160,12,'3',FGc.k,'middle',14).svg(),`A square of side <b>x</b> is joined to a rectangle <b>3</b> wide and <b>x</b> tall. The total area is <b>${x*x+3*x}</b>. Find <b>x</b>.`,x,[`x² + 3x = ${x*x+3*x}`],String(x),['qd-word','qd-solve']);}
]));
V('IQ',mk([
 ()=>{const p=R(1,4),q=R(p+3,p+7);let c=0;for(let x=p+1;x<q;x++)c++;return O(G(1,-(p+q),p*q,{roots:[p,q]}),`<b>x</b> is an integer and <b>${poly(1,-(p+q),p*q)} &lt; 0</b>. How many values can x take?`,c,['The graph is below the x-axis between the roots '+p+' and '+q],String(c),['qd-ineq','qd-graph']);},
 ()=>{const k=R(2,6);return O(G(1,0,-k*k,{roots:[-k,k]}),`<b>x</b> is an integer and <b>x<sup>2</sup> &lt; ${k*k}</b>. How many values can x take?`,2*k-1,[`−${k} < x < ${k}`],String(2*k-1),['qd-ineq']);},
 ()=>{const p=R(1,3),q=R(p+3,p+6);let s=0;for(let x=p+1;x<q;x++)s+=x;return O(G(1,-(p+q),p*q,{roots:[p,q]}),`<b>x</b> is an integer and <b>${poly(1,-(p+q),p*q)} &lt; 0</b>. Find the <b>sum</b> of the possible values.`,s,[`${p} < x < ${q}`],String(s),['qd-ineq']);},
 ()=>{const p=R(1,3),q=R(p+2,p+4);let c=0;for(let x=0;x<=8;x++)if((x-p)*(x-q)>0)c++;return O(G(1,-(p+q),p*q,{roots:[p,q]}),`<b>x</b> is a whole number from 0 to 8 and <b>${poly(1,-(p+q),p*q)} &gt; 0</b>. How many values can x take?`,c,['The graph is above the x-axis outside the roots'],String(c),['qd-ineq','qd-graph']);}
]));
V('DS',mk([
 ()=>{const b=2*R(1,5);return O(ex(`x<sup>2</sup> + ${b}x + k = 0`),`<b>x<sup>2</sup> + ${b}x + k = 0</b> has <b>no real solutions</b>. What is the <b>smallest whole number</b> k can be?`,b*b/4+1,[`b² − 4ac < 0`,`${b*b} − 4k < 0, so k > ${b*b/4}`],String(b*b/4+1),['qd-disc']);},
 ()=>{const b=2*R(1,5);return O(ex(`x<sup>2</sup> + ${b}x + k = 0`),`<b>x<sup>2</sup> + ${b}x + k = 0</b> has <b>two real solutions</b>. What is the <b>largest whole number</b> k can be?`,b*b/4-1,[`${b*b} − 4k > 0, so k < ${b*b/4}`],String(b*b/4-1),['qd-disc']);},
 ()=>{const a=R(1,3),c=R(1,3),b=R(1,7);const D=b*b-4*a*c;return O(ex(poly(a,b,c)+' = 0'),`<b>${poly(a,b,c)} = 0</b>. Type <b>2</b> if it has two real solutions, <b>1</b> if one, <b>0</b> if none.`,D>0?2:D===0?1:0,[`b² − 4ac = ${D}`],D>0?'2':D===0?'1':'0',['qd-disc']);},
 ()=>{const h=R(1,5);return O(ex(`x<sup>2</sup> + ${2*h}x + ${h*h}`),`Find the discriminant of <b>x<sup>2</sup> + ${2*h}x + ${h*h} = 0</b>. `,0,[`${4*h*h} − 4 × ${h*h}`],'0',['qd-disc']);}
]));
V('TR',mk([
 ()=>{const p=R(-5,5),q=R(-5,5);if(!p&&!q)return 0;return O(G(1,-2*p,p*p+q),`<b>y = x<sup>2</sup></b> is translated by <b>(${sg(p)}, ${sg(q)})</b> (right, up). What is the <b>x-coordinate</b> of the new turning point?`,p,['Moving right by '+sg(p)],sg(p),['qd-trans','qd-vertex']);},
 ()=>{const p=R(-5,5),q=nz(-5,5);return O(G(1,-2*p,p*p+q),`<b>y = x<sup>2</sup></b> is translated by <b>(${sg(p)}, ${sg(q)})</b> (right, up). What is the <b>y-coordinate</b> of the new turning point?`,q,['Moving up by '+sg(q)],sg(q),['qd-trans','qd-vertex']);},
 ()=>{const k=R(1,5),x=R(2,4);return O(G(1,0,k),`<b>y = f(x)</b> is <b>x<sup>2</sup></b>. The graph of <b>y = f(x) + ${k}</b> is drawn. What is <b>y</b> when <b>x = ${x}</b>?`,x*x+k,[`${x}² + ${k}`],String(x*x+k),['qd-trans','qd-func']);},
 ()=>{const p=R(1,4),x=R(1,4);return O(G(1,2*p,p*p),`<b>f(x) = x<sup>2</sup></b>. Find the <b>y-value</b> of <b>y = f(x + ${p})</b> when <b>x = ${x}</b>.`,(x+p)**2,[`(${x} + ${p})²`],String((x+p)**2),['qd-trans','qd-func']);},
 ()=>{const a=R(2,4),x=R(1,4);return O(G(a,0,0),`<b>f(x) = x<sup>2</sup></b>. The graph of <b>y = ${a}f(x)</b> is a vertical stretch. Find <b>y</b> when <b>x = ${x}</b>.`,a*x*x,[`${a} × ${x}²`],String(a*x*x),['qd-trans','qd-func']);}
]));
V('LN',mk([
 ()=>{const p=R(1,4),q=R(p+1,6);return O((()=>{const f=FG.plane({x0:-1,x1:q+2,y0:-2,y1:q*q+2});f.curve(x=>x*x).line(p+q,-p*q,FGc.b);return f.svg();})(),`The line <b>y = ${p+q}x − ${p*q}</b> meets the curve <b>y = x<sup>2</sup></b>. What is the <b>larger</b> x-coordinate?`,q,[`x² = ${p+q}x − ${p*q}`,`${poly(1,-(p+q),p*q)} = 0`],String(q),['qd-solve','qd-graph']);},
 ()=>{const k=R(2,6);return O((()=>{const f=FG.plane({x0:-k-1,x1:k+1,y0:-1,y1:k*k+2});f.curve(x=>x*x).hline(k*k,FGc.b);return f.svg();})(),`The line <b>y = ${k*k}</b> meets <b>y = x<sup>2</sup></b> at two points. How far apart are they?`,2*k,[`x = ±${k}`],String(2*k),['qd-graph']);},
 ()=>{const r=R(2,5);return O((()=>{const f=FG.plane({x0:-1,x1:2*r+1,y0:-2,y1:r*r+2});f.curve(x=>x*x).line(2*r,-r*r,FGc.b);return f.svg();})(),`The line <b>y = ${2*r}x − ${r*r}</b> just touches <b>y = x<sup>2</sup></b>. At what <b>x</b>?`,r,[`${poly(1,-2*r,r*r)} = 0`,`(x − ${r})² = 0`],String(r),['qd-graph','qd-solve']);},
 ()=>{const p=R(1,4),q=R(p+1,6);return O((()=>{const f=FG.plane({x0:-1,x1:q+2,y0:-2,y1:q*q+2});f.curve(x=>x*x).line(p+q,-p*q,FGc.b);return f.svg();})(),`The line <b>y = ${p+q}x − ${p*q}</b> meets <b>y = x<sup>2</sup></b> at two points. Find the <b>sum</b> of their x-coordinates.`,p+q,[`The solutions are ${p} and ${q}`],String(p+q),['qd-graph','qd-sym']);}
]));
V('FM',mk([
 ()=>{const a=R(1,3),b=R(-4,4),c=R(-5,5),x=R(2,4);return O(ex(`f(x) = ${poly(a,b,c)}`),`<b>f(x) = ${poly(a,b,c)}</b>. Find <b>f(${x})</b>.`,a*x*x+b*x+c,[`${a} × ${x*x} + ${par(b)} × ${x} + ${par(c)}`],sg(a*x*x+b*x+c),['qd-func']);},
 ()=>{const a=R(1,3),b=R(-4,4),c=R(-5,5),x=R(1,4);return O(ex(`f(x) = ${poly(a,b,c)}`),`<b>f(x) = ${poly(a,b,c)}</b>. Find <b>f(−${x})</b>.`,a*x*x-b*x+c,[`${a} × ${x*x} + ${par(b)} × (−${x}) + ${par(c)}`],sg(a*x*x-b*x+c),['qd-func']);},
 ()=>{const x=R(2,6),c=R(1,9);return O(ex(`f(x) = x<sup>2</sup> + ${c}`),`<b>f(x) = x<sup>2</sup> + ${c}</b>. Find the <b>positive</b> x for which <b>f(x) = ${x*x+c}</b>.`,x,[`x² = ${x*x}`],String(x),['qd-func','qd-solve']);},
 ()=>{const p=R(1,5),q=R(p+1,7);return O(ex(`f(x) = ${poly(1,-(p+q),p*q)}`),`<b>f(x) = ${poly(1,-(p+q),p*q)}</b>. Find the <b>larger</b> x for which <b>f(x) = 0</b>.`,q,[`(x − ${p})(x − ${q}) = 0`],String(q),['qd-func','qd-solve']);},
 ()=>{const x=R(1,4),y=R(1,4);return O(ex(`f(x) = 2x<sup>2</sup> − 1`),`<b>f(x) = 2x<sup>2</sup> − 1</b>. Find <b>f(${x}) + f(${y})</b>.`,2*x*x-1+2*y*y-1,[`f(${x}) = ${2*x*x-1}`,`f(${y}) = ${2*y*y-1}`],String(2*x*x+2*y*y-2),['qd-func']);}
]));
V('EP',mk([
 ()=>{const p=R(1,6),q=R(1,6);return O(ex(`roots ${p} and ${q}`),`A quadratic <b>x<sup>2</sup> + bx + c = 0</b> has solutions <b>${p}</b> and <b>${q}</b>. Find <b>b</b>.`,-(p+q),[`(x − ${p})(x − ${q}) = x² − ${p+q}x + ${p*q}`],sg(-(p+q)),['qd-sym','qd-expand']);},
 ()=>{const p=R(1,6),q=R(1,6);return O(ex(`roots ${p} and ${q}`),`A quadratic <b>x<sup>2</sup> + bx + c = 0</b> has solutions <b>${p}</b> and <b>${q}</b>. Find <b>c</b>.`,p*q,[`${p} × ${q}`],String(p*q),['qd-sym','qd-expand']);},
 ()=>{const p=nz(-6,6),q=nz(-6,6);return O(ex(`roots ${sg(p)} and ${sg(q)}`),`A quadratic <b>x<sup>2</sup> + bx + c = 0</b> has solutions <b>${sg(p)}</b> and <b>${sg(q)}</b>. Find <b>b</b>.`,-(p+q),[`b = −(sum of roots)`],sg(-(p+q)),['qd-sym','qd-expand']);},
 ()=>{const p=nz(-6,6),q=nz(-6,6);return O(ex(`roots ${sg(p)} and ${sg(q)}`),`A quadratic <b>x<sup>2</sup> + bx + c = 0</b> has solutions <b>${sg(p)}</b> and <b>${sg(q)}</b>. Find <b>c</b>.`,p*q,[`c = product of roots`],sg(p*q),['qd-sym','qd-expand']);}
]));
V('SQ',mk([
 ()=>{const k=R(2,12);return O(ex(`x<sup>2</sup> = ${k*k}`),`Solve <b>x<sup>2</sup> = ${k*k}</b>. Give the <b>negative</b> solution.`,-k,['Square root, positive or negative'],sg(-k),['qd-solve']);},
 ()=>{const a=R(2,4),k=R(2,6);return O(ex(`${a}x<sup>2</sup> = ${a*k*k}`),`Solve <b>${a}x<sup>2</sup> = ${a*k*k}</b>. Give the <b>positive</b> solution.`,k,[`x² = ${k*k}`],String(k),['qd-solve']);},
 ()=>{const c=R(1,9),k=R(2,6);return O(ex(`x<sup>2</sup> + ${c} = ${k*k+c}`),`Solve <b>x<sup>2</sup> + ${c} = ${k*k+c}</b>. Give the <b>positive</b> solution.`,k,[`x² = ${k*k}`],String(k),['qd-solve']);},
 ()=>{const p=R(1,6),k=R(2,5);return O(ex(`(x + ${p})<sup>2</sup> = ${k*k}`),`Solve <b>(x + ${p})<sup>2</sup> = ${k*k}</b>. Give the <b>larger</b> solution.`,k-p,[`x + ${p} = ±${k}`],sg(k-p),['qd-solve']);}
]));
const MIXES={Q1:['EX','FC','SV','EP','SQ'],Q2:['RT','TP','GR','FM','TR'],Q3:['CS','QF','WP','IQ','DS','LN']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});
const SK=[
 ['Expanding brackets','EX',[1,1,2,2,3,3,4,3]],['Factorising quadratics','FC',[2,2,3,3,4,5,3]],['Solving by factorising','SV',[2,3,2,2,4,4,3,5,4]],
 ['Equations from roots','EP',[2,2,3,3]],['Square roots and simple quadratics','SQ',[2,3,3,4]],['Roots from the graph','RT',[2,2,3,4,3,6,4,4]],
 ['Turning points','TP',[3,3,5,4,6,4,6,3]],['Quadratic graphs','GR',[2,2,3,5,4,3,4]],['Function values','FM',[2,3,3,4,3]],['Transforming quadratic graphs','TR',[4,4,3,4,4]],
 ['Completing the square','CS',[5,5,5,5,5,6]],['The discriminant','DS',[6,6,6,5]],['The quadratic formula','QF',[6,6,6,7,7,5,5,6]],
 ['Quadratic word problems','WP',[5,6,5,6,6,5,5]],['Quadratic inequalities','IQ',[6,6,7,7]],['Lines meeting parabolas','LN',[6,4,6,5]],
 ['Basics boss mix','Q1',null,4],['Graphs boss mix','Q2',null,6],['Higher quadratics boss mix','Q3',null,8]
];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k+': '+ds.length+' vs '+VN[k]);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__qd={QT,POOL,ENT,VN};

REG.push({id:'quadratics',name:'Quadratic Quest',emoji:'🎢',color:'#5f3dc4',cat:'Algebra',qmeta,
 desc:'Everything about GCSE quadratics: expanding, factorising, solving, roots and graphs, turning points, completing the square, the formula and discriminant, word problems and inequalities. Many questions show the graph. Every question is easy, medium or hard.',
 skills:['expanding','factorising','roots and graphs','turning points','completing the square','the quadratic formula'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'Read the question, tap the box and use the calculator pad to work it out, then press ✓. Use the − key for negative answers. Wrong? Keep trying: after three tries you get a hint.',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 14Q60 120 102 14"/><circle cx="60" cy="48" r="4" fill="#fff"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Quadratic quest complete!'});}});
})();
