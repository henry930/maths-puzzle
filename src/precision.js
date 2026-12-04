/* ---------- Precision Workshop: protractor readings, combining transformations, exact answers in terms of π ----------
   Answers are numbers typed on the calculator pad. Game id: precision. */
(function(){
const TAG={'pr-protractor':['using a protractor','量角器'],'ct-combine':['combining transformations','組合變換'],'pi-exact':['answers in terms of π','以π表示答案']};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'geometry',en:TAG[k][0],zh:TAG[k][1]};});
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
const pl=(a,b,c,d,g)=>FG.plane({x0:a,x1:b,y0:c,y1:d,grid:g!==false});
const T1=['pr-protractor'];
const PR=[];
const bands=[[10,60],[30,90],[90,170],[10,170]];
const an=(b)=>R(b[0]/10,b[1]/10)*10;
bands.forEach((b,i)=>{
 PR.push([1+(i>1?1:0),()=>{const a=an(b);return O(FG.protractor([a]),`The red line starts at the 0 on the <b>right</b> and crosses the <b>blue</b> scale. What angle does it show?`,a,[`Read the blue (outer) scale`],`${a}`,T1);}]);
 PR.push([2+(i>1?1:0),()=>{const a=an(b);return O(FG.protractor([a]),`Measure this angle from the <b>left</b> baseline, using the <b>orange</b> scale. What does it read?`,180-a,[`Orange reading = 180 − ${a}`],`${180-a}`,T1);}]);
 PR.push([3+(i>1?1:0),()=>{const a=an(b),c=R(1,3)*10+a;if(c>170)return null;return O(FG.protractor([a,c]),`Two lines are drawn from the centre. One is at <b>${a}°</b> and the other at <b>${c}°</b> on the blue scale. What is the angle between them?`,c-a,[`${c} − ${a}`],`${c-a}`,T1);}]);
 PR.push([2+(i>1?2:0),()=>{const a=an(b);return O('',`You measure an angle with a protractor and read <b>${a}°</b>. What is the <b>reflex</b> angle on the other side of it?`,360-a,[`360 − ${a}`],`${360-a}`,T1);}]);
 PR.push([3,()=>{const a=R(2,8)*10;return O(FG.protractor([a]),`The line is clearly an acute angle but Sam read <b>${180-a}°</b> from the wrong scale. What is the correct reading?`,a,[`An acute angle is less than 90°`,`180 − ${180-a} = ${a}`],`${a}`,T1);}]);
 PR.push([2+(i>1?1:0),()=>{const a=an(b);return O('',`A line crosses the blue (outer) scale at <b>${a}</b>. What does it read on the orange (inner) scale?`,180-a,[`The two scales add up to 180`],`${180-a}`,T1);}]);
 PR.push([2,()=>{const a=R(0,1)?an([10,80]):an([100,170]);return O(FG.protractor([a]),`What type of angle is shown? Type 1 for acute (under 90°) or 2 for obtuse (between 90° and 180°).`,a<90?1:2,[`Compare ${a}° with 90°`],`${a<90?1:2}`,T1);}]);
 PR.push([3,()=>{const a=an(b);return O(FG.protractor([a]),`The red line makes an angle of ${a}° with the baseline. The angle <b>on the straight line</b> on the other side is x. Find x.`,180-a,[`Angles on a straight line add to 180°`],`${180-a}`,T1);}]);
 PR.push([3+(i>1?1:0),()=>{const a=R(2,8)*10*2,b2=R(2,6)*10;const c=180-a-b2;if(c<=10)return null;return O('',`Two angles of a triangle are measured with a protractor as <b>${a}°</b> and <b>${b2}°</b>. What should the third angle be?`,c,[`Angles in a triangle add to 180°`],`${c}`,T1);}]);
});
PR.push([2,()=>{const a=R(2,8)*20;return O(FG.protractor([a]),`The red line shows ${a}°. If you bisect (cut in half) this angle, what is each part?`,a/2,[`${a} ÷ 2`],`${a/2}`,T1);}]);
PR.push([3,()=>{const a=R(3,8)*20;return O(FG.protractor([a]),`The red line shows ${a}°. If you bisect this angle, what does the bisector read on the orange (inner) scale?`,180-a/2,[`Bisector at ${a/2}° on the blue scale`,`Orange = 180 − ${a/2}`],`${180-a/2}`,T1);}]);
const TX=[['reflect in the x-axis',p=>[p[0],-p[1]]],['reflect in the y-axis',p=>[-p[0],p[1]]],['reflect in the line y = x',p=>[p[1],p[0]]],['reflect in the line y = −x',p=>[-p[1],-p[0]]],['rotate 90° anticlockwise about the origin',p=>[-p[1],p[0]]],['rotate 90° clockwise about the origin',p=>[p[1],-p[0]]],['rotate 180° about the origin',p=>[-p[0],-p[1]]]];
const tr=(a,b)=>[`translate by the vector (${a}, ${b})`.replace(/\((-?\d+), (-?\d+)\)/,(m,x,y)=>`(${x<0?'−':''}${Math.abs(x)}, ${y<0?'−':''}${Math.abs(y)})`),p=>[p[0]+a,p[1]+b]];
const en=k=>[`enlarge by scale factor ${k}, centre the origin`,p=>[p[0]*k,p[1]*k]];
const CTV=[];const T2=['ct-combine'];
const pairs=[[0,'T'],[1,'T'],['T',0],['T',1],[2,'T'],['T',2],[4,'T'],['T',4],[5,'T'],[6,'T'],['E','T'],['T','E'],[0,1],[1,0],[4,0],[0,4],[2,4],[5,1],[3,'T'],['T',3]];
const get=(x)=>typeof x==='number'?TX[x]:x==='T'?tr(R(-3,3)||2,R(-3,3)||-2):en(2);
pairs.forEach((pr,pi)=>[0,1].forEach(w=>CTV.push([3+(pi>6?1:0)+(pi>13?1:0)+(typeof pr[0]==='string'&&pr[0]==='E'?1:0),()=>{
 const px=R(1,3),py=R(1,3),P=[px,py];const A=get(pr[0]),B=get(pr[1]);const m=A[1](P),f=B[1](m);
 const g=pl(-10,10,-10,10);g.poly([[px,py],[px+1,py],[px,py+2]],'#fff3bf','#f59f00');g.pt(px,py,'P','#e03131','ul');
 const nm=w?'y':'x';return O(g.svg(),`The point <b>P (${px}, ${py})</b> is transformed: first <b>${A[0]}</b>, then <b>${B[0]}</b>. What is the <b>${nm}-coordinate</b> of its final position?`+SIGN,f[w],[`After the first move: (${m[0]}, ${m[1]})`,`After the second: (${f[0]}, ${f[1]})`],`${f[w]}`,T2);}])));
