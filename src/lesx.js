/* ---------- extra figure lessons for the points the newer games practise ---------- */
(function(){
const H=LH,G=LG;
const pl=o=>FG.plane(Object.assign({x0:-5,x1:5,y0:-5,y1:5},o||{}));
const rd=(x,k)=>Math.round(x*Math.pow(10,k))/Math.pow(10,k);
const sg=n=>n<0?'−'+Math.abs(n):String(n);
const bars=(vals,labs,st,top,step,mark)=>{const f=FG.free(300,200),y0=38,Hh=135,n=vals.length,w=Math.min(46,200/n),gap=(240-w*n)/(n+1);
 f.seg(46,y0,46,y0+Hh+8,'#343a40',false,2);f.seg(46,y0,290,y0,'#343a40',false,2);
 for(let t=st;t<=top+1e-9;t+=step){const y=y0+(t-st)/(top-st)*Hh;f.seg(42,y,46,y,'#343a40');f.seg(46,y,290,y,'#e9ecef');f.text(38,y-4,String(rd(t,2)),'#495057','end',11);}
 vals.forEach((v,i)=>{const x=46+gap+i*(w+gap),h=(v-st)/(top-st)*Hh;f.poly([[x,y0],[x+w,y0],[x+w,y0+h],[x,y0+h]],'#74c0fc','#1971c2');f.text(x+w/2,y0-17,labs[i],'#495057','middle',11);});
 if(mark!=null){const y=y0+(mark-st)/(top-st)*Hh;f.seg(46,y,290,y,'#e03131',true,2);}return f.svg();};
const box=(f,x,y,w,h,t,fill)=>{f.poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],fill||'#e7f5ff','#1971c2');f.text(x+w/2,y+h/2-3,t,'#343a40','middle',11);};
const dots=(p,test)=>{for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++)if(test(x,y))p.pt(x,y,'','rgba(25,113,194,.45)');};

/* ---- graphs ---- */
LES('a-cubic','l-cubic-shape','the shape of a cubic',()=>({a:R(1,3),b:R(1,3)}),({a,b})=>{
 const f1=pl({y0:-6,y1:6});f1.curve(x=>x*x*x/4,'#1971c2');
 const f2=pl({y0:-6,y1:6});f2.curve(x=>-x*x*x/4,'#e03131');
 const f3=pl({x0:-5,x1:5,y0:-8,y1:8});f3.curve(x=>x*(x-a)*(x+b)/2,'#1971c2');[-b,0,a].forEach(r=>f3.pt(r,0,'','#e03131'));
 return[[`A cubic has an x³ term. y = x³ rises from the bottom left to the top right, with a flat wiggle at the origin.`,['y = x³'],'',f1.svg()],
 [`Put a minus in front and the picture flips over: y = −x³ falls from the top left to the bottom right.`,['y = −x³'],'',f2.svg()],
 [`A factorised cubic crosses the x-axis at each root. y = x(x − ${a})(x + ${b}) has roots ${H(sg(-b))}, ${H(0)} and ${H(a)}.`,[`roots: ${-b}, 0, ${a}`],'',f3.svg()],
 [`A cubic crosses the x-axis at least once and at most 3 times, and has at most 2 turning points.`,[`roots: 1, 2 or 3`,`turning points: 0, 1 or 2`]]];});
LES('a-cubic','l-recip-shape','reciprocal graphs and asymptotes',()=>({k:R(2,4),c:R(1,3)}),({k,c})=>{
 const mk=(fn,col,o)=>{const f=pl(o);f.curve(x=>x<-.05?fn(x):NaN,col);f.curve(x=>x>.05?fn(x):NaN,col);return f;};
 const f1=mk(x=>k/x,'#1971c2');const f2=mk(x=>-k/x,'#e03131');
 const f3=mk(x=>1/x+c,'#2f9e44',{y0:-3,y1:7});f3.hline(c,'#868e96',true);
 return[[`y = ${k}/x makes two separate curves, one in the top right and one in the bottom left.`,[`y = ${k}/x`],'',f1.svg()],
 [`The curve never touches either axis. You cannot divide by 0, so x = 0 is missing. The axes are called asymptotes.`,[`x = 0 and y = 0`],`asymptotes: x = 0 and y = 0`,f1.svg()],
 [`With a negative number, y = −${k}/x, the curves move to the other two corners.`,[`y = −${k}/x`],'',f2.svg()],
 [`Adding ${c} lifts the whole graph. y = 1/x + ${c} now has the horizontal asymptote y = ${H(c)}.`,[`y = 1/x + ${c}`,`asymptote y = ${c}`],'',f3.svg()]];});
