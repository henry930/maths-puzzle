/* ---------- second batch of figure lessons: box plots, 3D shapes, vector geometry, angle rules, tangents ---------- */
(function(){
const H=LH,G=LG,D=Math.PI/180,C={k:'#343a40',r:'#e03131'};
const rd=(x,k)=>Math.round(x*Math.pow(10,k))/Math.pow(10,k);
const swap=(pt,oldId)=>{KPL[pt]=(KPL[pt]||[]).filter(x=>x!==oldId);};
const tx=(f,x,y,t,col,an,sz)=>f.text(x,y,t,col||'#343a40',an||'middle',sz||13);
const arr=(f,x1,y1,x2,y2,col,w)=>{f.arrow(x1,y1,x2,y2,col||'#1971c2',w);};

/* ================= box plots ================= */
const bpData=()=>{const a=[];let v=R(2,8);for(let i=0;i<11;i++){a.push(v);v+=R(1,5);}return a;};
const five=a=>[a[0],a[2],a[5],a[8],a[10]];
/* draw a box plot on a shared scale */
const bpDraw=(f,y,s,lo,hi,col,labs)=>{const X=v=>30+(v-lo)/(hi-lo)*240,h=26;
 f.seg(X(s[0]),y,X(s[1]),y,col,false,2).seg(X(s[3]),y,X(s[4]),y,col,false,2);
 f.poly([[X(s[1]),y-h/2],[X(s[3]),y-h/2],[X(s[3]),y+h/2],[X(s[1]),y+h/2]],'rgba(116,192,252,.3)',col);
 f.seg(X(s[2]),y-h/2,X(s[2]),y+h/2,'#e03131',false,3);f.seg(X(s[0]),y-8,X(s[0]),y+8,col,false,2);f.seg(X(s[4]),y-8,X(s[4]),y+8,col,false,2);
 if(labs)s.forEach((v,i)=>tx(f,X(v),y+(i%2?-24:-24),String(v),'#495057','middle',11));};
const axis=(f,lo,hi,y)=>{const X=v=>30+(v-lo)/(hi-lo)*240;f.seg(30,y,270,y,'#343a40',false,2);const st=Math.max(1,Math.round((hi-lo)/8));for(let v=Math.ceil(lo/st)*st;v<=hi;v+=st){f.seg(X(v),y-3,X(v),y+3,'#343a40');tx(f,X(v),y-14,String(v),'#868e96','middle',10);}};
LES('s-box','l-box-plot','reading and drawing a box plot',()=>({a:bpData()}),({a})=>{
 const s=five(a),lo=Math.floor(s[0]/2)*2-1,hi=s[4]+2,iqr=s[3]-s[1];
 const lst=a.map((v,i)=>(i===2||i===8)?H(v,'#1971c2'):i===5?H(v,'#e03131'):(i===0||i===10)?H(v,'#2f9e44'):v).join('  ');
 const f1=FG.free(300,90);axis(f1,lo,hi,20);bpDraw(f1,58,s,lo,hi,'#1971c2',true);
 const f2=FG.free(300,90);axis(f2,lo,hi,20);bpDraw(f2,58,s,lo,hi,'#1971c2',false);
 f2.seg(30+(s[1]-lo)/(hi-lo)*240,38,30+(s[3]-lo)/(hi-lo)*240,38,'#e8590c',false,3);
 const t=a.map(v=>v+R(-3,4)*0);const b=[s[0]+R(1,3),s[1]+R(3,6),s[2]+R(4,8),s[3]+R(5,9),s[4]+R(4,8)];const hi2=Math.max(hi,b[4]+2);
 const f3=FG.free(300,120);axis(f3,lo,hi2,20);bpDraw(f3,50,s,lo,hi2,'#1971c2');bpDraw(f3,92,b,lo,hi2,'#e8590c');tx(f3,12,50,'A','#1971c2','middle',12);tx(f3,12,92,'B','#e8590c','middle',12);
 return[[`11 numbers in order: ${lst}. A box plot needs five numbers: min, Q1, median, Q3, max.`,['11 values, in order'],`${G(a[0])} · ${H(a[2],'#1971c2')} · ${H(a[5])} · ${H(a[8],'#1971c2')} · ${G(a[10])}`],
 [`Median = the 6th value = ${H(a[5])}. Q1 = the middle of the lower five = the 3rd value = ${H(a[2],'#1971c2')}. Q3 = the 9th value = ${H(a[8],'#1971c2')}.`,[`median ${a[5]}`,`Q1 ${a[2]}  ·  Q3 ${a[8]}`]],
 [`Put the five numbers on a scale. The box runs from Q1 to Q3. A line marks the median. Whiskers reach the minimum ${G(s[0])} and maximum ${G(s[4])}.`,[`${s.join(', ')}`],`${s.join(' · ')}`,f1.svg()],
 [`The width of the box is the interquartile range: IQR = Q3 − Q1 = ${s[3]} − ${s[1]} = ${G(iqr)}. The middle half of the data sits inside the box.`,[`IQR = ${iqr}`],`IQR = ${s[3]} − ${s[1]} = ${iqr}`,f2.svg()],
 [`To compare two box plots, write one sentence about the median (a typical value) and one about the IQR (the spread). B's median is ${b[2]>s[2]?'higher':'lower'} than A's: ${b[2]} against ${s[2]}.`,[`median → typical`,`IQR → spread`],`A: ${s[2]}, ${iqr}  ·  B: ${b[2]}, ${b[3]-b[1]}`,f3.svg()]];});
swap('s-box','l-s-box');

/* ================= 3D shapes ================= */
const cub=(mode)=>{const f=FG.free(280,190),x0=40,y0=25,L=120,Hh=80,dx=50,dy=40;
 const fr=[[x0,y0],[x0+L,y0],[x0+L,y0+Hh],[x0,y0+Hh]],bk=fr.map(q=>[q[0]+dx,q[1]+dy]);
 const E=[[0,1],[1,2],[2,3],[3,0]].map(e=>[fr[e[0]],fr[e[1]]]).concat([[0,1],[1,2],[2,3],[3,0]].map(e=>[bk[e[0]],bk[e[1]]]),[0,1,2,3].map(i=>[fr[i],bk[i]]));
 if(mode==='f'){f.poly(fr,'rgba(224,49,49,.25)');f.poly([fr[1],bk[1],bk[2],fr[2]],'rgba(47,158,68,.25)');f.poly([fr[3],fr[2],bk[2],bk[3]],'rgba(25,113,194,.25)');}
 E.forEach((e,i)=>f.seg(e[0][0],e[0][1],e[1][0],e[1][1],mode==='e'?'#e03131':'#343a40',i>=5&&i!==9&&i!==10&&i!==11&&false,mode==='e'?3:2));
 if(mode==='v')fr.concat(bk).forEach(q=>f.pt(q[0],q[1],'','#e03131'));
 return f;};
const prism=(mode)=>{const f=FG.free(280,170),A=[25,25],B=[125,25],Cc=[75,95],dx=70,dy=22;const A2=[A[0]+dx,A[1]+dy],B2=[B[0]+dx,B[1]+dy],C2=[Cc[0]+dx,Cc[1]+dy];
 const sg2=(P,Q,d)=>f.seg(P[0],P[1],Q[0],Q[1],'#343a40',d,2);
 f.poly([A,B,Cc],mode==='f'?'rgba(224,49,49,.25)':'rgba(116,192,252,.25)','#343a40');
 sg2(B,B2);sg2(Cc,C2);sg2(B2,C2);sg2(A,A2,true);sg2(A2,B2,true);sg2(A2,C2,true);
 if(mode==='v')[A,B,Cc,A2,B2,C2].forEach(q=>f.pt(q[0],q[1],'','#e03131'));
 return f;};
const pyr=(mode)=>{const f=FG.free(260,170),b=[[50,25],[170,25],[215,60],[95,60]],ap=[132,140];
 f.poly(b,mode==='f'?'rgba(224,49,49,.25)':'rgba(116,192,252,.18)','#343a40');b.forEach(q=>f.seg(q[0],q[1],ap[0],ap[1],'#343a40'));
 if(mode==='v'){b.concat([ap]).forEach(q=>f.pt(q[0],q[1],'','#e03131'));}
 return f;};
LES('g-3d-names','l-3d-solids','faces, edges and vertices of 3D shapes',()=>({}),()=>{
 const c1=cub('f'),c2=cub('e'),c3=cub('v'),p=prism('v'),py=pyr('v');
 tx(c1,60,12,'front','#e03131','middle',11);
 return[[`A face is a flat surface. A cube or cuboid has ${H(6)} faces: front, back, top, bottom, left and right.`,['6 faces'],'faces = flat surfaces',c1.svg()],
 [`An edge is where two faces meet. A cuboid has ${H(12)} edges: 4 on the top, 4 on the bottom and 4 going up the sides.`,['12 edges'],'edges = lines where faces meet',c2.svg()],
 [`A vertex is a corner. A cuboid has ${H(8)} vertices. The plural of vertex is "vertices".`,['8 vertices'],'vertices = corners',c3.svg()],
 [`A triangular prism has the same triangle all the way through. Count: ${H(6)} vertices, ${H(9)} edges and ${H(5)} faces (2 triangles + 3 rectangles).`,['V = 6','E = 9','F = 5'],'prism: same cross-section',p.svg()],
 [`A square-based pyramid has a base and triangles meeting at a point. Count: ${H(5)} vertices, ${H(8)} edges and ${H(5)} faces.`,['V = 5','E = 8','F = 5'],'pyramid: base + apex',py.svg()],
 [`Euler's formula for solids with flat faces: V − E + F = 2. Prism: 6 − 9 + 5 = ${G(2)}. Pyramid: 5 − 8 + 5 = ${G(2)}. Cuboid: 8 − 12 + 6 = ${G(2)}. Cylinders, cones and spheres have curved surfaces.`,['V − E + F = 2'],'V − E + F = 2',cub('v').svg()]];});
swap('g-3d-names','l-3d-names');

/* ================= vector geometry ================= */
LES('g-vec-geom','l-vec-journey','vector geometry',()=>{const pr=[[1,2],[1,3],[2,3],[1,4],[3,2],[2,5]][R(0,5)];return{m:pr[0],n:pr[1]};},({m,n})=>{
 const O=[50,35],Ap=[230,45],Bp=[110,150],tot=m+n,P=[Ap[0]+(Bp[0]-Ap[0])*m/tot,Ap[1]+(Bp[1]-Ap[1])*m/tot];
 const base=()=>{const f=FG.free(280,185);arr(f,O[0],O[1],Ap[0],Ap[1],'#1971c2');arr(f,O[0],O[1],Bp[0],Bp[1],'#2f9e44');f.seg(Ap[0],Ap[1],Bp[0],Bp[1],'#868e96');f.pt(O[0],O[1],'',C.k);f.pt(Ap[0],Ap[1],'',C.k);f.pt(Bp[0],Bp[1],'',C.k);
  tx(f,O[0]-10,O[1]-12,'O');tx(f,Ap[0]+12,Ap[1]-8,'A');tx(f,Bp[0]-4,Bp[1]+14,'B');tx(f,(O[0]+Ap[0])/2,O[1]-16,'a','#1971c2','middle',15);tx(f,(O[0]+Bp[0])/2-14,(O[1]+Bp[1])/2,'b','#2f9e44','middle',15);return f;};
 const f1=base();
 const f2=base();arr(f2,Ap[0],Ap[1],Bp[0],Bp[1],'#e03131');tx(f2,(Ap[0]+Bp[0])/2+16,(Ap[1]+Bp[1])/2+4,'AB','#e03131','middle',13);
 const f3=base();f3.pt(P[0],P[1],'',C.r);tx(f3,P[0]+14,P[1]-4,'P','#e03131','middle',14);arr(f3,O[0],O[1],P[0],P[1],'#e03131');
 const MA=[(O[0]+Ap[0])/2,(O[1]+Ap[1])/2],MB=[(O[0]+Bp[0])/2,(O[1]+Bp[1])/2];
 const f4=base();f4.seg(MA[0],MA[1],MB[0],MB[1],'#e03131',false,3);f4.pt(MA[0],MA[1],'',C.r);f4.pt(MB[0],MB[1],'',C.r);tx(f4,MA[0]+4,MA[1]+14,'X','#e03131');tx(f4,MB[0]+14,MB[1]+2,'Y','#e03131');
 return[[`OA = ${H('a')} and OB = ${H('b','#2f9e44')}. Every vector question is a journey: find a route made of vectors you already know.`,['OA = a','OB = b'],'',f1.svg()],
 [`To get from A to B go A → O → B. A → O goes against a, so it is −a. Then O → B is +b. So ${H('AB = −a + b = b − a')}.`,['AB = AO + OB','AB = −a + b'],'AB = b − a',f2.svg()],
 [`P is on AB with AP : PB = ${m} : ${n}. AP is ${m}/${tot} of AB. Route: OP = OA + AP = a + ${m}/${tot}(b − a).`,[`AP = ${m}/${tot} AB`,`OP = a + ${m}/${tot}(b − a)`],`OP = a + ${m}/${tot}(b − a)`,f3.svg()],
 [`Expand and collect: OP = a(1 − ${m}/${tot}) + ${m}/${tot} b = ${G(`(${n}a + ${m===1?'':m}b)/${tot}`)}.`,[`OP = ${n}/${tot} a + ${m}/${tot} b`],`OP = (${n}a + ${m===1?'':m}b) / ${tot}`,f3.svg()],
 [`Midpoints: X is the midpoint of OA, Y of OB. XY = XO + OY = −½a + ½b = ½(b − a).`,['XY = −½a + ½b','XY = ½(b − a)'],'XY = ½(b − a)',f4.svg()],
 [`XY = ½AB, so XY is a multiple of AB. That means XY ${G('is parallel to AB')}, and half its length. To prove lines are parallel, show one vector is a multiple of the other.`,['XY = ½ AB','→ parallel'],'multiple of → parallel',f4.svg()]];});
swap('g-vec-geom','l-vec-geom');

/* ================= choosing the angle rule ================= */
LES('g-ang-mixed','l-ang-choose','choosing the right angle rule',()=>{const a=R(40,70),b=R(50,75);return{a,b};},({a,b})=>{
 const c=180-a-b,sa=Math.sin(a*D),sb=Math.sin(b*D),sc=Math.sin(c*D);let Lb=200;const h=Lb*sb*sc/sa;if(h>120)Lb*=120/h;
 const B=[30,22],Cc=[B[0]+Lb,22],t=Lb*sc/sa,A=[B[0]+t*Math.cos(b*D),B[1]+t*Math.sin(b*D)];
 const Dp=[B[0]+(A[0]-B[0])*.42,B[1]+(A[1]-B[1])*.42],E=[Cc[0]+(A[0]-Cc[0])*.42,Cc[1]+(A[1]-Cc[1])*.42];
 const mk=(o)=>{const f=FG.free(290,170);f.poly([B,Cc,A],'rgba(116,192,252,.12)','#343a40');f.seg(Dp[0],Dp[1],E[0],E[1],'#343a40').arrows(Dp[0],Dp[1],E[0],E[1],1,'#343a40').arrows(B[0],B[1],Cc[0],Cc[1],1,'#343a40');
  tx(f,A[0],A[1]+12,'A');tx(f,B[0]-10,B[1]-4,'B');tx(f,Cc[0]+10,Cc[1]-4,'C');tx(f,Dp[0]-12,Dp[1]+4,'D');tx(f,E[0]+12,E[1]+4,'E');
  if(o.b)f.angp(B,Cc,A,b+'°',20,'#1971c2');if(o.a)f.angp(A,B,Cc,a+'°',24,'#1971c2');if(o.c)f.angp(Cc,A,B,o.c,22,'#e03131');if(o.e)f.angp(E,A,Dp,o.e,22,'#e03131');if(o.x)f.angp(E,Cc,Dp,o.x,26,'#2f9e44');return f.svg();};
 return[[`DE is parallel to BC. Angle A = ${a}° and angle B = ${b}°. Find angle CED. Scan the diagram first: which rules could apply?`,['triangle → add to 180','parallel lines → equal angles','straight line → add to 180'],'',mk({a:1,b:1})],
 [`Work out what you can. The triangle ABC has angles adding to 180°: C = 180 − ${a} − ${b} = ${H(c)}°.`,['triangle: angles = 180°',`C = 180 − ${a} − ${b} = ${c}°`],`angle C = ${c}°`,mk({a:1,b:1,c:c+'°'})],
 [`DE ∥ BC, so angle AED is a corresponding angle to angle ACB. Angle AED = ${H(c)}°. Reason: corresponding angles.`,[`AED = ACB = ${c}°`,'corresponding angles'],`angle AED = ${c}°`,mk({a:1,b:1,c:c+'°',e:c+'°'})],
 [`A, E and C are on a straight line, so angles AED and CED add to 180°. CED = 180 − ${c} = ${G(180-c)}°.`,[`CED = 180 − ${c} = ${180-c}°`,'angles on a straight line'],`angle CED = ${180-c}°`,mk({a:1,b:1,c:c+'°',x:(180-c)+'°'})],
 [`Check: CED = ${180-c}° is also A + B = ${a} + ${b}. (Because A + B + C = 180°, so 180 − C = A + B.) Always give a reason for every step.`,[`${a} + ${b} = ${a+b}°`],`angle CED = ${180-c}°`,mk({a:1,b:1,x:(180-c)+'°'})]];});
swap('g-ang-mixed','l-ang-mixed');

/* ================= circle tangents ================= */
const TRI=[[3,4,5],[5,12,13],[8,15,17],[6,8,10]];
LES('g-circ-tangent','l-tangent-radius','tangents and radii',()=>{const t=TRI[R(0,3)],x=R(20,50);return{r:t[0],tl:t[1],d:t[2],x};},({r,tl,d,x})=>{
 const O=[110,100],R0=70,A=[O[0],O[1]-R0],P=[A[0]+130,A[1]];
 const base=()=>{const f=FG.free(290,200);f.circle(O[0],O[1],R0,'#1971c2','#f8f9fa');f.seg(A[0]-60,A[1],P[0]+30,A[1],'#343a40');f.seg(O[0],O[1],A[0],A[1],'#1971c2',false,2.5);f.pt(O[0],O[1],'',C.k);f.pt(A[0],A[1],'',C.r);f.pt(P[0],P[1],'',C.k);tx(f,O[0]+10,O[1]+14,'O');tx(f,A[0]-12,A[1]-12,'A','#e03131');tx(f,P[0]+10,P[1]-12,'P');return f;};
 const f1=base();
 const f2=base();f2.ra(A[0],A[1],0,12,'#e03131');
 const f3=base();f3.ra(A[0],A[1],0,12,'#e03131');f3.seg(O[0],O[1],P[0],P[1],'#e8590c',false,2.5);tx(f3,(O[0]+A[0])/2-14,(O[1]+A[1])/2,String(r),'#1971c2');tx(f3,(A[0]+P[0])/2,A[1]-14,String(tl),'#343a40');tx(f3,(O[0]+P[0])/2+16,(O[1]+P[1])/2+4,'?','#e8590c');
 const f4=base();f4.ra(A[0],A[1],0,12,'#e03131');f4.seg(O[0],O[1],P[0],P[1],'#e8590c',false,2.5);f4.angp(P,A,O,x+'°',30,'#2f9e44');f4.angp(O,A,P,'?','34','#e03131');
 /* two tangents */
 const p=R(20,40)*2,O2=[80,100],R2=60,P2=[O2[0]+R2/Math.sin(p/2*D),O2[1]],aa=Math.acos(R2/(P2[0]-O2[0]))/D,A2=[O2[0]+R2*Math.cos(aa*D),O2[1]+R2*Math.sin(aa*D)],B2=[A2[0],2*O2[1]-A2[1]];
 const q=(180-p)/2;
 const two=(lab)=>{const f=FG.free(290,200);f.circle(O2[0],O2[1],R2,'#1971c2','#f8f9fa');f.seg(P2[0],P2[1],A2[0],A2[1],'#343a40').seg(P2[0],P2[1],B2[0],B2[1],'#343a40').seg(O2[0],O2[1],A2[0],A2[1],'#1971c2').seg(O2[0],O2[1],B2[0],B2[1],'#1971c2').seg(A2[0],A2[1],B2[0],B2[1],'#868e96',true);
  f.pt(O2[0],O2[1],'',C.k);tx(f,O2[0]-12,O2[1],'O');tx(f,A2[0],A2[1]+14,'A');tx(f,B2[0],B2[1]-18,'B');tx(f,P2[0]+12,P2[1],'P');
  f.tick(P2[0],P2[1],A2[0],A2[1],1,'#e03131').tick(P2[0],P2[1],B2[0],B2[1],1,'#e03131');if(lab)f.angp(P2,A2,B2,p+'°',34,'#2f9e44');return f.svg();};
 return[[`A tangent touches a circle at exactly one point. Here the line touches the circle at ${H('A')}.`,['tangent: 1 point of contact'],'',f1.svg()],
 [`The radius OA meets the tangent at ${H('90°','#e03131')}. Learn this: ${G('a tangent is perpendicular to the radius')} at the point of contact.`,['tangent ⟂ radius'],'angle OAP = 90°',f2.svg()],
 [`So OAP is a right-angled triangle. The radius is ${r} and the tangent length is ${tl}. Find OP with Pythagoras: OP² = ${r}² + ${tl}² = ${r*r+tl*tl}.`,[`OP² = ${r}² + ${tl}²`,`OP = ${d}`],`OP = √${r*r+tl*tl} = ${H(d)}`,f3.svg()],
 [`Angles work too. Angle OPA = ${x}° and angle OAP = 90°, so angle AOP = 180 − 90 − ${x} = ${G(90-x)}°.`,[`AOP = 180 − 90 − ${x}`,`= ${90-x}°`],`angle AOP = ${90-x}°`,f4.svg()],
 [`Two tangents from the same point P are equal in length: PA = PB. Triangle PAB is isosceles. These tangent lengths also give equal tick marks.`,['PA = PB','triangle PAB is isosceles'],'PA = PB',two(true)],
 [`If angle APB = ${p}°, the base angles are (180 − ${p}) ÷ 2 = ${G(q)}°. Also the radii make 90° at A and B, so angle AOB = 360 − 90 − 90 − ${p} = ${G(180-p)}°.`,[`PAB = (180 − ${p}) ÷ 2 = ${q}°`,`AOB = 180 − ${p} = ${180-p}°`],`PAB = ${q}°, AOB = ${180-p}°`,two(true)]];});
swap('g-circ-tangent','l-circ-tangent');
})();