[[1,3],[2,5],[0,4],[-3,0],[-4,-1]].forEach(([a,b],i)=>CTV.push([4+(i>2?1:0),()=>{const aa=R(0,3),bb=aa+R(1,4);const g=pl(-2,12,-2,6);g.vline(aa,'#e03131');g.vline(bb,'#1971c2');return O(g.svg(),`A shape is reflected in the line <b>x = ${aa}</b> and then in the line <b>x = ${bb}</b>. The result is a translation. How many units to the right?`,2*(bb-aa),[`Two parallel reflections give a translation of 2 × the gap`,`2 × ${bb-aa}`],`${2*(bb-aa)}`,T2);}]));
[0,1,2].forEach(i=>CTV.push([5+(i>1?1:0),()=>{const a=R(1,4)*10,b=a+R(1,4)*10;const ca=Math.tan(a*Math.PI/180),cb=Math.tan(b*Math.PI/180);const g=pl(-6,6,-6,6);g.line(ca,0,'#e03131');g.line(cb,0,'#1971c2');g.text(-3.5,4.9,'red line: '+a+'°','#e03131','middle',12);g.text(-3.5,3.7,'blue line: '+b+'°','#1971c2','middle',12);   /* key in the empty top-left quarter: these lines only pass through the other two */
 return O(g.svg('fig-mirror'),`Two mirror lines pass through the origin at <b>${a}°</b> (red line) and <b>${b}°</b> (blue line) above the x-axis. Reflecting in one and then the other equals a rotation about the origin. Through how many degrees?`,2*(b-a),[`Two reflections in lines at angle θ give a rotation of 2θ`,`2 × ${b-a}`],`${2*(b-a)}`,T2);}]));