LES('a-exp','l-exp-shape','exponential graphs',()=>({a:R(1,3),b:pick([2,3])}),({a,b})=>{
 const f1=pl({x0:-3,x1:4,y0:-2,y1:10});f1.curve(x=>Math.pow(b,x),'#1971c2');f1.pt(0,1,'','#e03131');
 const f2=pl({x0:-3,x1:4,y0:-2,y1:10});f2.curve(x=>Math.pow(1/b,x),'#e03131');f2.pt(0,1,'','#2f9e44');
 const f3=pl({x0:-3,x1:4,y0:-2,y1:10});f3.curve(x=>a*Math.pow(b,x),'#1971c2');f3.pt(0,a,'','#e03131');
 return[[`y = ${b}ˣ climbs faster and faster. It passes through (0, 1) because any number to the power 0 is 1.`,[`y = ${b}ˣ`,`(0, 1)`],'',f1.svg()],
 [`For x going left, ${b}ˣ gets close to 0 but never reaches it. The x-axis (y = 0) is the asymptote.`,[`asymptote: y = 0`],`asymptote: y = 0`,f1.svg()],
 [`A fraction as the base makes decay. y = (1/${b})ˣ falls from left to right.`,[`y = (1/${b})ˣ`],'',f2.svg()],
 [`For y = ${a} × ${b}ˣ, the ${a} is the y-intercept: put x = 0 to get ${a} × 1 = ${H(a)}.`,[`y = ${a} × ${b}ˣ`,`y-intercept ${a}`],'',f3.svg()]];});
LES('a-coord','l-four-quad','coordinates in all four quadrants',()=>({x:R(2,5),y:R(2,5)}),({x,y})=>{
 const f1=pl({x0:-6,x1:6,y0:-6,y1:6});f1.pt(x,y,'A','#e03131');f1.pt(-x,y,'B','#1971c2');f1.pt(-x,-y,'C','#2f9e44');f1.pt(x,-y,'D','#f08c00');
 const f2=pl({x0:-6,x1:6,y0:-6,y1:6});f2.pt(x,y,'A','#e03131');f2.pt(-x,y,'A′','#1971c2');f2.seg(x,y,-x,y,'#868e96',true);f2.vline(0,'#495057',true);
 const f3=pl({x0:-6,x1:6,y0:-6,y1:6});f3.pt(-x,-y,'A','#e03131');f3.pt(x,y,'B','#e03131');f3.seg(-x,-y,x,y,'#868e96',true);f3.pt(0,0,'M','#2f9e44');
 return[[`Quadrant 1 (top right) has +x and +y. Quadrant 2 (top left) has −x, +y. Quadrant 3 has −x, −y. Quadrant 4 has +x, −y.`,[`A (${x}, ${y})  B (${-x}, ${y})`,`C (${-x}, ${-y})  D (${x}, ${-y})`],'',f1.svg()],
 [`Go along the x-axis first (right is +, left is −), then up or down for y. The sign of each number tells you which side of each axis.`,[`x first, then y`],`x first, then y`,f1.svg()],
 [`Reflecting in the y-axis changes the sign of x only: (${x}, ${y}) becomes (${-x}, ${y}).`,[`(${x}, ${y}) → (${-x}, ${y})`],'',f2.svg()],
 [`The midpoint of (${-x}, ${-y}) and (${x}, ${y}) is the average of each coordinate: (${(-x+x)/2}, ${(-y+y)/2}).`,[`((${-x} + ${x}) ÷ 2, (${-y} + ${y}) ÷ 2)`],'',f3.svg()]];});
