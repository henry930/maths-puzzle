/* ---------- full worked lessons: geometry and measures (kept alongside the older figure lessons) ---------- */
(function(){
const H=LH,G=LG,F=LF;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);return b?gcd(b,a%b):a;};
const sup=(v,e)=>v+'<sup>'+e+'</sup>';
const cl=v=>String(Math.round(v*100)/100);
const PI=Math.PI;
const link=(arr,id,nm,steps)=>arr.forEach((pt,i)=>LES(pt,id+(i?(i+1):''),nm,()=>({}),steps));
const trap=(a,b,h)=>{const f=FG.free(280,160);f.poly([[40,30],[240,30],[200,130],[70,130]],'#e7f5ff','#343a40');f.seg(70,130,70,30,'#e03131',true,1.5);f.ra(70,30,0,10);f.text(135,142,'a = '+a,'#343a40','middle',13);f.text(140,12,'b = '+b,'#343a40','middle',13);f.text(50,80,'h = '+h,'#e03131','middle',13);return f.svg();};
const sec=(r,deg)=>{const f=FG.free(280,150);const cx=140,cy=30,R0=90;const pts=[[cx,cy]];for(let i=0;i<=24;i++){const a=(i/24)*deg*Math.PI/180;pts.push([cx+R0*Math.cos(a),cy+R0*Math.sin(a)]);}f.poly(pts,'#d0ebff','#343a40');f.text(cx+34,cy+14,deg+'°','#e03131','middle',13);f.text(cx+R0/2,cy-12,'r = '+r,'#343a40','middle',12);return f.svg();};

/* ===== 1. perimeter, area, circles ===== */
const g2d=()=>{
 const l=R(4,12),w=R(3,9),b=R(4,10),h=R(3,8),a=R(4,10),bb=a+R(2,6),hh=R(3,8);
 const r=R(3,9),d=2*R(3,8),th=pick([60,72,90,120,144]);
 const L1=R(6,12),W1=R(4,9),L2=R(2,4),W2=R(2,3);
 const x=R(2,5);
 const pnt=(v,k)=>cl(v);
 return[
 [`Perimeter is the distance AROUND a shape: add every side. Rectangle ${l} by ${w}: ${l} + ${w} + ${l} + ${w} = ${G(2*(l+w))}. Missing side: if the perimeter is ${2*(l+w)} and one side is ${l}, the other is (${2*(l+w)} − 2×${l}) ÷ 2 = ${w}. Perimeter units: cm, m (not squared).`,[`P = 2(${l} + ${w}) = ${2*(l+w)}`,`missing side = (${2*(l+w)} − ${2*l}) ÷ 2 = ${w}`],`add all the sides`],
 [`Area is the space INSIDE (units squared). Rectangle = length × width = ${l} × ${w} = ${G(l*w)}. Parallelogram = base × PERPENDICULAR height = ${b} × ${h} = ${b*h}. Triangle = ½ × base × perpendicular height = ½ × ${b*2} × ${h} = ${G(b*h)}. The height must be at right angles to the base, not the slanted side.`,[`rectangle ${l} × ${w} = ${l*w}`,`parallelogram ${b} × ${h} = ${b*h}`,`triangle ½ × ${2*b} × ${h} = ${b*h}`],`use the perpendicular height`],
 [`Trapezium = ½ × (a + b) × h, where a and b are the two PARALLEL sides and h is the height between them. ½ × (${a} + ${bb}) × ${hh} = ½ × ${a+bb} × ${hh} = ${G(cl((a+bb)*hh/2))}. Add the parallel sides first.`,[`½ × (${a} + ${bb}) × ${hh}`,`= ${cl((a+bb)*hh/2)}`],`½(a + b) × h`,trap(a,bb,hh)],
 [`Compound shapes: split into rectangles and triangles, find each area, then ADD. An L-shape: ${L1} × ${W1} rectangle with a ${L2} × ${W2} corner missing: ${L1} × ${W1} − ${L2} × ${W2} = ${L1*W1} − ${L2*W2} = ${G(L1*W1-L2*W2)}. For shaded areas: big shape minus the unshaded part.`,[`${L1} × ${W1} = ${L1*W1}`,`− ${L2} × ${W2} = ${L2*W2}`,`= ${L1*W1-L2*W2}`],`split, or big minus small`],
 [`Area units: 1 m = 100 cm so 1 m² = 10 000 cm². 1 cm = 10 mm so 1 cm² = 100 mm². ${x} m² = ${x*10000} cm². Always convert the LENGTHS first, then work out the area, to avoid the squared-factor mistake. Perimeter algebra: sides x, x + ${x}, … add them and simplify.`,[`1 m² = 10 000 cm²`,`1 cm² = 100 mm²`,`${x} m² = ${x*10000} cm²`],`square the length factor`],
 [`Parts of a circle: the radius r is centre to edge; the diameter d = 2r goes through the centre; the circumference is the distance around; a chord joins two points on the circle; an arc is part of the circumference; a sector is a "pizza slice"; a segment is cut off by a chord. If d = ${d}, then r = ${d/2}.`,[`d = 2r`,`d = ${d} → r = ${d/2}`],`radius, diameter, circumference`],
 [`Circumference = π × d = 2 × π × r. Radius ${r}: C = 2 × π × ${r} = ${2*r}π = ${G(cl(2*PI*r))}. For diameter ${d}: C = π × ${d} = ${d}π = ${cl(PI*d)}. In terms of π, leave it as ${2*r}π. Check the units: length.`,[`C = 2πr = 2π(${r})`,`= ${2*r}π ≈ ${cl(2*PI*r)}`],`C = πd`],
 [`Area = π × r². Radius ${r}: A = π × ${r}² = ${r*r}π ≈ ${G(cl(PI*r*r))}. If you are given the DIAMETER ${d}, halve it first: r = ${d/2}, A = π × ${(d/2)*(d/2)} = ${(d/2)*(d/2)}π. Square the radius BEFORE multiplying by π. Do not double it.`,[`A = πr² = π × ${r*r}`,`= ${r*r}π ≈ ${cl(PI*r*r)}`],`square r first`],
 [`Arc length: a fraction of the circumference. The fraction is angle ÷ 360. Radius ${r}, angle ${th}°: arc = ${th}/360 × 2π × ${r} = ${G(cl(th/360*2*PI*r))}. Exact: ${cl(th/360*2*r)}π.`,[`fraction = ${th}/360`,`arc = ${th}/360 × 2π × ${r}`,`= ${cl(th/360*2*PI*r)}`],`angle/360 of the circumference`],
 [`Sector area: a fraction of the circle's area. Radius ${r}, angle ${th}°: area = ${th}/360 × π × ${r}² = ${G(cl(th/360*PI*r*r))}. The perimeter of a sector is the arc PLUS two radii.`,[`${th}/360 × π × ${r*r}`,`= ${cl(th/360*PI*r*r)}`,`perimeter = arc + 2r`],`angle/360 of the area`,sec(r,th)],
 [`Exact answers in terms of π: do not use the π button; keep π as a symbol. A circle of radius ${r} has area ${r*r}π and circumference ${2*r}π. A semicircle: half of each (plus the diameter for the perimeter): area ${cl(r*r/2)}π, perimeter ${r}π + ${2*r}.`,[`area = ${r*r}π`,`circumference = ${2*r}π`,`semicircle area = ${cl(r*r/2)}π`],`leave π as a symbol`]];};
