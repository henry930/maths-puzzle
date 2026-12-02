/* ---------- Iteration Station: trial and improvement, iteration, calculator skills, expanding three brackets ----------
   Answers are numbers typed on the calculator pad. Game id: iterate. */
(function(){
const TAG={'it-trial':['trial and improvement','試錯法'],'it-iter':['iteration','迭代'],'it-calc':['calculator skills','計算機技巧'],'it-expand3':['expanding three brackets','展開三個括號']};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'algebra',en:TAG[k][0],zh:TAG[k][1]};});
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
const att=(r)=>r;
const defV=(id,arr)=>{DS[id]=arr.map(a=>a[0]);const g=arr.map(a=>()=>int(a[1]));VN[id]=g.length;QT[id]=()=>{const i=R(0,g.length-1),r=g[i]();r.v=id+'.'+i;return att(r,id,i);};g.forEach((f,i)=>{QT[id+'~'+i]=()=>{const r=f();r.v=id+'.'+i;return att(r,id,i);};});};

const rd=(x,k)=>Math.round(x*Math.pow(10,k))/Math.pow(10,k);
const FAM=[{s:'x² + x',f:x=>x*x+x},{s:'x³ + x',f:x=>x*x*x+x},{s:'x³ − x',f:x=>x*x*x-x},{s:'x³ + 2x',f:x=>x*x*x+2*x},{s:'x³ + x²',f:x=>x*x*x+x*x},{s:'x² + 3x',f:x=>x*x+3*x}];
const root=(f,k)=>{let a=1,b=12;for(let i=0;i<60;i++){const m=(a+b)/2;if(f(m)<k)a=m;else b=m;}return(a+b)/2;};
const tbl=rows=>`<table style="margin:4px auto;border-collapse:collapse;font-size:15px"><tr><th style="border:1px solid #adb5bd;padding:3px 10px">x</th><th style="border:1px solid #adb5bd;padding:3px 10px">f(x)</th></tr>${rows.map(r=>`<tr><td style="border:1px solid #adb5bd;padding:3px 10px">${r[0]}</td><td style="border:1px solid #adb5bd;padding:3px 10px">${r[1]}</td></tr>`).join('')}</table>`;
const TI=[];
FAM.forEach((F,fi)=>{const f=F.f,TG=['it-trial'];
 TI.push([1+(fi>3?1:0),()=>{const a=R(1,4);return O('',`Work out <b>${F.s}</b> when x = ${a}.`,f(a),[`Put x = ${a} into ${F.s}`],`${f(a)}`,TG);}]);
 TI.push([2+(fi>3?1:0),()=>{const a=R(1,4),k=Math.round((f(a)+f(a+1))/2);return O(tbl([[a,f(a)],[a+1,f(a+1)]]),`Solving <b>${F.s} = ${k}</b>. The table shows the solution is between ${a} and ${a+1}. Which value of x should you try next to split the gap in half? Give a decimal.`,a+.5,[`Halfway between ${a} and ${a+1}`],`${a+.5}`,TG);}]);
 TI.push([3+(fi>3?1:0),()=>{const a=R(1,3),k=Math.round(f(a+.5)+.3*(f(a+1)-f(a)));const v1=f(a+.4),v2=f(a+.6);const t1=Math.abs(v1-k)<Math.abs(v2-k)?a+.4:a+.6;return O(tbl([[rd(a+.4,1),rd(v1,3)],[rd(a+.6,1),rd(v2,3)]]),`Solving <b>${F.s} = ${k}</b>. Which of the two x values in the table gives an f(x) closer to ${k}? Type that x value.`,rd(t1,1),[`|${rd(v1,3)} − ${k}| = ${rd(Math.abs(v1-k),3)}`,`|${rd(v2,3)} − ${k}| = ${rd(Math.abs(v2-k),3)}`],`${rd(t1,1)}`,TG);}]);
 TI.push([4+(fi>3?1:0),()=>{const r=R(15,45)/10,k=Math.round(f(r)),x=root(f,k),y=rd(x,1);if(Math.abs(x*10-Math.floor(x*10)-.5)<.05)return null;return O('',`Use trial and improvement to solve <b>${F.s} = ${k}</b>. Give the positive solution to 1 decimal place.`,y,[`Try x = ${Math.floor(x)} and ${Math.floor(x)+1}, then work in tenths`,`f(${y}) = ${rd(f(y),3)}`],`${y}`,TG,1);}]);
 TI.push([5+(fi>3?1:0),()=>{const r=R(15,45)/10,k=Math.round(f(r)),x=root(f,k),y=rd(x,2);const w=x*100-Math.floor(x*100);if(Math.abs(w-.5)<.1)return null;return O('',`Use trial and improvement to solve <b>${F.s} = ${k}</b>. Give the positive solution to 2 decimal places.`,y,[`Narrow it down to 1 d.p. first, then test the midpoint to 2 d.p.`,`f(${y}) = ${rd(f(y),3)}`],`${y}`,TG,2);}]);
});
const IFS=[{t:'√(xₙ + 6)',g:x=>Math.sqrt(x+6),x0:[1,2,4]},{t:'∛(xₙ + 10)',g:x=>Math.cbrt(x+10),x0:[1,2,3]},{t:'3 + 1/xₙ',g:x=>3+1/x,x0:[2,3,4]},{t:'(xₙ + 10/xₙ) ÷ 2',g:x=>(x+10/x)/2,x0:[3,4,2]},{t:'(2xₙ + 12/xₙ²) ÷ 3',g:x=>(2*x+12/(x*x))/3,x0:[2,3,1.5]},{t:'1 + 1/(1 + xₙ)',g:x=>1+1/(1+x),x0:[1,2,0.5]}];
const IT=[];
IFS.forEach((F,fi)=>{const TG=['it-iter'];const run=(x,n)=>{for(let i=0;i<n;i++)x=F.g(x);return x;};
 [[1,'x₁'],[2,'x₂'],[3,'x₃']].forEach(([n,nm],ni)=>IT.push([2+ni+(fi>2?1:0),()=>{const x0=pick(F.x0),v=rd(run(x0,n),3);const steps=[];let x=x0;for(let i=1;i<=n;i++){x=F.g(x);steps.push(`x${'₀₁₂₃'[i]} = ${rd(x,5)}`);}return O('',`<b>xₙ₊₁ = ${F.t}</b> and <b>x₀ = ${x0}</b>. Work out <b>${nm}</b> to 3 decimal places.`,v,steps,`${v}`,TG,3);}]));
 IT.push([5+(fi>3?1:0),()=>{const x0=pick(F.x0),v=rd(run(x0,12),2);return O('',`<b>xₙ₊₁ = ${F.t}</b> and <b>x₀ = ${x0}</b>. The values settle down. Keep iterating and give the value they settle on to 2 decimal places.`,v,[`Repeat the formula about 12 times`],`${v}`,TG,2);}]);
});
const MODE=[()=>R(2,9),()=>R(20,99)/10,()=>R(200,999)/100];
const CT=[
 [m=>{const a=MODE[m](),b=MODE[m](),c=MODE[m]()+10,d=MODE[m]();return[`(${a} + ${b}) ÷ (${rd(c,2)} − ${d})`,(a+b)/(c-d)];}],
 [m=>{const a=MODE[m](),b=MODE[m]();return[`${a} × ${b}²`,a*b*b];}],
 [m=>{const a=MODE[m](),b=MODE[m]();return[`√(${a}² + ${b}²)`,Math.sqrt(a*a+b*b)];}],
 [m=>{const a=R(1,5),b=R(2,9),c=R(1,5),d=R(2,9);return[`${a}/${b} + ${c}/${d}`,a/b+c/d];}],
 [m=>{const a=MODE[m](),b=MODE[m](),c=R(2,9);return[`(${a} + ${b})² ÷ ${c}`,(a+b)*(a+b)/c];}],
 [m=>{const a=MODE[m](),b=R(2,4);return[`${a}^${b}`,Math.pow(a,b)];}],
 [m=>{const a=R(20,500);return[`∛${a}`,Math.cbrt(a)];}],
 [m=>{const P=R(5,50)*100,r=R(2,9),n=R(2,6);return[`${P} × (1 + ${r}/100)^${n}`,P*Math.pow(1+r/100,n)];}]
];
const CS=[];
CT.forEach((T,ti)=>{[0,1,2].forEach(m=>CS.push([Math.min(6,1+m+(ti>=3?1:0)+(ti>=5?1:0)),()=>{const r=T[0](m),v=rd(r[1],2);if(!isFinite(v)||Math.abs(v)>1e6)return null;return O('',`Use your calculator to work out <b>${r[0]}</b>. Give your answer to 2 decimal places.`,v,[`Use the brackets, power and root keys carefully`,`${r[0]} = ${rd(r[1],5)}`],`${v}`,['it-calc'],2);}]));});
const sgn=n=>n<0?'−':'+';
const br=(p,a)=>`(${p===1?'':p}x ${sgn(a)} ${Math.abs(a)})`;
const polyMul=(A,B)=>{const o=new Array(A.length+B.length-1).fill(0);A.forEach((x,i)=>B.forEach((y,j)=>{o[i+j]+=x*y;}));return o;};
const ev=(P,x)=>P.reduce((s,c,i)=>s+c*Math.pow(x,i),0);
const E3=[];
[0,1,2].forEach(mode=>{const pick3=()=>{const g=()=>{const v=R(1,4);return mode===0?v:(R(0,1)?v:-v);};return[g(),g(),g()];};
 const mkq=(kind)=>()=>{const[a,b,c]=pick3();const p=mode===2?R(2,3):1;const P=polyMul(polyMul([a,p],[b,1]),[c,1]);const form=br(p,a)+br(1,b)+br(1,c);const T=['it-expand3'];
  let q,ans,st=[];
  if(kind===0){if(mode===2){q=`Expand <b>${form}</b>. What is the coefficient of <b>x³</b>?`;ans=P[3];}else{const e=`(x ${sgn(a)} ${Math.abs(a)})³`;const Q=polyMul(polyMul([a,1],[a,1]),[a,1]);q=`Expand <b>${e}</b>. What is the coefficient of <b>x²</b>?`;ans=Q[2];st=[`Choose x from two brackets and ${a} from the other: 3 ways`];return O('',q+SIGN,ans,st,`${ans}`,T);}}
  else if(kind===1){q=`Expand <b>${form}</b>. What is the coefficient of <b>x²</b>?`;ans=P[2];}
  else if(kind===2){q=`Expand <b>${form}</b>. What is the coefficient of <b>x</b>?`;ans=P[1];}
  else if(kind===3){q=`Expand <b>${form}</b>. What is the <b>constant term</b>?`;ans=P[0];}
  else if(kind===4){q=`<b>${form}</b> is expanded to ax³ + bx² + cx + d. Find a + b + c + d. (Hint: try x = 1.)`;ans=ev(P,1);}
  else if(kind===5){q=`<b>${form}</b> is expanded to ax³ + bx² + cx + d. Find −a + b − c + d. (Hint: try x = −1.)`;ans=ev(P,-1);}
  else if(kind===6){q=`<b>${form}</b> is expanded to ax³ + bx² + cx + d. Find 8a + 4b + 2c + d.`;ans=ev(P,2);}
  else{q=`Expand <b>${form}</b> fully. What is the sum of the coefficients of <b>x²</b> and <b>x</b>?`;ans=P[2]+P[1];}
  return O('',q+SIGN,ans,[`Expanded: ${[3,2,1,0].map(i=>P[i]?(P[i]>0?'+':'−')+Math.abs(P[i])+(i?'x'+(i>1?['','','²','³'][i]:''):''):'').join(' ').trim()}`],`${ans}`,T);};
 for(let k=0;k<8;k++)E3.push([1+mode+(k>=4?1:0)+(mode===2&&k>=6?0:0),mkq(k)]);
});
defV('TI',TI);defV('IT',IT);defV('CS',CS);defV('E3',E3);
const MIXES={B1:['TI','IT'],B2:['CS','E3'],B3:['TI','IT','CS','E3']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;r.sk=(SK.find(s=>s[1]===g)||[])[0];return r;};});
const SK=[['Trial and improvement','TI',DS.TI],['Iteration','IT',DS.IT],['Calculator skills','CS',DS.CS],['Expand three brackets','E3',DS.E3],
 ['Trial and iteration boss mix','B1',null,6],['Calculator and brackets boss mix','B2',null,6],['All iteration boss mix','B3',null,7]];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__it={QT,POOL,ENT,VN};
REG.push({id:'iterate',name:'Iteration Station',emoji:'🔁',color:'#f08c00',cat:'Algebra',qmeta,
 desc:'Home in on answers step by step: trial and improvement, iteration formulas, calculator skills with brackets, powers and roots, and expanding three brackets.',
 skills:['trial and improvement','iteration','calculator skills','expanding three brackets'],levels:ENT.map(e=>e.nm),unit:'Question',how:'',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M20 60Q20 20 60 20T100 40"/><path d="M92 30l8 10-12 4"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Iteration ace!'});}});
})();