LES('a-ineq-region','l-region','inequality regions on a graph',()=>({c:R(1,3)}),({c})=>{
 const mk=(dash,test)=>{const f=pl({x0:-5,x1:5,y0:-5,y1:7});f.line(1,c,'#e03131',dash);if(test)dots(f,test);return f;};
 const f1=mk(false,null),f2=mk(true,null);
 const f3=mk(true,null);f3.pt(0,0,'(0,0)','#2f9e44','dr');
 const f4=mk(true,(x,y)=>y<x+c&&(x+y)%2===0);
 return[[`To show y < x + ${c}, first draw the boundary line y = x + ${c}.`,[`y = x + ${c}`],'',f1.svg()],
 [`Use a dashed line for < or > (points on the line are not included). Use a solid line for ≤ or ≥.`,[`< and >  → dashed`,`≤ and ≥ → solid`],'',f2.svg()],
 [`Test a point not on the line, such as (0, 0). Is 0 < 0 + ${c}? Yes, ${c} is bigger than 0, so (0, 0) is in the region.`,[`0 < ${c}  ✓`],'',f3.svg()],
 [`Shade the side that contains the test point. Here that is below the line.`,[`region: y < x + ${c}`],'',f4.svg()]];});
LES('a-quad-features','l-quad-read','reading a quadratic graph',()=>({r:R(1,3),s:R(2,4)}),({r,s})=>{
 const q=x=>(x-r)*(x-r-s),m=r+s/2,vy=q(m);const base=()=>pl({x0:-2,x1:9,y0:-7,y1:9});
 const f1=base();f1.curve(q,'#1971c2');f1.pt(r,0,'','#e03131');f1.pt(r+s,0,'','#e03131');
 const f2=base();f2.curve(q,'#1971c2');f2.vline(m,'#868e96',true);f2.pt(m,vy,'','#2f9e44');
 const f3=base();f3.curve(q,'#1971c2');f3.pt(0,q(0),'','#e03131');
 const f4=base();f4.curve(q,'#1971c2');f4.hline(-1,'#e03131',true);
 return[[`The roots are where the curve crosses the x-axis: x = ${H(r)} and x = ${H(r+s)}. These solve (x − ${r})(x − ${r+s}) = 0.`,[`roots: ${r}, ${r+s}`],'',f1.svg()],
 [`A quadratic is symmetrical. The turning point is halfway between the roots: x = ${(r+r+s)/2}. Put that into the equation for y = ${vy}.`,[`turning point (${m}, ${vy})`],'',f2.svg()],
 [`The y-intercept is where x = 0: (0 − ${r})(0 − ${r+s}) = ${H(q(0))}.`,[`y-intercept ${q(0)}`],'',f3.svg()],
 [`To solve (x − ${r})(x − ${r+s}) = −1, draw the line y = −1 and read the x values where it meets the curve.`,[`y = −1 meets the curve`,`at two points`],'',f4.svg()]];});
LES('a-tangent-eq','l-tangent-eq','the tangent to a circle',()=>pick([[1,2],[2,1],[2,4],[3,6]]).reduce((o,v,i)=>(o[i?'b':'a']=v,o),{}),({a,b})=>{
 const r2=a*a+b*b,Rr=Math.sqrt(r2),m=Math.ceil(Rr)+2;const mk=()=>{const f=pl({x0:-m,x1:m,y0:-m,y1:m});f.circle(0,0,Rr,'#1971c2');f.pt(a,b,'P','#e03131');return f;};
 const f1=mk();f1.seg(0,0,a,b,'#868e96',true);
 const f2=mk();f2.seg(0,0,a,b,'#868e96',true);
 const f3=mk();f3.line(-a/b,r2/b,'#2f9e44');
 return[[`A tangent touches the circle x² + y² = ${r2} at one point, P(${a}, ${b}).`,[`x² + y² = ${r2}`,`P (${a}, ${b})`],'',f1.svg()],
 [`The radius from the origin to P has gradient ${b}/${a}.`,[`gradient = ${b} ÷ ${a}`],'',f2.svg()],
 [`A tangent is perpendicular to the radius. Flip the fraction and change the sign: the gradient is ${H(-a+'/'+b)}.`,[`m₁ × m₂ = −1`,`tangent gradient −${a}/${b}`],'',f3.svg()],
 [`Use y − ${b} = (−${a}/${b})(x − ${a}). Multiply out: ${b}y + ${a}x = ${a*a} + ${b*b}, so the tangent is ${G(`${a}x + ${b}y = ${r2}`)}.`,[`${a}x + ${b}y = ${r2}`]]];});

