/* ---------- animated lessons for Function Factory (“🎓 Show me how”) ----------
   fn-value, fn-comp, fn-inverse.  TM_FN maps question groups onto them. */
const TM_FN={};
(function(){
const sg=n=>n<0?'−'+Math.abs(n):String(n);
const hl=(s,col)=>`<span style="color:${col||'#e03131'};font-weight:900">${s}</span>`;
const LN=rows=>rows.map((r,i)=>ctr(tt('l'+i,r,0,2+i*28,{sz:21})));
const par=n=>n<0?'('+sg(n)+')':String(n);
const lin=(a,b)=>`${a===1?'':a}x${b?(b>0?' + ':' − ')+Math.abs(b):''}`;
TUTREG['fn-value']={name:'finding a function value',tags:['fn-val'],gen:()=>({a:R(2,6),b:R(-8,9),t:pick([-4,-3,-2,-1,1,2,3,4,5,6])}),frames:({a,b,t})=>{
  const F=[],e=`f(x) = ${lin(a,b)}`,v=a*t+b;
  F.push(TF(`${e}. We want f(${sg(t)}).`,`f(${sg(t)}) = ?`,LN([e,`find  f(${sg(t)})`])));
  F.push(TF(`f(${sg(t)}) means: put ${sg(t)} in the place of every x.`,`replace x by ${sg(t)}`,LN([e,`f(${hl(sg(t))}) = ${a} × ${hl(par(t))}${b?(b>0?' + ':' − ')+Math.abs(b):''}`])));
  F.push(TF(`Multiply first: ${a} × ${par(t)} = ${sg(a*t)}.`,`${a} × ${par(t)} = ${sg(a*t)}`,LN([e,`f(${sg(t)}) = ${a} × ${par(t)}${b?(b>0?' + ':' − ')+Math.abs(b):''}`,`= ${hl(sg(a*t))}${b?(b>0?' + ':' − ')+Math.abs(b):''}`])));
  F.push(TF(`Then ${b?(b>0?'add':'subtract')+' '+Math.abs(b):'that is the answer'}: ${sg(a*t)}${b?(b>0?' + ':' − ')+Math.abs(b):''} = ${sg(v)}.`,`f(${sg(t)}) = ${sg(v)}`,LN([e,`f(${sg(t)}) = ${sg(a*t)}${b?(b>0?' + ':' − ')+Math.abs(b):''}`,hl(`f(${sg(t)}) = ${sg(v)}`,'#2f9e44')])));
  return{title:'Finding f(a number)',frames:F};}};
TUTREG['fn-comp']={name:'composite functions',tags:['fn-comp'],gen:()=>({a:R(1,6),b:R(2,5),t:R(1,6),fg:R(0,1)===1}),frames:({a,b,t,fg})=>{
  const f=`f(x) = x + ${a}`,g=`g(x) = ${b}x`,F=[];const first=fg?'g':'f',second=fg?'f':'g',name=fg?'fg':'gf';
  const inner=fg?b*t:t+a,outer=fg?inner+a:b*inner;
  F.push(TF(`${f} and ${g}. We want ${name}(${t}).`,`${name}(${t}) = ?`,LN([f,g,`find ${name}(${t})`])));
  F.push(TF(`${name}(${t}) means ${first===second?'':second+'('+first+'('+t+'))'}. Work from the inside out: do ${first} first, then ${second}.`,`${first} first, then ${second}`,LN([f,g,`${name}(${t}) = ${second}(${hl(first+'('+t+')')})`])));
  F.push(TF(`${first}(${t}) = ${fg?b+' × '+t:t+' + '+a} = ${inner}.`,`${first}(${t}) = ${inner}`,LN([f,g,`${first}(${t}) = ${hl(inner)}`])));
  F.push(TF(`Now put ${inner} into ${second}: ${second}(${inner}) = ${fg?inner+' + '+a:b+' × '+inner} = ${outer}.`,`${second}(${inner}) = ${outer}`,LN([f,g,`${first}(${t}) = ${inner}`,`${second}(${inner}) = ${hl(outer)}`])));
  F.push(TF(`So ${name}(${t}) = ${outer}. Notice that ${fg?'gf':'fg'}(${t}) is usually different: the order matters.`,`${name}(${t}) = ${outer}`,LN([hl(`${name}(${t}) = ${outer}`,'#2f9e44'),`${fg?'gf':'fg'}(${t}) = ${fg?b*(t+a):b*t+a}  (different!)`])));
  return{title:'Composite functions',frames:F};}};
TUTREG['fn-inverse']={name:'inverse functions',tags:['fn-inv'],gen:()=>({a:R(2,6),b:R(1,9),s:R(1,9)}),frames:({a,b,s})=>{
  const e=`f(x) = ${a}x + ${b}`,y=a*s+b,F=[];
  F.push(TF(`${e}. Find f inverse of ${y}. That means: which input gives the output ${y}?`,`f⁻¹(${y}) = ?`,LN([e,`find  f⁻¹(${y})`])));
  F.push(TF(`Draw f as a machine. Start with x, multiply by ${a}, then add ${b}.`,`x → ×${a} → +${b}`,LN([e,`x  →  ×${a}  →  +${b}  →  ${y}`])));
  F.push(TF(`To go backwards, reverse the steps and do the opposite of each one. Start from ${y}.`,`undo the machine`,LN([e,`x  →  ×${a}  →  +${b}  →  ${hl(y)}`,`${hl('undo:')}  ${y}  →  −${b}  →  ÷${a}`])));
  F.push(TF(`Undo the add ${b}: ${y} − ${b} = ${a*s}.`,`${y} − ${b} = ${a*s}`,LN([e,`x → ×${a} → +${b} → ${y}`,`${y}  →  −${b}  →  ${hl(a*s)}`])));
  F.push(TF(`Undo the times ${a}: ${a*s} ÷ ${a} = ${s}.`,`${a*s} ÷ ${a} = ${s}`,LN([e,`x → ×${a} → +${b} → ${y}`,`${y}  →  −${b}  →  ${a*s}  →  ÷${a}  →  ${hl(s)}`])));
  F.push(TF(`So f inverse of ${y} is ${s}. Check: f(${s}) = ${a} × ${s} + ${b} = ${y}.`,`f⁻¹(${y}) = ${s}`,LN([hl(`f⁻¹(${y}) = ${s}`,'#2f9e44'),`check: f(${s}) = ${a*s} + ${b} = ${y} ✓`])));
  return{title:'Inverse functions',frames:F};}};
Object.assign(TM_FN,{FV:'fn-value',CP:'fn-comp',IN:'fn-inverse'});
})();