link(['g-perimeter','g-area-basic','g-area-compound','g-circle-parts','g-circumference','g-circle-area','g-arc','g-sector','g-exact-pi'],'l-gm-full','perimeter, area and circles',g2d);

/* ===== 2. volume and surface area ===== */
const g3d=()=>{
 const l=R(3,9),w=R(2,6),h=R(2,8),r=R(2,6),H1=R(4,12),ab=R(3,8),hb=R(2,6),len=R(5,12);
 const k=R(1,3);
 const s=r*3,x=R(2,4);
 return[
 [`Volume of a cuboid = length × width × height = ${l} × ${w} × ${h} = ${G(l*w*h)}. Volume is the space inside, in cubic units (cm³). Any PRISM: area of cross-section × length. A triangular prism with triangle area ${ab*hb/2}: ${ab*hb/2} × ${len} = ${G(ab*hb/2*len)}.`,[`cuboid: ${l} × ${w} × ${h} = ${l*w*h}`,`prism: ${ab*hb/2} × ${len} = ${ab*hb/2*len}`],`cross-section × length`],
 [`Volume of a cylinder = π × r² × h. Radius ${r}, height ${H1}: π × ${r}² × ${H1} = ${r*r*H1}π ≈ ${G(cl(PI*r*r*H1))}. It is a circle (πr²) as the cross-section, multiplied by the height.`,[`V = πr²h`,`= π × ${r*r} × ${H1}`,`= ${r*r*H1}π ≈ ${cl(PI*r*r*H1)}`],`circle area × height`],
 [`Surface area: the total area of ALL the faces. Cuboid ${l} × ${w} × ${h}: 2(lw + lh + wh) = 2(${l*w} + ${l*h} + ${w*h}) = ${G(2*(l*w+l*h+w*h))}. Draw the net and add the areas of the rectangles; opposite faces are equal.`,[`2(lw + lh + wh)`,`= 2(${l*w} + ${l*h} + ${w*h})`,`= ${2*(l*w+l*h+w*h)}`],`add every face`],
 [`Surface area of a cylinder = 2πr² (two circles) + 2πrh (the curved face, a rectangle that unrolls to 2πr by h). r = ${r}, h = ${H1}: 2π(${r*r}) + 2π(${r})(${H1}) = ${2*r*r}π + ${2*r*H1}π = ${2*r*r+2*r*H1}π ≈ ${G(cl((2*r*r+2*r*H1)*PI))}. For a prism, add the areas of the two ends and the rectangles.`,[`2πr² = ${2*r*r}π`,`2πrh = ${2*r*H1}π`,`total = ${2*r*r+2*r*H1}π`],`two circles + the curved rectangle`],
 [`Pyramid: V = ⅓ × base area × perpendicular height. Square base ${s}, height ${x*3}: ⅓ × ${s*s} × ${x*3} = ${G(s*s*x)}. The slant height is different from the vertical height; use the vertical one for volume.`,[`V = ⅓ × ${s*s} × ${x*3}`,`= ${s*s*x}`],`⅓ × base × height`],
 [`Cone: V = ⅓πr²h, curved surface = πrl (l is the slant length), total = πrl + πr². r = ${r}, h = ${H1}: V = ⅓ × π × ${r*r} × ${H1} = ${cl(r*r*H1/3)}π ≈ ${G(cl(PI*r*r*H1/3))}. The slant length l = √(r² + h²) by Pythagoras.`,[`V = ⅓πr²h`,`= ⅓π × ${r*r} × ${H1}`,`≈ ${cl(PI*r*r*H1/3)}`],`⅓ of the cylinder`],
 [`Sphere: V = ⁴⁄₃πr³, surface area = 4πr². r = ${r}: V = ⁴⁄₃ × π × ${r*r*r} = ${cl(4*r*r*r/3)}π ≈ ${G(cl(4/3*PI*r*r*r))}; A = 4π × ${r*r} = ${4*r*r}π. A hemisphere is HALF the volume and the curved area is 2πr² (add πr² for the flat circle).`,[`V = ⁴⁄₃πr³`,`= ${cl(4*r*r*r/3)}π`,`A = 4πr² = ${4*r*r}π`],`hemisphere = half`],
 [`Composite solids and frustums: split into simple solids and add (or subtract). A cylinder with a hemisphere on top: V = πr²h + ⅔πr³. A frustum is a big cone minus a small cone cut off the top: V = V(big) − V(small). The small cone is similar to the big one: use the scale factor.`,[`composite = sum of parts`,`frustum = big cone − small cone`],`add or subtract`],
 [`Volume and capacity units: 1 cm³ = 1 ml. 1000 cm³ = 1 litre. 1 m³ = 1 000 000 cm³ = 1000 litres. A tank 50 cm × 40 cm × 30 cm: ${50*40*30} cm³ = ${50*40*30/1000} litres. Convert lengths first, or use the cubed factor.`,[`1 cm³ = 1 ml`,`1000 cm³ = 1 l`,`${50*40*30} cm³ = ${50*40*30/1000} l`],`cube the length factor`]];};
link(['g-prism-vol','g-cyl-vol','g-sa-prism','g-sa-cyl','g-pyr-cone-sph','g-frustum','r-conv-area'],'l-g3-full','volume and surface area',g3d);