/* ---- iteration and algebra ---- */
LES('a-eq-trial','l-trial-table','trial and improvement',()=>({r:R(15,35)/10}),({r})=>{
 const k=Math.round(r*r*r+r),f=x=>x*x*x+x;let lo=Math.floor(r),hi=lo+1;const rows=[];
 rows.push(`x = ${lo}: ${f(lo)}  (too ${f(lo)<k?'small':'big'})`);rows.push(`x = ${hi}: ${f(hi)}  (too ${f(hi)<k?'small':'big'})`);
 const mid=lo+.5;rows.push(`x = ${mid}: ${rd(f(mid),3)}  (too ${f(mid)<k?'small':'big'})`);
 let a=f(mid)<k?mid:lo,b=f(mid)<k?hi:mid;const m2=rd((a+b)/2,2);rows.push(`x = ${m2}: ${rd(f(m2),3)}  (too ${f(m2)<k?'small':'big'})`);
 return[[`Solve x³ + x = ${k}. Choose a value of x, work out x³ + x, and see whether the answer is too big or too small.`,[`x³ + x = ${k}`]],
 [`Try whole numbers first to find the two that the answer lies between.`,[rows[0],rows[1]]],
 [`The answer changes from too small to too big, so the solution is between ${lo} and ${hi}. Try the middle value next.`,[rows[2]]],
 [`Keep halving the gap. Each try narrows it. Stop when you can decide the rounded answer.`,[rows[3]],`keep narrowing`]];});
LES('a-iterate','l-iter-steps','iteration step by step',()=>({x0:pick([1,2,4])}),({x0})=>{
 const g=x=>Math.sqrt(x+6),x1=g(x0),x2=g(x1),x3=g(x2),x4=g(x3);
 return[[`An iteration is a rule that feeds each answer back in: xₙ₊₁ = √(xₙ + 6), starting with x₀ = ${x0}.`,[`xₙ₊₁ = √(xₙ + 6)`,`x₀ = ${x0}`]],
 [`Put ${x0} in: x₁ = √(${x0} + 6) = ${H(rd(x1,4))}. On the calculator type √( Ans + 6 ), then press = again and again.`,[`x₁ = ${rd(x1,4)}`]],
 [`Use the new answer each time: x₂ = ${rd(x2,4)}, x₃ = ${rd(x3,4)}, x₄ = ${rd(x4,4)}.`,[`x₂ = ${rd(x2,4)}`,`x₃ = ${rd(x3,4)}`,`x₄ = ${rd(x4,4)}`]],
 [`The values settle down towards ${G(3)}. That is the solution of x = √(x + 6), because 3 = √9.`,[`x → 3`]]];});
LES('a-expand-triple','l-expand-three','expanding three brackets',()=>({a:R(1,3),b:R(1,4),c:R(1,4)}),({a,b,c})=>[
 [`Expand (x + ${a})(x + ${b})(x + ${c}). Do it in two stages: multiply two brackets first.`,[`(x + ${a})(x + ${b})(x + ${c})`]],
 [`(x + ${a})(x + ${b}) = x² + ${a+b}x + ${a*b}.`,[`x² + ${a+b}x + ${a*b}`]],
 [`Now multiply every term by (x + ${c}): x³ + ${a+b}x² + ${a*b}x  and  + ${c}x² + ${c*(a+b)}x + ${a*b*c}.`,[`x³ + ${a+b}x² + ${a*b}x`,`+ ${c}x² + ${c*(a+b)}x + ${a*b*c}`]],
 [`Collect like terms: ${G(`x³ + ${a+b+c}x² + ${a*b+c*(a+b)}x + ${a*b*c}`)}. Check: at x = 1 both forms give ${(1+a)*(1+b)*(1+c)}.`,[`x³ + ${a+b+c}x² + ${a*b+c*(a+b)}x + ${a*b*c}`]]]);
