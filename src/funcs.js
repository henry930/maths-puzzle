/* ---------- Function Factory: functions ----------
   Function notation, composite and inverse functions, domain and range, graph transformations, reading graphs of f(x).
   Answers are numbers typed on the calculator pad. Game id: funcs. */
(function(){
const TAG={'fn-val':['function notation and values','函數記號與求值'],'fn-solve':['solving f(x) = k','解 f(x) = k'],'fn-comp':['composite functions','複合函數'],'fn-inv':['inverse functions','反函數'],'fn-graph':['reading graphs of functions','讀函數圖象'],'fn-trans':['transforming graphs','圖象變換'],'fn-dom':['domain and range','定義域與值域'],'fn-mach':['function machines','函數機'],'fn-word':['functions in context','函數應用題']};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'algebra',en:TAG[k][0],zh:TAG[k][1]};});
const r6=x=>Math.round(x*1e6)/1e6;
const int=g=>{let r;for(let i=0;i<400;i++){r=g();if(r)return r;}return g()||{};};
const X=(steps,res)=>steps.join('<br>')+'<br><b>Answer: '+res+'</b>';
const O=(vis,q,ans,steps,res,t)=>({vis,q,ans:r6(ans),ex:X(steps,res),t});
const ex=s=>`<div class="ch-big nn-ex">${s}</div>`;
const fr=(n,d)=>`<span class="fr"><i>${n}</i><i>${d}</i></span>`;
const sg=n=>n<0?'−'+(-n):String(n);
const co=a=>a===1?'':a===-1?'−':String(a);
const lin=(a,b)=>`${co(a)}x${b?(b<0?' − ':' + ')+Math.abs(b):''}`;     /* ax + b */
const par=n=>n<0?`(${sg(n)})`:String(n);
const FQ=(a,b,c)=>`${co(a)}x²${b?(b<0?' − ':' + ')+(Math.abs(b)===1?'':Math.abs(b))+'x':''}${c?(c<0?' − ':' + ')+Math.abs(c):''}`;
const SIGN='<br><small>(it may be negative: use the − key)</small>';
const rs=(a,b)=>{let v=0;while(!v)v=R(a,b)*(R(0,1)?1:-1);return v;};
const rp=R;
const QT={},VN={},DS={};
const att=(r,id,i)=>{const k=typeof TM_FN!=='undefined'&&typeof tutBtn!=='undefined'&&(TM_FN[id+'~'+i]||TM_FN[id]);if(k&&r.vis!=null)r.vis+=tutBtn(k);return r;};
const defV=(id,arr)=>{DS[id]=arr.map(a=>a[0]);const g=arr.map(a=>()=>int(a[1]));VN[id]=g.length;QT[id]=()=>{const i=R(0,g.length-1),r=g[i]();r.v=id+'.'+i;return att(r,id,i);};g.forEach((f,i)=>{QT[id+'~'+i]=()=>{const r=f();r.v=id+'.'+i;return att(r,id,i);};});};
const F=(s)=>`f(x) = ${s}`;
const gfig=(fn,x0,x1,y0,y1)=>{const p=FG.plane({x0,x1,y0,y1});p.curve(fn);return p.svg();};
const lineG=(m,c)=>gfig(x=>m*x+c,-6,8,-8,12);