/* ===== 3. Pythagoras ===== */
const rtri=(a,b,c,la,lb,lc)=>{const f=FG.free(260,170);f.poly([[30,30],[210,30],[210,130]],'#e7f5ff','#343a40');f.ra(210,30,90,10);f.text(120,12,lb,'#343a40','middle',13);f.text(232,80,la,'#343a40','start',13);f.text(100,92,lc,'#e03131','end',13);return f.svg();};
const pyS=()=>{
 const T=pick([[3,4,5],[5,12,13],[8,15,17],[6,8,10],[9,12,15]]);
 const [a,b,c]=T;
 const p=R(3,9),q=R(2,8);const hy=Math.sqrt(p*p+q*q);
 const c2=R(8,15),a2=R(3,c2-2);const sd=Math.sqrt(c2*c2-a2*a2);
 const x1=R(0,3),y1=R(0,3),dx=R(3,7),dy=R(2,6);
 const base=R(3,8)*2,leg=R(base/2+2,base/2+7);const ht=Math.sqrt(leg*leg-(base/2)*(base/2));
 const l3=R(3,6),w3=R(2,5),h3=R(2,5);
 return[
 [`Pythagoras' theorem for a RIGHT-ANGLED triangle: a² + b² = c², where c is the HYPOTENUSE (the longest side, opposite the right angle). Square the two shorter sides and add to get the square of the hypotenuse.`,[`a² + b² = c²`,`c is opposite the right angle`],`c is the longest side`,rtri(a,b,c,'a','b','c')],
 [`Finding the hypotenuse: ADD the squares, then square root. Sides ${p} and ${q}: c² = ${p}² + ${q}² = ${p*p} + ${q*q} = ${p*p+q*q}, c = √${p*p+q*q} = ${G(cl(hy))}. Round sensibly and include units.`,[`c² = ${p}² + ${q}²`,`= ${p*p+q*q}`,`c = ${cl(hy)}`],`add the squares, square root`],
 [`Finding a shorter side: SUBTRACT. Hypotenuse ${c2}, other side ${a2}: b² = ${c2}² − ${a2}² = ${c2*c2} − ${a2*a2} = ${c2*c2-a2*a2}, b = ${G(cl(sd))}. The shorter side is always smaller than the hypotenuse; check your answer is.`,[`b² = ${c2}² − ${a2}²`,`= ${c2*c2-a2*a2}`,`b = ${cl(sd)}`],`subtract the squares`],
 [`Is it right-angled? Check whether a² + b² = c² for the longest side as c. ${a}, ${b}, ${c}: ${a*a} + ${b*b} = ${a*a+b*b} and ${c}² = ${c*c} ✓, so it IS right-angled. Pythagorean triples to know: 3,4,5; 5,12,13; 8,15,17; 7,24,25 and their multiples (6,8,10 …).`,[`${a}² + ${b}² = ${a*a+b*b}`,`${c}² = ${c*c}`,`equal → right-angled`],`test the longest side`],
 [`Coordinates: the distance between (${x1}, ${y1}) and (${x1+dx}, ${y1+dy}) is the hypotenuse of a right triangle with sides ${dx} across and ${dy} up. d = √(${dx}² + ${dy}²) = √${dx*dx+dy*dy} = ${G(cl(Math.sqrt(dx*dx+dy*dy)))}. Subtract the coordinates for the sides.`,[`across ${dx}, up ${dy}`,`d = √(${dx*dx} + ${dy*dy})`,`= ${cl(Math.sqrt(dx*dx+dy*dy))}`],`draw the right triangle`],
 [`Isosceles triangles: draw the height. It splits the triangle into two right-angled triangles. Base ${base}, equal sides ${leg}: half the base is ${base/2}. Height² = ${leg}² − ${base/2}² = ${leg*leg-base*base/4}, height = ${G(cl(ht))}. Then area = ½ × ${base} × ${cl(ht)} = ${cl(base*ht/2)}.`,[`half base = ${base/2}`,`h² = ${leg*leg} − ${base*base/4}`,`h = ${cl(ht)}`],`split into two right triangles`],
 [`3D: the diagonal of a cuboid. First the diagonal of the base: √(${l3}² + ${w3}²). Then use it with the height: space diagonal = √(${l3}² + ${w3}² + ${h3}²) = √${l3*l3+w3*w3+h3*h3} = ${G(cl(Math.sqrt(l3*l3+w3*w3+h3*h3)))}. Two steps of Pythagoras.`,[`base: √(${l3*l3} + ${w3*w3})`,`3D: √(${l3*l3+w3*w3} + ${h3*h3})`,`= ${cl(Math.sqrt(l3*l3+w3*w3+h3*h3))}`],`two right triangles`]];};
link(['g-pyth-hyp','g-pyth-side','g-pyth-problems'],'l-gp-full','Pythagoras',pyS);