LES('n-calc-use','l-calc-brackets','calculator brackets, powers and roots',()=>({a:R(2,9),b:R(2,9),c:R(11,19),d:R(2,9)}),({a,b,c,d})=>[
 [`Work out (${a} + ${b}) ÷ (${c} − ${d}). Type the brackets or the calculator does the wrong sums first.`,[`(${a} + ${b}) ÷ (${c} − ${d})`]],
 [`Typing ${a} + ${b} ÷ ${c} − ${d} without brackets gives ${rd(a+b/c-d,3)}. That is wrong: division happens before + and −.`,[`no brackets → ${rd(a+b/c-d,3)} ✗`]],
 [`With brackets: top is ${a+b}, bottom is ${c-d}. The answer is ${G(rd((a+b)/(c-d),3))}.`,[`(${a+b}) ÷ (${c-d}) = ${rd((a+b)/(c-d),3)}`]],
 [`Use x² for squares, √ for roots and xʸ for other powers. Press Ans to reuse the last answer. Round only at the end.`,[`x²  √  xʸ  Ans`]]]);

/* ---- data and probability ---- */
LES('s-types','l-data-tree','types of data',()=>({}),()=>{
 const f=FG.free(300,190);box(f,100,150,100,28,'Data');box(f,20,95,110,28,'Qualitative','#fff3bf');box(f,170,95,110,28,'Quantitative','#d3f9d8');
 f.seg(150,150,75,123,'#495057');f.seg(150,150,225,123,'#495057');
 const mk=(hl)=>{const g=FG.free(300,190);box(g,100,150,100,28,'Data');box(g,20,95,110,28,'Qualitative',hl===0?'#ffd8a8':'#fff3bf');box(g,170,95,110,28,'Quantitative','#d3f9d8');g.seg(150,150,75,123,'#495057');g.seg(150,150,225,123,'#495057');
  box(g,150,40,65,28,'Discrete',hl===1?'#ffd8a8':'#e7f5ff');box(g,225,40,70,28,'Continuous',hl===2?'#ffd8a8':'#e7f5ff');g.seg(225,95,182,68,'#495057');g.seg(225,95,260,68,'#495057');return g.svg();};
 return[[`Data is either words/categories (qualitative) or numbers (quantitative).`,[`eye colour → qualitative`,`height → quantitative`],'',f.svg()],
 [`Qualitative data are labels: eye colour, favourite sport, make of car.`,[`categories`],'',mk(0)],
 [`Discrete data can only take separate values, usually counted: shoe size, number of goals, number of pets.`,[`counted → discrete`],'',mk(1)],
 [`Continuous data can be any value in a range, usually measured: height, time, mass, temperature.`,[`measured → continuous`],'',mk(2)]];});
LES('s-misleading','l-mislead-axis','misleading graphs',()=>({A:R(20,40)*2,d:R(2,4)*5}),({A,d})=>{
 const B=A+d,fair=bars([A,B],['A','B'],0,Math.ceil((B+10)/10)*10,10),cut=bars([A,B],['A','B'],A-5,B+5,5);
 return[[`Two bars, A = ${A} and B = ${B}. Drawn fairly, the axis starts at 0 and the bars look nearly the same.`,[`A = ${A}, B = ${B}`],'',fair],
 [`Cut the axis to start at ${A-5}, and B looks several times taller. The numbers are the same; the picture misleads.`,[`axis starts at ${A-5}`],'',cut],
 [`Real comparison: B ÷ A = ${rd(B/A,2)}. The cut chart makes it look like ${rd((B-A+5)/5,1)} times.`,[`real: ${rd(B/A,2)}×`],`real ${rd(B/A,2)}× · drawn ${rd((B-A+5)/5,1)}×`,cut],
 [`Always check: does the axis start at 0? Are the steps even? Is the sample big and fair? Is an average hiding a few huge values?`,[`axis · scale · sample · average`]]];});