[[90,180],[90,90],[180,90],[270,45],[120,120],[45,45]].forEach(([a,b],i)=>CTV.push([4+(i>3?1:0),()=>{return O('',`A shape is rotated <b>${a}°</b> anticlockwise about a point, then <b>${b}°</b> anticlockwise about the <b>same</b> point. What single rotation (anticlockwise, in degrees) is equivalent?`,a+b,[`${a} + ${b}`],`${a+b}`,T2);}]));
[0,1,2].forEach(i=>CTV.push([3+i,()=>{const a=R(-4,4)||2,b=R(-3,3)||1,c=R(-4,4)||3,d=R(-3,3)||-2;return O('',`A shape is translated by (${a<0?'−':''}${Math.abs(a)}, ${b<0?'−':''}${Math.abs(b)}) then by (${c<0?'−':''}${Math.abs(c)}, ${d<0?'−':''}${Math.abs(d)}). The single equivalent translation has x-component?`+SIGN,a+c,[`${a} + ${c}`],`${a+c}`,T2);}]));
[[2,3],[3,2],[2,4],[3,3]].forEach(([a,b],i)=>CTV.push([4+(i>1?1:0),()=>{return O('',`A shape is enlarged by scale factor <b>${a}</b>, then enlarged again by scale factor <b>${b}</b> from the same centre. What single scale factor is equivalent?`,a*b,[`${a} × ${b}`],`${a*b}`,T2);}]));
[0,1].forEach(i=>CTV.push([5+i,()=>{const b=R(1,3);return O('',`Shape S is reflected in the x-axis and then translated by (0, ${b}). Is this the same as translating by (0, ${b}) first, then reflecting in the x-axis? Type 1 for same, 2 for different.`,2,[`Reflecting after the translation flips the shift too`],`2`,T2);}]));
const T3=['pi-exact'];
const PIV=[];
const D2R=Math.PI/180;
/* Pictures. Every label sits ON the thing it names (a radius line says r, a diameter line says d, a height line says h) and every figure carries a class
   (fig-…) so tools/test-precision.js can check the picture against the question text. Drawing only: no random numbers are drawn here, so question IDs keep their numbers. */
const cf=(r,lab)=>{const dia=/^d/.test(lab),g=FG.plane({x0:-r-1,x1:r+1,y0:-r-1,y1:r+1,grid:false});g.circle(0,0,r,'#1971c2','#e7f5ff');g.seg(dia?-r:0,0,r,0,'#e03131');g.pt(0,0,'','#343a40');g.text(dia?0:r/2,r*.18+.15,lab,'#e03131');return g.svg(dia?'fig-circle-d':'fig-circle-r');};
const arcPts=(cx,cy,r,t)=>{const p=[];for(let a=0;a<=t;a+=3)p.push([cx+r*Math.cos(a*D2R),cy+r*Math.sin(a*D2R)]);p.push([cx+r*Math.cos(t*D2R),cy+r*Math.sin(t*D2R)]);return p;};
const semi=r=>{const g=FG.plane({x0:-r-1,x1:r+1,y0:-1.2-r*.1,y1:r+1,grid:false});g.poly(arcPts(0,0,r,180),'#e7f5ff','#1971c2');g.seg(0,0,r,0,'#e03131');g.pt(0,0,'','#343a40');g.text(r/2,r*.12+.4,'r = '+r,'#e03131');return g.svg('fig-semi');};
const sector=(r,t)=>{const pts=[[0,0]].concat(arcPts(0,0,r,t)),xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),pad=r*.2+.6;
 const g=FG.plane({x0:Math.min(...xs)-pad,x1:Math.max(...xs)+pad,y0:-pad*1.3,y1:Math.max(...ys)+pad,grid:false});
 g.poly(pts,'#ffe3e3','#e03131');if(t<180)g.arc(0,0,r*.28,0,t,'#e03131');
 const m=t/2*D2R,d=r*.55;g.text(d*Math.cos(m),d*Math.sin(m),t+'°','#e03131');g.text(r/2,-pad*.7,'r = '+r,'#343a40');return g.svg('fig-sector');};
