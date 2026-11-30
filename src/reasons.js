/* ---------- Why Wizard: reasons, constructions, circle proofs and questionnaires ----------
   Giving reasons for angles, circle theorem reasons, constructions with ruler and compasses, loci, questionnaires and circle proofs.
   One question = one entry (see SK). Answers are numbers typed on the calculator pad. Game id: reasons. */
(function(){
const TAG={'rs-reason':['give a reason','寫出理由'],'rs-angle':['angle facts','角度定理'],'rs-circle':['circle theorem reasons','圓定理理由'],'rs-constr':['constructions','尺規作圖'],'rs-bisect':['bisectors','平分線'],'rs-perp':['perpendiculars','垂直線'],'rs-tri':['construct a triangle','作三角形'],'rs-loci':['loci','軌跡'],'rs-survey':['questionnaires','問卷'],'rs-proof':['circle proofs','圓定理證明'],'rs-alg':['angles and algebra','角度與代數'],'rs-word':['real-life problem','生活應用']};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'geometry',en:TAG[k][0],zh:TAG[k][1]};});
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
const AR=['Angles on a straight line add to 180°','Angles around a point add to 360°','Angles in a triangle add to 180°','Vertically opposite angles are equal','Alternate angles are equal','Corresponding angles are equal','Co-interior angles add to 180°','Base angles of an isosceles triangle are equal','Angles in a quadrilateral add to 360°'];
const CR=['The angle at the centre is twice the angle at the circumference','The angle in a semicircle is 90°','Angles in the same segment are equal','Opposite angles of a cyclic quadrilateral add to 180°','A tangent is perpendicular to the radius','The angle between a tangent and a chord equals the angle in the alternate segment'];
const list=a=>'<ol class="rs-list">'+a.map(t=>`<li>${t}</li>`).join('')+'</ol>';
const listTxt=a=>a.map((t,i)=>`${i+1}. ${t}`).join('; ');
const dg=x=>x+'°';
const rsn=(k,val,desc,vis)=>O(vis||big('📐'),`${desc}<br>Which <b>reason</b> gives this? Type its number.<br><small>${listTxt(AR)}</small>`,k+1,[`Reason ${k+1}: ${AR[k]}`],`${k+1}: ${AR[k]}`,['rs-reason','rs-angle']);
V('RA',mk([
 ()=>{const a=R(3,15)*10;return rsn(0,0,`Two angles on a straight line: one is ${a}°, so the other is ${180-a}°.`,FG.rays([0,a,180],[dg(a),dg(180-a),null]));},
 ()=>{const a=R(3,9)*10,b=R(3,9)*10,c=360-a-b-R(4,8)*10;const d=360-a-b-c;return rsn(1,0,`Angles meeting at a point are ${a}°, ${b}°, ${c}° and ${d}°.`,FG.rays([0,a,a+b,a+b+c],[dg(a),dg(b),dg(c),dg(d)]));},
 ()=>{const a=R(3,9)*10,b=R(3,9)*10;return rsn(2,0,`A triangle has angles ${a}° and ${b}°, so the third angle is ${180-a-b}°.`,FG.polya(FG.TRI,[dg(a),dg(b),dg(180-a-b)]));},
 ()=>{const a=R(3,15)*10;return rsn(3,0,`Two straight lines cross. One angle is ${a}° and the angle directly opposite it is also ${a}°.`,FG.rays([0,a,180,180+a],[dg(a),'',dg(a),'']));},
 ()=>{const a=R(3,15)*10;return rsn(4,0,`Two parallel lines are crossed by a transversal. The angles are ${a}° and ${a}° on opposite sides in a Z shape.`,FG.par([{q:'ul',l:dg(a)},{q:'dr',at:1,l:dg(a)}]));},
 ()=>{const a=R(3,15)*10;return rsn(5,0,`Two parallel lines are crossed by a transversal. The angles are ${a}° and ${a}° in matching positions in an F shape.`,FG.par([{q:'ur',l:dg(a)},{q:'ur',at:1,l:dg(a)}]));},
 ()=>{const a=R(3,15)*10;return rsn(6,0,`Two parallel lines are crossed by a transversal. The angles are ${a}° and ${180-a}° on the same side in a C shape.`,FG.par([{q:'ul',l:dg(a)},{q:'dl',at:1,l:dg(180-a)}]));},
 ()=>{const a=R(3,7)*10;return rsn(7,0,`An isosceles triangle has two equal sides, so its base angles are both ${a}°.`,FG.polya([[30,30],[230,30],[130,140]],[dg(a),dg(a),''],{eq:[[1,2],[2,0]]}));},
 ()=>{const a=R(6,10)*10,b=R(6,10)*10,c=R(6,10)*10;return rsn(8,0,`A quadrilateral has angles ${a}°, ${b}°, ${c}° and ${360-a-b-c}°.`,FG.polya(FG.QD,[dg(a),dg(b),dg(c),dg(360-a-b-c)]));}
]));
V('RV',mk([
 ()=>{const a=R(3,15)*10;return O(FG.rays([0,a,180],[dg(a),'?',null]),`Angles on a straight line: one is <b>${a}°</b>. Find the other (°).`,180-a,[`180 − ${a}`],`${180-a}°`,['rs-reason','rs-angle']);},
 ()=>{const a=R(3,9)*10,b=R(3,9)*10;return O(FG.polya(FG.TRI,[dg(a),dg(b),'?']),`A triangle has angles <b>${a}°</b> and <b>${b}°</b>. Find the third angle (°).`,180-a-b,[`180 − ${a} − ${b}`],`${180-a-b}°`,['rs-reason','rs-angle']);},
 ()=>{const a=R(3,15)*10;return O(FG.rays([0,a,180,180+a],[dg(a),'?','','']),`Two straight lines cross. One angle is <b>${a}°</b>. Find the angle <b>next to it</b> (°).`,180-a,[`Angles on a line: 180 − ${a}`],`${180-a}°`,['rs-reason','rs-angle']);},
 ()=>{const a=R(3,7)*10;return O(FG.polya([[30,30],[230,30],[130,140]],[dg(a),dg(a),'?'],{eq:[[1,2],[2,0]]}),`An isosceles triangle has base angles of <b>${a}°</b>. Find the apex angle (°).`,180-2*a,[`180 − 2 × ${a}`],`${180-2*a}°`,['rs-reason','rs-angle']);},
 ()=>{const a=R(3,15)*10;return O(FG.par([{q:'ul',l:dg(a)},{q:'dr',at:1,l:'?'}]),`Two parallel lines: an angle is <b>${a}°</b>. Its <b>alternate</b> angle is... (°)`,a,['Alternate angles are equal'],`${a}°`,['rs-reason','rs-angle']);},
 ()=>{const a=R(3,15)*10;return O(FG.par([{q:'ul',l:dg(a)},{q:'dl',at:1,l:'?'}]),`Two parallel lines: an angle is <b>${a}°</b>. Its <b>co-interior</b> angle is... (°)`,180-a,['Co-interior angles add to 180°'],`${180-a}°`,['rs-reason','rs-angle']);},
 ()=>{const a=R(6,10)*10,b=R(6,10)*10,c=R(6,10)*10;return O(FG.polya(FG.QD,[dg(a),dg(b),dg(c),'?']),`A quadrilateral has angles <b>${a}°</b>, <b>${b}°</b> and <b>${c}°</b>. Find the fourth angle (°).`,360-a-b-c,[`360 − ${a} − ${b} − ${c}`],`${360-a-b-c}°`,['rs-reason','rs-angle']);},
 ()=>{const a=R(6,10)*10,b=R(6,9)*10;return O(FG.rays([0,a,a+b,a+b+90],[dg(a),dg(b),'x',dg(90)]),`Three angles around a point are <b>${a}°</b>, <b>${b}°</b> and <b>x</b>°. Find x.`,360-a-b-90,[`Angles around a point: 360 − ${a} − ${b} − 90 (one more angle of 90°)`],`${360-a-b-90}°`,['rs-reason','rs-angle']);},
 ()=>{const a=R(3,8)*10;return O(FG.par([{q:'ur',l:dg(a)},{q:'ur',at:1,l:'?'}]),`Two parallel lines: an angle is <b>${a}°</b>. Its <b>corresponding</b> angle is... (°)`,a,['Corresponding angles are equal'],`${a}°`,['rs-reason','rs-angle']);}
]));
V('AX',mk([
 ()=>{const x=R(10,30),a=R(2,4),b=R(1,3);const t=(a+b)*x+R(0,0);const c=180-t;if(c<5||c>80)return 0;return O(FG.rays([0,60,120,180],[a+'x°',b+'x°',dg(c),null]),`Angles on a straight line are <b>${a}x°</b>, <b>${b}x°</b> and <b>${c}°</b>. Find <b>x</b>.`,x,[`${a}x + ${b}x + ${c} = 180`,`${a+b}x = ${180-c}`],String(x),['rs-alg','rs-reason']);},
 ()=>{const x=R(10,30);return O(FG.rays([0,70,180],['2x°',dg(180-2*x),null]),`Angles on a straight line are <b>2x°</b> and <b>${180-2*x}°</b>. Find <b>x</b>.`,x,[`2x + ${180-2*x} = 180`],String(x),['rs-alg','rs-reason']);},
 ()=>{const x=R(10,25);return O(FG.polya(FG.TRI,['x°','2x°',dg(180-3*x)]),`A triangle has angles <b>x°</b>, <b>2x°</b> and <b>${180-3*x}°</b>. Find <b>x</b>.`,x,[`3x + ${180-3*x} = 180`],String(x),['rs-alg','rs-reason']);},
 ()=>{const x=R(15,40);return O(FG.rays([0,70,180,250],['(2x + 10)°','',dg(2*x+10),'']),`Two straight lines cross. Vertically opposite angles are <b>(2x + 10)°</b> and <b>${2*x+10}°</b>. Find <b>x</b>.`,x,['Vertically opposite angles are equal',`2x + 10 = ${2*x+10}`],String(x),['rs-alg','rs-reason']);},
 ()=>{const x=R(10,40);return O(FG.par([{q:'ul',l:'x°'},{q:'dl',at:1,l:dg(180-x)}]),`Co-interior angles (parallel lines) are <b>x°</b> and <b>${180-x}°</b>. If the first is <b>${x}°</b>, find the other (°).`,180-x,['Co-interior angles add to 180°'],`${180-x}°`,['rs-alg','rs-reason']);},
 ()=>{const x=R(10,30);return O(FG.polya(FG.QD,['x°','2x°','3x°',dg(360-6*x)]),`A quadrilateral has angles <b>x°</b>, <b>2x°</b>, <b>3x°</b> and <b>${360-6*x}°</b>. Find <b>x</b>.`,x,[`6x + ${360-6*x} = 360`],String(x),['rs-alg','rs-reason']);},
 ()=>{const x=R(10,25);return O(FG.polya([[30,30],[230,30],[130,140]],['(2x+5)°','(2x+5)°',dg(180-2*(2*x+5))],{eq:[[1,2],[2,0]],r:30}),`An isosceles triangle has base angles <b>(2x + 5)°</b> each and apex angle <b>${180-2*(2*x+5)}°</b>. Find <b>x</b>.`,x,[`4x + 10 + ${180-2*(2*x+5)} = 180`],String(x),['rs-alg']);}
]));
V('CC',mk([
 ()=>{const a=R(2,8)*10;return O(FG.circ('centre',{o:dg(2*a),p:dg(a)}),`The angle at the centre is <b>${2*a}°</b>, so the angle at the circumference on the same arc is <b>${a}°</b>.<br>Which <b>reason</b>? Type its number.<br><small>${listTxt(CR)}</small>`,1,[CR[0]],'1: '+CR[0],['rs-circle','rs-reason']);},
 ()=>{return O(FG.circ('semi',{p:dg(90)}),`Triangle ABC is inside a circle and AB is a <b>diameter</b>. Angle ACB is <b>90°</b>.<br>Which <b>reason</b>? Type its number.<br><small>${listTxt(CR)}</small>`,2,[CR[1]],'2: '+CR[1],['rs-circle','rs-reason']);},
 ()=>{const a=R(3,8)*10;return O(FG.circ('same',{x:dg(a),y:dg(a)}),`Angles ACB and ADB are both <b>${a}°</b> and are on the same side of chord AB.<br>Which <b>reason</b>? Type its number.<br><small>${listTxt(CR)}</small>`,3,[CR[2]],'3: '+CR[2],['rs-circle','rs-reason']);},
 ()=>{const a=R(6,10)*10;return O(FG.circ('cyc',{b:dg(a),d:dg(180-a)}),`A cyclic quadrilateral has opposite angles <b>${a}°</b> and <b>${180-a}°</b>.<br>Which <b>reason</b>? Type its number.<br><small>${listTxt(CR)}</small>`,4,[CR[3]],'4: '+CR[3],['rs-circle','rs-reason']);},
 ()=>{return O(FG.circ('tan',{o:'',p:'',r:'radius',a:''}),`A tangent touches a circle at A and OA is a radius. Angle OAT is <b>90°</b>.<br>Which <b>reason</b>? Type its number.<br><small>${listTxt(CR)}</small>`,5,[CR[4]],'5: '+CR[4],['rs-circle','rs-reason']);},
 ()=>{const a=R(3,8)*10;return O(FG.circ('alt',{t:dg(a),c:dg(a)}),`The angle between a tangent and a chord is <b>${a}°</b> and the angle in the alternate segment is also <b>${a}°</b>.<br>Which <b>reason</b>? Type its number.<br><small>${listTxt(CR)}</small>`,6,[CR[5]],'6: '+CR[5],['rs-circle','rs-reason']);},
 ()=>{const a=R(2,8)*10;return O(FG.circ('centre',{o:'?',p:dg(a)}),`The angle at the circumference is <b>${a}°</b>. Find the angle at the <b>centre</b> on the same arc (°).`,2*a,['Angle at centre = 2 × circumference angle'],`${2*a}°`,['rs-circle']);},
 ()=>{const a=R(3,8)*10;return O(FG.circ('cyc',{b:dg(a+20),d:'?'}),`In a cyclic quadrilateral, one angle is <b>${a+20}°</b>. Find the opposite angle (°).`,160-a,[`180 − ${a+20}`],`${160-a}°`,['rs-circle']);},
 ()=>{const a=R(2,7)*10;return O(FG.circ('alt',{t:dg(a),c:'?'}),`The angle between a tangent and a chord is <b>${a}°</b>. Find the angle in the alternate segment (°).`,a,['They are equal'],`${a}°`,['rs-circle']);},
 ()=>{const a=R(2,7)*10;return O(FG.circ('tchord',{o:dg(a),t:'?'}),`A tangent touches a circle at A. O is the centre and B is another point on the circle with angle <b>OAB = ${a}°</b>. Find the angle between the tangent and the chord AB (°).`,90-a,['Tangent ⟂ radius: 90° − '+a],`${90-a}°`,['rs-circle']);}
]));
V('PC',mk([
 ()=>{const c=R(5,17)*10;return O(FG.circ('oab',{o:dg(2*c),a:'?'}),`<b>O</b> is the centre of a circle. <b>OA = OB</b> (radii) and angle <b>AOB = ${2*c}°</b>. Find angle <b>OAB</b> (°).`,90-c,[`Triangle OAB is isosceles`,`(180 − ${2*c}) ÷ 2`],`${90-c}°`,['rs-proof','rs-circle']);},
 ()=>{const a=R(2,8)*10;return O(FG.circ('oab',{o:'?',a:dg(a)}),`<b>O</b> is the centre. Triangle <b>OAC</b> is isosceles with angle <b>OAC = ${a}°</b>. Find angle <b>AOC</b> (°).`,180-2*a,[`Base angles are equal: 180 − 2 × ${a}`],`${180-2*a}°`,['rs-proof']);},
 ()=>{const a=R(2,6)*10,b=R(2,6)*10;return O(FG.circ('semi',{p:dg(90),pa:65}),`<b>AB</b> is a diameter and <b>C</b> is on the circle. Angle <b>CAB = ${a}°</b>. Find angle <b>CBA</b> (°).`,90-a,[`Angle ACB = 90° (semicircle)`,`180 − 90 − ${a}`],`${90-a}°`,['rs-proof','rs-circle']);},
 ()=>{const a=R(2,6)*10;return O(FG.circ('twotan',{p:dg(a*2),a:'?'}),`Two tangents from <b>P</b> touch a circle at <b>A</b> and <b>B</b>. Angle <b>APB = ${a*2}°</b>. Find angle <b>PAB</b> (°).`,90-a,[`PA = PB, so triangle PAB is isosceles`,`(180 − ${2*a}) ÷ 2`],`${90-a}°`,['rs-proof']);},
 ()=>{const a=R(3,7)*10;return O(FG.circ('centre',{o:'?',p:dg(a)}),`<b>O</b> is the centre. Angle <b>ACB = ${a}°</b> at the circumference. Using isosceles triangles, angle <b>AOB</b> at the centre is... (°)`,2*a,['The angle at the centre is twice the angle at the circumference'],`${2*a}°`,['rs-proof','rs-circle']);},
 ()=>{const a=R(2,6)*10,b=R(2,6)*10;return O(FG.circ('oabc',{a:dg(a),b:dg(b)}),`<b>O</b> is the centre. Triangles OAB and OBC are isosceles. Angle <b>OAB = ${a}°</b> and angle <b>OBC = ${b}°</b>. Find angle <b>AOB</b> + angle <b>BOC</b> (°).`,360-2*(a+b),[`AOB = 180 − 2 × ${a}`,`BOC = 180 − 2 × ${b}`,`Add`],String(360-2*(a+b)),['rs-proof']);},
 ()=>{const a=R(2,7)*10;return O(FG.circ('alt',{t:dg(a),c:'x°'}),`The tangent at A makes <b>${a}°</b> with the chord AB. By the alternate segment theorem, angle <b>ACB</b> in the alternate segment is <b>x°</b>. Find <b>x</b>.`,a,['Alternate segment theorem'],String(a),['rs-proof','rs-circle']);},
 ()=>{const a=R(3,8)*10;return O(FG.circ('cyc',{b:dg(a+10),d:'?'}),`<b>ABCD</b> is a cyclic quadrilateral. Angle <b>A = ${a+10}°</b>. Find angle <b>C</b> (°).`,170-a,[`180 − ${a+10}`],`${170-a}°`,['rs-proof','rs-circle']);}
]));
V('BI',mk([
 ()=>{const a=R(3,8)*10;return O(FG.rays([0,a,2*a],['?','?'],{dash:[1]}),`You <b>bisect</b> an angle of <b>${2*a}°</b>. How big is each new angle (°)?`,a,['Bisect = cut in half'],`${a}°`,['rs-constr','rs-bisect']);},
 ()=>{const a=R(2,9)*10;return O(FG.seg2(2*a+' cm',{mid:1,bis:1}),`You <b>bisect</b> a line of length <b>${2*a} cm</b>. How far is the midpoint from each end (cm)?`,a,['Half the length'],`${a} cm`,['rs-constr','rs-bisect']);},
 ()=>{const a=R(3,8)*10;return O(FG.rays([0,a/2,a],['?','?'],{dash:[1]}),`You <b>bisect</b> an angle of <b>${a}°</b>, then <b>bisect</b> one of the new angles. How big is the smallest angle now (°)?`,a/2/2,['Halve twice'],`${a/4}°`,['rs-constr','rs-bisect']);},
 ()=>{const r=R(3,9);return O(FG.seg2(2*r+' cm',{arcs:[75,75]}),`To bisect a line <b>AB</b> that is <b>${2*r} cm</b> long, the compass must be set to <b>more than half</b> its length. What is the <b>smallest whole number</b> of cm you could use?`,r+1,[`Half is ${r} cm, so use more than ${r}`],`${r+1} cm`,['rs-constr','rs-bisect']);},
 ()=>{const a=R(3,9);return O(FG.seg2('',{bis:1,p:1,dl:a+' cm',dr:'?'}),`A point on the <b>perpendicular bisector</b> of AB is <b>${a} cm</b> from A. How far is it from B (cm)?`,a,['Points on the perpendicular bisector are equidistant from both ends'],`${a} cm`,['rs-constr','rs-bisect','rs-loci']);},
 ()=>{const a=R(3,9);return O(FG.rays([0,30,60],['','',''],{dash:[1]}),`A point on the <b>angle bisector</b> is <b>${a} cm</b> from one arm of the angle. How far is it from the other arm (cm)?`,a,['Points on the angle bisector are equidistant from both arms'],`${a} cm`,['rs-constr','rs-bisect','rs-loci']);},
 ()=>{return O(FG.rays([0,90],['90°']),`You bisect a <b>90°</b> angle, then bisect one half. What is the size of the <b>smallest</b> angle (°)?`,22.5,['90 → 45 → 22.5'],'22.5°',['rs-constr','rs-bisect']);},
 ()=>{const a=R(2,6)*20;return O(FG.seg2(a+' cm',{mid:1,bis:1}),`The perpendicular bisector of a <b>${a} cm</b> line crosses it at the midpoint. How far from each end (cm)?`,a/2,['Half the length'],`${a/2} cm`,['rs-constr','rs-bisect']);}
]));
V('PD',mk([
 ()=>{return O(FG.rays([0,90],['?'],{line:1,len:70}),`You construct a <b>perpendicular</b> to a line. What angle (°) does it make with the line?`,90,['Perpendicular = at right angles'],'90°',['rs-constr','rs-perp']);},
 ()=>{const a=R(2,6)*10;return O(FG.seg2('',{}),`A perpendicular is drawn from a point to a line. The point is <b>${a} mm</b> from the line when measured along the perpendicular. What is the <b>shortest</b> distance from the point to the line (mm)?`,a,['The perpendicular is the shortest distance'],`${a} mm`,['rs-constr','rs-perp']);},
 ()=>{const a=R(3,7)*10;return O(FG.rays([0,45,90],['?','?'],{dash:[1],line:1}),`You construct a perpendicular at a point on a line, then bisect the right angle. What size (°) is each part?`,45,['90 ÷ 2'],'45°',['rs-constr','rs-perp','rs-bisect']);},
 ()=>{const a=R(3,6);return O(FG.seg2(2*a+' cm',{mid:1,bis:1}),`A perpendicular bisector of AB is also a locus: all points equidistant from A and B. A and B are <b>${2*a} cm</b> apart. The bisector passes through the midpoint. How far is the midpoint from A (cm)?`,a,['Half of AB'],`${a} cm`,['rs-constr','rs-perp','rs-loci']);}
]));
V('TC',mk([
 ()=>{const a=R(4,9);return O(FG.trisides(a,a,a),`You construct an <b>equilateral triangle</b> with side <b>${a} cm</b> using arcs. What radius (cm) do you set on the compasses?`,a,['All sides equal'],`${a} cm`,['rs-constr','rs-tri']);},
 ()=>{return O(FG.polya([[25,30],[235,30],[130,140]],['?','?','?'],{eq:[[0,1],[1,2],[2,0]]}),`You construct an <b>equilateral triangle</b> using arcs. What is each angle (°)?`,60,['180 ÷ 3'],'60°',['rs-constr','rs-tri']);},
 ()=>{const a=R(5,8),b=R(5,8),c=R(a+b-3,a+b-1);return O(FG.trisides(a,b,c),`You construct a triangle with sides <b>${a} cm</b>, <b>${b} cm</b> and <b>${c} cm</b> (SSS). The base is the ${c} cm side. What radius do you set for the arc from the <b>left end</b> if the left side is ${a} cm?`,a,[`The arc from the left end has radius equal to the left side: ${a} cm`],`${a} cm`,['rs-constr','rs-tri']);},
 ()=>{const a=R(5,8),b=R(5,8),c=R(a+b-3,a+b-1);return O(FG.trisides(a,b,c),`You construct a triangle with sides <b>${a} cm</b>, <b>${b} cm</b> and <b>${c} cm</b>. The base is ${c} cm. What radius for the arc from the <b>right end</b> if the right side is ${b} cm?`,b,['Arc radius = the side from that end'],`${b} cm`,['rs-constr','rs-tri']);},
 ()=>{const a=R(3,6),b=R(3,6),c=a+b+R(1,3);return O(big('🚫'),`Can a triangle have sides <b>${a} cm</b>, <b>${b} cm</b> and <b>${c} cm</b>? (The two shorter sides must add to more than the longest.) Type 1 for yes, 0 for no.`,0,[`${a} + ${b} = ${a+b} is less than ${c}`],'no (0)',['rs-constr','rs-tri']);},
 ()=>{const a=R(3,6),b=R(3,6),c=Math.abs(a-b)+R(1,3);return O(big('✅'),`Can a triangle have sides <b>${a} cm</b>, <b>${b} cm</b> and <b>${c} cm</b>? (The two shorter sides must add to more than the longest.) Type 1 for yes, 0 for no.`,(Math.min(a,b,c)+(a+b+c-Math.min(a,b,c)-Math.max(a,b,c))>Math.max(a,b,c))?1:0,[`Check the two shorter sides`],(a+b+c-Math.max(a,b,c)>Math.max(a,b,c))?'yes (1)':'no (0)',['rs-constr','rs-tri']);},
 ()=>{const a=R(3,8)*10;return O(FG.polya([[30,30],[230,30],[130,140]],[dg(a),dg(a),'?']),`You construct a triangle with base angles <b>${a}°</b> and <b>${a}°</b> (ASA). What is the apex angle (°)?`,180-2*a,[`180 − 2 × ${a}`],`${180-2*a}°`,['rs-constr','rs-tri']);},
 ()=>{return O(FG.rays([0,30,60],['','?'],{dash:[2]}),`To construct a <b>30° angle</b> you can construct 60° and then bisect it. What do you get (°)?`,30,['60 ÷ 2'],'30°',['rs-constr','rs-bisect']);}
]));
V('LC',mk([
 ()=>{const r=R(2,6);return O((()=>{const f=FG.free(240,170);f.circle(120,85,65,FG.C.g,'#ebfbee',true).pt(120,85,'P','#343a40','d').seg(120,85,185,85,FG.C.b).text(152,98,r+' cm',FG.C.b,'middle',13);return f.svg();})(),`A point moves so it is always <b>${r} cm</b> from a fixed point P. What is the <b>diameter</b> of the circle it traces (cm)?`,2*r,[`2 × ${r}`],`${2*r} cm`,['rs-loci']);},
 ()=>{const a=R(4,9)*2,r=pick([5,6,7,8,9,10]);if(r<=a/2)return 0;return O((()=>{const f=FG.free(260,170);f.pt(40,70,'A','#e03131','dl').pt(220,70,'B','#e03131','dr').pt(130,140,'','#2f9e44').seg(130,10,130,160,FG.C.b,true).seg(40,70,130,140,FG.C.a).seg(220,70,130,140,FG.C.a).seg(40,70,220,70,'#adb5bd').text(80,112,r+' cm',FG.C.a,'end',13).text(130,60,'M',FG.C.k,'middle',12);return f.svg();})(),`Points are exactly <b>${r} cm</b> from both A and B, which are <b>${a} cm</b> apart. How far from the <b>midpoint</b> of AB does each such point lie? (Round to the nearest whole cm.)`,Math.round(Math.sqrt(r*r-a*a/4)),[`√(${r}² − ${a/2}²)`],String(Math.round(Math.sqrt(r*r-a*a/4))),['rs-loci','rs-constr']);},
 ()=>{const d=R(3,8);return O(FG.seg2('',{}),`A path is <b>${2*d} m</b> wide. The locus of points <b>${d} m</b> from the path's centre line is the path's edge. How wide is the path (m)?`,2*d,['Both edges'],`${2*d} m`,['rs-loci']);},
 ()=>{const r=R(2,5);return O((()=>{const f=FG.free(240,170);f.circle(120,85,65,FG.C.g,'#ebfbee',true).pt(120,85,'post','#343a40','d').seg(120,85,185,85,FG.C.b).text(152,98,r+' m',FG.C.b,'middle',13);return f.svg();})(),`A floodlight lights everything within <b>${r} m</b> of a post. What is the greatest distance (m) between two lit points?`,2*r,['The diameter'],`${2*r} m`,['rs-loci']);},
 ()=>{const a=R(3,8)*10;return O(FG.rays([0,a],[dg(a/2)],{}),`The locus of points equidistant from two lines that meet at <b>${a}°</b> is the angle bisector. What angle (°) does it make with each line?`,a/2,[`${a} ÷ 2`],`${a/2}°`,['rs-loci','rs-bisect']);}
]));
V('QU',mk([
 ()=>{const p=pick([['Don\'t you agree that the park is great?','How would you rate the park?',2],['Everyone loves pizza, don\'t they?','What is your favourite food?',2],['Do you like our excellent library?','How often do you visit the library?',2]]);return O(big('📋'),`Which is the <b>better</b> (unbiased) question? 1: “${p[0]}” 2: “${p[1]}”. Type 1 or 2.`,p[2],['A good question is not leading'],'question '+p[2],['rs-survey']);},
 ()=>{const a=R(1,4)*10;return O(big('📋'),`A questionnaire has age groups <b>0–${a}</b> and <b>${a}–${2*a}</b>. A person aged <b>${a}</b> fits in how many groups?`,2,['The groups overlap at '+a],'2 (they overlap)',['rs-survey']);},
 ()=>{const a=R(1,4)*10;return O(big('📋'),`Age groups are <b>0–${a-1}</b>, <b>${a}–${2*a-1}</b> and <b>${2*a}+</b>. A person aged <b>${a}</b> fits in how many groups?`,1,['No overlaps'],'1',['rs-survey']);},
 ()=>{const n=R(2,6)*50,k=R(2,5);return O(big('📋'),`A school has <b>${n*k}</b> students. A random sample of <b>${n}</b> are asked. What fraction of the school is sampled? Type the denominator.`,k,[`${n}/${n*k} = 1/${k}`],String(k),['rs-survey']);},
 ()=>{const n=R(3,9)*10;return O(big('📋'),`A survey is sent to <b>${n}</b> people and <b>${n*0.6}</b> reply. What <b>percentage</b> replied?`,60,[`${n*0.6} ÷ ${n} × 100`],'60%',['rs-survey']);},
 ()=>{return O(big('📋'),`Which is better for a questionnaire: <b>1</b> “Do you eat a lot of fruit?” or <b>2</b> “How many portions of fruit do you eat each day?”? Type 1 or 2.`,2,['The second is specific and measurable'],'question 2',['rs-survey']);},
 ()=>{const n=R(4,8);return O(big('📋'),`A question has response boxes: “0”, “1–2”, “3–4”, and “5 or more”. How many boxes are there?`,4,['Count them'],'4',['rs-survey']);},
 ()=>{const n=R(2,4)*25;return O(big('📋'),`You survey <b>${n}</b> people in a town centre on a Monday morning. Is this a fair sample of the whole town? Type 1 for yes, 0 for no.`,0,['Only people there at that time are asked: biased'],'no (0)',['rs-survey']);}
]));
V('PL',mk([
 ()=>{const a=R(3,7)*10;return O(FG.par([{q:'ul',l:dg(a)},{q:'dr',at:1,l:'b'}]),`Two parallel lines. Angle <b>a = ${a}°</b>. The <b>alternate</b> angle <b>b</b> is...? Type its size (°).`,a,['Alternate angles are equal'],`${a}°`,['rs-angle','rs-reason']);},
 ()=>{const a=R(3,7)*10;return O(FG.par([{q:'ur',l:dg(a)},{q:'ur',at:1,l:'b'}]),`Two parallel lines. Angle <b>a = ${a}°</b>. The <b>corresponding</b> angle <b>b</b> is...? Type its size (°).`,a,['Corresponding angles are equal'],`${a}°`,['rs-angle','rs-reason']);},
 ()=>{const a=R(3,7)*10;return O(FG.par([{q:'ul',l:dg(a)},{q:'dl',at:1,l:'b'}]),`Two parallel lines. Angle <b>a = ${a}°</b>. The <b>co-interior</b> angle <b>b</b> is...? Type its size (°).`,180-a,['Co-interior angles add to 180°'],`${180-a}°`,['rs-angle','rs-reason']);},
 ()=>{const a=R(3,7)*10,b=R(2,6)*10;return O(FG.par([{q:'ul',l:dg(a)},{q:'dr',at:1,l:'x°'}]),`Two parallel lines. Alternate angles are <b>${a}°</b> and <b>x°</b>. In a triangle the other angles are <b>${b}°</b> and <b>${a}°</b>. Find the third angle (°).`,180-a-b,[`180 − ${a} − ${b}`],`${180-a-b}°`,['rs-angle']);},
 ()=>{const x=R(20,50);return O(FG.par([{q:'ul',l:'(x+10)°'},{q:'dr',at:1,l:dg(x+10)}],{}),`Two parallel lines. Alternate angles are <b>(x + 10)°</b> and <b>${x+10}°</b>. Find <b>x</b>.`,x,['Alternate angles are equal'],String(x),['rs-alg','rs-reason']);},
 ()=>{const x=R(15,40);return O(FG.par([{q:'ul',l:'2x°'},{q:'dl',at:1,l:dg(180-2*x)}]),`Two parallel lines. Co-interior angles are <b>(2x)°</b> and <b>${180-2*x}°</b>. Find <b>x</b>.`,x,[`2x + ${180-2*x} = 180`],String(x),['rs-alg','rs-reason']);}
]));
V('RP',mk([
 ()=>{const n=pick([5,6,8,9,10]);return O(FG.rpoly(n,'?'),`A regular polygon has <b>${n}</b> sides. Each <b>exterior</b> angle is 360° ÷ ${n}. What is it (°)?`,360/n,[`360 ÷ ${n}`],`${360/n}°`,['rs-angle','rs-reason']);},
 ()=>{const n=pick([5,6,8,9,10]);return O(FG.rpoly(n,null),`A regular polygon has <b>${n}</b> sides. Each <b>interior</b> angle is 180° − the exterior angle. What is it (°)?`,180-360/n,[`180 − ${360/n}`],`${180-360/n}°`,['rs-angle','rs-reason']);},
 ()=>{const e=pick([30,36,40,45,60,72]);return O(FG.rpoly(360/e,dg(e)),`Each exterior angle of a regular polygon is <b>${e}°</b>. How many sides does it have?`,360/e,[`360 ÷ ${e}`],String(360/e),['rs-angle','rs-reason']);},
 ()=>{const n=pick([5,6,7,8,9,10]);return O(FG.rpoly(n,null),`The interior angles of a ${n}-sided polygon add up to (n − 2) × 180°. What is the sum (°)?`,(n-2)*180,[`${n-2} × 180`],`${(n-2)*180}°`,['rs-angle','rs-reason']);},
 ()=>{const n=pick([5,6,8,10]);return O(big('⬡'),`Which reason gives “exterior angles of any polygon add to 360°”? Type the sum (°).`,360,['A full turn'],'360°',['rs-angle']);},
 ()=>{const i=pick([108,120,135,140,144,150]);return O(FG.rpoly(360/(180-i),'?'),`Each interior angle of a regular polygon is <b>${i}°</b>. How many sides does it have?`,360/(180-i),[`Exterior angle ${180-i}°`,`360 ÷ ${180-i}`],String(360/(180-i)),['rs-angle','rs-reason']);}
]));
V('TF',mk([
 ()=>{const k=pick([['Angles in a triangle always add to 180°.',1],['Angles on a straight line add to 360°.',0],['The angle in a semicircle is 90°.',1],['Co-interior angles are always equal.',0],['A tangent is parallel to the radius.',0],['Vertically opposite angles are equal.',1]]);return O(big('✅'),`True or false: “${k[0]}” Type 1 for true, 0 for false.`,k[1],['Check the angle fact'],k[1]?'true (1)':'false (0)',['rs-reason','rs-angle']);},
 ()=>{const k=pick([['An equilateral triangle has three equal angles of 60°.',1],['An isosceles triangle has three equal sides.',0],['A rhombus has four equal sides.',1],['A trapezium has two pairs of parallel sides.',0],['A square has four lines of symmetry.',1],['A kite has four equal sides.',0]]);return O(big('✅'),`True or false: “${k[0]}” Type 1 for true, 0 for false.`,k[1],['Check the properties'],k[1]?'true (1)':'false (0)',['rs-reason']);},
 ()=>{const k=pick([['Opposite angles of a cyclic quadrilateral add to 180°.',1],['The angle at the centre is half the angle at the circumference.',0],['Angles in the same segment are equal.',1],['Two tangents from a point have different lengths.',0],['The perpendicular bisector of a chord passes through the centre.',1],['A radius meets a tangent at 45°.',0]]);return O(big('⭕'),`True or false: “${k[0]}” Type 1 for true, 0 for false.`,k[1],['Check the circle theorem'],k[1]?'true (1)':'false (0)',['rs-circle','rs-reason']);},
 ()=>{const k=pick([['Perpendicular bisectors cut a line in half at right angles.',1],['An angle bisector makes two angles that are different sizes.',0],['A locus can be a circle.',1],['A perpendicular line makes a 45° angle.',0],['The locus of points equidistant from A and B is a straight line.',1],['A triangle can have sides 2 cm, 3 cm and 8 cm.',0]]);return O(big('📐'),`True or false: “${k[0]}” Type 1 for true, 0 for false.`,k[1],['Think about constructions'],k[1]?'true (1)':'false (0)',['rs-constr','rs-loci']);},
 ()=>{const k=pick([['Leading questions can bias a survey.',1],['Overlapping response boxes are good practice.',0],['A larger random sample is usually more reliable.',1],['Asking only your friends gives a fair sample.',0]]);return O(big('📋'),`True or false: “${k[0]}” Type 1 for true, 0 for false.`,k[1],['Think about surveys'],k[1]?'true (1)':'false (0)',['rs-survey']);},
 ()=>{const k=pick([['Alternate angles are equal.',1],['Corresponding angles add to 180°.',0],['Co-interior angles add to 180°.',1],['Base angles of an isosceles triangle are different.',0]]);return O(big('🔀'),`True or false (for parallel lines): “${k[0]}” Type 1 for true, 0 for false.`,k[1],['Check the parallel line facts'],k[1]?'true (1)':'false (0)',['rs-reason','rs-angle']);}
]));
V('MC',mk([
 ()=>{const a=R(3,8)*10;return O(big('📐'),`You construct an angle of <b>${2*a}°</b> and bisect it twice. What is the size of each of the four equal angles (°)?`,a/2,['Halve twice'],`${a/2}°`,['rs-constr','rs-bisect']);},
 ()=>{const r=R(3,8);return O(big('📏'),`A circle has radius <b>${r} cm</b>. A chord is <b>${2*r} cm</b> long. What name is given to this chord, and how long is the radius × 2 (cm)?`,2*r,['A chord through the centre is a diameter'],`${2*r} cm`,['rs-circle']);},
 ()=>{const a=R(2,8)*10;return O(big('⭕'),`A cyclic quadrilateral has angles <b>${a+30}°</b>, <b>${a+50}°</b>, <b>x°</b> and <b>y°</b> in order, with ${a+30}° opposite x. Find <b>x</b> (°).`,150-a,[`180 − ${a+30}`],`${150-a}°`,['rs-circle','rs-reason']);},
 ()=>{const a=R(3,8)*10;return O(big('△'),`You construct a triangle with angles <b>${a}°</b>, <b>${a+20}°</b> and <b>x°</b> using a protractor. Find <b>x</b> (°).`,180-2*a-20,[`180 − ${a} − ${a+20}`],`${160-2*a}°`,['rs-constr','rs-tri','rs-angle'])},
 ()=>{const r=R(2,6);return O(big('📍'),`A goat is tied to the corner of a shed with a <b>${r} m</b> rope. The goat's reach is a quarter circle. What <b>angle</b> (°) does the quarter circle make at the corner?`,90,['A quarter of 360°'],'90°',['rs-loci']);}
]));
const MIXES={Y1:['RA','RV','AX'],Y2:['CC','PC','BI','PD'],Y3:['TC','LC','QU','CC','PC','BI']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});
const SK=[
 ['Name the angle reason','RA',[3,3,3,2,4,4,4,3,4]],['Angle facts','RV',[1,1,2,2,3,3,2,3,3]],['Angles and algebra','AX',[4,4,4,4,4,4,5]],
 ['Circle theorem reasons','CC',[6,6,6,6,6,6,5,5,5,4]],['Circle proofs','PC',[6,6,6,7,7,7,7,6]],['Bisectors','BI',[2,2,3,3,4,4,3,2]],['Perpendiculars','PD',[1,2,3,3]],
 ['Constructing triangles','TC',[2,2,3,3,4,4,3,3]],['Loci','LC',[2,6,3,3,4]],['Questionnaires','QU',[3,3,3,3,3,3,3,3]],
 ['Parallel lines with reasons','PL',[3,3,3,4,4,4]],['Polygons and angles','RP',[3,3,4,3,2,4]],['True or false: geometry facts','TF',[2,2,3,3,2,2]],
 ['Mixed constructions and circles','MC',[3,3,6,3,2]],
 ['Reasons boss mix','Y1',null,4],['Circle and construction boss mix','Y2',null,6],['Higher reasons boss mix','Y3',null,7]
];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k+': '+ds.length+' vs '+VN[k]);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__rs={QT,POOL,ENT,VN};

REG.push({id:'reasons',name:'Why Wizard',emoji:'🧙',color:'#862e9c',cat:'Geometry',qmeta,
 desc:'GCSE reasoning in geometry: naming the angle fact behind a calculation, circle theorem reasons and proofs, ruler-and-compass constructions, loci and questionnaires. Every question is easy, medium or hard.',
 skills:['angle reasons','circle theorems','constructions','loci','questionnaires'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'Read the question, tap the box and use the calculator pad to type the number, then press ✓. For “which reason” questions, type the number of the reason. For yes/no questions type 1 for yes and 0 for no. Wrong? Keep trying: after three tries you get a hint.',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 60l40-40 40 40z"/><path d="M40 60a20 20 0 0 1 8-16"/><circle cx="60" cy="20" r="3" fill="#fff"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Why wizard!'});}});
})();