LES('p-conditional','l-cond-table','conditional probability from a table',()=>({a:R(8,20),b:R(8,20),c:R(8,20),d:R(8,20)}),({a,b,c,d})=>{
 const tab=(hl)=>{const f=FG.free(300,190),X=[20,100,170,240],Y=[150,115,80,45];const rows=[['','Tea','Coffee','Total'],['Adults',a,b,a+b],['Children',c,d,c+d],['Total',a+c,b+d,a+b+c+d]];
  if(hl==='row')f.poly([[20,80],[290,80],[290,115],[20,115]].map(p=>[p[0],p[1]+0]),'#ffe3e3','#e03131');
  rows.forEach((r,i)=>r.forEach((v,j)=>f.text(X[j]+22,Y[i]-4,String(v),'#343a40','middle',13)));
  for(let i=0;i<=4;i++)f.seg(20,[165,132,97,62,28][i],290,[165,132,97,62,28][i],'#adb5bd');return f.svg();};
 return[[`A two-way table shows ${a+b+c+d} people: tea or coffee, adults or children.`,[`${a+b+c+d} people`],'',tab()],
 [`P(tea) uses everyone: ${a+c} ÷ ${a+b+c+d}.`,[`P(tea) = ${a+c}/${a+b+c+d}`],`P(tea) = ${a+c}/${a+b+c+d}`,tab()],
 [`"Given they are an adult" means look at the adults row only. That row is the new total: ${a+b}.`,[`new total = ${a+b}`],'',tab('row')],
 [`P(tea | adult) = adults who chose tea ÷ all adults = ${G(`${a}/${a+b}`)}. Say the condition, shrink the total, then divide.`,[`${a} ÷ ${a+b} = ${rd(a/(a+b),3)}`],`${a} ÷ ${a+b} = ${rd(a/(a+b),3)}`,tab('row')]];});
LES('p-fairness','l-fair-dice','fair or biased?',()=>({n:pick([60,120])}),({n})=>{
 const e=n/6,f=[e+R(-3,3),e+R(-3,3),e+R(-3,3),e+R(-3,3),e+R(-3,3),0];f[5]=n-f.slice(0,5).reduce((a,b)=>a+b,0);
 const g=bars(f,['1','2','3','4','5','6'],0,Math.ceil(Math.max(...f)/10)*10+10,10,e),bi=[e-8,e-6,e-5,e-4,e,0];bi[5]=n-bi.slice(0,5).reduce((a,b)=>a+b,0);
 const g2=bars(bi,['1','2','3','4','5','6'],0,Math.ceil(Math.max(...bi)/10)*10+10,10,e);
 return[[`A dice is rolled ${n} times. If it is fair, each number should come up about ${n} ÷ 6 = ${H(e)} times (the red line).`,[`expected: ${e} each`],'',g],
 [`Real results vary a little. Bars close to the line, like these, are what a fair dice looks like.`,[`small differences: fair`],`small differences: fair`,g],
 [`If one bar is far from the line and stays far with more rolls, the dice may be biased.`,[`big gaps: biased?`],'',g2],
 [`Relative frequency = times it happened ÷ number of trials. More trials give a more reliable estimate.`,[`rel. freq = f ÷ n`]]];});

