/* ---------- Algebra Arena: GCSE algebra skills ----------
   Substituting, collecting terms, formulae, rearranging, identities and proof, inequalities, equations with brackets and forming equations.
   One question = one entry (see SK). Answers are numbers typed on the calculator pad. Game id: algebra. */
(function(){
const TAG={'al-subst':['substitution','代入'],'al-neg':['negative numbers','負數'],'al-collect':['collect like terms','合併同類項'],'al-formula':['formulae','公式'],'al-write':['write a formula','寫出公式'],'al-rearr':['rearrange a formula','變換公式主項'],'al-ident':['identities','恆等式'],'al-proof':['algebraic proof','代數證明'],'al-ineq':['inequalities','不等式'],'al-int':['integer solutions','整數解'],'al-brackets':['equations with brackets','含括號方程'],'al-form':['form an equation','列方程'],'al-both':['unknown on both sides','兩邊有未知數'],'al-word':['real-life problem','生活應用']};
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
const SG=(a,b)=>(a<0||b<0)?'':'';
V('SU',mk([
 ()=>{const a=R(2,7),b=R(1,9),x=R(2,9);return O(ex(lin(a,b)),`Work out <b>${lin(a,b)}</b> when <b>x = ${x}</b>.`,a*x+b,[`${a} × ${x} + ${b}`],String(a*x+b),['al-subst']);},
 ()=>{const a=R(3,8),b=R(1,6),x=R(a>b?2:3,9);return O(ex(lin(a,-b)),`Work out <b>${lin(a,-b)}</b> when <b>x = ${x}</b>.`,a*x-b,[`${a} × ${x} − ${b}`],String(a*x-b),['al-subst']);},
 ()=>{const x=R(3,9),c=R(1,9);return O(ex(`x<sup>2</sup> + ${c}`),`Work out <b>x² + ${c}</b> when <b>x = ${x}</b>.`,x*x+c,[`${x}² = ${x*x}`],String(x*x+c),['al-subst']);},
 ()=>{const a=R(2,5),x=R(2,6);return O(ex(`${a}x<sup>2</sup>`),`Work out <b>${a}x²</b> when <b>x = ${x}</b>.`,a*x*x,['Square first, then multiply',`${x}² = ${x*x}`],String(a*x*x),['al-subst']);},
 ()=>{const x=R(2,8),a=R(2,6);return O(ex(`${a}(x + 1)`),`Work out <b>${a}(x + 1)</b> when <b>x = ${x}</b>.`,a*(x+1),[`${a} × ${x+1}`],String(a*(x+1)),['al-subst']);},
 ()=>{const x=R(2,6)*2,a=R(1,5);return O(ex(`x/2 + ${a}`),`Work out <b>x/2 + ${a}</b> when <b>x = ${x}</b>.`,x/2+a,[`${x} ÷ 2 + ${a}`],String(x/2+a),['al-subst']);}
]));
V('SN',mk([
 ()=>{const a=R(2,6),b=R(1,9),x=-R(2,6);return O(ex(lin(a,b)),`Work out <b>${lin(a,b)}</b> when <b>x = ${x}</b>.`.replace('= -','= −'),a*x+b,[`${a} × (${sg(x)}) + ${b}`],sg(a*x+b),['al-subst','al-neg']);},
 ()=>{const x=-R(2,7);return O(ex('x<sup>2</sup>'),`Work out <b>x²</b> when <b>x = −${-x}</b>.`,x*x,['A negative number squared is positive',`(−${-x})² = ${x*x}`],String(x*x),['al-subst','al-neg']);},
 ()=>{const a=R(3,9),b=R(2,5),x=-R(2,6);return O(ex(`${a} − ${b}x`),`Work out <b>${a} − ${b}x</b> when <b>x = −${-x}</b>.`,a-b*x,[`${a} − ${b} × (−${-x})`,`${a} + ${-b*x}`],String(a-b*x),['al-subst','al-neg']);},
 ()=>{const x=-R(2,5),a=R(2,5);return O(ex(`x<sup>2</sup> + ${a}x`),`Work out <b>x² + ${a}x</b> when <b>x = −${-x}</b>.`,x*x+a*x,[`${x*x} + ${a} × (−${-x})`,`${x*x} − ${-a*x}`],sg(x*x+a*x),['al-subst','al-neg']);},
 ()=>{const x=-R(2,5),a=R(2,5);return O(ex(`${a}x<sup>2</sup>`),`Work out <b>${a}x²</b> when <b>x = −${-x}</b>.`,a*x*x,['Square first (the answer is positive)',`${a} × ${x*x}`],String(a*x*x),['al-subst','al-neg']);},
 ()=>{const x=-R(2,6),y=R(2,6);return O(ex('x − y'),`Work out <b>x − y</b> when <b>x = −${-x}</b> and <b>y = ${y}</b>.`,x-y,[`−${-x} − ${y}`],sg(x-y),['al-subst','al-neg']);}
]));
V('SM',mk([
 ()=>{const a=R(2,6),b=R(2,6),x=R(2,5),y=R(2,5);return O(ex(`${a}a + ${b}b`),`Work out <b>${a}a + ${b}b</b> when <b>a = ${x}</b> and <b>b = ${y}</b>.`,a*x+b*y,[`${a}×${x} + ${b}×${y}`],String(a*x+b*y),['al-subst']);},
 ()=>{const x=R(2,7),y=R(2,7),c=R(1,9);return O(ex(`ab − c`),`Work out <b>ab − c</b> when <b>a = ${x}</b>, <b>b = ${y}</b> and <b>c = ${c}</b>.`,x*y-c,[`ab means a × b = ${x*y}`],String(x*y-c),['al-subst']);},
 ()=>{const x=R(2,6),y=R(2,6);return O(ex('a<sup>2</sup> + b<sup>2</sup>'),`Work out <b>a² + b²</b> when <b>a = ${x}</b> and <b>b = ${y}</b>.`,x*x+y*y,[`${x*x} + ${y*y}`],String(x*x+y*y),['al-subst']);},
 ()=>{const x=R(3,8),y=R(2,6);return O(ex('2a − 3b'),`Work out <b>2a − 3b</b> when <b>a = ${x}</b> and <b>b = ${y}</b>.`,2*x-3*y,[`${2*x} − ${3*y}`],sg(2*x-3*y),['al-subst']);},
 ()=>{const x=-R(2,5),y=R(2,6);return O(ex('3a + 2b'),`Work out <b>3a + 2b</b> when <b>a = −${-x}</b> and <b>b = ${y}</b>.`,3*x+2*y,[`3 × (−${-x}) + 2 × ${y}`],sg(3*x+2*y),['al-subst','al-neg']);},
 ()=>{const x=-R(2,4),y=-R(2,4);return O(ex('ab'),`Work out <b>ab</b> when <b>a = −${-x}</b> and <b>b = −${-y}</b>.`,x*y,['Negative × negative = positive'],String(x*y),['al-subst','al-neg']);}
]));
V('CL',mk([
 ()=>{const a=R(2,8),b=R(2,8);return O(ex(`${a}x + ${b}x`),`Simplify <b>${a}x + ${b}x</b> to <b>kx</b>. Find <b>k</b>.`,a+b,['Add the numbers in front of x'],String(a+b),['al-collect']);},
 ()=>{const a=R(7,12),b=R(2,6);return O(ex(`${a}x − ${b}x`),`Simplify <b>${a}x − ${b}x</b> to <b>kx</b>. Find <b>k</b>.`,a-b,['Subtract the numbers in front of x'],String(a-b),['al-collect']);},
 ()=>{const a=R(2,7),b=R(2,6),c=R(2,6),d=R(1,5);return O(ex(`${a}x + ${b} + ${c}x − ${d}`),`Simplify <b>${a}x + ${b} + ${c}x − ${d}</b> to <b>kx + m</b>. Find <b>m</b>.`,b-d,['Collect the numbers on their own: '+b+' − '+d],sg(b-d),['al-collect']);},
 ()=>{const a=R(2,7),b=R(2,6),c=R(2,6),d=R(1,5);return O(ex(`${a}x + ${b} + ${c}x − ${d}`),`Simplify <b>${a}x + ${b} + ${c}x − ${d}</b> to <b>kx + m</b>. Find <b>k + m</b>.`,a+c+b-d,[`k = ${a+c}, m = ${b-d}`],String(a+c+b-d),['al-collect']);},
 ()=>{const a=R(3,8),b=R(2,6),c=R(1,3),d=R(2,6);return O(ex(`${a}x + ${b}y − ${c}x + ${d}y`),`Simplify <b>${a}x + ${b}y − ${c}x + ${d}y</b> to <b>px + qy</b>. Find <b>p + q</b>.`,a-c+b+d,[`p = ${a-c}, q = ${b+d}`],String(a-c+b+d),['al-collect']);},
 ()=>{const a=R(2,5),b=R(2,4),c=R(1,4);return O(ex(`${a}x<sup>2</sup> + ${b}x + ${c}x<sup>2</sup>`),`Simplify <b>${a}x² + ${b}x + ${c}x²</b> to <b>kx² + ${b}x</b>. Find <b>k</b>.`,a+c,['Only x² terms combine with x² terms'],String(a+c),['al-collect']);},
 ()=>{const a=R(2,6),b=R(2,6);return O(ex(`${a}a × ${b}b`),`Simplify <b>${a}a × ${b}b</b> to <b>kab</b>. Find <b>k</b>.`,a*b,['Multiply the numbers'],String(a*b),['al-collect']);}
]));
V('FS',mk([
 ()=>{const u=R(2,9),a=R(2,6),t=R(2,8);return O(ex('v = u + at'),`Use <b>v = u + at</b> to find <b>v</b> when <b>u = ${u}</b>, <b>a = ${a}</b> and <b>t = ${t}</b>.`,u+a*t,[`${u} + ${a} × ${t}`],String(u+a*t),['al-formula','al-subst']);},
 ()=>{const m=R(2,9),a=R(2,9);return O(ex('F = ma'),`Use <b>F = ma</b> to find <b>F</b> when <b>m = ${m}</b> and <b>a = ${a}</b>.`,m*a,[`${m} × ${a}`],String(m*a),['al-formula','al-subst']);},
 ()=>{const b=R(3,12)*2,h=R(3,9);return O(ex('A = ½bh'),`Use <b>A = ½bh</b> to find <b>A</b> when <b>b = ${b}</b> and <b>h = ${h}</b>.`,b*h/2,[`½ × ${b} × ${h}`],String(b*h/2),['al-formula','al-subst']);},
 ()=>{const u=R(2,6),t=R(2,6),a=R(1,4)*2;return O(ex('s = ut + ½at²'),`Use <b>s = ut + ½at²</b> to find <b>s</b> when <b>u = ${u}</b>, <b>t = ${t}</b> and <b>a = ${a}</b>.`,u*t+a*t*t/2,[`${u}×${t} + ½×${a}×${t}²`,`${u*t} + ${a*t*t/2}`],String(u*t+a*t*t/2),['al-formula','al-subst']);},
 ()=>{const l=R(3,12),w=R(2,8);return O(ex('P = 2(l + w)'),`Use <b>P = 2(l + w)</b> to find <b>P</b> when <b>l = ${l}</b> and <b>w = ${w}</b>.`,2*(l+w),[`2 × ${l+w}`],String(2*(l+w)),['al-formula','al-subst']);},
 ()=>{const C=R(2,8)*5,f=C*9/5+32;return O(ex('F = 9C/5 + 32'),`Use <b>F = 9C/5 + 32</b> to find <b>F</b> when <b>C = ${C}</b>.`,f,[`9 × ${C} ÷ 5 = ${C*9/5}`,`+ 32`],String(f),['al-formula','al-subst']);}
]));
V('FD',mk([
 ()=>{const f=R(20,50),p=R(10,35),h=R(2,6);return O(big('🔧'),`A plumber charges a <b>£${f}</b> call-out fee plus <b>£${p}</b> per hour. The cost is <b>C = ${p}h + ${f}</b>. Find <b>C</b> for <b>${h}</b> hours.`,p*h+f,[`${p} × ${h} + ${f}`],'£'+(p*h+f),['al-write','al-formula','al-word']);},
 ()=>{const n=R(3,9),p=R(2,6),q=R(1,4);return O(big('✏️'),`A pen costs <b>£${p}</b> and a pencil costs <b>£${q}</b>. The cost of <b>n</b> pens and <b>3</b> pencils is <b>${p}n + ${3*q}</b>. Find the cost for <b>${n}</b> pens and 3 pencils.`,p*n+3*q,[`${p} × ${n} + ${3*q}`],'£'+(p*n+3*q),['al-write','al-formula','al-word']);},
 ()=>{const a=R(3,9),w=R(2,6);return O(big('📏'),`A rectangle has length <b>l</b> and width <b>${w}</b>. Its area is <b>A = ${w}l</b>. Find the area when <b>l = ${a}</b>.`,w*a,[`${w} × ${a}`],String(w*a),['al-write','al-formula','al-word']);},
 ()=>{const x=R(3,9);return O(big('🎂'),`Ben is <b>x</b> years old. His sister is <b>x + 4</b>. Their dad is <b>3x + 2</b>. How old is Ben's dad when Ben is <b>${x}</b>?`,3*x+2,[`3 × ${x} + 2`],String(3*x+2),['al-write','al-subst','al-word']);},
 ()=>{const n=R(3,8),c=R(2,5);return O(big('🍕'),`Pizzas cost <b>£${c}</b> a slice and <b>£1</b> to deliver the whole order. The cost for <b>n</b> slices is <b>${c}n + 1</b>. How much for <b>${n}</b> slices?`,c*n+1,[`${c} × ${n} + 1`],'£'+(c*n+1),['al-write','al-formula','al-word']);}
]));
V('RS',mk([
 ()=>{const m=R(2,6),c=R(1,9),x=R(2,9);return O(ex(`y = ${lin(m,c)}`),`<b>y = ${lin(m,c)}</b>. Find <b>x</b> when <b>y = ${m*x+c}</b>.`,x,[`${m}x + ${c} = ${m*x+c}`,`${m}x = ${m*x}`],String(x),['al-rearr','al-formula']);},
 ()=>{const u=R(2,9),a=R(2,6),t=R(2,7);return O(ex('v = u + at'),`<b>v = u + at</b>. Find <b>t</b> when <b>v = ${u+a*t}</b>, <b>u = ${u}</b> and <b>a = ${a}</b>.`,t,[`${u+a*t} − ${u} = ${a*t}`,`t = ${a*t} ÷ ${a}`],String(t),['al-rearr','al-formula']);},
 ()=>{const l=R(3,9),w=R(2,8);return O(ex('A = lw'),`<b>A = lw</b>. Find <b>w</b> when <b>A = ${l*w}</b> and <b>l = ${l}</b>.`,w,[`w = A ÷ l = ${l*w} ÷ ${l}`],String(w),['al-rearr','al-formula']);},
 ()=>{const l=R(4,12),w=R(2,8);return O(ex('P = 2l + 2w'),`<b>P = 2l + 2w</b>. Find <b>w</b> when <b>P = ${2*l+2*w}</b> and <b>l = ${l}</b>.`,w,[`2w = ${2*l+2*w} − ${2*l} = ${2*w}`,`w = ${w}`],String(w),['al-rearr','al-formula']);},
 ()=>{const m=R(2,9),a=R(2,8);return O(ex('F = ma'),`<b>F = ma</b>. Find <b>a</b> when <b>F = ${m*a}</b> and <b>m = ${m}</b>.`,a,[`a = F ÷ m`],String(a),['al-rearr','al-formula']);},
 ()=>{const k=R(2,5),x=R(2,9),c=R(1,9);return O(ex(`y = x/${k} + ${c}`),`<b>y = x/${k} + ${c}</b>. Find <b>x</b> when <b>y = ${x+c}</b>.`,k*x,[`x/${k} = ${x+c} − ${c} = ${x}`,`x = ${x} × ${k}`],String(k*x),['al-rearr']);},
 ()=>{const d=R(2,9),t=R(2,6);return O(ex('d = st'),`<b>d = st</b>. Find <b>s</b> when <b>d = ${d*t}</b> and <b>t = ${t}</b>.`,d,[`s = d ÷ t`],String(d),['al-rearr','al-formula']);}
]));
V('RH',mk([
 ()=>{const u=R(2,6),a=R(2,6),s=R(3,9);const v=Math.sqrt(u*u+2*a*s);if(v!==Math.round(v))return 0;return O(ex('v² = u² + 2as'),`<b>v² = u² + 2as</b>. Find <b>v</b> when <b>u = ${u}</b>, <b>a = ${a}</b> and <b>s = ${s}</b>.`,v,[`v² = ${u*u} + ${2*a*s} = ${v*v}`,`v = √${v*v}`],String(v),['al-rearr','al-formula']);},
 ()=>{const u=R(2,6),a=R(2,6),s=R(3,9);const v2=u*u+2*a*s;return O(ex('v² = u² + 2as'),`<b>v² = u² + 2as</b>. Find <b>s</b> when <b>v² = ${v2}</b>, <b>u = ${u}</b> and <b>a = ${a}</b>.`,s,[`2as = ${v2} − ${u*u} = ${2*a*s}`,`s = ${2*a*s} ÷ ${2*a}`],String(s),['al-rearr']);},
 ()=>{const x=R(3,9),c=R(1,9);return O(ex(`y = x² + ${c}`),`<b>y = x² + ${c}</b>. Find the <b>positive</b> value of <b>x</b> when <b>y = ${x*x+c}</b>.`,x,[`x² = ${x*x}`,`x = √${x*x}`],String(x),['al-rearr']);},
 ()=>{const a=R(2,6),b=R(2,8),h=R(2,7);return O(ex('A = ½(a + b)h'),`<b>A = ½(a + b)h</b>. Find <b>h</b> when <b>A = ${(a+b)*h/2}</b>, <b>a = ${a}</b> and <b>b = ${b}</b>.`.replace(`${(a+b)*h/2}</b>`,`${(a+b)*h/2}</b>`),h,[`(a + b) = ${a+b}`,`${(a+b)*h/2} = ½ × ${a+b} × h`,`h = ${(a+b)*h/2*2} ÷ ${a+b}`],String(h),['al-rearr']);},
 ()=>{const r=R(2,9);return O(ex('A = 4r²'),`<b>A = 4r²</b>. Find <b>r</b> when <b>A = ${4*r*r}</b> (r is positive).`,r,[`r² = ${r*r}`,`r = ${r}`],String(r),['al-rearr']);},
 ()=>{const x=R(2,8),a=R(2,6),b=R(1,5);const y=(x+a)/b;if(y!==Math.round(y))return 0;return O(ex(`y = (x + ${a})/${b}`),`<b>y = (x + ${a})/${b}</b>. Find <b>x</b> when <b>y = ${y}</b>.`,x,[`x + ${a} = ${y} × ${b} = ${y*b}`,`x = ${y*b} − ${a}`],String(x),['al-rearr']);}
]));
V('ID',mk([
 ()=>{const a=R(2,4),b=R(1,5),c=R(2,4),d=R(1,4);return O(ex(`${a}(x + ${b}) + ${c}(x − ${d})`),`<b>${a}(x + ${b}) + ${c}(x − ${d}) ≡ px + q</b>. Find <b>p</b>.`,a+c,[`${a}x + ${a*b} + ${c}x − ${c*d}`],String(a+c),['al-ident','al-collect']);},
 ()=>{const a=R(2,4),b=R(1,5),c=R(2,4),d=R(1,4);return O(ex(`${a}(x + ${b}) + ${c}(x − ${d})`),`<b>${a}(x + ${b}) + ${c}(x − ${d}) ≡ px + q</b>. Find <b>q</b>.`,a*b-c*d,[`${a*b} − ${c*d}`],sg(a*b-c*d),['al-ident','al-collect']);},
 ()=>{const a=R(2,6),k=R(1,8);return O(ex(`${a}(x + k) ≡ ${a}x + ${a*k}`),`<b>${a}(x + k) ≡ ${a}x + ${a*k}</b>. Find <b>k</b>.`,k,[`${a}k = ${a*k}`],String(k),['al-ident']);},
 ()=>{const b=R(2,7);return O(ex(`(x + ${b})<sup>2</sup>`),`<b>(x + ${b})² ≡ x² + px + ${b*b}</b>. Find <b>p</b>.`,2*b,[`(x + ${b})(x + ${b}) = x² + ${b}x + ${b}x + ${b*b}`],String(2*b),['al-ident']);},
 ()=>{const b=R(2,9);return O(ex(`x² − ${b*b}`),`<b>x² − ${b*b} ≡ (x − ${b})(x + k)</b>. Find <b>k</b>.`,b,['Difference of two squares'],String(b),['al-ident']);},
 ()=>{const p=R(1,5),q=R(2,6);return O(ex(`(x + ${p})(x + ${q})`),`<b>(x + ${p})(x + ${q}) ≡ x² + bx + c</b>. Find <b>b + c</b>.`,p+q+p*q,[`b = ${p+q}, c = ${p*q}`],String(p+q+p*q),['al-ident']);}
]));
V('PF',mk([
 ()=>{const n=R(4,12);return O(ex('2n + 1'),`Odd numbers can be written <b>2n + 1</b>. Which odd number does this give when <b>n = ${n}</b>?`,2*n+1,[`2 × ${n} + 1`],String(2*n+1),['al-proof','al-subst']);},
 ()=>{const n=R(5,15);return O(ex(`n, n + 1, n + 2`),`Three consecutive numbers are <b>n, n + 1, n + 2</b>. Their sum is <b>3n + 3</b>. Find the sum when <b>n = ${n}</b>.`,3*n+3,[`3 × ${n} + 3`],String(3*n+3),['al-proof']);},
 ()=>{const n=R(8,30);return O(ex('n, n + 1, n + 2'),`The sum of <b>3 consecutive numbers</b> is <b>${3*n+3}</b>. What is the <b>middle number</b>?`,n+1,[`Sum = 3n + 3 = ${3*n+3}`,`n = ${n}, middle = n + 1`],String(n+1),['al-proof','al-form']);},
 ()=>{const n=R(6,20);return O(ex('n, n + 1'),`The sum of <b>2 consecutive numbers</b> is <b>${2*n+1}</b>. What is the <b>smaller</b> number?`,n,[`n + (n + 1) = 2n + 1 = ${2*n+1}`,`2n = ${2*n}`],String(n),['al-proof','al-form']);},
 ()=>{const n=R(4,12);return O(ex('2n, 2n + 2'),`Two consecutive even numbers are <b>2n</b> and <b>2n + 2</b>. Their sum is <b>4n + 2</b>. Find the sum when <b>n = ${n}</b>.`,4*n+2,[`4 × ${n} + 2`],String(4*n+2),['al-proof']);},
 ()=>{const n=R(5,15);return O(ex('(n + 1)² − n²'),`<b>(n + 1)² − n² = 2n + 1</b>. Use this to work out <b>${n+1}² − ${n}²</b>.`,2*n+1,[`2 × ${n} + 1`],String(2*n+1),['al-proof','al-ident']);}
]));
V('IN',mk([
 ()=>{const k=R(-3,8);return O(FG.nline(k-4,k+5,{shade:[[k,null]],pts:[{v:k,open:1}]}),`<b>x</b> is an integer and <b>x &gt; ${k}</b>. What is the <b>smallest</b> value of x?`,k+1,['x cannot equal '+sg(k)],sg(k+1),['al-ineq','al-int']);},
 ()=>{const k=R(2,9);return O(FG.nline(k-6,k+3,{shade:[[null,k]],pts:[{v:k}]}),`<b>x</b> is an integer and <b>x ≤ ${k}</b>. What is the <b>largest</b> value of x?`,k,['x can equal '+k],String(k),['al-ineq','al-int']);},
 ()=>{const a=-R(1,4),b=R(2,6);return O(FG.nline(a-2,b+2,{shade:[[a,b]],pts:[{v:a,open:1},{v:b}]}),`<b>x</b> is an integer and <b>−${-a} &lt; x ≤ ${b}</b>. How many values can x take?`,b-a,[`x = ${a+1}, … , ${b}`],String(b-a),['al-ineq','al-int']);},
 ()=>{const a=R(1,4),b=R(a+3,a+7);let sum=0;for(let x=a;x<b;x++)sum+=x;return O(FG.nline(a-2,b+2,{shade:[[a,b]],pts:[{v:a},{v:b,open:1}]}),`<b>x</b> is an integer and <b>${a} ≤ x &lt; ${b}</b>. Find the <b>sum</b> of all the possible values of x.`,sum,[`x = ${Array.from({length:b-a},(_,i)=>a+i).join(', ')}`],String(sum),['al-ineq','al-int']);},
 ()=>{const a=-R(2,5),b=R(2,5);let c=0;for(let x=a;x<=b;x++)c++;return O(FG.nline(a-2,b+2,{shade:[[a,b]],pts:[{v:a},{v:b}]}),`<b>x</b> is an integer and <b>−${-a} ≤ x ≤ ${b}</b>. How many values can x take?`,c,['Include both ends and 0'],String(c),['al-ineq','al-int']);},
 ()=>{const k=R(2,9);return O(FG.nline(-2,k+2,{shade:[[null,k]],pts:[{v:k,open:1}]}),`<b>x</b> is a <b>positive integer</b> and <b>x &lt; ${k}</b>. How many values can x take?`,k-1,[`x = 1, 2, …, ${k-1}`],String(k-1),['al-ineq','al-int']);}
]));
V('IS',mk([
 ()=>{const a=R(2,5),x=R(3,8),b=R(1,6);const t=a*x+b;return O(ex(`${a}x + ${b} &lt; ${t}`),`<b>x</b> is an integer and <b>${a}x + ${b} &lt; ${t}</b>. What is the <b>largest</b> value of x?`,x-1,[`${a}x &lt; ${t-b}`,`x &lt; ${x}`],String(x-1),['al-ineq','al-int']);},
 ()=>{const a=R(2,5),x=R(3,8),b=R(1,6);const t=a*x-b;return O(ex(`${a}x − ${b} ≥ ${t}`),`<b>x</b> is an integer and <b>${a}x − ${b} ≥ ${t}</b>. What is the <b>smallest</b> value of x?`,x,[`${a}x ≥ ${t+b}`,`x ≥ ${x}`],String(x),['al-ineq','al-int']);},
 ()=>{const a=R(2,5),x=R(3,8),b=R(2,9);const t=a*x+b;return O(ex(`${a}x + ${b} ≤ ${t}`),`<b>x</b> is an integer and <b>${a}x + ${b} ≤ ${t}</b>. What is the <b>largest</b> value of x?`,x,[`${a}x ≤ ${t-b}`,`x ≤ ${x}`],String(x),['al-ineq','al-int']);},
 ()=>{const a=R(2,4),k=R(2,6);return O(ex(`−${a}x &lt; ${a*k}`),`<b>x</b> is an integer and <b>−${a}x &lt; ${a*k}</b>. What is the <b>smallest</b> value of x?`,-k+1,[`Dividing by −${a} flips the sign: x &gt; −${k}`],sg(-k+1),['al-ineq','al-int','al-neg']);},
 ()=>{const k=R(2,8),c=R(1,5);const t=k+c;return O(ex(`${c} − x &gt; ${sg(c-k)}`),`<b>x</b> is an integer and <b>${c} − x &gt; ${sg(c-k)}</b>. What is the <b>largest</b> value of x?`,k-1,[`−x &gt; −${k}`,`x &lt; ${k}`],String(k-1),['al-ineq','al-int','al-neg']);},
 ()=>{const k=R(2,6),c=R(1,4);return O(ex(`x/${k} + ${c} ≤ ${c+2}`),`<b>x</b> is an integer and <b>x/${k} + ${c} ≤ ${c+2}</b>. What is the <b>largest</b> value of x?`,2*k,[`x/${k} ≤ 2`,`x ≤ ${2*k}`],String(2*k),['al-ineq','al-int']);},
 ()=>{const a=R(2,4),x=R(3,7),c=R(1,5);return O(ex(`${a}(x + ${c}) &gt; ${a*(x+c)}`),`<b>x</b> is an integer and <b>${a}(x + ${c}) &gt; ${a*(x+c)}</b>. What is the <b>smallest</b> value of x?`,x+1,[`x + ${c} &gt; ${x+c}`,`x &gt; ${x}`],String(x+1),['al-ineq','al-int','al-brackets']);}
]));
V('II',mk([
 ()=>{const a=-R(1,4),b=R(3,8);const lo=2*a+1,hi=2*b+1;let c=0;for(let x=-20;x<=20;x++)if(2*x+1>lo&&2*x+1<=hi)c++;return O(ex(`${sg(lo)} &lt; 2x + 1 ≤ ${hi}`),`<b>x</b> is an integer and <b>${sg(lo)} &lt; 2x + 1 ≤ ${hi}</b>. How many values can x take?`,c,[`Subtract 1: ${sg(lo-1)} &lt; 2x ≤ ${hi-1}`,`Divide by 2: ${a} &lt; x ≤ ${b}`],String(c),['al-ineq','al-int']);},
 ()=>{const a=R(1,3),b=R(a+3,a+6);let sum=0;for(let x=a;x<=b;x++)sum+=x;return O(ex(`${3*a+2} ≤ 3x + 2 ≤ ${3*b+2}`),`<b>x</b> is an integer and <b>${3*a+2} ≤ 3x + 2 ≤ ${3*b+2}</b>. Find the <b>sum</b> of the possible values of x.`,sum,[`Subtract 2 then divide by 3: ${a} ≤ x ≤ ${b}`],String(sum),['al-ineq','al-int']);},
 ()=>{const a=-R(2,4),b=R(2,4);let c=0;for(let x=a-3;x<=b+3;x++)if(x*x<=b*b&&x>a)c++;return O(ex(`x² ≤ ${b*b}`),`<b>x</b> is an integer and <b>x² ≤ ${b*b}</b>. How many values can x take?`,2*b+1,[`−${b} ≤ x ≤ ${b}`],String(2*b+1),['al-ineq','al-int']);},
 ()=>{const k=R(2,5);return O(ex(`x² &lt; ${k*k}`),`<b>x</b> is a <b>positive</b> integer and <b>x² &lt; ${k*k}</b>. What is the <b>largest</b> value of x?`,k-1,[`x &lt; ${k}`],String(k-1),['al-ineq','al-int']);}
]));
V('BR',mk([
 ()=>{const a=R(2,5),x=R(2,8),b=R(1,6);return O(ex(`${a}(x + ${b}) = ${a*(x+b)}`),`Solve <b>${a}(x + ${b}) = ${a*(x+b)}</b>.`,x,[`Divide by ${a}: x + ${b} = ${x+b}`],String(x),['al-brackets']);},
 ()=>{const a=R(2,5),x=R(3,9),b=R(1,3);return O(ex(`${a}(x − ${b}) = ${a*(x-b)}`),`Solve <b>${a}(x − ${b}) = ${a*(x-b)}</b>.`,x,[`Expand: ${a}x − ${a*b} = ${a*(x-b)}`],String(x),['al-brackets']);},
 ()=>{const a=R(2,4),b=R(1,5),x=R(2,8),c=R(1,3);return O(ex(`${a}(x + ${b}) = x + ${a*(x+b)-x}`),`Solve <b>${a}(x + ${b}) = x + ${a*(x+b)-x}</b>.`,x,[`${a}x + ${a*b} = x + ${a*(x+b)-x}`,`${a-1}x = ${a*(x+b)-x-a*b}`],String(x),['al-brackets','al-both']);},
 ()=>{const x=R(2,7),a=R(2,4),b=R(2,4);return O(ex(`${a}(x + 1) + ${b}(x − 1) = ${(a+b)*x+a-b}`),`Solve <b>${a}(x + 1) + ${b}(x − 1) = ${(a+b)*x+a-b}</b>.`,x,[`${a+b}x + ${a-b} = ${(a+b)*x+a-b}`],String(x),['al-brackets']);},
 ()=>{const x=R(2,7),a=R(3,5);return O(ex(`${a}(2x − 1) = ${a*(2*x-1)}`),`Solve <b>${a}(2x − 1) = ${a*(2*x-1)}</b>.`,x,[`2x − 1 = ${2*x-1}`],String(x),['al-brackets']);},
 ()=>{const x=R(2,6),a=R(3,5),b=R(2,3);const rhs=a*(x+2)-b*(x-1);return O(ex(`${a}(x + 2) − ${b}(x − 1) = ${rhs}`),`Solve <b>${a}(x + 2) − ${b}(x − 1) = ${rhs}</b>.`,x,[`${a}x + ${2*a} − ${b}x + ${b}`,`${a-b}x + ${2*a+b} = ${rhs}`],String(x),['al-brackets']);}
]));
V('BS',mk([
 ()=>{const x=R(2,9),a=R(4,8),b=R(2,3);const c=(a-b)*x+R(1,5);return O(ex(`${a}x + ${c-(a-b)*x} = ${b}x + ${c}`),`Solve <b>${a}x + ${c-(a-b)*x} = ${b}x + ${c}</b>.`,x,[`${a-b}x = ${(a-b)*x}`],String(x),['al-both']);},
 ()=>{const x=R(2,8),a=R(5,9),b=R(2,4),k=R(1,9);return O(ex(`${a}x − ${k} = ${b}x + ${(a-b)*x-k}`),`Solve <b>${a}x − ${k} = ${b}x + ${(a-b)*x-k}</b>.`,x,[`${a-b}x = ${(a-b)*x}`],String(x),['al-both']);},
 ()=>{const x=R(2,8),a=R(4,7),b=R(1,3),k=R(2,9);return O(ex(`${a+b}x + ${k} = ${a}x + ${k+b*x}`),`Solve <b>${a+b}x + ${k} = ${a}x + ${k+b*x}</b>.`,x,[`${b}x = ${b*x}`],String(x),['al-both']);},
 ()=>{const x=R(2,9),k=R(3,9);return O(ex(`${k}x = ${k+2}x − ${2*x}`),`Solve <b>${k}x = ${k+2}x − ${2*x}</b>.`,x,['Collect x terms',`${2*x} = 2x`],String(x),['al-both']);},
 ()=>{const x=R(2,7),a=R(3,6),b=R(1,2);return O(ex(`${a}x + 7 = ${b}x + ${(a-b)*x+7}`),`Solve <b>${a}x + 7 = ${b}x + ${(a-b)*x+7}</b>.`,x,[`${a-b}x = ${(a-b)*x}`],String(x),['al-both']);}
]));
V('FM',mk([
 ()=>{const k=R(2,5),a=R(2,9),x=R(3,9);return O(big('💭'),`I think of a number, multiply it by <b>${k}</b> and add <b>${a}</b>. The answer is <b>${k*x+a}</b>. What is my number?`,x,[`${k}x + ${a} = ${k*x+a}`,`${k}x = ${k*x}`],String(x),['al-form','al-word']);},
 ()=>{const x=R(5,15),d=R(2,6);return O(big('🎂'),`Amy is <b>x</b> years old and her brother is <b>${d}</b> years older. Their ages add up to <b>${2*x+d}</b>. How old is Amy?`,x,[`x + (x + ${d}) = ${2*x+d}`,`2x = ${2*x}`],String(x),['al-form','al-word']);},
 ()=>{const x=R(3,9),d=R(2,5);return O(big('📏'),`A rectangle has sides <b>x</b> and <b>x + ${d}</b>. Its perimeter is <b>${4*x+2*d}</b>. Find <b>x</b>.`,x,[`2x + 2(x + ${d}) = ${4*x+2*d}`,`4x = ${4*x}`],String(x),['al-form','al-word']);},
 ()=>{const n=R(5,20);return O(big('🔢'),`The sum of <b>3 consecutive integers</b> is <b>${3*n+3}</b>. What is the <b>smallest</b>?`,n,[`n + (n+1) + (n+2) = 3n + 3`],String(n),['al-form','al-proof']);},
 ()=>{const p=R(2,6),n=R(3,9),c=R(1,9);return O(big('🛒'),`<b>${n}</b> pens and a <b>£${c}</b> notebook cost <b>£${p*n+c}</b> altogether. How much is one pen (in £)?`,p,[`${n}p + ${c} = ${p*n+c}`,`${n}p = ${p*n}`],'£'+p,['al-form','al-word']);},
 ()=>{const x=R(3,9),a=R(2,4);return O(big('⚖️'),`Twice a number, plus <b>${a}</b> more than the number itself, makes <b>${3*x+a}</b>. Form an equation and find the number.`,x,[`2x + (x + ${a}) = ${3*x+a}`,`3x = ${3*x}`],String(x),['al-form']);}
]));
V('EX',mk([
 ()=>{const a=R(2,5),b=R(1,6),x=R(2,9);return O(ex(`${a}(x + ${b})`),`Work out the value of <b>${a}(x + ${b})</b> when <b>x = ${x}</b>, then subtract ${a*b}.`,a*x,[`${a}(${x+b}) = ${a*(x+b)}`,`${a*(x+b)} − ${a*b}`],String(a*x),['al-subst']);},
 ()=>{const x=R(2,6),y=R(2,6);return O(ex('(x + y)²'),`Work out <b>(x + y)²</b> when <b>x = ${x}</b> and <b>y = ${y}</b>.`,(x+y)**2,[`(${x+y})²`],String((x+y)**2),['al-subst']);},
 ()=>{const x=R(2,6),y=R(2,6);return O(ex('x² + y²'),`Work out <b>x² + 2xy + y²</b> when <b>x = ${x}</b> and <b>y = ${y}</b>.`,(x+y)**2,[`${x*x} + ${2*x*y} + ${y*y}`],String((x+y)**2),['al-subst']);},
 ()=>{const a=R(2,5),b=R(2,5),x=R(2,6);return O(ex(`${a}x + ${b}x`),`Simplify <b>${a}x + ${b}x</b>, then work it out when <b>x = ${x}</b>.`,(a+b)*x,[`${a+b}x`,`${a+b} × ${x}`],String((a+b)*x),['al-collect','al-subst']);}
]));
V('IQ',mk([
 ()=>{const a=R(2,4),x=R(3,7),b=R(2,6);const t=a*x+b;return O(ex(`${t} &gt; ${a}x + ${b}`),`<b>x</b> is a positive integer and <b>${t} &gt; ${a}x + ${b}</b>. How many values can x take?`,x-1,[`${a}x &lt; ${a*x}`,`x &lt; ${x}`],String(x-1),['al-ineq','al-int']);},
 ()=>{const x=R(3,8);return O(ex(`2x − 1 &lt; ${2*x-1}`),`<b>x</b> is a positive integer and <b>2x − 1 &lt; ${2*x-1}</b>. Find the <b>sum</b> of the possible values of x.`,(x-1)*x/2,[`x &lt; ${x}`],String((x-1)*x/2),['al-ineq','al-int']);},
 ()=>{const x=R(2,6),a=R(2,5);return O(ex(`${a}x ≥ ${a*x}`),`<b>x</b> is an integer and <b>${a}x ≥ ${a*x}</b> and <b>x &lt; ${x+3}</b>. How many values can x take?`,3,[`x ≥ ${x}`,`x = ${x}, ${x+1}, ${x+2}`],'3',['al-ineq','al-int']);},
 ()=>{const k=R(3,9);return O(ex(`x + ${k} &gt; ${2*k}`),`<b>x</b> is an integer and <b>x + ${k} &gt; ${2*k}</b>. What is the <b>smallest</b> value of x?`,k+1,[`x &gt; ${k}`],String(k+1),['al-ineq','al-int']);}
]));
const MIXES={X1:['SU','SN','SM','CL','FS'],X2:['FD','RS','RH','ID','PF'],X3:['IN','IS','II','BR','BS','FM']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});
const SK=[
 ['Substituting into expressions','SU',[1,1,2,2,2,2]],['Substituting negative numbers','SN',[3,3,4,4,4,4]],['Substituting two letters','SM',[2,3,3,3,4,4]],
 ['Collecting like terms','CL',[1,1,2,3,3,3,3]],['Using formulae','FS',[2,2,2,3,4,4]],['Writing formulae','FD',[2,3,2,3,3]],
 ['Rearranging formulae: simple','RS',[3,3,3,4,3,4,3]],['Rearranging formulae: harder','RH',[6,6,6,7,6,7]],
 ['Identities','ID',[5,6,5,6,6,7]],['Algebraic proof','PF',[4,4,5,5,5,6]],
 ['Inequalities and integers','IN',[2,2,3,3,3,2]],['Solving inequalities','IS',[4,4,4,5,5,5,5]],['Inequalities: harder','II',[6,6,6,5]],
 ['Equations with brackets','BR',[3,4,4,5,4,5]],['Unknown on both sides','BS',[3,3,4,4,3]],['Forming equations','FM',[3,3,4,4,3,4]],
 ['Mixed substitution','EX',[2,3,3,3]],['Inequalities with integers 2','IQ',[4,4,5,4]],
 ['Substitution and formulae boss mix','X1',null,4],['Formulae and proof boss mix','X2',null,6],['Inequalities and equations boss mix','X3',null,7]
];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k+': '+ds.length+' vs '+VN[k]);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__al={QT,POOL,ENT,VN};

REG.push({id:'algebra',name:'Algebra Arena',emoji:'🧮',color:'#1971c2',cat:'Algebra',qmeta,
 desc:'GCSE algebra skills: substitution, collecting like terms, formulae and rearranging, identities and proof, inequalities with integer solutions, equations with brackets and forming equations. Every question is easy, medium or hard.',
 skills:['substitution','collecting terms','formulae','rearranging formulae','identities and proof','inequalities','equations with brackets','forming equations'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'Read the question, tap the box and use the calculator pad to work it out, then press ✓. Use the − key for negative answers. Wrong? Keep trying: after three tries you get a hint.',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M16 56l22-34M38 56L16 22"/><path d="M58 30h30M58 46h30"/><path d="M100 22v34M92 39h16"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Algebra star!'});}});
})();