defV('FV',[
 [1,()=>{const a=rp(2,6),b=rp(1,9),t=rp(1,6);return O(ex(F(lin(a,b))),`<b>${F(lin(a,b))}</b>. Find <b>f(${t})</b>.`,a*t+b,[`${a} × ${t} + ${b}`],`${a*t+b}`,['fn-val']);}],
 [1,()=>{const a=rp(2,6),b=rp(1,9),t=rp(1,9);return O(ex(F(lin(a,-b))),`<b>${F(lin(a,-b))}</b>. Find <b>f(${t})</b>.${SIGN}`,a*t-b,[`${a} × ${t} − ${b}`],sg(a*t-b),['fn-val']);}],
 [2,()=>{const a=rp(2,5),b=rp(1,9),t=rp(1,5);return O(ex(F(lin(a,b))),`<b>${F(lin(a,b))}</b>. Find <b>f(−${t})</b>.${SIGN}`,-a*t+b,[`${a} × (−${t}) + ${b}`],sg(-a*t+b),['fn-val']);}],
 [2,()=>{const b=rp(1,9),t=rp(2,7);return O(ex(F(`x² + ${b}`)),`<b>${F(`x² + ${b}`)}</b>. Find <b>f(${t})</b>.`,t*t+b,[`${t}² + ${b}`],`${t*t+b}`,['fn-val']);}],
 [3,()=>{const a=rp(2,4),b=rp(1,9),t=rp(1,5);return O(ex(F(`${a}x² − ${b}`)),`<b>${F(`${a}x² − ${b}`)}</b>. Find <b>f(−${t})</b>.${SIGN}`,a*t*t-b,[`${a} × (−${t})² − ${b}`],sg(a*t*t-b),['fn-val']);}],
 [3,()=>{const a=rp(2,5),b=rp(1,9),t=rp(1,6);return O(ex(F(`x² − ${a}x + ${b}`)),`<b>${F(`x² − ${a}x + ${b}`)}</b>. Find <b>f(${t})</b>.${SIGN}`,t*t-a*t+b,[`${t}² − ${a} × ${t} + ${b}`],sg(t*t-a*t+b),['fn-val']);}],
 [3,()=>{const d=rp(2,6),e=rp(1,5),b=rp(1,9),t=d;const a=d*e;return O(ex(F(`${fr(a,'x')} + ${b}`)),`<b>${F(`${fr(a,'x')} + ${b}`)}</b>. Find <b>f(${t})</b>.`,e+b,[`${a} ÷ ${t} + ${b}`],`${e+b}`,['fn-val']);}],
 [4,()=>{const a=rp(1,6),s=rp(2,6);return O(ex(F(`√(x + ${a})`)),`<b>${F(`√(x + ${a})`)}</b>. Find <b>f(${s*s-a})</b>.`,s,[`√${s*s}`],`${s}`,['fn-val']);}],
 [3,()=>{const t=rp(1,6);return O(ex(F('2<sup>x</sup>')),`<b>${F('2<sup>x</sup>')}</b>. Find <b>f(${t})</b>.`,2**t,[`2<sup>${t}</sup>`],`${2**t}`,['fn-val']);}],
 [3,()=>{const a=rp(1,5),t=rp(1,5);return O(ex(F(`(x + ${a})²`)),`<b>${F(`(x + ${a})²`)}</b>. Find <b>f(${t})</b>.`,(t+a)**2,[`(${t} + ${a})²`],`${(t+a)**2}`,['fn-val']);}],
 [3,()=>{const a=rp(10,30),t=rp(1,5);return O(ex(F(`${a} − x²`)),`<b>${F(`${a} − x²`)}</b>. Find <b>f(${t})</b>.${SIGN}`,a-t*t,[`${a} − ${t}²`],sg(a-t*t),['fn-val']);}],
 [2,()=>{const t=rp(-3,3);return O(ex(F('x³')),`<b>${F('x³')}</b>. Find <b>f(${sg(t)})</b>.${SIGN}`,t**3,[`${par(t)}³`],sg(t**3),['fn-val']);}],
 [4,()=>{const b=rp(1,5),u=rp(1,4),v=rp(1,4);return O(ex(F(`x² + ${b}`)),`<b>${F(`x² + ${b}`)}</b>. Find <b>f(${u}) + f(${v})</b>.`,u*u+v*v+2*b,[`f(${u}) = ${u*u+b}`,`f(${v}) = ${v*v+b}`],`${u*u+v*v+2*b}`,['fn-val']);}],
 [4,()=>{const a=rp(2,5),b=rp(1,8),u=rp(1,6),v=rp(1,6);return O(ex(F(lin(a,b))),`<b>${F(lin(a,b))}</b>. Find <b>f(${u+v}) − f(${u})</b>.`,a*v,[`f(${u+v}) = ${a*(u+v)+b}`,`f(${u}) = ${a*u+b}`],`${a*v}`,['fn-val']);}],
 [4,()=>{const a=rp(2,5),b=rp(1,8),t=rp(1,5);return O(ex(F(lin(a,b))),`<b>${F(lin(a,b))}</b>. Find <b>f(2t)</b> when <b>t = ${t}</b>.`,a*2*t+b,[`f(${2*t}) = ${a} × ${2*t} + ${b}`],`${a*2*t+b}`,['fn-val']);}]
]);
defV('FS',[
 [2,()=>{const a=rp(2,6),b=rp(1,9),s=rp(1,9);return O(ex(`${F(lin(a,b))}<br>f(x) = ${a*s+b}`),`<b>${F(lin(a,b))}</b>. Solve <b>f(x) = ${a*s+b}</b>.`,s,[`${lin(a,b)} = ${a*s+b}`],`${s}`,['fn-solve']);}],
 [3,()=>{const a=rp(2,6),b=rp(1,9),s=rp(1,9);return O(ex(`${F(lin(a,-b))}<br>f(x) = ${a*s-b}`),`<b>${F(lin(a,-b))}</b>. Solve <b>f(x) = ${a*s-b}</b>.`,s,[`${lin(a,-b)} = ${a*s-b}`],`${s}`,['fn-solve']);}],
 [3,()=>{const b=rp(1,9),s=rp(2,8);return O(ex(`${F(`x² + ${b}`)}<br>f(x) = ${s*s+b}, x > 0`),`<b>${F(`x² + ${b}`)}</b>. Solve <b>f(x) = ${s*s+b}</b> for <b>x > 0</b>.`,s,[`x² = ${s*s}`],`${s}`,['fn-solve']);}],
 [4,()=>{const a=rp(2,8),s=rp(2,8);return O(ex(`${F(fr(a*s,'x'))}<br>f(x) = ${a}`),`<b>${F(fr(a*s,'x'))}</b>. Solve <b>f(x) = ${a}</b>.`,s,[`x = ${a*s} ÷ ${a}`],`${s}`,['fn-solve']);}],
 [5,()=>{const a=rp(2,5),s=rp(2,9),b=(1-a)*s;return O(ex(`${F(lin(a,b))}<br>f(x) = x`),`<b>${F(lin(a,b))}</b>. Solve <b>f(x) = x</b>.`,s,[`${lin(a,b)} = x`,`${a-1}x = ${-b}`],`${s}`,['fn-solve']);}],
 [3,()=>{const n=rp(2,7);return O(ex(`${F('2<sup>x</sup>')}<br>f(x) = ${2**n}`),`<b>${F('2<sup>x</sup>')}</b>. Solve <b>f(x) = ${2**n}</b>.`,n,[`2<sup>${n}</sup> = ${2**n}`],`${n}`,['fn-solve']);}],
 [4,()=>{const a=rp(2,6),b=rp(1,9),t=rp(2,5);return O(ex(`${F(`${a}x + b`)}<br>f(${t}) = ${a*t+b}`),`<b>f(x) = ${a}x + b</b> and <b>f(${t}) = ${a*t+b}</b>. Find <b>b</b>.`,b,[`${a} × ${t} + b = ${a*t+b}`],`${b}`,['fn-solve']);}],
 [4,()=>{const a=rp(2,6),b=rp(1,9),t=rp(2,5);return O(ex(`${F(`ax + ${b}`)}<br>f(${t}) = ${a*t+b}`),`<b>f(x) = ax + ${b}</b> and <b>f(${t}) = ${a*t+b}</b>. Find <b>a</b>.`,a,[`${t}a + ${b} = ${a*t+b}`],`${a}`,['fn-solve']);}],
 [5,()=>{const a=rp(2,5),b=rp(1,9),p=rp(1,4);return O(ex(`f(x) = ax + b<br>f(1) = ${a+b}, f(2) = ${2*a+b}`),`<b>f(x) = ax + b</b>, <b>f(1) = ${a+b}</b> and <b>f(2) = ${2*a+b}</b>. Find <b>f(${p+4})</b>.`,a*(p+4)+b,[`a = ${2*a+b} − ${a+b} = ${a}`,`b = ${b}`],`${a*(p+4)+b}`,['fn-solve']);}]
]);
const fgv=(a,b,c,d)=>0;
defV('CP',[
 [3,()=>{const a=rp(1,6),b=rp(2,5),t=rp(1,6);return O(ex(`f(x) = x + ${a}<br>g(x) = ${b}x`),`<b>f(x) = x + ${a}</b> and <b>g(x) = ${b}x</b>. Find <b>fg(${t})</b>.`,b*t+a,[`g(${t}) = ${b*t}`,`f(${b*t}) = ${b*t+a}`],`${b*t+a}`,['fn-comp']);}],
 [3,()=>{const a=rp(1,6),b=rp(2,5),t=rp(1,6);return O(ex(`f(x) = x + ${a}<br>g(x) = ${b}x`),`<b>f(x) = x + ${a}</b> and <b>g(x) = ${b}x</b>. Find <b>gf(${t})</b>.`,b*(t+a),[`f(${t}) = ${t+a}`,`g(${t+a}) = ${b*(t+a)}`],`${b*(t+a)}`,['fn-comp']);}],
 [4,()=>{const a=rp(1,5),t=rp(1,5);return O(ex(`f(x) = x²<br>g(x) = x + ${a}`),`<b>f(x) = x²</b> and <b>g(x) = x + ${a}</b>. Find <b>fg(${t})</b>.`,(t+a)**2,[`g(${t}) = ${t+a}`,`f(${t+a}) = ${(t+a)**2}`],`${(t+a)**2}`,['fn-comp']);}],
 [4,()=>{const a=rp(1,5),t=rp(1,5);return O(ex(`f(x) = x²<br>g(x) = x + ${a}`),`<b>f(x) = x²</b> and <b>g(x) = x + ${a}</b>. Find <b>gf(${t})</b>.`,t*t+a,[`f(${t}) = ${t*t}`,`g(${t*t}) = ${t*t+a}`],`${t*t+a}`,['fn-comp']);}],
 [4,()=>{const a=rp(2,4),b=rp(1,6),t=rp(1,5);return O(ex(`f(x) = ${lin(a,b)}`),`<b>f(x) = ${lin(a,b)}</b>. Find <b>ff(${t})</b>.`,a*(a*t+b)+b,[`f(${t}) = ${a*t+b}`,`f(${a*t+b}) = ${a*(a*t+b)+b}`],`${a*(a*t+b)+b}`,['fn-comp']);}],
 [5,()=>{const a=rp(2,4),b=rp(1,6),t=rp(1,4);return O(ex(`f(x) = ${lin(a,b)}<br>g(x) = x²`),`<b>f(x) = ${lin(a,b)}</b> and <b>g(x) = x²</b>. Find <b>fg(${t})</b>.`,a*t*t+b,[`g(${t}) = ${t*t}`,`f(${t*t}) = ${a*t*t+b}`],`${a*t*t+b}`,['fn-comp']);}],
 [5,()=>{const a=rs(2,4),b=rp(1,6),c=rp(2,4),d=rp(1,6);if(a<0)return null;return O(ex(`f(x) = ${lin(a,b)}<br>g(x) = ${lin(c,d)}<br>fg(x) = ?x + ?`),`<b>f(x) = ${lin(a,b)}</b> and <b>g(x) = ${lin(c,d)}</b>. Write <b>fg(x) = px + q</b>. Find <b>p</b>.`,a*c,[`fg(x) = ${a}(${lin(c,d)}) + ${b}`],`${a*c}`,['fn-comp']);}],
 [6,()=>{const a=rp(2,4),b=rp(1,6),c=rp(2,4),d=rp(1,6);return O(ex(`f(x) = ${lin(a,b)}<br>g(x) = ${lin(c,d)}<br>fg(x) = ?x + ?`),`<b>f(x) = ${lin(a,b)}</b> and <b>g(x) = ${lin(c,d)}</b>. Write <b>fg(x) = px + q</b>. Find <b>q</b>.`,a*d+b,[`fg(x) = ${a}(${lin(c,d)}) + ${b}`,`= ${a*c}x + ${a*d+b}`],`${a*d+b}`,['fn-comp']);}],
 [6,()=>{const a=rp(2,4),b=rp(1,6),c=rp(2,4),d=rp(1,6);return O(ex(`f(x) = ${lin(a,b)}<br>g(x) = ${lin(c,d)}<br>gf(x) = ?x + ?`),`<b>f(x) = ${lin(a,b)}</b> and <b>g(x) = ${lin(c,d)}</b>. Write <b>gf(x) = px + q</b>. Find <b>q</b>.`,c*b+d,[`gf(x) = ${c}(${lin(a,b)}) + ${d}`],`${c*b+d}`,['fn-comp']);}],
 [6,()=>{const a=rp(2,4),b=rp(1,6),c=rp(2,4),s=rp(1,8);return O(ex(`f(x) = ${lin(a,b)}<br>g(x) = ${c}x<br>fg(x) = ${a*c*s+b}`),`<b>f(x) = ${lin(a,b)}</b> and <b>g(x) = ${c}x</b>. Solve <b>fg(x) = ${a*c*s+b}</b>.`,s,[`fg(x) = ${a*c}x + ${b}`],`${s}`,['fn-comp','fn-solve']);}],
 [7,()=>{const a=rp(1,4),s=rp(1,5);return O(ex(`f(x) = x²<br>g(x) = x + ${a}<br>fg(x) = ${(s+a)**2}`),`<b>f(x) = x²</b> and <b>g(x) = x + ${a}</b>. Solve <b>fg(x) = ${(s+a)**2}</b>. Give the <b>larger</b> solution.`,s,[`(x + ${a})² = ${(s+a)**2}`,`x + ${a} = ±${s+a}`],`${s}`,['fn-comp','fn-solve']);}],
 [5,()=>{const y=R(0,2);let a,b,c,d,ans;if(y===0){a=rp(1,5);b=rp(1,5);c=1;d=1;ans=1;return O(ex(`f(x) = x + ${a}<br>g(x) = x + ${b}`),`<b>f(x) = x + ${a}</b> and <b>g(x) = x + ${b}</b>. Is <b>fg(x) = gf(x)</b>? Type 1 for yes, 0 for no.`,1,[`fg(x) = x + ${a+b} and gf(x) = x + ${a+b}`],'yes (1)',['fn-comp']);}if(y===1){a=rp(2,5);b=rp(2,5);return O(ex(`f(x) = ${a}x<br>g(x) = ${b}x`),`<b>f(x) = ${a}x</b> and <b>g(x) = ${b}x</b>. Is <b>fg(x) = gf(x)</b>? Type 1 for yes, 0 for no.`,1,[`Both are ${a*b}x`],'yes (1)',['fn-comp']);}a=rp(2,4);b=rp(1,5);d=rp(2,4);return O(ex(`f(x) = ${lin(a,b)}<br>g(x) = ${d}x`),`<b>f(x) = ${lin(a,b)}</b> and <b>g(x) = ${d}x</b>. Is <b>fg(x) = gf(x)</b>? Type 1 for yes, 0 for no.`,0,[`fg(x) = ${a*d}x + ${b}`,`gf(x) = ${a*d}x + ${d*b}`],'no (0)',['fn-comp']);}],
 [6,()=>{const a=rp(1,4),b=rp(1,4),t=rp(1,4);return O(ex(`f(x) = x² + ${a}<br>g(x) = ${b}x`),`<b>f(x) = x² + ${a}</b> and <b>g(x) = ${b}x</b>. Find <b>fg(${t})</b>.`,(b*t)**2+a,[`g(${t}) = ${b*t}`,`f(${b*t}) = ${(b*t)**2+a}`],`${(b*t)**2+a}`,['fn-comp']);}],
 [7,()=>{const a=rp(2,5),b=rp(1,4),t=rp(1,3);return O(ex(`f(x) = ${a}x<br>g(x) = x² + ${b}`),`<b>f(x) = ${a}x</b> and <b>g(x) = x² + ${b}</b>. Find <b>gf(${t})</b>.`,(a*t)**2+b,[`f(${t}) = ${a*t}`,`g(${a*t}) = ${(a*t)**2+b}`],`${(a*t)**2+b}`,['fn-comp']);}]
]);
defV('IN',[
 [2,()=>{const a=rp(1,9),t=rp(a+1,20);return O(ex(`f(x) = x + ${a}`),`<b>f(x) = x + ${a}</b>. Find <b>f⁻¹(${t})</b>.`,t-a,[`Undo + ${a}: ${t} − ${a}`],`${t-a}`,['fn-inv']);}],
 [2,()=>{const a=rp(2,9),s=rp(2,9);return O(ex(`f(x) = ${a}x`),`<b>f(x) = ${a}x</b>. Find <b>f⁻¹(${a*s})</b>.`,s,[`Undo × ${a}: ${a*s} ÷ ${a}`],`${s}`,['fn-inv']);}],
 [3,()=>{const a=rp(2,6),b=rp(1,9),s=rp(1,9);return O(ex(`f(x) = ${lin(a,b)}`),`<b>f(x) = ${lin(a,b)}</b>. Find <b>f⁻¹(${a*s+b})</b>.`,s,[`Undo + ${b}: ${a*s}`,`Undo × ${a}: ${s}`],`${s}`,['fn-inv']);}],
 [3,()=>{const a=rp(2,6),b=rp(1,9),s=rp(1,9);return O(ex(`f(x) = ${lin(a,-b)}`),`<b>f(x) = ${lin(a,-b)}</b>. Find <b>f⁻¹(${a*s-b})</b>.`,s,[`Undo − ${b}: ${a*s}`,`Undo × ${a}: ${s}`],`${s}`,['fn-inv']);}],
 [4,()=>{const a=rp(2,6),b=rp(1,9);return O(ex(`f(x) = ${lin(a,b)}<br>f⁻¹(x) = (x − ?) ÷ ${a}`),`<b>f(x) = ${lin(a,b)}</b>. Then <b>f⁻¹(x) = (x − ?) ÷ ${a}</b>. Find <b>?</b>.`,b,[`y = ${a}x + ${b}`,`x = (y − ${b}) ÷ ${a}`],`${b}`,['fn-inv']);}],
 [4,()=>{const a=rp(2,6),b=rp(1,9);return O(ex(`f(x) = ${lin(a,b)}<br>f⁻¹(x) = (x − ${b}) ÷ ?`),`<b>f(x) = ${lin(a,b)}</b>. Then <b>f⁻¹(x) = (x − ${b}) ÷ ?</b>. Find <b>?</b>.`,a,[`x = (y − ${b}) ÷ ${a}`],`${a}`,['fn-inv']);}],
 [4,()=>{const a=rp(2,5),b=rp(1,6),t=rp(2,8);return O(ex(`f(x) = ${fr(`x + ${b}`,a)}`),`<b>f(x) = ${fr(`x + ${b}`,a)}</b>. Find <b>f⁻¹(${t})</b>.`,a*t-b,[`y = (x + ${b}) ÷ ${a}`,`x = ${a}y − ${b}`],`${a*t-b}`,['fn-inv']);}],
 [4,()=>{const a=rp(2,8),s=rp(2,6);return O(ex(`f(x) = ${fr(a*s,'x')}`),`<b>f(x) = ${fr(a*s,'x')}</b>. Find <b>f⁻¹(${a})</b>.`,s,[`f⁻¹(x) = ${a*s} ÷ x`],`${s}`,['fn-inv']);}],
 [4,()=>{const s=rp(2,6);return O(ex(`f(x) = x³`),`<b>f(x) = x³</b>. Find <b>f⁻¹(${s**3})</b>.`,s,[`Cube root of ${s**3}`],`${s}`,['fn-inv']);}],
 [4,()=>{const s=rp(2,12);return O(ex(`f(x) = √x`),`<b>f(x) = √x</b>. Find <b>f⁻¹(${s})</b>.`,s*s,[`Square ${s}`],`${s*s}`,['fn-inv']);}],
 [5,()=>{const a=rp(1,9),s=rp(2,9);return O(ex(`f(x) = x² − ${a}, x > 0`),`<b>f(x) = x² − ${a}</b> for <b>x > 0</b>. Find <b>f⁻¹(${s*s-a})</b>.`,s,[`x² = ${s*s}`],`${s}`,['fn-inv']);}],
 [3,()=>{const a=rp(2,6),b=rp(1,9),t=rp(1,9);return O(ex(`f(x) = ${lin(a,b)}`),`<b>f(x) = ${lin(a,b)}</b>. Find <b>f⁻¹(f(${t}))</b>.`,t,[`f⁻¹ undoes f`],`${t}`,['fn-inv']);}],
 [4,()=>{const a=rp(10,30),t=rp(1,9);return O(ex(`f(x) = ${a} − x`),`<b>f(x) = ${a} − x</b>. Find <b>f⁻¹(${t})</b>.`,a-t,[`f is its own inverse`,`${a} − ${t}`],`${a-t}`,['fn-inv']);}],
 [5,()=>{const a=rp(2,5),s=rp(1,6);return O(ex(`f(x) = ${lin(a,-a*s)}`),`<b>f(x) = ${lin(a,-a*s)}</b>. Find <b>f⁻¹(0)</b>.`,s,[`Solve ${lin(a,-a*s)} = 0`],`${s}`,['fn-inv','fn-solve']);}],
 [6,()=>{const a=rp(2,5),b=rp(1,6),c=rp(2,4),d=rp(1,6),s=rp(1,6);if((c*s+d-b)%a)return null;return O(ex(`f(x) = ${lin(a,b)}<br>g(x) = ${lin(c,d)}`),`<b>f(x) = ${lin(a,b)}</b> and <b>g(x) = ${lin(c,d)}</b>. Find <b>f⁻¹g(${s})</b>.`,(c*s+d-b)/a,[`g(${s}) = ${c*s+d}`,`f⁻¹(${c*s+d}) = (${c*s+d} − ${b}) ÷ ${a}`],`${r6((c*s+d-b)/a)}`,['fn-inv','fn-comp']);}]
]);
defV('GR',[
 [1,()=>{const m=rp(1,3),c=rp(-3,3),t=rp(-2,3);return O(lineG(m,c,[[t,m*t+c]]),`The graph shows <b>y = f(x)</b>. Read off <b>f(${t})</b>.${SIGN}`,m*t+c,[`Go to x = ${t} and read the height`],sg(m*t+c),['fn-graph','fn-val']);}],
 [2,()=>{const m=rp(1,3),c=rp(-3,3),t=rp(-2,3);return O(lineG(m,c,[[t,m*t+c]]),`The graph shows <b>y = f(x)</b>. Solve <b>f(x) = ${m*t+c}</b>.${SIGN}`,t,[`Go to height ${m*t+c} and read x`],sg(t),['fn-graph','fn-solve']);}],
 [3,()=>{const m=rp(1,3),c=rp(-3,3),t=rp(-2,3);return O(lineG(m,c,[[t,m*t+c]]),`The graph shows <b>y = f(x)</b>. Find <b>f⁻¹(${m*t+c})</b>.${SIGN}`,t,[`f⁻¹(${m*t+c}) is the x that gives ${m*t+c}`],sg(t),['fn-graph','fn-inv']);}],
 [3,()=>{const h=rp(-2,3),k=rp(-3,3),t=R(1,2)*(R(0,1)?1:-1);const f=x=>(x-h)**2+k;return O(gfig(f,-6,8,-5,14,[[h+t,f(h+t)]]),`The graph shows <b>y = f(x)</b>. Read off <b>f(${h+t})</b>.${SIGN}`,f(h+t),[`Go to x = ${h+t} and read the height`],sg(f(h+t)),['fn-graph','fn-val']);}],
 [4,()=>{const h=rp(-2,3),k=rp(-3,3);const f=x=>(x-h)**2+k;return O(gfig(f,-6,8,-5,14,[[h,k]]),`The graph shows <b>y = f(x)</b>. Its lowest point is at <b>(a, b)</b>. Find <b>a</b>.${SIGN}`,h,[`The lowest point is at x = ${h}`],sg(h),['fn-graph']);}],
 [4,()=>{const h=rp(-2,3),k=rp(-3,3);const f=x=>(x-h)**2+k;return O(gfig(f,-6,8,-5,14,[[h,k]]),`The graph shows <b>y = f(x)</b>. Its lowest point is at <b>(a, b)</b>. Find <b>b</b>.${SIGN}`,k,[`The lowest point is at y = ${k}`],sg(k),['fn-graph','fn-dom']);}],
 [5,()=>{const m=rp(1,3),c=rp(-3,3),t=rp(-1,2);const f=x=>m*x+c;const p=FG.plane({x0:-6,x1:8,y0:-8,y1:12});p.curve(f);return O(p.svg(),`The graph shows <b>y = f(x)</b>. Find <b>f(f(${t}))</b>.${SIGN}`,f(f(t)),[`f(${t}) = ${f(t)}`,`f(${f(t)}) = ${f(f(t))}`],sg(f(f(t))),['fn-graph','fn-comp']);}],
 [5,()=>{const m=rp(1,3),c=rp(-3,2),s=rp(-2,3),n=m+rp(1,2),d=m*s+c-n*s;const p=FG.plane({x0:-6,x1:8,y0:-8,y1:12});p.curve(x=>m*x+c).curve(x=>n*x+d,FG.C.g);return O(p.svg(),`The graph shows <b>y = f(x)</b> and <b>y = g(x)</b>. Solve <b>f(x) = g(x)</b>.${SIGN}`,s,[`The lines cross at x = ${s}`],sg(s),['fn-graph','fn-solve']);}],
 [6,()=>{const h=rp(1,3),k=rp(1,3);const f=x=>(x-h)**2-k*k;const r=h+k;return O(gfig(f,-6,8,-10,14,[[h-k,0],[h+k,0]]),`The graph shows <b>y = f(x)</b>. It crosses the x-axis at two points. Solve <b>f(x) = 0</b> and give the <b>larger</b> value.`,r,[`The graph meets y = 0 at x = ${h-k} and x = ${r}`],`${r}`,['fn-graph','fn-solve']);}]
]);
defV('TR',[
 [4,()=>{const a=rp(-3,4),b=rp(-3,4),c=rp(1,4);return O(ex(`y = f(x) has its lowest point at (${a}, ${b})`),`<b>y = f(x)</b> has its lowest point at <b>(${a}, ${b})</b>. Find the <b>y-coordinate</b> of the lowest point of <b>y = f(x) + ${c}</b>.${SIGN}`,b+c,[`+ ${c} moves the graph up ${c}`],sg(b+c),['fn-trans']);}],
 [4,()=>{const a=rp(-3,4),b=rp(-3,4),c=rp(1,4);return O(ex(`y = f(x) has its lowest point at (${a}, ${b})`),`<b>y = f(x)</b> has its lowest point at <b>(${a}, ${b})</b>. Find the <b>x-coordinate</b> of the lowest point of <b>y = f(x − ${c})</b>.${SIGN}`,a+c,[`f(x − ${c}) moves the graph right ${c}`],sg(a+c),['fn-trans']);}],
 [5,()=>{const a=rp(-3,4),b=rp(-3,4),c=rp(1,4);return O(ex(`y = f(x) has its lowest point at (${a}, ${b})`),`<b>y = f(x)</b> has its lowest point at <b>(${a}, ${b})</b>. Find the <b>x-coordinate</b> of the lowest point of <b>y = f(x + ${c})</b>.${SIGN}`,a-c,[`f(x + ${c}) moves the graph left ${c}`],sg(a-c),['fn-trans']);}],
 [5,()=>{const a=rp(-3,4),b=rp(-3,4),c=rp(1,4);return O(ex(`y = f(x) has its lowest point at (${a}, ${b})`),`<b>y = f(x)</b> has its lowest point at <b>(${a}, ${b})</b>. Find the <b>y-coordinate</b> of the lowest point of <b>y = f(x − ${c})</b>.${SIGN}`,b,[`Moving sideways does not change the height`],sg(b),['fn-trans']);}],
 [5,()=>{const a=rp(-3,4),b=rs(1,4),k=rp(2,3);return O(ex(`y = f(x) has a point (${a}, ${b})`),`<b>y = f(x)</b> passes through <b>(${a}, ${b})</b>. Find the <b>y-coordinate</b> of the matching point on <b>y = ${k}f(x)</b>.${SIGN}`,k*b,[`Stretch up by ${k}`],sg(k*b),['fn-trans']);}],
 [5,()=>{const a=rs(1,5),b=rs(1,5);return O(ex(`y = f(x) has a point (${a}, ${b})`),`<b>y = f(x)</b> passes through <b>(${a}, ${b})</b>. Find the <b>y-coordinate</b> of the matching point on <b>y = −f(x)</b>.${SIGN}`,-b,[`Reflect in the x-axis`],sg(-b),['fn-trans']);}],
 [5,()=>{const a=rs(1,5),b=rs(1,5);return O(ex(`y = f(x) has a point (${a}, ${b})`),`<b>y = f(x)</b> passes through <b>(${a}, ${b})</b>. Find the <b>x-coordinate</b> of the matching point on <b>y = f(−x)</b>.${SIGN}`,-a,[`Reflect in the y-axis`],sg(-a),['fn-trans']);}],
 [6,()=>{const a=rp(1,4)*2,b=rp(1,5);return O(ex(`y = f(x) has a point (${a}, ${b})`),`<b>y = f(x)</b> passes through <b>(${a}, ${b})</b>. Find the <b>x-coordinate</b> of the matching point on <b>y = f(2x)</b>.`,a/2,[`f(2x) squashes the graph to half the width`],`${a/2}`,['fn-trans']);}],
 [5,()=>{const r=rp(1,6),c=rp(1,4);return O(ex(`y = f(x) crosses the x-axis at x = ${r}`),`<b>y = f(x)</b> crosses the x-axis at <b>x = ${r}</b>. Where does <b>y = f(x + ${c})</b> cross the x-axis?${SIGN}`,r-c,[`Move left ${c}`],sg(r-c),['fn-trans']);}],
 [4,()=>{const h=rp(1,4);const p=FG.plane({x0:-6,x1:8,y0:-3,y1:12});p.curve(x=>x*x,FG.C.k).curve(x=>(x-h)**2,FG.C.a);return O(p.svg(),`The grey curve is <b>y = x²</b>. The blue curve is <b>y = (x − a)²</b>. Find <b>a</b>.`,h,[`The lowest point moved right ${h}`],`${h}`,['fn-trans','fn-graph']);}],
 [4,()=>{const k=rp(1,5);const p=FG.plane({x0:-6,x1:6,y0:-3,y1:14});p.curve(x=>x*x,FG.C.k).curve(x=>x*x+k,FG.C.a);return O(p.svg(),`The grey curve is <b>y = x²</b>. The blue curve is <b>y = x² + c</b>. Find <b>c</b>.`,k,[`The lowest point moved up ${k}`],`${k}`,['fn-trans','fn-graph']);}],
 [6,()=>{const h=rp(1,3),k=rp(1,4);const p=FG.plane({x0:-6,x1:8,y0:-3,y1:12});p.curve(x=>x*x,FG.C.k).curve(x=>(x-h)**2+k,FG.C.a);return O(p.svg(),`The grey curve is <b>y = x²</b>. The blue curve is a translation of it. The lowest point of the blue curve is at <b>(a, b)</b>. Find <b>a + b</b>.`,h+k,[`The lowest point is (${h}, ${k})`],`${h+k}`,['fn-trans','fn-graph']);}]
]);
defV('DM',[
 [3,()=>{const a=rp(1,9);return O(ex(F(fr(1,`x − ${a}`))),`<b>${F(fr(1,`x − ${a}`))}</b>. Which value of x cannot be used?`,a,[`The bottom would be 0`],`${a}`,['fn-dom']);}],
 [3,()=>{const a=rp(1,9);return O(ex(F(`√(x − ${a})`)),`<b>${F(`√(x − ${a})`)}</b>. What is the <b>smallest</b> value of x that can be used?`,a,[`x − ${a} must not be negative`],`${a}`,['fn-dom']);}],
 [4,()=>{const a=rp(1,9);return O(ex(F(`√(${a} − x)`)),`<b>${F(`√(${a} − x)`)}</b>. What is the <b>largest</b> value of x that can be used?`,a,[`${a} − x must not be negative`],`${a}`,['fn-dom']);}],
 [3,()=>{const c=rp(1,9);return O(ex(F(`x² + ${c}`)),`<b>${F(`x² + ${c}`)}</b>. What is the <b>smallest</b> output?`,c,[`x² is never below 0`],`${c}`,['fn-dom']);}],
 [4,()=>{const a=rs(1,5),c=rs(1,8);return O(ex(F(`(x ${a<0?'−':'+'} ${Math.abs(a)})² ${c<0?'−':'+'} ${Math.abs(c)}`)),`<b>${F(`(x ${a<0?'−':'+'} ${Math.abs(a)})² ${c<0?'−':'+'} ${Math.abs(c)}`)}</b>. What is the <b>smallest</b> output?${SIGN}`,c,[`The bracket squared is at least 0`],sg(c),['fn-dom']);}],
 [4,()=>{const c=rp(1,12);return O(ex(F(`${c} − x²`)),`<b>${F(`${c} − x²`)}</b>. What is the <b>largest</b> output?`,c,[`x² is at least 0`],`${c}`,['fn-dom']);}],
 [3,()=>{const a=rp(2,5),b=rp(1,6),n=rp(3,6);return O(ex(`${F(lin(a,b))} for x = 1, 2, 3, … ${n}`),`<b>${F(lin(a,b))}</b> with the inputs <b>1, 2, 3, … ${n}</b>. What is the <b>largest</b> output?`,a*n+b,[`f(${n}) = ${a*n+b}`],`${a*n+b}`,['fn-dom']);}],
 [5,()=>{const a=rp(1,5),n=rp(3,7);return O(ex(`${F(`√(x + ${a})`)}`),`<b>${F(`√(x + ${a})`)}</b>. How many whole numbers from <b>−${a}</b> to <b>${n}</b> (including both) can be used?`,n+a+1,[`All of them: ${n} − (−${a}) + 1`],`${n+a+1}`,['fn-dom']);}],
 [5,()=>{const m=rp(2,8);return O(ex(F(fr(1,`x² − ${m*m}`))),`<b>${F(fr(1,`x² − ${m*m}`))}</b>. Two values of x cannot be used. Give the <b>positive</b> one.`,m,[`x² = ${m*m}`],`${m}`,['fn-dom']);}],
 [5,()=>{const a=rp(2,6),b=rp(1,5);return O(ex(F(fr(`x + 1`,`${a}x − ${a*b}`))),`<b>${F(fr(`x + 1`,`${a}x − ${a*b}`))}</b>. Which value of x cannot be used?`,b,[`${a}x − ${a*b} = 0`],`${b}`,['fn-dom']);}]
]);
defV('MC',[
 [1,()=>{const a=rp(2,5),b=rp(1,9),t=rp(1,9);return O(ex(`${t} → [× ${a}] → [+ ${b}] → ?`),`Put <b>${t}</b> through the machine. What comes out?`,a*t+b,[`${t} × ${a} = ${a*t}`,`+ ${b}`],`${a*t+b}`,['fn-mach']);}],
 [2,()=>{const a=rp(2,5),b=rp(1,9),s=rp(1,9);return O(ex(`? → [× ${a}] → [+ ${b}] → ${a*s+b}`),`The machine <b>× ${a}</b> then <b>+ ${b}</b> gives <b>${a*s+b}</b>. What went in?`,s,[`Work backwards: − ${b}, then ÷ ${a}`],`${s}`,['fn-mach','fn-inv']);}],
 [3,()=>{const a=rp(2,5),b=rp(1,9),s=rp(2,9);return O(ex(`${a*s+b} → [− ${b}] → [÷ ${a}] → ?`),`Put <b>${a*s+b}</b> through the machine <b>− ${b}</b> then <b>÷ ${a}</b>. What comes out?`,s,[`${a*s+b} − ${b} = ${a*s}`,`÷ ${a}`],`${s}`,['fn-mach']);}],
 [3,()=>{const b=rp(1,9),t=rp(2,8);return O(ex(`${t} → [square] → [+ ${b}] → ?`),`Put <b>${t}</b> through the machine <b>square</b> then <b>+ ${b}</b>. What comes out?`,t*t+b,[`${t}² + ${b}`],`${t*t+b}`,['fn-mach']);}],
 [4,()=>{const b=rp(1,9),s=rp(2,8);return O(ex(`? → [square] → [+ ${b}] → ${s*s+b}`),`The machine <b>square</b> then <b>+ ${b}</b> gives <b>${s*s+b}</b>. What <b>positive</b> number went in?`,s,[`${s*s+b} − ${b} = ${s*s}`,`√${s*s}`],`${s}`,['fn-mach','fn-inv']);}],
 [4,()=>{const a=rp(2,4),b=rp(1,5),c=rp(2,4),t=rp(1,6);return O(ex(`${t} → [× ${a}] → [+ ${b}] → [× ${c}] → ?`),`Put <b>${t}</b> through the machine <b>× ${a}</b>, <b>+ ${b}</b>, then <b>× ${c}</b>. What comes out?`,(a*t+b)*c,[`${a*t}`,`${a*t+b}`,`${(a*t+b)*c}`],`${(a*t+b)*c}`,['fn-mach']);}]
]);
defV('EQ',[
 [3,()=>{const a=rp(2,5),b=rp(1,9),c=rp(1,4),s=rp(1,8),d=a*s+b-c*s;if(d<=0)return null;return O(ex(`f(x) = ${lin(a,b)}<br>g(x) = ${lin(c,d)}`),`<b>f(x) = ${lin(a,b)}</b> and <b>g(x) = ${lin(c,d)}</b>. Solve <b>f(x) = g(x)</b>.`,s,[`${lin(a,b)} = ${lin(c,d)}`],`${s}`,['fn-solve']);}],
 [5,()=>{const a=rp(1,5),b=rp(a+1,7);return O(ex(`f(x) = x²<br>g(x) = ${a+b}x − ${a*b}`),`<b>f(x) = x²</b> and <b>g(x) = ${a+b}x − ${a*b}</b>. Solve <b>f(x) = g(x)</b> and give the <b>larger</b> solution.`,b,[`x² − ${a+b}x + ${a*b} = 0`,`(x − ${a})(x − ${b}) = 0`],`${b}`,['fn-solve']);}],
 [5,()=>{const s=rp(1,5);return O(ex(`f(x) = x² − ${2*s}x + c`),`<b>f(x) = x² − ${2*s}x + c</b>. Find <b>?</b> so that <b>f(0) = f(?)</b>.`,2*s,[`The curve is symmetrical about x = ${s}`,`0 and ${2*s} are the same distance from ${s}`],`${2*s}`,['fn-solve','fn-graph']);}],
 [5,()=>{const m=rp(2,6),s=rp(1,6),a=rp(2,5);return O(ex(`f(x) = ${lin(a,0)}<br>g(x) = ${lin(1,m)}`),`<b>f(x) = ${a}x</b> and <b>g(x) = x + ${m}</b>. Solve <b>f(${s}) = g(x)</b>.`,a*s-m,[`f(${s}) = ${a*s}`,`x + ${m} = ${a*s}`],sg(a*s-m),['fn-solve','fn-val']);}],
 [6,()=>{const a=rp(2,4),b=rp(1,5),k=rp(1,4),s=rp(1,5);return O(ex(`f(x) = ${lin(a,b)}<br>f⁻¹(x) = ${s}`),`<b>f(x) = ${lin(a,b)}</b>. Solve <b>f⁻¹(x) = ${s}</b>.`,a*s+b,[`f⁻¹(x) = ${s} means x = f(${s})`],`${a*s+b}`,['fn-inv','fn-solve']);}],
 [6,()=>{const a=rp(2,4),b=rp(1,6),c=rp(1,6),s=rp(1,5);return O(ex(`f(x) = ${lin(a,b)}<br>g(x) = x + ${c}<br>gf(x) = ${a*s+b+c}`),`<b>f(x) = ${lin(a,b)}</b> and <b>g(x) = x + ${c}</b>. Solve <b>gf(x) = ${a*s+b+c}</b>.`,s,[`gf(x) = ${lin(a,b+c)}`],`${s}`,['fn-comp','fn-solve']);}],
 [7,()=>{const a=rp(2,4),s=rp(1,4);return O(ex(`f(x) = ${a}x + 1<br>ff(x) = ${a*(a*s+1)+1}`),`<b>f(x) = ${a}x + 1</b>. Solve <b>ff(x) = ${a*(a*s+1)+1}</b>.`,s,[`ff(x) = ${a*a}x + ${a+1}`],`${s}`,['fn-comp','fn-solve']);}],
 [7,()=>{const s=rp(2,6),a=rp(1,5);return O(ex(`f(x) = x²<br>g(x) = x − ${a}<br>gf(x) = ${s*s-a}`),`<b>f(x) = x²</b> and <b>g(x) = x − ${a}</b>. Solve <b>gf(x) = ${s*s-a}</b> and give the <b>positive</b> answer.`,s,[`x² − ${a} = ${s*s-a}`],`${s}`,['fn-comp','fn-solve']);}]
]);
defV('WD',[
 [3,()=>{const a=rp(3,9),b=rp(5,20),n=rp(2,9);return O(ex(`C(n) = ${a}n + ${b}`),`A plumber charges <b>C(n) = ${a}n + ${b}</b> pounds for <b>n</b> hours. Find <b>n</b> when the charge is <b>£${a*n+b}</b>.`,n,[`${a}n + ${b} = ${a*n+b}`],`${n}`,['fn-word','fn-inv']);}],
 [3,()=>{const c=rp(2,7)*5;return O(ex(`F(C) = 1.8C + 32`),`<b>F(C) = 1.8C + 32</b> converts °C to °F. Find <b>F(${c})</b>.`,1.8*c+32,[`1.8 × ${c} + 32`],`${r6(1.8*c+32)}`,['fn-word','fn-val']);}],
 [4,()=>{const c=rp(2,9)*5;return O(ex(`F(C) = 1.8C + 32`),`<b>F(C) = 1.8C + 32</b> converts °C to °F. Find <b>F⁻¹(${1.8*c+32})</b>, the temperature in °C.`,c,[`Undo + 32, then ÷ 1.8`],`${c}`,['fn-word','fn-inv']);}],
 [4,()=>{const a=rp(2,4),b=rp(1,5),t=rp(1,5);return O(ex(`f(x) = ${lin(a,b)}`),`A machine multiplies by <b>${a}</b> then adds <b>${b}</b>. It is used twice in a row, starting with <b>${t}</b>. What comes out?`,a*(a*t+b)+b,[`First: ${a*t+b}`,`Second: ${a*(a*t+b)+b}`],`${a*(a*t+b)+b}`,['fn-word','fn-comp']);}],
 [3,()=>{const a=rp(2,5),b=rp(1,9),s=rp(2,9);return O(ex(`${a}x − ${b} = ${a*s-b}`),`I think of a number, multiply it by ${a}, then subtract ${b}. I get <b>${a*s-b}</b>. What was my number?`,s,[`Work backwards`],`${s}`,['fn-word','fn-inv']);}]
]);
const MIXES={B1:['FV','FS','MC','DM'],B2:['CP','IN','GR','EQ'],B3:['FV','CP','IN','GR','TR','DM','EQ','WD']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});
const SK=[
 ['Function values','FV',DS.FV],['Solving f(x) = k','FS',DS.FS],['Composite functions','CP',DS.CP],['Inverse functions','IN',DS.IN],
 ['Reading graphs of f(x)','GR',DS.GR],['Transforming graphs','TR',DS.TR],['Domain and range','DM',DS.DM],['Function machines','MC',DS.MC],
 ['Equations with functions','EQ',DS.EQ],['Functions in context','WD',DS.WD],
 ['Values and machines boss mix','B1',null,4],['Composite and inverse boss mix','B2',null,6],['All functions boss mix','B3',null,7]
];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k+': '+ds.length+' vs '+VN[k]);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__fn={QT,POOL,ENT,VN};

REG.push({id:'funcs',name:'Function Factory',emoji:'⚙️',color:'#e8590c',cat:'Algebra',qmeta,
 desc:'GCSE functions: function notation, composite and inverse functions, function machines, domain and range, reading and transforming graphs of f(x). Many questions show the graph. Every question is easy, medium or hard.',
 skills:['function values','composite functions','inverse functions','domain and range','graph transformations','reading graphs'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><rect x="38" y="22" width="44" height="36" rx="6"/><path d="M8 40h30M82 40h30M104 33l8 7-8 7"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Function mastered!'});}});
})();