/* ---- geometry ---- */
LES('g-measure-angle','l-protractor-use','using a protractor',()=>({a:R(2,7)*10}),({a})=>[
 [`Place the centre of the protractor on the point of the angle, with the baseline along one arm.`,[`centre on the vertex`],'',FG.protractor([])],
 [`Start from the 0 on the arm. Here that is the blue 0 on the right, so read the blue scale.`,[`start at 0`],'',FG.protractor([])],
 [`Follow the scale round to where the other arm crosses it. Here the arm is at ${H(a+'°')}.`,[`reading: ${a}°`],'',FG.protractor([a])],
 [`Check with common sense. ${a<90?'The angle is less than 90°, so it is acute and the answer should be small.':'The angle is more than 90°, so it is obtuse and the answer should be big.'} The wrong scale would give ${180-a}°.`,[`other scale: ${180-a}° ✗`],'',FG.protractor([a])]]);
LES('g-trans-combine','l-combine-two','combining two transformations',()=>({k:R(2,3)}),({k})=>{
 const P=[[1,1],[3,1],[1,3]],mk=(pts,col)=>pts.map(p=>[p[0],p[1]]);
 const f1=pl({x0:-6,x1:8,y0:-6,y1:6});f1.poly(P,'#fff3bf','#f59f00');
 const R1=P.map(p=>[p[0],-p[1]]);const f2=pl({x0:-6,x1:8,y0:-6,y1:6});f2.poly(P,'#fff3bf','#f59f00');f2.poly(R1,'#d0ebff','#1971c2');
 const R2=R1.map(p=>[p[0]+k,p[1]+1]);const f3=pl({x0:-6,x1:8,y0:-6,y1:6});f3.poly(P,'#fff3bf','#f59f00');f3.poly(R1,'#d0ebff','#1971c2');f3.poly(R2,'#d3f9d8','#2f9e44');
 const T1=P.map(p=>[p[0]+k,p[1]+1]),T2=T1.map(p=>[p[0],-p[1]]);const f4=pl({x0:-6,x1:8,y0:-6,y1:6});f4.poly(P,'#fff3bf','#f59f00');f4.poly(T1,'#d0ebff','#1971c2');f4.poly(T2,'#ffe3e3','#e03131');
 return[[`Start with the yellow triangle. Transformation 1: reflect in the x-axis. Transformation 2: translate by (${k}, 1).`,[`reflect, then translate`],'',f1.svg()],
 [`Do the first one and keep the result: reflect in the x-axis (blue). Each y changes sign.`,[`(1, 1) → (1, −1)`],'',f2.svg()],
 [`Now move the blue image by (${k}, 1) to get the final green triangle. Always use the image, not the original.`,[`(1, −1) → (${1+k}, 0)`],'',f3.svg()],
 [`Order matters! Translating first, then reflecting, ends at the red triangle: a different place.`,[`translate, then reflect ≠ reflect, then translate`],'',f4.svg()]];});
LES('n-exact-pi','l-exact-pi-figs','exact answers in terms of π',()=>({r:R(2,6)}),({r})=>{
 const m=r+1;const c=()=>{const f=pl({x0:-m,x1:m,y0:-m,y1:m,grid:false});f.circle(0,0,r,'#1971c2','#e7f5ff');f.seg(0,0,r,0,'#e03131');f.pt(0,0,'','#343a40');f.text(r/2,.5,'r = '+r,'#e03131');return f;};
 const sec=(t)=>{const f=pl({x0:-m,x1:m,y0:-m,y1:m,grid:false}),pts=[[0,0]];for(let a=0;a<=t;a+=3)pts.push([r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)]);f.poly(pts,'#ffe3e3','#e03131');return f.svg();};
 return[[`Keep π as a symbol when the question says "exact" or "in terms of π". Do not use 3.14 or the calculator π button.`,[`exact → leave π`],'',c().svg()],
 [`Area = πr² = π × ${r}² = ${H(r*r+'π')}.`,[`area = ${r*r}π`],'',c().svg()],
 [`Circumference = 2πr = 2 × π × ${r} = ${H(2*r+'π')}.`,[`circumference = ${2*r}π`],'',c().svg()],
 [`A quarter circle is ¼ of the circle: area ¼ × π × ${r}² = ${G(rd(r*r/4,3)+'π')}. Multiply the number part; π stays at the end.`,[`quarter: ${rd(r*r/4,3)}π`],'',sec(90)]];});
})();
