/* ---------- Graph Gallery: cubic, reciprocal and exponential graphs, four-quadrant coordinates, inequality regions, quadratics from a graph, tangents to a circle ----------
   Every question shows a graph. Answers are numbers typed on the calculator pad. Game id: graphgal. */
(function(){
const TAG={'gg-cubic':['cubic graphs','三次函數圖像'],'gg-recip':['reciprocal graphs','倒數函數圖像'],'gg-exp':['exponential graphs','指數函數圖像'],'gg-quad4':['coordinates in four quadrants','四個象限的坐標'],'gg-ineq':['inequality regions','不等式區域'],'gg-qgraph':['quadratics from a graph','從圖像解二次方程'],'gg-tangent':['tangent to a circle','圓的切線']};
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
const pl=(x0,x1,y0,y1)=>FG.plane({x0,x1,y0,y1});
const pt=(x,y)=>`(${sg(x)}, ${sg(y)})`;
const rd=(x,k)=>Math.round(x*Math.pow(10,k))/Math.pow(10,k);
const sgn=()=>R(0,1)?1:-1;
const cubic=(a,b,c)=>x=>(x-a)*(x-b)*(x-c);
const sc=(f,x0,x1)=>{let m=0;for(let x=x0;x<=x1;x+=.25){const y=f(x);if(isFinite(y))m=Math.max(m,Math.abs(y));};return m;};
const cfig=(f,x0,x1,pts,col)=>{let asy=null;for(let x=x0;x<=x1;x+=.25)if(!isFinite(f(x))){asy=x;break;}const m=asy===null?Math.ceil(Math.min(sc(f,x0,x1),14)/2)*2+2:6;const p=pl(x0,x1,-m,m);const c=col||'#1971c2';if(asy===null)p.curve(f,c);else{p.curve(x=>x<asy-.04&&Math.abs(f(x))<m*1.6?f(x):NaN,c);p.curve(x=>x>asy+.04&&Math.abs(f(x))<m*1.6?f(x):NaN,c);}(pts||[]).forEach(q=>p.pt(q[0],q[1],q[2]||'',q[3]||'#e03131'));return p.svg();};
defV('CU',[
 [1,()=>{const a=sgn(),f=x=>a*x*x*x/4;return O(cfig(f,-4,4),`This is the graph of <b>y = ${a>0?'':'−'}x³ ÷ 4</b>. How many times does it cross the <b>x-axis</b>?`,1,[`It passes through the origin once`],`1`,['gg-cubic']);}],
 [1,()=>{const a=R(1,3),b=R(-3,-1),c=R(-1,1)*0+R(4,5)*0+R(0,0);if(a===b)return null;const p=a,q=b;return O(cfig(cubic(p,q,0),-4,4),`The cubic <b>y = x(x − ${p})(x + ${-q})</b> is drawn. How many times does it cross the x-axis?`,3,[`The roots are 0, ${p} and ${q}`],`3`,['gg-cubic']);}],
 [2,()=>{const r=R(1,3);return O(cfig(x=>(x-r)*(x-r)*(x-r),-4,5),`The graph of <b>y = (x − ${r})³</b> is shown. Where does it cross the x-axis? Give the x value.`,r,[`Set y = 0: x − ${r} = 0`],`${r}`,['gg-cubic']);}],
 [2,()=>{const a=R(1,3),b=R(1,3);const f=cubic(-a,b,0);return O(cfig(f,-4,4),`The graph shown is <b>y = x(x + ${a})(x − ${b})</b>. What is its <b>y-intercept</b>?`,0,[`Put x = 0: y = 0 × … = 0`],`0`,['gg-cubic']);}],
 [2,()=>{const a=R(1,3),b=R(1,3),c=R(1,3);const f=x=>(x+a)*(x+b)*(x+c);return O(cfig(f,-5,2),`The graph of <b>y = (x + ${a})(x + ${b})(x + ${c})</b> is drawn. What is its <b>y-intercept</b>?`,a*b*c,[`Put x = 0: ${a} × ${b} × ${c}`],`${a*b*c}`,['gg-cubic']);}],
 [3,()=>{const a=sgn();const f=x=>a*(x*x*x-3*x)/2;return O(cfig(f,-3,3),`How many <b>turning points</b> does this cubic have?`,2,[`A cubic can have 2 turning points: one maximum and one minimum`],`2`,['gg-cubic']);}],
 [3,()=>{const a=R(1,3),b=R(1,3);const f=cubic(-a,0,b);return O(cfig(f,-5,5),`The graph is <b>y = x(x + ${a})(x − ${b})</b>. What is the <b>smallest</b> x-intercept?`,-a,[`Roots: ${-a}, 0, ${b}`],`${-a}`,['gg-cubic']);}],
 [3,()=>{const a=R(1,3),b=R(1,3);const f=cubic(-a,0,b);return O(cfig(f,-5,5),`The graph is <b>y = x(x + ${a})(x − ${b})</b>. What is the <b>largest</b> x-intercept?`,b,[`Roots: ${-a}, 0, ${b}`],`${b}`,['gg-cubic']);}],
 [4,()=>{const r=R(1,3),k=R(1,3);const f=x=>(x-r)*(x-r)*(x-r)+k*0+x*0;return O(cfig(f,-3,6),`The cubic <b>y = (x − ${r})³</b> is the curve y = x³ moved to the right. By how many units?`,r,[`x − ${r} inside the bracket moves it ${r} right`],`${r}`,['gg-cubic']);}],
 [4,()=>{const k=R(1,4);const f=x=>x*x*x/3+k;return O(cfig(f,-4,4,[[0,k,'','#e03131']]),`The cubic is <b>y = x³ ÷ 3 + ${k}</b>. At what y value does it cross the y-axis?`,k,[`Put x = 0`],`${k}`,['gg-cubic']);}],
 [5,()=>{const a=R(1,3),b=R(1,3);const f=x=>x*x*x-(a+b)*x*x+a*b*x;return O(cfig(f,-1,Math.max(a,b)+2),`The curve is <b>y = x(x − ${a})(x − ${b})</b>. Work out <b>y</b> when x = ${a+b}.`,(a+b)*b*a,[`${a+b} × ${b} × ${a}`],`${(a+b)*a*b}`,['gg-cubic']);}],
 [5,()=>{const a=R(1,3),b=R(1,3);const f=cubic(-a,b,1*0);const v=(2+a)*(2-b)*2;return O(cfig(f,-4,4,[[2,v,'','#e03131']]),`The point on <b>y = x(x + ${a})(x − ${b})</b> where x = 2 is marked. What is its y value?`,v,[`2 × ${2+a} × ${2-b}`],`${v}`,['gg-cubic']);}],
 [6,()=>{const a=R(2,4);const f=x=>x*x*x-a*x;const v=f(a);return O(cfig(f,-4,4,[[-a,0,''],[0,0,''],[a,0,'']]),`The curve <b>y = x³ − ${a}x</b> is drawn. Find <b>y</b> when x = ${a}.`,v,[`${a}³ − ${a}×${a}`],`${v}`,['gg-cubic']);}],
 [5,()=>{const a=R(1,3),b=R(1,3);const f=cubic(-a,0,b);return O(cfig(f,-5,5),`<b>y = x(x + ${a})(x − ${b})</b> is drawn. For which value of x between 0 and ${b} is the curve <b>below</b> the x-axis? Type how many whole-number x values are strictly between 0 and ${b}.`,b-1,[`Whole numbers from 1 to ${b-1}`],`${b-1}`,['gg-cubic']);}],
 [6,()=>{const a=R(1,3);const f=x=>-(x+a)*(x)*(x-a);return O(cfig(f,-4,4),`<b>y = −x(x + ${a})(x − ${a})</b> is drawn. As x gets very large and positive, does y get very large and positive (type 1) or very large and negative (type 2)?`,2,[`The x³ coefficient is negative`],`2`,['gg-cubic']);}]
]);
defV('RE',[
 [1,()=>{const k=R(2,6);return O(cfig(x=>x===0?NaN:k/x,-4,4,[[1,k,'']]),`The graph is <b>y = ${k} ÷ x</b>. What is y when x = 1?`,k,[`${k} ÷ 1`],`${k}`,['gg-recip']);}],
 [1,()=>{const k=R(2,5),x=R(2,3)*k/k*R(1,2)+1;return O(cfig(t=>t===0?NaN:k/t,-5,5),`For <b>y = ${k} ÷ x</b>, work out y when x = ${k}.`,1,[`${k} ÷ ${k}`],`1`,['gg-recip']);}],
 [2,()=>{const k=R(2,4),x=k*R(1,3);return O(cfig(t=>t===0?NaN:k/t,-6,6),`The curve is <b>y = ${k} ÷ x</b>. Find y when x = ${x}.`,k/x,[`${k} ÷ ${x}`],`${rd(k/x,2)}`,['gg-recip'],2);}],
 [2,()=>{const k=R(2,6),x=R(1,4);return O(cfig(t=>t===0?NaN:k/t,-6,6,[[x,k/x,'']]),`A point on <b>y = k ÷ x</b> is (${x}, ${rd(k/x,2)}). Find k.`,k,[`k = x × y = ${x} × ${rd(k/x,2)}`],`${k}`,['gg-recip']);}],
 [2,()=>{const k=R(2,6);return O(cfig(t=>t===0?NaN:k/t,-4,4),`The graph is <b>y = ${k} ÷ x</b>. There is a vertical asymptote. Type its x value.`,0,[`You cannot divide by 0, so x = 0 is an asymptote`],`0`,['gg-recip']);}],
 [3,()=>{const k=R(2,5);return O(cfig(t=>t===0?NaN:-k/t,-4,4),`The graph shown is <b>y = −${k} ÷ x</b>. Find y when x = −1.`,k,[`−${k} ÷ −1 = ${k}`],`${k}`,['gg-recip']);}],
 [3,()=>{const a=R(1,3);return O(cfig(t=>t===a?NaN:1/(t-a),-2,6),`The curve <b>y = 1 ÷ (x − ${a})</b> is drawn. What is the equation of its vertical asymptote? Give x = ?`,a,[`x − ${a} = 0 would be division by 0`],`${a}`,['gg-recip']);}],
 [3,()=>{const c=R(1,3);return O(cfig(t=>t===0?NaN:1/t+c,-4,4),`The curve <b>y = 1 ÷ x + ${c}</b> is drawn. What is the equation of its horizontal asymptote? Give y = ?`,c,[`1 ÷ x gets close to 0, so y gets close to ${c}`],`${c}`,['gg-recip']);}],
 [4,()=>{const a=R(1,3),x=a+R(1,3);return O(cfig(t=>t===a?NaN:2/(t-a),-2,7),`The curve is <b>y = 2 ÷ (x − ${a})</b>. Work out y when x = ${a+2}.`,1,[`x − ${a} = 2, so y = 2 ÷ 2`],`1`,['gg-recip']);}],
 [4,()=>{const k=R(2,5),m=R(2,3);return O(cfig(t=>t===0?NaN:k/t,-4,4),`The graph is <b>y = ${k} ÷ x</b>. Solve ${k} ÷ x = ${m*k}. Give x to 2 decimal places.`,rd(1/m,2),[`x = ${k} ÷ ${m*k}`],`${rd(1/m,2)}`,['gg-recip'],2);}],
 [4,()=>{const k=R(3,8),x=R(1,3);return O(cfig(t=>t===0?NaN:k/t,-6,6,[[-x,-k/x,'']]),`The point marked on <b>y = ${k} ÷ x</b> has x = −${x}. What is its y value to 2 decimal places?`,rd(-k/x,2),[`${k} ÷ −${x}`],`${rd(-k/x,2)}`,['gg-recip'],2);}],
 [5,()=>{const k=R(2,6);return O(cfig(t=>t===0?NaN:k/t,-4,4),`If <b>y = ${k} ÷ x</b>, what happens to y when x is doubled? Type the number y is multiplied by, as a decimal.`,0.5,[`y is halved: × 0.5`],`0.5`,['gg-recip']);}],
 [5,()=>{const k=R(4,12);return O(cfig(t=>t===0?NaN:k/t,-6,6,[[2,k/2,''],[4,k/4,'']]),`Two points on <b>y = k ÷ x</b> have x = 2 and x = 4. The y value at x = 2 is ${k/2}. What is the y value at x = 4 to 2 decimal places?`,rd(k/4,2),[`k = 2 × ${k/2} = ${k}`,`y = ${k} ÷ 4`],`${rd(k/4,2)}`,['gg-recip'],2);}],
 [6,()=>{const a=R(1,2),c=R(1,3);return O(cfig(t=>t===a?NaN:1/(t-a)+c,-2,6),`The curve is <b>y = 1 ÷ (x − ${a}) + ${c}</b>. The two asymptotes cross at a point. What is the <b>sum</b> of its coordinates?`,a+c,[`Asymptotes: x = ${a} and y = ${c}`,`${a} + ${c}`],`${a+c}`,['gg-recip']);}]
]);
const expf=(a,b)=>x=>a*Math.pow(b,x);
defV('EX',[
 [1,()=>{const b=R(2,3);return O(cfig(expf(1,b),-3,4,[[0,1,'']]),`The curve <b>y = ${b}<sup>x</sup></b> is drawn. What is y when x = 0?`,1,[`Anything to the power 0 is 1`],`1`,['gg-exp']);}],
 [1,()=>{const b=R(2,3),x=R(1,3);return O(cfig(expf(1,b),-2,4),`For <b>y = ${b}<sup>x</sup></b>, find y when x = ${x}.`,Math.pow(b,x),[`${b}^${x}`],`${Math.pow(b,x)}`,['gg-exp']);}],
 [2,()=>{const a=R(2,5);return O(cfig(expf(a,2),-3,3,[[0,a,'']]),`The curve <b>y = ${a} × 2<sup>x</sup></b> is drawn. Where does it cross the y-axis? Give the y value.`,a,[`x = 0: ${a} × 1`],`${a}`,['gg-exp']);}],
 [2,()=>{const a=R(2,4),x=R(1,3);return O(cfig(expf(a,2),-3,4),`For <b>y = ${a} × 2<sup>x</sup></b>, find y when x = ${x}.`,a*Math.pow(2,x),[`${a} × 2^${x}`],`${a*Math.pow(2,x)}`,['gg-exp']);}],
 [3,()=>{const b=R(2,3);return O(cfig(expf(1,b),-3,3),`The curve <b>y = ${b}<sup>x</sup></b> is drawn. Find y when x = −1. Give a decimal to 2 d.p.`,rd(1/b,2),[`${b}^(−1) = 1/${b}`],`${rd(1/b,2)}`,['gg-exp'],2);}],
 [3,()=>{const b=R(2,3),n=R(2,4);return O(cfig(expf(1,b),-1,5,[[n,Math.pow(b,n),'']]),`The curve <b>y = ${b}<sup>x</sup></b> passes through the point marked with y = ${Math.pow(b,n)}. What is its x value?`,n,[`${b}^? = ${Math.pow(b,n)}`],`${n}`,['gg-exp']);}],
 [3,()=>{const x=R(1,3);return O(cfig(t=>Math.pow(.5,t)*8,-1,5),`This is <b>y = 8 × (½)<sup>x</sup></b>, which decays. Find y when x = ${x}.`,8/Math.pow(2,x),[`8 ÷ 2^${x}`],`${8/Math.pow(2,x)}`,['gg-exp']);}],
 [4,()=>{const a=R(2,3),k=R(1,3);return O(cfig(t=>Math.pow(a,t)+k,-3,3),`The curve <b>y = ${a}<sup>x</sup> + ${k}</b> never goes below a certain line. What is the equation of the horizontal asymptote? Give y = ?`,k,[`${a}^x is always above 0`],`${k}`,['gg-exp']);}],
 [4,()=>{const b=R(2,3),x=R(1,3);return O(cfig(t=>Math.pow(b,t)+1,-3,4),`For <b>y = ${b}<sup>x</sup> + 1</b>, find y when x = ${x}.`,Math.pow(b,x)+1,[`${b}^${x} + 1`],`${Math.pow(b,x)+1}`,['gg-exp']);}],
 [4,()=>{const a=R(2,4),b=2;const p1=a*b,p2=a*b*b;return O(cfig(expf(a,b),-2,4,[[1,p1,''],[2,p2,'']]),`A curve <b>y = a × 2<sup>x</sup></b> passes through (1, ${p1}). Find a.`,a,[`${p1} = a × 2`],`${a}`,['gg-exp']);}],
 [5,()=>{const a=R(2,4),b=R(2,3);return O(cfig(expf(a,b),-2,3,[[1,a*b,'']]),`The curve <b>y = a × b<sup>x</sup></b> goes through (0, ${a}) and (1, ${a*b}). What is b?`,b,[`y at x = 0 is a = ${a}`,`${a*b} ÷ ${a}`],`${b}`,['gg-exp']);}],
 [5,()=>{const n=R(3,6);return O(cfig(t=>Math.pow(2,t),0,n+1,[[n,Math.pow(2,n),'']]),`A population <b>P = 2<sup>t</sup></b> doubles every hour. What is P after ${n} hours?`,Math.pow(2,n),[`2^${n}`],`${Math.pow(2,n)}`,['gg-exp']);}],
 [6,()=>{const P=R(2,5)*100,t=R(2,3);return O(cfig(x=>P*Math.pow(1.1,x),0,5,[[t,P*Math.pow(1.1,t),'']]),`A value <b>V = ${P} × 1.1<sup>t</sup></b> grows by 10% each year. Find V after ${t} years to 2 d.p.`,rd(P*Math.pow(1.1,t),2),[`${P} × 1.1^${t}`],`${rd(P*Math.pow(1.1,t),2)}`,['gg-exp'],2);}],
 [6,()=>{const P=R(2,5)*1000,t=R(2,3);return O(cfig(x=>P*Math.pow(.8,x),0,5,[[t,P*Math.pow(.8,t),'']]),`A car <b>V = ${P} × 0.8<sup>t</sup></b> loses 20% of its value each year. Find V after ${t} years to 2 d.p.`,rd(P*Math.pow(.8,t),2),[`${P} × 0.8^${t}`],`${rd(P*Math.pow(.8,t),2)}`,['gg-exp'],2);}]
]);
const quadrant=(x,y)=>x>0&&y>0?1:x<0&&y>0?2:x<0&&y<0?3:4;
const grid=(pts,extra)=>{const p=pl(-6,6,-6,6);(extra||(()=>{}))(p);pts.forEach(q=>p.pt(q[0],q[1],q[2]||'',q[3]||'#e03131'));return p.svg();};
defV('QD',[
 [1,()=>{const x=R(1,5),y=R(1,5);return O(grid([[x,y,'A']]),`What is the <b>x-coordinate</b> of point A?`,x,[`Read along the x-axis`],`${x}`,['gg-quad4']);}],
 [1,()=>{const x=R(-5,-1),y=R(1,5);return O(grid([[x,y,'A']]),`What is the <b>x-coordinate</b> of point A? `+SIGN,x,[`Left of the y-axis, so x is negative`],`${x}`,['gg-quad4']);}],
 [1,()=>{const x=R(1,5),y=R(-5,-1);return O(grid([[x,y,'A']]),`What is the <b>y-coordinate</b> of point A?`+SIGN,y,[`Below the x-axis, so y is negative`],`${y}`,['gg-quad4']);}],
 [2,()=>{let x=R(-5,5),y=R(-5,5);if(!x||!y)return null;return O(grid([[x,y,'A']]),`Which quadrant is point A in? Type 1, 2, 3 or 4 (anticlockwise from the top right).`,quadrant(x,y),[`x is ${x>0?'positive':'negative'}, y is ${y>0?'positive':'negative'}`],`${quadrant(x,y)}`,['gg-quad4']);}],
 [2,()=>{const x=R(1,5),y=R(-5,5);return O(grid([[x,y,'A'],[-x,y,'B','#2f9e44']]),`A is reflected in the y-axis to B. What is the x-coordinate of B?`+SIGN,-x,[`Reflecting in the y-axis changes the sign of x`],`${-x}`,['gg-quad4']);}],
 [2,()=>{const x=R(-5,5),y=R(1,5);if(!x)return null;return O(grid([[x,y,'A'],[x,-y,'B','#2f9e44']]),`A is reflected in the x-axis to B. What is the y-coordinate of B?`+SIGN,-y,[`Reflecting in the x-axis changes the sign of y`],`${-y}`,['gg-quad4']);}],
 [3,()=>{const x1=R(-5,-1),x2=R(1,5),y1=R(-5,-1),y2=R(1,5);return O(grid([[x1,y1,'A'],[x2,y2,'B']],p=>p.seg(x1,y1,x2,y2,'#868e96',true)),`A is (${x1}, ${y1}) and B is (${x2}, ${y2}). What is the <b>x-coordinate</b> of the midpoint of AB?`+SIGN,(x1+x2)/2,[`(${x1} + ${x2}) ÷ 2`],`${(x1+x2)/2}`,['gg-quad4']);}],
 [3,()=>{const x1=R(-5,-1),x2=R(1,5),y1=R(-5,-1),y2=R(1,5);return O(grid([[x1,y1,'A'],[x2,y2,'B']],p=>p.seg(x1,y1,x2,y2,'#868e96',true)),`A is (${x1}, ${y1}) and B is (${x2}, ${y2}). What is the <b>y-coordinate</b> of the midpoint of AB?`+SIGN,(y1+y2)/2,[`(${y1} + ${y2}) ÷ 2`],`${(y1+y2)/2}`,['gg-quad4']);}],
 [3,()=>{const a=R(-4,-1),b=R(1,4),c=R(-4,-1),d=R(1,4);return O(grid([[a,c,'A'],[b,c,'B'],[b,d,'C']],p=>{p.seg(a,c,b,c);p.seg(b,c,b,d);}),`A, B and C are three corners of a rectangle ABCD, with A = (${a}, ${c}), B = (${b}, ${c}), C = (${b}, ${d}). What is the <b>x-coordinate</b> of D?`+SIGN,a,[`D is above A, so it has the same x as A`],`${a}`,['gg-quad4']);}],
 [4,()=>{const a=R(-4,-1),b=R(1,4),c=R(-4,-1),d=R(1,4);return O(grid([[a,c,'A'],[b,c,'B'],[b,d,'C']],p=>{p.seg(a,c,b,c);p.seg(b,c,b,d);}),`A, B and C are three corners of a rectangle ABCD, with A = (${a}, ${c}), B = (${b}, ${c}), C = (${b}, ${d}). What is the <b>y-coordinate</b> of D?`,d,[`D is level with C, so it has the same y as C`],`${d}`,['gg-quad4']);}],
 [4,()=>{const x1=R(-5,-1),y1=R(-5,-1),dx=R(2,6),dy=R(2,6);return O(grid([[x1,y1,'A'],[x1+dx,y1+dy,'B']],p=>p.seg(x1,y1,x1+dx,y1+dy,'#868e96')),`A is (${x1}, ${y1}) and B is (${x1+dx}, ${y1+dy}). What is the <b>gradient</b> of AB? Give it to 2 d.p.`+SIGN,rd(dy/dx,2),[`${dy} ÷ ${dx}`],`${rd(dy/dx,2)}`,['gg-quad4'],2);}],
 [5,()=>{const t=pick([[3,4,5],[6,8,10],[5,12,13]]),s=t.map(v=>v);const x1=R(-5,-1)*0-2,y1=-3;return O(grid([[x1,y1,'A'],[x1+t[0],y1+t[1],'B']],p=>{p.seg(x1,y1,x1+t[0],y1+t[1],'#868e96');}),`A is (${x1}, ${y1}) and B is (${x1+t[0]}, ${y1+t[1]}). Find the <b>length</b> of AB.`,t[2],[`Across ${t[0]}, up ${t[1]}`,`√(${t[0]}² + ${t[1]}²)`],`${t[2]}`,['gg-quad4']);}],
 [5,()=>{const x=R(2,5),y=R(2,5);return O(grid([[x,y,'A'],[-x,-y,'B','#2f9e44']],p=>p.seg(x,y,-x,-y,'#868e96',true)),`A = (${x}, ${y}) is rotated 180° about the origin to B. What is the <b>x-coordinate</b> of B?`+SIGN,-x,[`A half turn changes both signs`],`${-x}`,['gg-quad4']);}],
 [6,()=>{const x=R(1,5),y=R(1,5);return O(grid([[x,y,'A'],[y,x,'B','#2f9e44']],p=>p.line(1,0,'#868e96',true)),`A = (${x}, ${y}) is reflected in the line y = x to B. What is the <b>x-coordinate</b> of B?`,y,[`Reflecting in y = x swaps x and y`],`${y}`,['gg-quad4']);}]
]);
const half=(p,m,c,col,strict,above)=>{p.line(m,c,col||'#e03131',strict);};
const lat=(f)=>{let n=0;for(let x=-6;x<=6;x++)for(let y=-6;y<=6;y++)if(f(x,y))n++;return n;};
const rg=(m,c,strict,above,extra)=>{const p=pl(-6,6,-6,6);p.line(m,c,'#e03131',strict);const t=[];for(let x=-6;x<=6;x++)for(let y=-6;y<=6;y++){const ok=above?(strict?y>m*x+c:y>=m*x+c):(strict?y<m*x+c:y<=m*x+c);if(ok&&(x+y)%2===0&&Math.abs(x)<=5&&Math.abs(y)<=5)p.pt(x,y,'','rgba(25,113,194,.35)');}if(extra)extra(p);return p.svg();};
defV('IN',[
 [1,()=>{const k=R(1,4);const p=pl(-6,6,-6,6);p.vline(k,'#e03131');return O(p.svg(),`The line <b>x = ${k}</b> is drawn. Is the point (${k+R(1,2)}, 0) in the region x > ${k}? Type 1 for yes, 0 for no.`,1,[`${k+1} > ${k}`],`1`,['gg-ineq']);}],
 [1,()=>{const k=R(1,4);const p=pl(-6,6,-6,6);p.hline(k,'#e03131');return O(p.svg(),`The line <b>y = ${k}</b> is drawn. Is the point (0, ${k-1}) in the region y > ${k}? Type 1 for yes, 0 for no.`,0,[`${k-1} is less than ${k}`],`0`,['gg-ineq']);}],
 [2,()=>{const k=R(1,4);const p=pl(-6,6,-6,6);p.vline(k,'#e03131',true);return O(p.svg(),`The dashed line is <b>x = ${k}</b>. Is the point (${k}, 2) in the region <b>x &lt; ${k}</b>? Type 1 for yes, 0 for no.`,0,[`${k} is not less than ${k}; the point is on the line`],`0`,['gg-ineq']);}],
 [2,()=>{const k=R(1,4);const p=pl(-6,6,-6,6);p.vline(k,'#e03131');return O(p.svg(),`The solid line is <b>x = ${k}</b>. Is the point (${k}, 2) in the region <b>x ≤ ${k}</b>? Type 1 for yes, 0 for no.`,1,[`A solid line means points on it are included`],`1`,['gg-ineq']);}],
 [2,()=>{const a=R(1,3);const p=pl(-6,6,-6,6);p.line(1,a,'#e03131',true);return O(p.svg(),`The dashed line is <b>y = x + ${a}</b>. Is the point (0, 0) in the region <b>y &lt; x + ${a}</b>? Type 1 for yes, 0 for no.`,1,[`0 < ${a}`],`1`,['gg-ineq']);}],
 [3,()=>{const a=R(2,4),b=R(2,4);const p=pl(-2,6,-2,6);p.vline(a,'#e03131');p.hline(b,'#1971c2');return O(p.svg(),`The region <b>x ≥ 0, y ≥ 0, x ≤ ${a}, y ≤ ${b}</b> is a rectangle. Find its area.`,a*b,[`${a} × ${b}`],`${a*b}`,['gg-ineq']);}],
 [3,()=>{const a=R(2,5);const p=pl(-2,7,-2,7);p.line(-1,a,'#e03131');return O(p.svg(),`The region <b>x ≥ 0, y ≥ 0, x + y ≤ ${a}</b> is a triangle. How many integer points (whole-number coordinates) lie on or inside it?`,(a+1)*(a+2)/2,[`Count points for each x: ${a+1}, ${a}, …, 1`],`${(a+1)*(a+2)/2}`,['gg-ineq']);}],
 [3,()=>{const a=R(2,4);const p=pl(-6,6,-6,6);p.vline(a,'#e03131');return O(p.svg(),`How many <b>integers</b> x satisfy <b>0 ≤ x ≤ ${a}</b> on this graph?`,a+1,[`0, 1, …, ${a}`],`${a+1}`,['gg-ineq']);}],
 [4,()=>{const a=R(2,5);const p=pl(-2,7,-2,7);p.line(-1,a,'#e03131');return O(p.svg(),`The region <b>x ≥ 0, y ≥ 0, x + y ≤ ${a}</b> is a triangle. Find its <b>area</b>.`,a*a/2,[`Base ${a}, height ${a}`,`½ × ${a} × ${a}`],`${a*a/2}`,['gg-ineq']);}],
 [4,()=>{const a=R(2,4);const p=pl(-6,6,-6,6);p.line(2,-a,'#e03131');const x=R(1,3),y=2*x-a-R(1,2);return O(p.svg(),`The line <b>y = 2x − ${a}</b> is drawn. Does the point (${x}, ${y}) satisfy <b>y &lt; 2x − ${a}</b>? Type 1 for yes, 0 for no.`,1,[`2×${x} − ${a} = ${2*x-a}, and ${y} < ${2*x-a}`],`1`,['gg-ineq']);}],
 [4,()=>{const a=R(2,5);const p=pl(-6,6,-6,6);p.vline(-a,'#e03131');p.vline(a,'#e03131');return O(p.svg(),`How many integers satisfy <b>−${a} &lt; x &lt; ${a}</b>?`,2*a-1,[`From ${-a+1} to ${a-1}`],`${2*a-1}`,['gg-ineq']);}],
 [5,()=>{const a=R(3,5);return O(rg(-1,a,false,false,p=>{p.hline(0,'#868e96');p.vline(0,'#868e96');}),`Dots show the integer points near the line <b>x + y = ${a}</b>. How many integer points satisfy <b>x ≥ 0, y ≥ 0 and x + y ≤ ${a}</b>?`,(a+1)*(a+2)/2,[`${a+1} + ${a} + … + 1`],`${(a+1)*(a+2)/2}`,['gg-ineq']);}],
 [5,()=>{const a=R(2,4),b=R(2,4);const p=pl(-2,8,-2,8);p.line(-1,a+b,'#e03131');p.vline(a,'#1971c2');return O(p.svg(),`Region R: <b>x ≥ 0, y ≥ 0, x ≤ ${a}, x + y ≤ ${a+b}</b>. The corners are (0,0), (${a},0), (${a},${b}) and (0,${a+b}). Find the <b>area</b> of R (a trapezium).`,(b+(a+b))/2*a,[`Parallel sides ${b} and ${a+b}, width ${a}`],`${(b+(a+b))/2*a}`,['gg-ineq']);}],
 [6,()=>{const a=R(2,4);const p=pl(-6,6,-6,6);p.line(1,0,'#e03131');p.line(-1,a,'#1971c2');return O(p.svg(),`The lines <b>y = x</b> and <b>y = ${a} − x</b> meet at a point. What is the <b>x</b> value of that point? Give a decimal.`,a/2,[`x = ${a} − x`,`2x = ${a}`],`${a/2}`,['gg-ineq']);}],
 [6,()=>{const a=R(2,4);const p=pl(-6,6,-6,6);p.line(1,0,'#e03131');p.hline(a,'#1971c2');p.vline(0,'#868e96');return O(p.svg(),`The region <b>y ≥ x, y ≤ ${a}, x ≥ 0</b> is a triangle with corners (0,0), (0,${a}) and (${a},${a}). Find its <b>area</b>.`,a*a/2,[`½ × ${a} × ${a}`],`${a*a/2}`,['gg-ineq']);}]
]);
const quadF=(p,q,a)=>x=>a*(x-p)*(x-q);
const qfig=(p,q,a,pts,extra)=>{const vy=quadF(p,q,a)((p+q)/2);const m=Math.max(6,Math.ceil(Math.abs(vy))+2);const g=pl(Math.min(p,q)-3,Math.max(p,q)+3,-m,m);g.curve(quadF(p,q,a),'#1971c2');(pts||[]).forEach(t=>g.pt(t[0],t[1],t[2]||'',t[3]||'#e03131'));if(extra)extra(g);return g.svg();};
defV('QG',[
 [1,()=>{const p=R(-4,-1),q=R(1,4);return O(qfig(p,q,1,[[p,0,''],[q,0,'']]),`This parabola crosses the x-axis at two points. What is the <b>larger</b> x value where it crosses?`,q,[`Read the right-hand crossing`],`${q}`,['gg-qgraph']);}],
 [1,()=>{const p=R(-4,-1),q=R(1,4);return O(qfig(p,q,1,[[p,0,''],[q,0,'']]),`This parabola crosses the x-axis at two points. What is the <b>smaller</b> x value where it crosses?`+SIGN,p,[`Read the left-hand crossing`],`${p}`,['gg-qgraph']);}],
 [2,()=>{const p=R(-4,-1),q=R(1,4);return O(qfig(p,q,1,[[p,0,''],[q,0,'']]),`The curve is y = (x ${p<0?'+':'−'} ${Math.abs(p)})(x ${q<0?'+':'−'} ${Math.abs(q)}). What is the <b>x-coordinate of the turning point</b>?`+SIGN,(p+q)/2,[`Halfway between ${p} and ${q}`],`${(p+q)/2}`,['gg-qgraph']);}],
 [2,()=>{const p=R(-4,-1),q=R(1,4);return O(qfig(p,q,1,[[0,p*q,'']]),`The curve is y = (x ${p<0?'+':'−'} ${Math.abs(p)})(x ${q<0?'+':'−'} ${Math.abs(q)}). What is the <b>y-intercept</b>?`+SIGN,p*q,[`Put x = 0: ${p<0?'':'-'}${Math.abs(p)}... = ${p*q}`],`${p*q}`,['gg-qgraph']);}],
 [2,()=>{const p=R(-4,-1),q=R(1,4),m=(p+q)/2;return O(qfig(p,q,1,[[m,quadF(p,q,1)(m),'']]),`The curve y = (x ${p<0?'+':'−'} ${Math.abs(p)})(x ${q<0?'+':'−'} ${Math.abs(q)}) has a minimum point marked. What is its <b>y-coordinate</b>? Give a decimal.`+SIGN,quadF(p,q,1)(m),[`Put x = ${m} into the equation`],`${quadF(p,q,1)(m)}`,['gg-qgraph']);}],
 [3,()=>{const p=R(-3,-1),q=R(1,3),k=R(1,3);const f=quadF(p,q,1);const x=q+k;return O(qfig(p,q,1,[[x,f(x),'']]),`The point marked on y = (x ${p<0?'+':'−'} ${Math.abs(p)})(x − ${q}) has x = ${x}. What is its y-coordinate?`,f(x),[`(${x}${p<0?' + ':' − '}${Math.abs(p)})(${x} − ${q})`],`${f(x)}`,['gg-qgraph']);}],
 [3,()=>{const r=R(1,4);return O(qfig(-r,r,1,[[-r,0,''],[r,0,'']]),`The graph is y = x² − ${r*r}. Solve x² − ${r*r} = 0 and type the <b>positive</b> solution.`,r,[`x² = ${r*r}`],`${r}`,['gg-qgraph']);}],
 [5,()=>{const m=R(1,3),a=R(1,3);return O(qfig(m-a,m+a,1,[[m-a,0,''],[m+a,0,'']]),`The curve crosses the x-axis at x = ${m-a} and x = ${m+a}. What is the <b>distance</b> between the two crossing points?`,2*a,[`${m+a} − ${m-a}`],`${2*a}`,['gg-qgraph']);}],
 [3,()=>{const p=R(-4,-1),q=R(1,4);return O(qfig(p,q,1,[[p,0,''],[q,0,'']]),`The graph crosses the x-axis at x = ${p} and x = ${q}. What is the <b>sum</b> of the two solutions?`+SIGN,p+q,[`${p} + ${q}`],`${p+q}`,['gg-qgraph']);}],
 [4,()=>{const p=R(-4,-1),q=R(1,4);return O(qfig(p,q,1,[[p,0,''],[q,0,'']]),`The graph crosses the x-axis at x = ${p} and x = ${q}. What is the <b>product</b> of the two solutions?`+SIGN,p*q,[`${p} × ${q}`],`${p*q}`,['gg-qgraph']);}],
 [4,()=>{const a=R(1,3),b=R(1,3);const p=-a,q=b;const f=quadF(p,q,1);const L=-R(1,2);const m=(p+q)/2,vy=f(m);return O(qfig(p,q,1,[[m,vy,'']],g=>g.hline(vy,'#e03131',true)),`The curve y = (x + ${a})(x − ${b}) has its minimum point marked. What is the <b>minimum value</b> of y?`+SIGN,vy,[`At x = ${m}`],`${vy}`,['gg-qgraph']);}],
 [5,()=>{const p=R(1,2),q=R(3,4);const f=quadF(p,q,1);const k=R(1,2);return O(qfig(p,q,1,[],g=>g.hline(-k,'#e03131',true)),`The graph is y = (x − ${p})(x − ${q}). It is drawn with the line y = −${k}. Estimate: solve (x − ${p})(x − ${q}) = 0 and type the <b>larger</b> root.`,q,[`The roots are ${p} and ${q}`],`${q}`,['gg-qgraph']);}],
 [5,()=>{const a=R(2,3),p=-R(1,2),q=R(1,2);const f=quadF(p,q,a);return O(qfig(p,q,a,[[p,0,''],[q,0,'']]),`The curve y = ${a}(x ${p<0?'+':'−'} ${Math.abs(p)})(x − ${q}) is drawn. What is the <b>y-intercept</b>?`+SIGN,a*p*q*1,[`${a} × ${p<0?'(':''}${p}${p<0?')':''} × (−${q})`.replace(/\(\)/g,'')],`${f(0)}`,['gg-qgraph']);}],
 [6,()=>{const a=R(1,3),b=R(1,3);const m=R(1,3);const f=x=>x*x-2*m*x+m*m-a*a;return O(qfig(m-a,m+a,1,[[m-a,0,''],[m+a,0,'']]),`The curve y = x² − ${2*m}x + ${m*m-a*a} crosses the x-axis at x = ${m-a} and x = ${m+a}. What is the <b>x-coordinate of its turning point</b>?`,m,[`Halfway between ${m-a} and ${m+a}`],`${m}`,['gg-qgraph']);}],
 [6,()=>{const m=R(1,3),a=R(1,3);const vy=-a*a;return O(qfig(m-a,m+a,1,[[m,vy,'']]),`The curve y = (x − ${m})² − ${a*a} has a minimum point. What is its <b>y-coordinate</b>?`+SIGN,vy,[`The square is smallest (0) when x = ${m}`],`${vy}`,['gg-qgraph']);}]
]);
const TS=[[1,2],[2,1],[2,4],[4,2],[3,6],[6,3],[4,8],[8,4]];
const circF=(r2,a,b,tan)=>{const R2=Math.sqrt(r2),m=Math.ceil(R2)+2;const p=pl(-m,m,-m,m);p.circle(0,0,R2,'#1971c2',null);p.pt(a,b,'P','#e03131');p.seg(0,0,a,b,'#868e96',true);if(tan)p.line(-a/b,r2/b,'#2f9e44');return p.svg();};
defV('TG',[
 [2,()=>{const t=pick(TS),a=t[0],b=t[1],r2=a*a+b*b;return O(circF(r2,a,b),`The circle is x² + y² = ${r2}. What is the <b>radius squared</b>? (It passes through (${a}, ${b}).)`,r2,[`${a}² + ${b}² = ${a*a} + ${b*b}`],`${r2}`,['gg-tangent']);}],
 [3,()=>{const t=pick(TS),a=t[0],b=t[1],r2=a*a+b*b;return O(circF(r2,a,b),`The circle is x² + y² = ${r2}. What is the <b>gradient of the radius</b> from the origin to P = (${a}, ${b})? Give a decimal.`,b/a,[`${b} ÷ ${a}`],`${b/a}`,['gg-tangent']);}],
 [3,()=>{const t=pick(TS),a=t[0],b=t[1],r2=a*a+b*b;return O(circF(r2,a,b,true),`A tangent touches x² + y² = ${r2} at P = (${a}, ${b}). The radius to P has gradient ${b/a}. Which number do you multiply by to get −1? Give the <b>gradient of the tangent</b> as a decimal.`+SIGN,-a/b,[`Perpendicular: m₁ × m₂ = −1`,`−1 ÷ ${b/a}`],`${-a/b}`,['gg-tangent']);}],
 [4,()=>{const t=pick(TS),a=t[0],b=t[1],r2=a*a+b*b;return O(circF(r2,a,b,true),`The tangent to x² + y² = ${r2} at (${a}, ${b}) is the line ${a}x + ${b}y = ${r2}. Where does it cross the <b>y-axis</b>? Give y.`,r2/b,[`Put x = 0: ${b}y = ${r2}`],`${r2/b}`,['gg-tangent']);}],
 [4,()=>{const t=pick(TS),a=t[0],b=t[1],r2=a*a+b*b;return O(circF(r2,a,b,true),`The tangent to x² + y² = ${r2} at (${a}, ${b}) is the line ${a}x + ${b}y = ${r2}. Where does it cross the <b>x-axis</b>? Give x.`,r2/a,[`Put y = 0: ${a}x = ${r2}`],`${r2/a}`,['gg-tangent']);}],
 [5,()=>{const t=pick(TS),a=-t[0],b=t[1],r2=a*a+b*b;return O(circF(r2,a,b,true),`The tangent to x² + y² = ${r2} at (${a}, ${b}) has gradient −a/b = ${-a/b}. What is its <b>y-intercept</b>? (The line is ${a}x + ${b}y = ${r2}.)`+SIGN,r2/b,[`${b}y = ${r2}`],`${r2/b}`,['gg-tangent']);}],
 [5,()=>{const t=pick(TS),a=t[0],b=-t[1],r2=a*a+b*b;return O(circF(r2,a,b,true),`The tangent to x² + y² = ${r2} at (${a}, ${b}) has the equation ${a}x − ${-b}y = ${r2}. What is its <b>gradient</b>? Give a decimal.`+SIGN,-a/b,[`gradient = −a ÷ b = −${a} ÷ ${b}`],`${-a/b}`,['gg-tangent']);}],
 [6,()=>{const t=pick(TS),a=t[0],b=t[1],r2=a*a+b*b;return O(circF(r2,a,b,true),`A tangent to x² + y² = ${r2} at P = (${a}, ${b}) meets the x-axis at A and the y-axis at B. Find the <b>area of triangle OAB</b>.`,r2*r2/(2*a*b),[`A = (${r2/a}, 0), B = (0, ${r2/b})`,`½ × ${r2/a} × ${r2/b}`],`${r2*r2/(2*a*b)}`,['gg-tangent']);}],
 [6,()=>{const t=pick(TS),a=t[0],b=t[1],r2=a*a+b*b,h=R(1,3),k=R(1,3);const R2=Math.sqrt(r2),m=Math.ceil(R2)+4;const p=pl(-m,m+3,-m,m+3);p.circle(h,k,R2,'#1971c2',null);p.pt(h,k,'C','#868e96');p.pt(h+a,k+b,'P','#e03131');return O(p.svg(),`A circle has centre (${h}, ${k}) and passes through P = (${h+a}, ${k+b}). What is the <b>gradient of the radius</b> CP? Give a decimal.`,b/a,[`${b} ÷ ${a}`],`${b/a}`,['gg-tangent']);}],
 [5,()=>{const t=pick(TS),a=t[0],b=t[1],r2=a*a+b*b;return O(circF(r2,a,b,true),`The tangent to x² + y² = ${r2} at (${a}, ${b}) has equation ${a}x + ${b}y = ${r2}. Show that (${a}, ${b}) is on it: work out ${a}×${a} + ${b}×${b}.`,r2,[`${a*a} + ${b*b}`],`${r2}`,['gg-tangent']);}],
 [7,()=>{const t=pick(TS),a=t[0],b=t[1],r2=a*a+b*b,h=R(1,3),k=R(1,3);const R2=Math.sqrt(r2),m=Math.ceil(R2)+4;const p=pl(-m,m+3,-m,m+3);p.circle(h,k,R2,'#1971c2',null);p.pt(h,k,'C','#868e96');p.pt(h+a,k+b,'P','#e03131');return O(p.svg(),`A circle has centre (${h}, ${k}) and passes through P = (${h+a}, ${k+b}). Find the <b>gradient of the tangent</b> at P as a decimal.`+SIGN,-a/b,[`Radius gradient ${b}/${a}`,`Tangent gradient −${a}/${b}`],`${-a/b}`,['gg-tangent']);}]
]);
/* tidy: tolerate any generator that returns null by retrying (int does this), so nothing else is needed here */
const MIXES={B1:['CU','RE','EX'],B2:['QD','IN','QG','TG'],B3:['CU','RE','EX','QD','IN','QG','TG']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;r.sk=(SK.find(s=>s[1]===g)||[])[0];return r;};});
const SK=[['Cubic graphs','CU',DS.CU],['Reciprocal graphs','RE',DS.RE],['Exponential graphs','EX',DS.EX],['Coordinates in four quadrants','QD',DS.QD],['Inequality regions','IN',DS.IN],['Quadratics from a graph','QG',DS.QG],['Tangent to a circle','TG',DS.TG],
 ['Curve shapes boss mix','B1',null,5],['Coordinates and regions boss mix','B2',null,6],['All graphs boss mix','B3',null,7]];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k+': '+ds.length+' vs '+VN[k]);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__gg={QT,POOL,ENT,VN};

REG.push({id:'graphgal',name:'Graph Gallery',emoji:'🖼️',color:'#1c7ed6',cat:'Algebra',qmeta,
 desc:'Read and use graphs: cubic, reciprocal and exponential curves, coordinates in all four quadrants, inequality regions, quadratics from a graph and tangents to a circle. Every question shows a graph.',
 skills:['cubic graphs','reciprocal graphs','exponential graphs','four quadrants','inequality regions','quadratic graphs','circle tangents'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="4"><path d="M10 40h100M60 8v64"/><path d="M20 70C40 70 45 10 100 10"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Graph guru!'});}});
})();