/* ===== 4. trigonometry ===== */
const trig=(th,H1,lo,la,lh)=>{const f=FG.free(260,170);f.poly([[30,30],[210,30],[210,130]],'#e7f5ff','#343a40');f.ra(210,30,90,10);f.text(120,12,la,'#2f9e44','middle',13);f.text(232,80,lo,'#e03131','start',13);f.text(100,95,lh,'#1c7ed6','end',13);f.text(60,38,th,'#343a40','middle',13);return f.svg();};
const trS=()=>{
 const th=pick([25,30,35,40,45,50,55,60]),Hh=R(6,20),rad=th*PI/180;
 const o=Hh*Math.sin(rad),ad=Hh*Math.cos(rad);
 const O=R(4,12),Ad=R(5,15);const o2=R(3,9),h2=o2+R(2,6);
 const ang=Math.round(Math.asin(o2/h2)*180/PI*10)/10;
 const e=R(8,40),el=pick([20,25,30,35,40]);
 const A=pick([35,40,45,50]),B=pick([60,65,70,75]),sa=R(6,12);
 const sb=sa*Math.sin(B*PI/180)/Math.sin(A*PI/180);
 const ca=R(5,9),cb=R(6,10),C=pick([40,50,60,70]);
 const cc=Math.sqrt(ca*ca+cb*cb-2*ca*cb*Math.cos(C*PI/180));
 const ar=0.5*ca*cb*Math.sin(C*PI/180);
 return[
 [`Label the sides RELATIVE TO THE ANGLE you are using: the HYPOTENUSE is opposite the right angle (always the longest); the OPPOSITE is across from the angle; the ADJACENT is next to the angle (not the hypotenuse). Change the angle and opposite/adjacent swap.`,[`hypotenuse: longest`,`opposite: across from the angle`,`adjacent: next to the angle`],`label first`,trig('θ','','O','A','H')],
 [`SOH CAH TOA: sin θ = Opposite ÷ Hypotenuse. cos θ = Adjacent ÷ Hypotenuse. tan θ = Opposite ÷ Adjacent. Choose the ratio that uses the two sides you are working with: one you know, one you want. Make sure your calculator is in DEGREES.`,[`sin = O / H`,`cos = A / H`,`tan = O / A`],`SOH CAH TOA`],
 [`Choosing the ratio: you know the hypotenuse and want the opposite → SIN. Know the hypotenuse and want the adjacent → COS. Know the adjacent and want the opposite → TAN. Write the two sides you involve (O, H) and pick the matching letters.`,[`H and O → sin`,`H and A → cos`,`A and O → tan`],`two sides involved`],
 [`Finding a side (unknown on top): angle ${th}°, hypotenuse ${Hh}, find the opposite. sin ${th}° = x ÷ ${Hh}, so x = ${Hh} × sin ${th}° = ${G(cl(o))}. When the unknown is the numerator, MULTIPLY.`,[`sin ${th}° = x ÷ ${Hh}`,`x = ${Hh} × sin ${th}°`,`x = ${cl(o)}`],`unknown on top: multiply`],
 [`Unknown on the bottom: angle ${th}°, opposite ${cl(o)}, find the hypotenuse. sin ${th}° = ${cl(o)} ÷ h, so h = ${cl(o)} ÷ sin ${th}° = ${G(cl(o/Math.sin(rad)))}. Rearrange so the unknown is on top, or divide.`,[`sin ${th}° = ${cl(o)} ÷ h`,`h = ${cl(o)} ÷ sin ${th}°`,`= ${cl(o/Math.sin(rad))}`],`unknown underneath: divide`],
 [`Finding an angle: use the INVERSE function. Opposite ${o2}, hypotenuse ${h2}: sin θ = ${o2}/${h2}, so θ = sin⁻¹(${o2}/${h2}) = ${G(ang+'°')}. Type sin⁻¹ (shift sin) and put the fraction in brackets.`,[`sin θ = ${o2}/${h2}`,`θ = sin⁻¹(${o2}/${h2})`,`θ = ${ang}°`],`inverse sin, cos or tan`],
 [`Exact values (no calculator): sin 30° = ½, cos 30° = √3/2, tan 30° = 1/√3. sin 45° = cos 45° = √2/2, tan 45° = 1. sin 60° = √3/2, cos 60° = ½, tan 60° = √3. sin 0° = 0, cos 0° = 1, sin 90° = 1, cos 90° = 0.`,[`30°: ½, √3/2, 1/√3`,`45°: √2/2, √2/2, 1`,`60°: √3/2, ½, √3`],`learn the table`],
 [`Angles of elevation and depression are measured from the HORIZONTAL. A tower ${e} m away is seen at elevation ${el}°. Height = ${e} × tan ${el}° = ${G(cl(e*Math.tan(el*PI/180)))} m. The angle of depression from the top equals the elevation from the bottom (alternate angles).`,[`tan ${el}° = height ÷ ${e}`,`height = ${e} × tan ${el}° = ${cl(e*Math.tan(el*PI/180))}`],`draw the right triangle`],
 [`Sine rule (any triangle): a/sin A = b/sin B. ${sa}/sin ${A}° = b/sin ${B}°, so b = ${sa} × sin ${B}° ÷ sin ${A}° = ${G(cl(sb))}. Use it when you know a side and ITS OPPOSITE angle plus one more angle or side. For an angle, flip it: sin A / a = sin B / b.`,[`${sa}/sin ${A}° = b/sin ${B}°`,`b = ${sa} sin ${B}° / sin ${A}°`,`= ${cl(sb)}`],`opposite pairs`],
 [`Cosine rule: c² = a² + b² − 2ab cos C, for two sides and the angle BETWEEN them. a = ${ca}, b = ${cb}, C = ${C}°: c² = ${ca*ca} + ${cb*cb} − 2(${ca})(${cb})cos ${C}° = ${cl(ca*ca+cb*cb-2*ca*cb*Math.cos(C*PI/180))}, c = ${G(cl(cc))}. Work out the 2ab cos C part before subtracting.`,[`c² = a² + b² − 2ab cos C`,`c² = ${cl(cc*cc)}`,`c = ${cl(cc)}`],`two sides and the included angle`],
 [`Area of any triangle = ½ × a × b × sin C, where C is the angle BETWEEN sides a and b. ½ × ${ca} × ${cb} × sin ${C}° = ${G(cl(ar))}. No height needed.`,[`½ × ${ca} × ${cb} × sin ${C}°`,`= ${cl(ar)}`],`½ab sin C`]];};
link(['g-trig-ratio','g-trig-angle','g-trig-exact','g-trig-elev','g-sine','g-cosine','g-area-sin','g-3d'],'l-gt-full','trigonometry',trS);

/* ===== 5. transformations ===== */
const tfS=()=>{
 const x=R(1,6),y=R(1,5),a=R(1,5),b=R(1,4),k=R(2,4),kk=R(2,5);
 const sf=pick([2,3]),cx=R(0,2),cy=R(0,2);
 const px=R(2,6),py=R(2,5);
 return[
 [`Translation: every point moves the same distance in the same direction, given by a column vector (right/left on top, up/down below). Vector (${a}, −${b}) means ${a} RIGHT and ${b} DOWN. Point (${x}, ${y}) → (${x+a}, ${y-b}). The shape does not turn or change size.`,[`vector ${a} right, ${b} down`,`(${x}, ${y}) → (${x+a}, ${y-b})`],`top number: x, bottom: y`],
 [`Reflection in the x-axis or y-axis: the mirror line stays fixed. In the x-axis, (x, y) → (x, −y). In the y-axis, (x, y) → (−x, y). (${x}, ${y}) in the x-axis → (${x}, −${y}); in the y-axis → (−${x}, ${y}). Each point is the same distance from the mirror on the other side.`,[`x-axis: (x, y) → (x, −y)`,`y-axis: (x, y) → (−x, y)`],`same distance either side`],
 [`Reflection in x = ${k} (a vertical line): the y-coordinate stays, and the x-coordinate is the same distance on the other side: x → 2×${k} − x. (${x}, ${y}) → (${2*k-x}, ${y}). In y = c: x stays, y → 2c − y. Count the distance to the mirror line.`,[`x = ${k}: x → ${2*k} − x`,`(${x}, ${y}) → (${2*k-x}, ${y})`],`count to the mirror`],
 [`Reflection in y = x: swap the coordinates: (${px}, ${py}) → (${py}, ${px}). In y = −x: swap and change both signs: (${px}, ${py}) → (−${py}, −${px}). These are the diagonal mirror lines through the origin.`,[`y = x: (x, y) → (y, x)`,`y = −x: (x, y) → (−y, −x)`],`swap the coordinates`],
 [`Rotation needs three things: the CENTRE, the ANGLE and the DIRECTION. About the origin, 90° clockwise: (x, y) → (y, −x). (${px}, ${py}) → (${py}, −${px}). 90° anticlockwise: (x, y) → (−y, x) → (−${py}, ${px}). 180°: (x, y) → (−x, −y) → (−${px}, −${py}). 270° clockwise = 90° anticlockwise.`,[`90° clockwise: (x, y) → (y, −x)`,`90° anticlockwise: (x, y) → (−y, x)`,`180°: (x, y) → (−x, −y)`],`centre, angle, direction`],
 [`Rotating about any point: use tracing paper. Put your pencil on the centre, turn the paper through the angle (check the direction), and mark the new position. Or work with the vector from the centre: from centre (${cx}, ${cy}) to (${px}, ${py}) is (${px-cx}, ${py-cy}); rotate THAT vector, then add it back to the centre.`,[`vector from centre: (${px-cx}, ${py-cy})`,`rotate it`,`add back to the centre`],`tracing paper helps`],
 [`Enlargement needs a SCALE FACTOR and a CENTRE. Scale factor ${sf} about the origin: (x, y) → (${sf}x, ${sf}y): (${px}, ${py}) → (${sf*px}, ${sf*py}). About another centre, multiply the distance from the centre: each point moves ${sf} times as far from the centre. Lengths ×${sf}, angles unchanged, areas ×${sf*sf}.`,[`scale factor ${sf}`,`(${px}, ${py}) → (${sf*px}, ${sf*py})`,`lengths × ${sf}, areas × ${sf*sf}`],`scale factor × distance from centre`],
 [`Fractional scale factor ½: the shape gets SMALLER, each point halfway to the centre: (${px*2}, ${py*2}) → (${px}, ${py}). NEGATIVE scale factor −${sf}: the image is on the OPPOSITE side of the centre, upside-down: (${px}, ${py}) → (−${sf*px}, −${sf*py}). The size changes by ${sf}, the shape is rotated 180°.`,[`scale factor ½: points halfway in`,`scale factor −${sf}: opposite side`,`(${px}, ${py}) → (−${sf*px}, −${sf*py})`],`negative: through the centre`],
 [`Describing a transformation FULLY: Translation → give the vector. Reflection → the equation of the mirror line. Rotation → centre, angle and direction (clockwise or anticlockwise). Enlargement → scale factor and centre. If you leave one detail out you lose the mark. Check by testing one point.`,[`translation: vector`,`reflection: mirror line`,`rotation: centre, angle, direction`,`enlargement: scale factor, centre`],`all the details`],
 [`Combining transformations: do them in order, one at a time, tracking one corner. A reflection then a translation is not the same as the translation then the reflection. Two reflections in parallel lines give a translation; two reflections in perpendicular lines through a point give a 180° rotation. The inverse transformation undoes it: translate back, reflect again, rotate the other way, enlarge by 1/k.`,[`do them one at a time`,`order matters`,`inverse: undo it`],`order matters`]];};