const rectSemi=(r,w)=>{const g=FG.plane({x0:-1,x1:2*r+1,y0:-2.6,y1:w+r+1,grid:false});
 g.poly([[0,0],[2*r,0],[2*r,w],[0,w]],'#fff3bf','#f59f00');g.poly(arcPts(r,w,r,180),'#d0ebff','#1971c2');
 g.text(r,w/2-.1,'area = '+w*2*r,'#e8590c');g.seg(0,-.8,2*r,-.8,'#343a40');g.text(r,-1.9,'diameter = '+2*r,'#343a40');return g.svg('fig-rectsemi');};
const ringFig=(r,s)=>{const g=FG.plane({x0:-r-1,x1:r+1,y0:-r-3.4,y1:r+1,grid:false});g.circle(0,0,r,'#1971c2','#d0ebff');g.circle(0,0,s,'#e03131','#fff');
 g.seg(0,0,r,0,'#1971c2');g.seg(0,0,-s,0,'#e03131');g.pt(0,0,'','#343a40');g.text(-r*.5,-r-2,'r = '+s,'#e03131');g.text(r*.5,-r-2,'R = '+r,'#1971c2');return g.svg('fig-ring');};
/* solids: kind cyl / cone / sph / hemi; L = [r, h]. A height of null/undefined is simply not labelled (the question says “a different height”). */
const solid=(kind,L)=>{const f=FG.free(260,170);
 const lab=(x,y,t,anc)=>`<text x="${x}" y="${y}" font-size="13" font-weight="800" text-anchor="${anc||'middle'}" fill="#e03131">${t}</text>`;
 const dash=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#e03131" stroke-width="2.5" stroke-dasharray="5 3" stroke-linecap="round"/>`;
 const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="3" fill="#343a40"/>`;
 const hdim=(y1,y2,t)=>`<line x1="172" y1="${y1}" x2="172" y2="${y2}" stroke="#e03131" stroke-width="2.5"/><line x1="166" y1="${y1}" x2="178" y2="${y1}" stroke="#e03131" stroke-width="2.5"/><line x1="166" y1="${y2}" x2="178" y2="${y2}" stroke="#e03131" stroke-width="2.5"/>`+lab(184,(y1+y2)/2+4,t,'start');
 if(kind==='cyl'){const body=`<ellipse cx="100" cy="40" rx="55" ry="14" fill="#e7f5ff" stroke="#1971c2" stroke-width="2.5"/><path d="M45 40V120A55 14 0 0 0 155 120V40" fill="#d0ebff" stroke="#1971c2" stroke-width="2.5"/>`+dash(100,40,155,40)+dot(100,40)+lab(128,18,'r = '+L[0]);f.raw(L[1]!=null?body+hdim(40,120,'h = '+L[1]):`<g transform="translate(30 0)">${body}</g>`);}
 else if(kind==='cone'){f.raw(`<path d="M100 20L45 125A55 14 0 0 0 155 125Z" fill="#d0ebff" stroke="#1971c2" stroke-width="2.5"/><path d="M45 125A55 14 0 0 1 155 125" fill="none" stroke="#1971c2" stroke-dasharray="5 4"/>`+dash(100,125,155,125)+dot(100,125)+lab(128,154,'r = '+L[0])+hdim(20,125,'h = '+L[1]));}
 else if(kind==='hemi'){f.raw(`<path d="M45 118A55 55 0 0 1 155 118A55 14 0 0 1 45 118Z" fill="#d0ebff" stroke="#1971c2" stroke-width="2.5"/><path d="M45 118A55 14 0 0 1 155 118" fill="none" stroke="#1971c2" stroke-dasharray="5 4"/>`+dash(100,118,155,118)+dot(100,118)+lab(162,122,'r = '+L[0],'start'));}
 else{f.raw(`<circle cx="100" cy="80" r="55" fill="#d0ebff" stroke="#1971c2" stroke-width="2.5"/><ellipse cx="100" cy="80" rx="55" ry="14" fill="none" stroke="#1971c2" stroke-dasharray="5 4"/>`+dash(100,80,155,80)+dot(100,80)+lab(162,84,'r = '+L[0],'start'));}
 return f.svg('fig-'+kind);};
const ask=`Give your answer as a number multiplied by π (type just the number).`;
const bandsR=[[2,6],[7,12]];
bandsR.forEach((b,bi)=>{
 PIV.push([2+bi,()=>{const r=R(b[0],b[1]);return O(cf(r,'r = '+r),`Work out the <b>area</b> of this circle. ${ask}`,r*r,[`Area = πr² = π × ${r}²`],`${r*r}π`,T3);}]);
 PIV.push([2+bi,()=>{const r=R(b[0],b[1]);return O(cf(r,'r = '+r),`Work out the <b>circumference</b> of this circle. ${ask}`,2*r,[`C = 2πr = 2 × ${r} × π`],`${2*r}π`,T3);}]);
 PIV.push([3+bi,()=>{const d=2*R(b[0],b[1]);return O(cf(d/2,'d = '+d),`This circle has diameter ${d}. Work out its <b>area</b>. ${ask}`,d*d/4,[`Radius = ${d/2}`,`π × ${d/2}²`],`${d*d/4}π`,T3);}]);
 PIV.push([2+bi,()=>{const d=R(b[0],b[1])*2;return O(cf(d/2,'d = '+d),`This circle has diameter ${d}. Work out its <b>circumference</b>. ${ask}`,d,[`C = πd`],`${d}π`,T3);}]);
 PIV.push([3+bi,()=>{const r=2*R(Math.ceil(b[0]/2),Math.floor(b[1]/2));return O(semi(r),`A semicircle has radius ${r}. Work out its <b>area</b>. ${ask}`,r*r/2,[`Half of π × ${r}²`],`${r*r/2}π`,T3);}]);
 PIV.push([4+bi,()=>{const r=R(b[0],b[1]);R(2,9);return O(solid('cyl',[r]),`This cylinder has radius ${r} and a different height. Its base area is πr². What is the base area? ${ask}`,r*r,[`π × ${r}²`],`${r*r}π`,T3);}]);
});
[[90,[2,4,6,8,10]],[180,[2,4,6,8]],[60,[6,12]],[120,[3,6,9]]].forEach(([t,rs],i)=>{
 PIV.push([4+(i>1?1:0),()=>{const r=pick(rs);return O(sector(r,t),`A sector has radius ${r} and angle ${t}°. Work out its <b>area</b>. ${ask}`,t/360*r*r,[`${t}/360 × π × ${r}²`],`${t/360*r*r}π`,T3);}]);
 PIV.push([5+(i>1?1:0),()=>{const rs2=[90,180].includes(t)?[2,4,6,8,10]:[3,6,9,12];const r=pick(rs2);return O(sector(r,t),`A sector has radius ${r} and angle ${t}°. Work out its <b>arc length</b>. ${ask}`,t/360*2*r,[`${t}/360 × 2 × π × ${r}`],`${t/360*2*r}π`,T3);}]);
});
PIV.push([5,()=>{const r=R(2,6),h=R(2,9);return O(solid('cyl',[r,h]),`Work out the <b>volume</b> of this cylinder. ${ask}`,r*r*h,[`V = πr²h = π × ${r}² × ${h}`],`${r*r*h}π`,T3);}]);
PIV.push([5,()=>{const r=R(2,6),h=R(2,9);return O(solid('cyl',[r,h]),`Work out the <b>curved surface area</b> of this cylinder. ${ask}`,2*r*h,[`2πrh = 2 × π × ${r} × ${h}`],`${2*r*h}π`,T3);}]);
PIV.push([6,()=>{const r=R(2,5),h=R(2,6);return O(solid('cyl',[r,h]),`Work out the <b>total surface area</b> of this closed cylinder. ${ask}`,2*r*(r+h),[`2πr² + 2πrh`],`${2*r*(r+h)}π`,T3);}]);
PIV.push([6,()=>{const r=R(2,5),h=3*R(1,4);return O(solid('cone',[r,h]),`Work out the <b>volume</b> of this cone. ${ask}`,r*r*h/3,[`V = ⅓πr²h = ⅓ × π × ${r}² × ${h}`],`${r*r*h/3}π`,T3);}]);
PIV.push([6,()=>{const r=pick([3,6]);return O(solid('sph',[r]),`Work out the <b>volume</b> of this sphere. ${ask}`,4/3*r*r*r,[`V = 4/3 πr³`],`${4/3*r*r*r}π`,T3);}]);
PIV.push([6,()=>{const r=pick([3,6]);return O(solid('hemi',[r]),`Work out the volume of this <b>hemisphere</b> (half a sphere). ${ask}`,2/3*r*r*r,[`Half of 4/3 πr³`],`${2/3*r*r*r}π`,T3);}]);
PIV.push([5,()=>{const r=R(2,8);return O(solid('sph',[r]),`Work out the <b>surface area</b> of this sphere. ${ask}`,4*r*r,[`4πr²`],`${4*r*r}π`,T3);}]);
PIV.push([4,()=>{const r=R(4,9),s=R(1,r-2);return O(ringFig(r,s),`A ring is a circle of radius ${r} with a circle of radius ${s} cut out of the middle. Work out its area. ${ask}`,r*r-s*s,[`π × ${r}² − π × ${s}²`],`${r*r-s*s}π`,T3);}]);
[0,1,2].forEach(i=>PIV.push([4+i,()=>{const r=R(3,12);const A=r*r;return O('',`A circle has area <b>${A}π</b>. What is its <b>radius</b>?`,r,[`πr² = ${A}π so r² = ${A}`],`${r}`,T3);}]));
[0,1,2].forEach(i=>PIV.push([4+i,()=>{const r=R(3,12);return O('',`A circle has circumference <b>${2*r}π</b>. What is its <b>radius</b>?`,r,[`2πr = ${2*r}π`],`${r}`,T3);}]));
[0,1].forEach(i=>PIV.push([5+i,()=>{const r=2*R(2,5),w=R(4,9);return O(rectSemi(r,w),`A shape is a rectangle of area ${w*2*r} with a semicircle of diameter ${2*r} on one side. The total area is a + bπ. What is <b>b</b>?`,r*r/2,[`Semicircle area = ½ × π × ${r}²`],`${r*r/2}`,T3);}]));
[0,1,2].forEach(i=>PIV.push([3+i,()=>{const r=2*R(1,6);return O(sector(r,90,'r'),`A quarter circle has radius ${r}. Work out its <b>area</b>. ${ask}`,r*r/4,[`¼ × π × ${r}²`],`${r*r/4}π`,T3);}]));
defV('PR',PR);defV('CT',CTV);defV('PI',PIV);
const MIXES={B1:['PR','CT'],B2:['CT','PI'],B3:['PR','CT','PI']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;r.sk=(SK.find(s=>s[1]===g)||[])[0];return r;};});
const SK=[['Using a protractor','PR',DS.PR],['Combining transformations','CT',DS.CT],['Answers in terms of π','PI',DS.PI],
 ['Angles and moves boss mix','B1',null,6],['Moves and π boss mix','B2',null,6],['All precision boss mix','B3',null,7]];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__pw={QT,POOL,ENT,VN};
REG.push({id:'precision',name:'Precision Workshop',emoji:'📐',color:'#7048e8',cat:'Geometry',qmeta,
 desc:'Three precise skills: read and use a protractor, combine two transformations, and give exact answers in terms of π for circles, sectors, cylinders, cones and spheres. Most questions come with a picture.',
 skills:['protractor','combining transformations','answers in terms of π'],levels:ENT.map(e=>e.nm),unit:'Question',how:'',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M15 65A45 45 0 0 1 105 65Z"/><path d="M60 65L90 33"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:false,retry:true,winTitle:'Spot on!'});}});
})();