link(['g-trans-translate','g-trans-reflect','g-trans-rotate','g-trans-enlarge','g-trans-enlarge-frac','g-trans-describe','g-trans-combine'],'l-gtf-full','transformations',tfS);

/* ===== 6. vectors ===== */
const vcS=()=>{
 const a=R(1,6),b=R(-5,5),c=R(1,6),d=R(-4,5),k=R(2,4);
 const x1=R(0,4),y1=R(0,4),x2=x1+R(2,6),y2=y1+R(-3,5);
 const m3=R(3,4),m4=pick([3,4,5]);
 const mag=Math.sqrt(a*a+b*b);
 const mn=n=>n<0?'−'+(-n):''+n;
 const col=(u,v)=>`(${mn(u)}, ${mn(v)})`;
 return[
 [`A column vector ${col(a,b)} means ${a} RIGHT and ${b>=0?b+' UP':(-b)+' DOWN'} (top: across, bottom: up/down). A vector has size (length) and direction, no fixed position. Written in bold a, or as AB (from A to B).`,[`${col(a,b)}`,`${a} across, ${mn(b)} up`],`top: across, bottom: up`],
 [`From coordinates: AB = B − A (end minus start). A(${x1}, ${y1}), B(${x2}, ${y2}): AB = (${x2} − ${x1}, ${y2} − ${y1}) = ${G(col(x2-x1,y2-y1))}. BA is the REVERSE: ${col(x1-x2,y1-y2)}.`,[`AB = B − A`,`= ${col(x2-x1,y2-y1)}`,`BA = ${col(x1-x2,y1-y2)}`],`end minus start`],
 [`Adding and subtracting: do the top numbers, then the bottom numbers. ${col(a,b)} + ${col(c,d)} = ${G(col(a+c,b+d))}. ${col(a,b)} − ${col(c,d)} = ${col(a-c,b-d)}. Subtracting a vector is adding its reverse.`,[`${col(a,b)} + ${col(c,d)} = ${col(a+c,b+d)}`,`${col(a,b)} − ${col(c,d)} = ${col(a-c,b-d)}`],`top with top, bottom with bottom`],
 [`Multiplying by a number: multiply BOTH parts. ${k}${col(a,b)} = ${G(col(k*a,k*b))}. A negative number reverses the direction: −${col(a,b)} = ${col(-a,-b)}. The length is multiplied by ${k}, the direction is unchanged.`,[`${k} × ${col(a,b)}`,`= ${col(k*a,k*b)}`,`−v is the reverse`],`scalar × both parts`],
 [`Magnitude (length) of ${col(a,b)} uses Pythagoras: |v| = √(${a}² + ${b}²) = √${a*a+b*b} = ${G(cl(mag))}. Square each part (negatives become positive), add, square root. Leave as a surd if asked for an exact value.`,[`√(${a}² + ${b}²)`,`= √${a*a+b*b}`,`≈ ${cl(mag)}`],`Pythagoras on the parts`],
 [`Parallel vectors: one is a MULTIPLE of the other. ${col(a,b)} and ${col(k*a,k*b)} are parallel (the second is ${k} times the first). If a vector is ${k} times another, the line is ${k} times as long in the same direction. Different numbers that are not multiples: not parallel.`,[`${col(k*a,k*b)} = ${k} × ${col(a,b)}`,`parallel = scalar multiple`],`scalar multiples`],
 [`Vector geometry: go from the start to the end by ANY route along known vectors, adding them. In triangle OAB with OA = a and OB = b: AB = AO + OB = −a + b = b − a. Going BACKWARDS along a vector gives the negative. Write the journey, then simplify.`,[`AB = AO + OB`,`= −a + b`,`= b − a`],`add the route, reversed vectors are negative`],
 [`Midpoints and ratios: if M is the midpoint of AB then AM = ½AB. If P divides AB in the ratio ${m3-1}:1, then AP = ${m3-1}/${m3} AB. Find the fraction of the journey, then multiply the vector. Midpoint of OA with OA = 6a is OM = 3a.`,[`midpoint: ½ AB`,`ratio ${m3-1}:1 → ${m3-1}/${m3} of AB`],`fraction of the whole vector`],
 [`Collinear points lie on one straight line. To show A, B, C are collinear: find AB and BC; if one is a MULTIPLE of the other AND they share the point B, then A, B, C are on a straight line. For example AB = 2a + 4b and BC = a + 2b = ½AB, so collinear.`,[`AB = 2a + 4b`,`BC = a + 2b = ½AB`,`so collinear`],`multiples + a shared point`]];};
link(['g-vec-column','g-vec-arith','g-vec-geom'],'l-gv-full','vectors',vcS);

/* ===== 7. angle rules, polygons, bearings ===== */
const anS=()=>{
 const a=R(20,80),b=R(30,90),n=pick([5,6,8,9,10,12]);
 const x=R(10,35),y=R(2,5);
 const A=R(40,75),Bb=R(40,75);
 const rA=R(2,4),rB=R(2,4)+1,t=rA+rB;const un=R(4,18)*10/ t*1;const tot=t*R(15,30);
 const brg=R(30,150);
 return[
 [`Angle facts: angles on a straight line add to 180°. Angles around a point add to 360°. Vertically opposite angles (an X shape) are equal. ${a}° on a straight line with x: x = 180 − ${a} = ${G(180-a)}°. Always give a reason: "angles on a straight line add to 180°".`,[`straight line: 180°`,`around a point: 360°`,`vertically opposite: equal`,`x = 180 − ${a} = ${180-a}`],`say the reason`],
 [`Triangles: angles add to 180°. Isosceles: two sides equal, so two base angles are equal. An isosceles triangle with apex ${A}°: base angles (180 − ${A}) ÷ 2 = ${G((180-A)/2)}°. Equilateral: all 60°. The exterior angle of a triangle equals the sum of the two opposite interior angles.`,[`triangle: 180°`,`isosceles: base angles equal`,`(180 − ${A}) ÷ 2 = ${(180-A)/2}`],`base angles are equal`],
 [`Quadrilaterals: angles add to 360°. Three angles ${A}°, ${Bb}°, ${a}°: the fourth is 360 − ${A+Bb+a} = ${G(360-A-Bb-a)}°. Split a quadrilateral into two triangles: 2 × 180 = 360. Parallelogram: opposite angles equal; kite: one pair of equal angles.`,[`${A} + ${Bb} + ${a} = ${A+Bb+a}`,`fourth = ${360-A-Bb-a}`],`add to 360°`],
 [`Parallel lines: ALTERNATE angles (Z shape) are equal; CORRESPONDING angles (F shape) are equal; CO-INTERIOR angles (C or U shape) add to 180°. If an angle is ${a}°: alternate = ${a}°, corresponding = ${a}°, co-interior partner = ${180-a}°. Name the shape in your reason.`,[`alternate (Z): equal`,`corresponding (F): equal`,`co-interior (C): add to 180°`],`Z, F, C shapes`],
 [`Polygons. Sum of INTERIOR angles = (n − 2) × 180°. For ${n} sides: (${n} − 2) × 180 = ${G((n-2)*180)}°. A REGULAR polygon has all angles equal: interior = ${(n-2)*180}/${n} = ${(n-2)*180/n}°. EXTERIOR angles add to 360°, so each exterior = 360/${n} = ${360/n}° (and interior + exterior = 180°). To find the number of sides from an exterior angle: 360 ÷ exterior.`,[`sum = (${n} − 2) × 180 = ${(n-2)*180}`,`exterior = 360 ÷ ${n} = ${360/n}`,`interior = 180 − ${360/n} = ${180-360/n}`],`(n − 2) × 180`],
 [`Angles with algebra: form an equation from the angle rule, then solve. Example: angles x + ${a}° and 2x are on a straight line, so they add to 180°: x + ${a} + 2x = 180 → 3x = ${180-a} → x = ${G((180-a)/3)}°. Check the angles add to the total.`,[`x + ${a} + 2x = 180`,`3x = ${180-a}`,`x = ${(180-a)/3}`],`angle rule → equation`],
 [`Angles in a ratio: add the ratio parts, divide into the total, multiply. Two angles on a straight line (180°) are in the ratio ${rA}:${rB}: parts ${rA} + ${rB} = ${t}, one part = 180 ÷ ${t} = ${cl(180/t)}°, angles ${cl(rA*180/t)}° and ${cl(rB*180/t)}°.`,[`${rA} + ${rB} = ${t} parts`,`1 part = ${cl(180/t)}°`,`${cl(rA*180/t)}° and ${cl(rB*180/t)}°`],`parts → one part → angles`],
 [`Bearings: measured CLOCKWISE from NORTH, always with THREE figures (e.g. 045°, 120°). Draw a north line at the point you are measuring FROM. If the bearing of B from A is ${brg}°, the back bearing of A from B is ${brg<180?brg+180:brg-180}° (add or subtract 180°).`,[`from north, clockwise`,`3 figures: ${String(brg).padStart(3,'0')}°`,`back bearing: ${brg<180?brg+180:brg-180}°`],`from, north, clockwise`],
 [`Giving reasons: write the rule in words, not just the numbers. "Angles on a straight line add to 180°", "Alternate angles are equal", "Angles in a triangle add to 180°", "Base angles of an isosceles triangle are equal". Write the calculation, then the reason in brackets.`,[`x = 180 − ${a} = ${180-a}`,`(angles on a straight line add to 180°)`],`calculation + reason`]];};
link(['g-ang-line','g-ang-point','g-ang-tri','g-ang-iso','g-ang-quad','g-ang-parallel','g-ang-polygon','g-ang-algebra','g-ang-ratio','g-ang-reason','g-ang-mixed','g-bearings','g-turns','g-angle-types'],'l-ga-full','angle rules and reasons',anS);

/* ===== 8. circle theorems ===== */
const ccS=()=>{
 const c=R(25,70),t=R(30,70);const mid=R(20,60);
 return[
 [`Angle at the centre is TWICE the angle at the circumference, when both are on the same arc. If the angle at the circumference is ${c}°, the angle at the centre is ${G(2*c)}°. If the centre angle is ${2*c}°, the circumference angle is ${c}°.`,[`centre = 2 × circumference`,`${c}° → ${2*c}°`],`centre is double`],
 [`Angle in a SEMICIRCLE is 90°. If a triangle is drawn on a diameter with its third point on the circle, the angle at that point is 90°. So the other two angles add to 90°: if one is ${c}°, the other is ${90-c}°.`,[`diameter → 90° at the circumference`,`${c}° + ${90-c}° = 90°`],`diameter, then a right angle`],
 [`Angles in the SAME SEGMENT are equal: angles subtended by the same chord (or arc) and on the same side are equal. If one angle is ${c}°, every angle drawn from the same chord to the same side of the circle is ${c}°.`,[`same chord, same side`,`angles equal: ${c}°`],`same chord, same side`],
 [`Cyclic quadrilateral (all four corners on the circle): OPPOSITE angles add to 180°. If one angle is ${c}°, the opposite angle is ${180-c}°. The other pair also adds to 180°.`,[`opposite angles: 180°`,`${c}° + ${180-c}° = 180°`],`opposite angles add to 180°`],
 [`Tangent and radius: a tangent touches the circle at one point and is at 90° to the radius at that point. Two tangents from the same external point are EQUAL in length. In triangle OPT with right angle at P and angle at O of ${t}°: angle at T = ${90-t}°.`,[`tangent ⟂ radius`,`tangents from a point are equal`,`${90-t}°`],`90° to the radius`],
 [`Alternate segment theorem: the angle between a tangent and a chord equals the angle in the alternate (opposite) segment. If the angle between the tangent and the chord is ${c}°, the angle in the opposite segment is ${c}°. Find the right chord, then the angle on the OTHER side of it.`,[`tangent–chord angle = angle in the alternate segment`,`${c}°`],`the opposite segment`],
 [`Chords: a line from the centre perpendicular to a chord BISECTS it. A radius, half a chord and the distance to the chord make a right-angled triangle: half chord² = r² − d². With r = 13 and d = 5: half chord = 12, chord = 24. Equal chords are the same distance from the centre.`,[`⟂ from centre bisects a chord`,`half² = r² − d²`,`r = 13, d = 5 → chord 24`],`use Pythagoras`],
 [`Proving a theorem: state what you are given, mark known angles with letters, use basic facts (isosceles triangle, angles in a triangle, straight line) and finish with what you were asked to prove. Radii are equal, so triangles from the centre are isosceles: that is the key to most circle proofs.`,[`radii are equal → isosceles`,`use angle facts step by step`,`end: "as required"`],`radii make isosceles triangles`]];};
link(['g-circ-centre','g-circ-semi','g-circ-seg','g-circ-cyclic','g-circ-tangent','g-circ-alt','g-circ-chord','g-circ-proof'],'l-gc-full','circle theorems',ccS);

/* ===== 9. congruence and similarity ===== */
const siS=()=>{
 const k=R(2,4),s1=R(2,6),s2=R(3,7),A1=R(5,12),sf=R(2,3);
 return[
 [`Congruent shapes are IDENTICAL in shape and size (they can be rotated, reflected or moved). Triangles are congruent if they satisfy one of: SSS (three sides equal), SAS (two sides and the INCLUDED angle), ASA (two angles and a side), RHS (right angle, hypotenuse and a side). AAA is NOT enough (that gives similar triangles).`,[`SSS  SAS  ASA  RHS`,`AAA does not prove congruence`],`four congruence conditions`],
 [`Proving congruence: list the equal parts, with a REASON for each, then name the condition. "AB = DE (given); angle B = angle E (given); BC = EF (given); so triangles ABC and DEF are congruent (SAS)." Make sure the equal angle is BETWEEN the two equal sides for SAS.`,[`1. state each equal pair + reason`,`2. name SSS/SAS/ASA/RHS`],`give a reason for every pair`],
 [`Similar shapes have the same shape but different size: corresponding angles equal, corresponding sides in the same RATIO. Scale factor = new length ÷ old length. If a side of ${s1} becomes ${s1*k}, the scale factor is ${s1*k} ÷ ${s1} = ${G(k)}. Multiply other lengths by ${k} to find missing sides.`,[`scale factor = ${s1*k} ÷ ${s1} = ${k}`,`${s2} → ${s2*k}`],`new ÷ old`],
 [`Finding a missing side: match the corresponding sides, work out the scale factor from a known pair, then multiply (or divide) the side you need. If the scale factor is ${k}, a side of ${s2} in the small shape is ${s2*k} in the big one; a side of ${s2*k} in the big shape is ${s2} in the small one (divide).`,[`scale factor ${k}`,`small → big: × ${k}`,`big → small: ÷ ${k}`],`× to go bigger, ÷ to go smaller`],
 [`Area and volume of similar shapes: lengths scale by k, AREAS by k², VOLUMES by k³. Scale factor ${sf}: area × ${sf*sf}, volume × ${sf*sf*sf}. If a shape has area ${A1}, the enlargement has area ${A1*sf*sf}. If the area ratio is 9:25, the length ratio is 3:5 (square root), and the volume ratio is 27:125.`,[`lengths × ${sf}`,`areas × ${sf*sf}`,`volumes × ${sf*sf*sf}`,`area 9:25 → length 3:5`],`square for area, cube for volume`]];};
link(['g-congruent','g-congruent-proof','g-similar','g-similar-ratio'],'l-gs-full','congruence and similarity',siS);

/* ===== 10. shapes, symmetry, 3D, nets ===== */
const shS=()=>{
 const n=pick([5,6,7,8,10]);const nm={5:'pentagon',6:'hexagon',7:'heptagon',8:'octagon',10:'decagon'}[n];
 const f=pick([6,8,5]);const e=f===6?12:f===8?12:8;const v=f===6?8:f===8?6:5; // cube, octahedron-like not used below
 return[
 [`Geometry words: a point has no size; a line has length only; parallel lines never meet (same direction); perpendicular lines meet at 90°; a vertex is a corner; an edge is a line where two faces meet; a face is a flat surface. An angle is acute (<90°), right (90°), obtuse (90°–180°), straight (180°), reflex (180°–360°).`,[`acute < 90°`,`obtuse 90°–180°`,`reflex 180°–360°`],`learn the words`],
 [`Polygons are named by their number of sides: 3 triangle, 4 quadrilateral, 5 pentagon, 6 hexagon, 7 heptagon, 8 octagon, 10 decagon. A ${nm} has ${n} sides and ${n} vertices. Regular = all sides and all angles equal.`,[`${n} sides = ${nm}`,`regular: equal sides and angles`],`number of sides`],
 [`Triangles: equilateral (3 equal sides, all 60°); isosceles (2 equal sides, 2 equal angles); scalene (no equal sides); right-angled (one 90°). Quadrilaterals: square (4 equal sides, 4 right angles); rectangle; parallelogram (opposite sides parallel and equal); rhombus (4 equal sides); trapezium (one pair parallel); kite (two pairs of adjacent equal sides). Diagonals: a rhombus and a square cross at 90°.`,[`rhombus: 4 equal sides`,`trapezium: one parallel pair`,`kite: 2 pairs of adjacent equal sides`],`properties`],
 [`Symmetry: a LINE of symmetry is a mirror line where one half folds onto the other. ROTATIONAL symmetry: the order is how many times the shape fits onto itself in one full turn. A regular ${nm} has ${n} lines of symmetry and rotational symmetry of order ${n}. A rectangle: 2 lines, order 2. A parallelogram: 0 lines, order 2.`,[`regular ${nm}: ${n} lines, order ${n}`,`rectangle: 2 lines, order 2`,`parallelogram: 0 lines, order 2`],`lines and order`],
 [`3D shapes: a cube has 6 faces, 12 edges and 8 vertices. A cuboid: same. A triangular prism: 5 faces, 9 edges, 6 vertices. A square-based pyramid: 5 faces, 8 edges, 5 vertices. A cylinder: 3 faces, 2 edges, 0 vertices. Check with Euler: V − E + F = 2 (cube: 8 − 12 + 6 = 2).`,[`cube: F6 E12 V8`,`V − E + F = 2`],`faces, edges, vertices`],
 [`Nets and plans: a NET is the flat shape that folds into a solid (a cube has 11 different nets, each of 6 squares). Plan = view from ABOVE; front elevation = view from the FRONT; side elevation = from the side. Draw what you see, with hidden edges dashed if needed.`,[`net: unfolded solid`,`plan: from above`,`elevation: from the front or side`],`plan from above`]];};
link(['g-vocab','g-shape-names','g-tri-types','g-quad-types','g-symmetry','g-3d-names','g-plans','g-nets'],'l-gsh-full','shapes, symmetry and 3D solids',shS);

/* ===== 11. constructions, loci, scale drawings ===== */
const lcS=()=>{
 const a=R(4,8),b=R(5,9),c=R(6,10);
 const r=R(2,5);const sc=pick([50,100,200]);const m=R(3,9);
 return[
 [`Constructing a triangle with sides ${a}, ${b}, ${c} cm (SSS): draw the base ${c} cm with a ruler. Set compasses to ${a} cm, centre at one end, draw an arc. Set to ${b} cm, centre at the other end, draw an arc. Where they cross is the third vertex. Join up. Keep all construction arcs visible: they earn the marks.`,[`base ${c} cm`,`arc radius ${a} from one end`,`arc radius ${b} from the other`],`keep the arcs`],
 [`Perpendicular bisector of a line AB: with compasses open MORE than half of AB, draw arcs from A and from B above and below. Join the two crossing points. This line is at 90° to AB and passes through its midpoint. Every point on it is the same distance from A and B.`,[`arcs from A and B, same radius`,`join the intersections`,`⟂ and through the midpoint`],`same radius from both ends`],
 [`Bisecting an angle: draw an arc from the vertex that crosses both arms. From each crossing draw arcs of the same radius so they meet. Join the vertex to that point. Each new angle is half the original. Every point on the bisector is the same distance from both arms.`,[`arc from the vertex`,`arcs from each crossing`,`join to the vertex`],`equal distance from both arms`],
 [`Perpendicular from a point to a line: with centre at the point draw an arc cutting the line twice, then bisect between those two points. The perpendicular from a point is the shortest distance to the line. For a perpendicular AT a point on the line, mark equal distances either side then bisect.`,[`arc from the point cuts the line twice`,`bisect the segment`],`shortest distance`],
 [`Loci: a locus is the set of points that satisfy a rule. Fixed distance ${r} cm from a point: a CIRCLE radius ${r}. Same distance from two points: the perpendicular bisector. Same distance from a line: two parallel lines (and half-circle ends). Same distance from two lines: the angle bisector. Combine: shade the region that satisfies ALL the rules.`,[`fixed distance: circle`,`equidistant from 2 points: perpendicular bisector`,`equidistant from 2 lines: angle bisector`],`"within" = inside, "more than" = outside`],
 [`Scale drawings: choose a scale (1 cm : ${sc} cm means ${sc} cm in real life is 1 cm on paper). A real length of ${m*sc} cm is drawn as ${m} cm. Measure on the drawing and multiply by the scale to read real lengths. Draw bearings with a protractor from north.`,[`1 cm : ${sc} cm`,`real = drawing × ${sc}`,`${m} cm on paper = ${m*sc} cm`],`drawing × scale = real`]];};
link(['g-constr-tri','g-constr-bisect','g-constr-perp','g-loci','g-scale-draw'],'l-gk-full','constructions and loci',lcS);

/* ===== 12. trig graphs, solving trig equations, bearings problems ===== */
const tgS=()=>{
 const brg=R(30,80),dd=R(5,20);
 const v=pick([0.5,0.5]);
 return[
 [`sin and cos graphs: they wave between −1 and 1 and repeat every 360°. sin 0° = 0, sin 90° = 1, sin 180° = 0, sin 270° = −1, sin 360° = 0. cos 0° = 1, cos 90° = 0, cos 180° = −1, cos 270° = 0, cos 360° = 1. The cos graph is the sin graph shifted 90° to the left.`,[`sin: 0, 1, 0, −1, 0`,`cos: 1, 0, −1, 0, 1`,`period 360°`],`range −1 to 1`],
 [`tan graph: repeats every 180°, takes any value, and has ASYMPTOTES at 90° and 270° (no value there). tan 0° = 0, tan 45° = 1, tan 135° = −1, tan 180° = 0. Read values from the graph by going up from the angle to the curve, then across.`,[`tan 0° = 0, tan 45° = 1`,`tan 90°: no value`,`period 180°`],`asymptotes at 90°, 270°`],
 [`Solving sin x = 0.5 for 0° ≤ x ≤ 360°: sin⁻¹(0.5) = 30°. Because sin is symmetrical about 90°, the second solution is 180° − 30° = ${G(150)}°. For cos x = 0.5: x = 60° and 360° − 60° = 300°. For tan x = 1: x = 45° and 45° + 180° = 225°. Sketch the graph to find all solutions.`,[`sin x = 0.5 → 30°, 150°`,`cos x = 0.5 → 60°, 300°`,`tan x = 1 → 45°, 225°`],`use the graph's symmetry`],
 [`Negative values: sin x = −0.5. Solve sin x = 0.5 gives 30°; the solutions with a negative value are in the 3rd and 4th quarter: 180° + 30° = ${G(210)}° and 360° − 30° = ${G(330)}°. cos x = −0.5: 180° − 60° = 120° and 180° + 60° = 240°.`,[`sin x = −0.5 → 210°, 330°`,`cos x = −0.5 → 120°, 240°`],`negative: 3rd and 4th quarters (sin)`],
 [`Bearings with trigonometry: a ship sails ${dd} km on a bearing of ${brg}°. Draw north and a right-angled triangle. Distance NORTH = ${dd} × cos ${brg}° = ${cl(dd*Math.cos(brg*PI/180))} km. Distance EAST = ${dd} × sin ${brg}° = ${cl(dd*Math.sin(brg*PI/180))} km. For bearings measured from north: cos for north, sin for east.`,[`north = d cos θ = ${cl(dd*Math.cos(brg*PI/180))}`,`east = d sin θ = ${cl(dd*Math.sin(brg*PI/180))}`],`from north: cos gives north`],
 [`Trig identities (higher): tan θ = sin θ ÷ cos θ, and sin²θ + cos²θ = 1. To prove an identity, start with the more complicated side and simplify until it matches the other side. For example sin θ ÷ cos θ × cos θ = sin θ.`,[`tan θ = sin θ / cos θ`,`sin²θ + cos²θ = 1`],`start with one side`]];};
link(['a-trig-graph','g-bearings'],'l-gtg-full','trig graphs and equations',tgS);
})();
