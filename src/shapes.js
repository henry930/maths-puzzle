/* ---------- Shape Sleuth: Pythagoras, shapes, 3D, similarity, vectors and circle theorems ----------
   Pythagoras, properties of shapes and symmetry, 3D solids, congruence and similarity, vectors, circle theorems, loci and scale drawings.
   One question = one entry (see SK). Answers are numbers typed on the calculator pad. Game id: shapes. */
(function(){
const TAG={'sh-pyth':['Pythagoras','畢氏定理'],'sh-hyp':['find the hypotenuse','求斜邊'],'sh-side':['find a shorter side','求直角邊'],'sh-coord':['distance on a grid','座標距離'],'sh-shape':['properties of shapes','形狀性質'],'sh-sym':['symmetry','對稱'],'sh-tri':['triangles','三角形'],'sh-quad':['quadrilaterals','四邊形'],'sh-3d':['3D shapes','立體圖形'],'sh-net':['nets and plans','展開圖與平面圖'],'sh-cong':['congruence','全等'],'sh-sim':['similar shapes','相似'],'sh-vec':['vectors','向量'],'sh-circ':['circle theorems','圓定理'],'sh-trans':['enlargement','放大'],'sh-loci':['loci','軌跡'],'sh-scale':['scale drawings','比例圖'],'sh-vocab':['geometry words','幾何詞彙'],'sh-word':['real-life problem','生活應用']};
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

const FGc=FG.C;
/* shape pictures: kinds poly(n), rhombus, para, kite, rect, square, trap, eqtri, isotri, pyr4, pyr3, prism3, net */
const sp=(kind,L)=>{L=L||{};const f=FG.free(240,170),c=[120,85];const lab=(x,y,t,col)=>f.text(x,y,t,col||FGc.k,'middle',13);
 const P=(pts,fill)=>f.poly(pts,fill||'#e7f5ff');
 if(kind==='poly'){const n=L.n,pts=[];for(let i=0;i<n;i++)pts.push(FG.pol(c[0],c[1],70,90+360*i/n));P(pts);if(L.mark)pts.forEach((q,i)=>f.tick(q[0],q[1],pts[(i+1)%n][0],pts[(i+1)%n][1],1));}
 else if(kind==='rhombus'){const v=[[120,15],[200,85],[120,155],[40,85]];P(v);v.forEach((q,i)=>f.tick(q[0],q[1],v[(i+1)%4][0],v[(i+1)%4][1],1));if(L.a)lab(120,138,L.a,FGc.b);if(L.b)lab(176,87,L.b,FGc.g);}
 else if(kind==='para'){const v=[[50,25],[200,25],[170,145],[20,145]];P(v);f.arrows(v[0][0],v[0][1],v[1][0],v[1][1],1);f.arrows(v[3][0],v[3][1],v[2][0],v[2][1],1);if(L.a)lab(48,130,L.a,FGc.b);if(L.b)lab(166,130,L.b,FGc.g);if(L.c)lab(172,40,L.c,FGc.g);}
 else if(kind==='kite'){const v=[[120,155],[190,95],[120,15],[50,95]];P(v);f.tick(v[0][0],v[0][1],v[1][0],v[1][1],1).tick(v[0][0],v[0][1],v[3][0],v[3][1],1).tick(v[1][0],v[1][1],v[2][0],v[2][1],2).tick(v[2][0],v[2][1],v[3][0],v[3][1],2);if(L.t)lab(120,40,L.t,FGc.b);if(L.r)lab(172,95,L.r,FGc.g);if(L.l)lab(68,95,L.l,FGc.g);if(L.b)lab(120,133,L.b,FGc.r);}
 else if(kind==='rect'||kind==='square'){const w=kind==='square'?110:170,h=kind==='square'?110:100;P([[120-w/2,85-h/2],[120+w/2,85-h/2],[120+w/2,85+h/2],[120-w/2,85+h/2]]);}
 else if(kind==='trap'){P([[60,30],[180,30],[220,140],[20,140]]);f.tick(60,30,20,140,1).tick(180,30,220,140,1);}
 else if(kind==='eqtri'){P([[30,30],[210,30],[120,150]]);f.tick(30,30,210,30,1).tick(210,30,120,150,1).tick(120,150,30,30,1);}
 else if(kind==='isotri'){P([[120,150],[30,30],[210,30]]);f.tick(120,150,30,30,1).tick(120,150,210,30,1);if(L.a)lab(120,122,L.a,FGc.b);if(L.b){lab(52,45,L.b,FGc.g);lab(188,45,L.b,FGc.g);}}
 else if(kind==='pyr4'){f.poly([[40,50],[150,50],[200,25],[90,25]],'#d0ebff');f.poly([[40,50],[150,50],[110,150]],'#e7f5ff');f.poly([[150,50],[200,25],[110,150]],'#a5d8ff');f.seg(40,50,110,150,FGc.a,false);}
 else if(kind==='pyr3'){f.poly([[40,40],[200,40],[130,15]],'#d0ebff');f.poly([[40,40],[200,40],[110,150]],'#e7f5ff');f.poly([[200,40],[130,15],[110,150]],'#a5d8ff');}
 else if(kind==='prism3'){f.poly([[30,30],[130,30],[80,100]],'#e7f5ff');f.poly([[30,30],[130,30],[180,50],[80,50]],'#d0ebff');f.poly([[130,30],[180,50],[130,120],[80,100]].map(q=>q),'#a5d8ff');f.poly([[30,30],[80,100],[130,120]].slice(0,0),'#fff');}
 else if(kind==='net'){const k=40,x=60,y=20;[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]].forEach(q=>f.poly([[x+q[0]*k,y+130-q[1]*k-k+0],[x+q[0]*k+k,y+130-q[1]*k-k],[x+q[0]*k+k,y+130-q[1]*k],[x+q[0]*k,y+130-q[1]*k]],'#e7f5ff'));}
 return f.svg();};
const sp3=n=>({cube:()=>FG.cuboid('','',''),cuboid:()=>FG.cuboid('','',''),'triangular pyramid':()=>sp('pyr3'),'square-based pyramid':()=>sp('pyr4'),'triangular prism':()=>sp('prism3')})[n]();
const cong=(l1,l2)=>{const f=FG.free(300,150);f.poly([[10,30],[110,30],[70,110]],'#d3f9d8','#2f9e44');f.poly([[170,30],[270,30],[230,110]],'#e7f5ff');f.text(60,12,l1,FGc.k,'middle',13);f.text(220,12,l2,FGc.k,'middle',13);return f.svg();};
const vplane=(w,h)=>FG.plane({x0:-0.5,x1:w+1,y0:-0.5,y1:h+1});
const rhD=(d1,d2,sd)=>{const f=FG.free(240,170);f.poly([[120,15],[210,85],[120,155],[30,85]]).seg(120,15,120,155,FGc.r,true).seg(30,85,210,85,FGc.r,true).ra(120,85,0,10);if(d1)f.text(130,48,d1,FGc.r,'start',13);if(d2)f.text(75,100,d2,FGc.r,'middle',13);if(sd)f.text(185,40,sd,FGc.k,'start',13);return f.svg();};
/* two similar triangles (small, large) with one matching side labelled each */
const sim=(ls,ll,ex1,ex2)=>{const f=FG.free(300,170);f.poly([[10,30],[70,30],[40,75]],'#d3f9d8','#2f9e44');f.poly([[100,30],[244,30],[172,138]],'#e7f5ff');f.text(40,12,ls,FGc.k,'middle',13);f.text(172,12,ll,FGc.k,'middle',13);if(ex1)f.text(64,58,ex1,FGc.k,'start',12);if(ex2)f.text(212,95,ex2,FGc.k,'start',12);return f.svg();};
const TR=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]];
const trip=()=>{const t=pick(TR.slice(0,3)),k=pick([1,1,2,3]);return t.map(x=>x*k);};
const rt=(a,b,c,h)=>`<svg class="ch-svg sp" viewBox="0 0 200 150"><path d="M30 120h130V30z" fill="#e7f5ff" stroke="#1971c2" stroke-width="3"/><path d="M148 120v-12h12" fill="none" stroke="#1971c2" stroke-width="2"/><text x="95" y="140" font-size="16" text-anchor="middle" font-weight="800">${a}</text><text x="172" y="80" font-size="16" font-weight="800">${b}</text><text x="80" y="64" font-size="16" font-weight="800" text-anchor="middle">${c}</text></svg>`;
V('PH',mk([
 ()=>{const [a,b,c]=trip();return O(rt(a+' cm',b+' cm','?'),`A right-angled triangle has shorter sides <b>${a} cm</b> and <b>${b} cm</b>. Find the <b>hypotenuse</b> (cm).`,c,[`${a}² + ${b}² = ${a*a} + ${b*b} = ${c*c}`,`√${c*c}`],`${c} cm`,['sh-pyth','sh-hyp']);},
 ()=>{const [a,b,c]=trip();return O(rt(b+' cm',a+' cm','?'),`The two shorter sides of a right-angled triangle are <b>${b} cm</b> and <b>${a} cm</b>. How long is the <b>longest side</b> (cm)?`,c,[`${b*b} + ${a*a} = ${c*c}`],`${c} cm`,['sh-pyth','sh-hyp']);},
 ()=>{const [a,b,c]=trip();return O(FG.rectD(a+' cm',b+' cm','?'),`A rectangular screen is <b>${a} cm</b> wide and <b>${b} cm</b> tall. How long is its <b>diagonal</b> (cm)?`,c,[`${a}² + ${b}² = ${c*c}`],`${c} cm`,['sh-pyth','sh-hyp','sh-word']);},
 ()=>{const [a,b,c]=trip();return O(FG.rtri(a+' m',b+' m','?'),`A ladder leans against a wall. The foot is <b>${a} m</b> from the wall and the top is <b>${b} m</b> up the wall. How long is the ladder (m)?`,c,[`${a*a} + ${b*b} = ${c*c}`],`${c} m`,['sh-pyth','sh-hyp','sh-word']);},
 ()=>{const [a,b,c]=trip();return O(FG.rtri('','','',[a*a,b*b,'?']),`A right-angled triangle has shorter sides <b>${a}</b> and <b>${b}</b>. Find the <b>area</b> of the square drawn on the hypotenuse.`,c*c,[`${a}² + ${b}²`],String(c*c),['sh-pyth','sh-hyp']);},
 ()=>{const [a,b,c]=trip();return O(FG.rtri(a+' km east',b+' km north','?'),`Sam walks <b>${a} km</b> east then <b>${b} km</b> north. How far is Sam from the start in a straight line (km)?`,c,[`${a*a} + ${b*b} = ${c*c}`],`${c} km`,['sh-pyth','sh-hyp','sh-word']);}
]));
V('PS',mk([
 ()=>{const [a,b,c]=trip();return O(rt('?',b+' cm',c+' cm'),`A right-angled triangle has hypotenuse <b>${c} cm</b> and one shorter side <b>${b} cm</b>. Find the other side (cm).`,a,[`${c}² − ${b}² = ${c*c} − ${b*b} = ${a*a}`,`√${a*a}`],`${a} cm`,['sh-pyth','sh-side']);},
 ()=>{const [a,b,c]=trip();return O(rt(a+' cm','?',c+' cm'),`The hypotenuse is <b>${c} cm</b> and one shorter side is <b>${a} cm</b>. How long is the other shorter side (cm)?`,b,[`${c*c} − ${a*a} = ${b*b}`],`${b} cm`,['sh-pyth','sh-side']);},
 ()=>{const [a,b,c]=trip();return O(FG.rtri('?',b+' m',c+' m'),`A <b>${c} m</b> ladder reaches <b>${b} m</b> up a wall. How far is its foot from the wall (m)?`,a,[`${c*c} − ${b*b} = ${a*a}`],`${a} m`,['sh-pyth','sh-side','sh-word']);},
 ()=>{const [a,b,c]=trip();return O(FG.rtri(a+' cm','?',c+' cm'),`A TV has a diagonal of <b>${c} cm</b> and a width of <b>${a} cm</b>. What is its height (cm)?`,b,[`${c*c} − ${a*a} = ${b*b}`],`${b} cm`,['sh-pyth','sh-side','sh-word']);},
 ()=>{const [a,b,c]=trip();return O(FG.rtri(a+' km','?',c+' km'),`A plane flies <b>${c} km</b> in a straight line, <b>${a} km</b> of it horizontally. How high does it climb (km)?`,b,[`${c*c} − ${a*a} = ${b*b}`],`${b} km`,['sh-pyth','sh-side','sh-word']);},
 ()=>{const [a,b,c]=trip();return O(FG.rtri('','','',[a*a,'?',c*c]),`The square on the hypotenuse has area <b>${c*c}</b>. The square on one shorter side has area <b>${a*a}</b>. Find the <b>area</b> of the square on the other side.`,b*b,[`${c*c} − ${a*a}`],String(b*b),['sh-pyth','sh-side']);}
]));
V('PP',mk([
 ()=>{const [a,b,c]=trip(),x=R(1,5),y=R(1,5);return O((()=>{const p=FG.plane({x0:0,x1:x+a+2,y0:0,y1:y+b+2});p.seg(x,y,x+a,y,FGc.b,true).seg(x+a,y,x+a,y+b,FGc.b,true).seg(x,y,x+a,y+b).pt(x,y,'A').pt(x+a,y+b,'B');return p.svg();})(),`Find the <b>distance</b> between <b>(${x}, ${y})</b> and <b>(${x+a}, ${y+b})</b>.`,c,[`Across ${a}, up ${b}`,`√(${a*a} + ${b*b})`],String(c),['sh-pyth','sh-coord']);},
 ()=>{const [a,b,c]=trip(),x=R(1,5),y=R(1,5);return O((()=>{const p=FG.plane({x0:0,x1:x+a+2,y0:0,y1:y+b+2});p.seg(x,y+b,x+a,y+b,FGc.b,true).seg(x,y,x,y+b,FGc.b,true).seg(x+a,y,x,y+b).pt(x+a,y,'A').pt(x,y+b,'B');return p.svg();})(),`Find the <b>distance</b> between <b>(${x+a}, ${y})</b> and <b>(${x}, ${y+b})</b>.`,c,[`Across ${a}, up ${b}`,`${a*a} + ${b*b} = ${c*c}`],String(c),['sh-pyth','sh-coord']);},
 ()=>{const [a,b,c]=trip(),yes=R(0,1);const cc=yes?c:c+1;return O((()=>{const f=FG.free(260,150);f.poly([[20,25],[240,25],[170,125]]);f.text(130,10,a+' cm',FGc.k,'middle',13);f.text(212,84,b+' cm',FGc.k,'start',13);f.text(84,84,cc+' cm',FGc.k,'end',13);return f.svg();})(),`Is a triangle with sides <b>${a} cm, ${b} cm and ${cc} cm</b> right-angled? Type <b>1</b> for yes, <b>0</b> for no.`,yes,[`${a*a} + ${b*b} = ${a*a+b*b}`,`${cc}² = ${cc*cc}`],yes?'yes (1)':'no (0)',['sh-pyth']);},
 ()=>{const [a,b,c]=trip();return O(FG.rtri(a+' cm',b+' cm',c+' cm'),`A right-angled triangle has sides <b>${a}</b>, <b>${b}</b> and <b>${c}</b> cm. What is its <b>perimeter</b> (cm)?`,a+b+c,[`${a} + ${b} + ${c}`],`${a+b+c} cm`,['sh-pyth']);},
 ()=>{const t=pick([[3,4,5],[5,12,13],[8,15,17]]),k=R(1,3);const h=t[1]*k,b=t[0]*2*k;return O(FG.isos(b+' cm','h',t[2]*k+' cm'),`An <b>isosceles triangle</b> has base <b>${b} cm</b> and equal sides <b>${t[2]*k} cm</b>. Find its <b>height</b> (cm).`,h,[`Half the base = ${b/2}`,`${t[2]*k}² − ${b/2}² = ${h*h}`],`${h} cm`,['sh-pyth','sh-side','sh-tri']);},
 ()=>{const t=pick([[3,4,5],[5,12,13],[8,15,17]]),k=R(1,3);return O(FG.isos(2*t[0]*k+' cm',t[1]*k+' cm','?'),`An isosceles triangle has height <b>${t[1]*k} cm</b> and half-base <b>${t[0]*k} cm</b>. Find the length of an <b>equal side</b> (cm).`,t[2]*k,[`${(t[0]*k)**2} + ${(t[1]*k)**2} = ${(t[2]*k)**2}`],`${t[2]*k} cm`,['sh-pyth','sh-hyp','sh-tri']);},
 ()=>{const [a,b,c]=trip();return O(FG.rectD(a+' cm',b+' cm','d'),`A rectangle <b>${a} cm</b> by <b>${b} cm</b> has a diagonal. Find the diagonal (cm), then add the two sides: what is <b>diagonal + ${a} + ${b}</b>?`,c+a+b,[`Diagonal = ${c}`],String(c+a+b),['sh-pyth','sh-hyp']);},
 ()=>{const x=R(2,5);return O(FG.cuboid(3*x+' cm',4*x+' cm','','base'),`The base of a cuboid is <b>${3*x} cm</b> by <b>${4*x} cm</b>. Find the length of the <b>diagonal of the base</b> (cm).`,5*x,[`${(3*x)**2} + ${(4*x)**2} = ${(5*x)**2}`],`${5*x} cm`,['sh-pyth','sh-hyp']);}
]));
V('SS',mk([
 ()=>{const n=R(5,10);const nm={5:'pentagon',6:'hexagon',7:'heptagon',8:'octagon',9:'nonagon',10:'decagon'}[n];return O(sp('poly',{n}),`How many <b>sides</b> does a <b>${nm}</b> have?`,n,['Penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10'],String(n),['sh-shape','sh-vocab']);},
 ()=>{const n=R(3,10);return O(sp('poly',{n,mark:1}),`How many <b>lines of symmetry</b> does a <b>regular polygon with ${n} sides</b> have?`,n,['A regular polygon has as many lines of symmetry as sides'],String(n),['sh-sym','sh-shape']);},
 ()=>{const n=R(3,9);return O(sp('poly',{n,mark:1}),`What is the <b>order of rotational symmetry</b> of a regular polygon with <b>${n}</b> sides?`,n,['It fits on itself '+n+' times in a full turn'],String(n),['sh-sym','sh-shape']);},
 ()=>{const sh=pick([['rectangle',2,2],['rhombus',2,2],['parallelogram',0,2],['kite',1,1],['isosceles trapezium',1,1],['square',4,4]]);return O(sp({rectangle:'rect',rhombus:'rhombus',parallelogram:'para',kite:'kite','isosceles trapezium':'trap',square:'square'}[sh[0]]),`How many <b>lines of symmetry</b> does a <b>${sh[0]}</b> have?`,sh[1],['Think of folding the shape'],String(sh[1]),['sh-sym','sh-quad']);},
 ()=>{const sh=pick([['rectangle',2],['rhombus',2],['parallelogram',2],['kite',1],['square',4],['equilateral triangle',3],['isosceles triangle',1]]);return O(sp({rectangle:'rect',rhombus:'rhombus',parallelogram:'para',kite:'kite',square:'square','equilateral triangle':'eqtri','isosceles triangle':'isotri'}[sh[0]]),`What is the <b>order of rotational symmetry</b> of a ${sh[0]==='kite'||sh[0]==='isosceles triangle'?sh[0]:sh[0]}? (Type 1 if there is none.)`,sh[0]==='kite'||sh[0]==='isosceles triangle'?1:sh[1],['How many times does it fit in one full turn?'],String(sh[0]==='kite'||sh[0]==='isosceles triangle'?1:sh[1]),['sh-sym','sh-quad']);},
 ()=>{const a=R(4,8)*10;return O(sp('rhombus',{a:a+'°',b:'?'}),`A <b>rhombus</b> has one angle of <b>${a}°</b>. What is the <b>angle next to it</b>?`,180-a,['Angles next to each other add up to 180°'],`${180-a}°`,['sh-quad','sh-shape']);},
 ()=>{const a=R(3,8)*10;return O(sp('para',{a:a+'°',b:'?'}),`A <b>parallelogram</b> has one angle of <b>${a}°</b>. What is the <b>opposite angle</b>?`,a,['Opposite angles are equal'],`${a}°`,['sh-quad','sh-shape']);},
 ()=>{const x=R(6,10)*10,y=R(8,11)*10,z=360-x-2*y;if(z<20||z>170)return 0;return O(sp('kite',{t:x+'°',l:y+'°',r:y+'°',b:'?'}),`A <b>kite</b> has angles <b>${x}°</b>, <b>${y}°</b> and <b>${y}°</b> (two equal). What is the <b>fourth angle</b>?`,z,[`360 − ${x} − ${2*y}`],`${z}°`,['sh-quad','sh-shape']);},
 ()=>{const a=R(3,7)*10;return O(sp('isotri',{a:a+'°',b:'?'}),`An <b>isosceles triangle</b> has an apex angle of <b>${a}°</b>. What is each <b>base angle</b>?`,(180-a)/2,[`(180 − ${a}) ÷ 2`],`${(180-a)/2}°`,['sh-tri']);},
 ()=>{const a=R(2,7)*10;return O(sp('isotri',{a:'?',b:a+'°'}),`An <b>isosceles triangle</b> has a base angle of <b>${a}°</b>. What is the <b>apex angle</b>?`,180-2*a,[`180 − 2 × ${a}`],`${180-2*a}°`,['sh-tri']);}
]));
V('SD',mk([
 ()=>{const k=pick([['cube',6],['triangular pyramid',4],['square-based pyramid',5],['triangular prism',5],['cuboid',6]]);return O(sp3(k[0]),`How many <b>faces</b> does a <b>${k[0]}</b> have?`,k[1],['Count the flat surfaces'],String(k[1]),['sh-3d','sh-shape']);},
 ()=>{const k=pick([['cube',12],['cuboid',12],['triangular prism',9],['square-based pyramid',8],['triangular pyramid',6]]);return O(sp3(k[0]),`How many <b>edges</b> does a <b>${k[0]}</b> have?`,k[1],['Count where two faces meet'],String(k[1]),['sh-3d']);},
 ()=>{const k=pick([['cube',8],['cuboid',8],['triangular prism',6],['square-based pyramid',5],['triangular pyramid',4]]);return O(sp3(k[0]),`How many <b>vertices</b> (corners) does a <b>${k[0]}</b> have?`,k[1],['Count the corners'],String(k[1]),['sh-3d']);},
 ()=>{const V_=R(5,12),F=R(5,10);return O(ex('V − E + F = 2'),`A solid has <b>${V_}</b> vertices and <b>${F}</b> faces. Use <b>V − E + F = 2</b> to find the number of <b>edges</b>.`,V_+F-2,[`${V_} − E + ${F} = 2`,`E = ${V_} + ${F} − 2`],String(V_+F-2),['sh-3d']);},
 ()=>{const n=R(3,8);return O(sp('poly',{n}),`A <b>prism</b> has a base with <b>${n}</b> sides. How many <b>faces</b> does it have?`,n+2,[`${n} rectangles + 2 bases`],String(n+2),['sh-3d']);},
 ()=>{const n=R(3,8);return O(sp('poly',{n}),`A <b>pyramid</b> has a base with <b>${n}</b> sides. How many <b>faces</b> does it have?`,n+1,[`${n} triangles + 1 base`],String(n+1),['sh-3d']);},
 ()=>{return O(sp('net'),`How many <b>squares</b> make up the <b>net of a cube</b>?`,6,['A cube has 6 faces'],'6',['sh-net','sh-3d']);},
 ()=>{const a=R(2,5),b=R(2,5);return O(FG.cuboid(a+' cm',b+' cm','3 cm'),`A cuboid is <b>${a} cm</b> by <b>${b} cm</b> by <b>3 cm</b>. From the <b>front</b> you see its ${a} by 3 face. What is the <b>area of the front elevation</b> (cm²)?`,a*3,[`${a} × 3`],`${a*3} cm²`,['sh-net','sh-3d']);},
 ()=>{const a=R(2,5),b=R(2,5);return O(FG.cuboid(a+' cm',b+' cm','3 cm'),`A cuboid is <b>${a} cm</b> long, <b>${b} cm</b> wide and <b>3 cm</b> tall. What is the <b>area of its plan view</b> (from above) in cm²?`,a*b,[`${a} × ${b}`],`${a*b} cm²`,['sh-net','sh-3d']);}
]));
V('CG',mk([
 ()=>{const a=R(3,9),b=R(3,9),c=R(5,12);return O(cong(a+', '+b+', '+c,a+', x, '+c),`Two triangles are <b>congruent</b>. The first has sides <b>${a}, ${b}, ${c}</b> cm. The second has sides <b>${a}, x, ${c}</b> cm. Find <b>x</b>.`,b,['Congruent shapes have the same side lengths'],`${b} cm`,['sh-cong']);},
 ()=>{const a=R(30,80);return O(cong(a+'°','x°'),`Two triangles are congruent. One has an angle of <b>${a}°</b>. The matching angle in the other is <b>x°</b>. Find <b>x</b>.`,a,['Matching angles are equal'],`${a}°`,['sh-cong']);},
 ()=>{const n=R(3,4);return O(cong('3 sides','3 sides'),`To prove two triangles congruent with SSS you need <b>how many</b> matching sides?`,3,['SSS: three sides'],'3',['sh-cong']);},
 ()=>{const a=R(20,70),b=R(30,80);return O(cong(a+'°, '+b+'°','?'),`Two congruent triangles. The first has angles <b>${a}°</b> and <b>${b}°</b>. What is the <b>third angle</b> of the second triangle?`,180-a-b,[`180 − ${a} − ${b}`],`${180-a-b}°`,['sh-cong']);}
]));
V('SM',mk([
 ()=>{const k=R(2,4),a=R(2,6),b=R(2,6);return O(sim(a+' cm',a*k+' cm',b+' cm','?'),`Two similar shapes: a side of <b>${a} cm</b> matches a side of <b>${a*k} cm</b>. A side of <b>${b} cm</b> in the small shape matches what side (cm) in the large shape?`,b*k,[`Scale factor ${a*k} ÷ ${a} = ${k}`,`${b} × ${k}`],`${b*k} cm`,['sh-sim']);},
 ()=>{const k=R(2,4),a=R(2,6),b=R(2,6);return O(sim(a+' cm',a*k+' cm','?',b*k+' cm'),`Two similar shapes: a side of <b>${a} cm</b> matches a side of <b>${a*k} cm</b>. A side of <b>${b*k} cm</b> in the large shape matches what side (cm) in the small shape?`,b,[`${b*k} ÷ ${k}`],`${b} cm`,['sh-sim']);},
 ()=>{const k=R(2,5);return O(sim('','×'+k),`Two similar shapes have a length scale factor of <b>${k}</b>. The small shape has area <b>${R(2,6)}</b> cm². The scale factor for area is...?`,k*k,['Area scale factor = (length scale factor)²'],String(k*k),['sh-sim']);},
 ()=>{const k=R(2,4),A=R(2,6);return O(sim(A+' cm²','?'),`Two similar shapes have a length scale factor of <b>${k}</b>. The small shape has area <b>${A} cm²</b>. Find the area of the large shape (cm²).`,A*k*k,[`${A} × ${k}² = ${A} × ${k*k}`],`${A*k*k} cm²`,['sh-sim']);},
 ()=>{const k=R(2,3),V_=R(2,6);return O(sim(V_+' cm³','?'),`Two similar solids have a length scale factor of <b>${k}</b>. The small solid has volume <b>${V_} cm³</b>. Find the volume of the large solid (cm³).`,V_*k**3,[`${V_} × ${k}³ = ${V_} × ${k**3}`],`${V_*k**3} cm³`,['sh-sim']);},
 ()=>{const k=R(2,4),a=R(2,6);return O(sim(a+' cm²',a*k*k+' cm²'),`Two similar shapes have areas <b>${a} cm²</b> and <b>${a*k*k} cm²</b>. What is the <b>length scale factor</b>?`,k,[`√(${a*k*k} ÷ ${a}) = √${k*k}`],String(k),['sh-sim']);},
 ()=>{const k=R(2,3),a=R(2,5);return O(sim(a+' cm³',a*k**3+' cm³'),`Two similar solids have volumes <b>${a} cm³</b> and <b>${a*k**3} cm³</b>. What is the <b>length scale factor</b>?`,k,[`∛(${a*k**3} ÷ ${a}) = ∛${k**3}`],String(k),['sh-sim']);},
 ()=>{const a=R(3,6),b=R(2,5),k=R(2,3);return O(sim(a+' cm',a*k+' cm',b+' cm','?'),`Triangle ABC has a side of <b>${a} cm</b> and triangle ADE (similar, enlarged) has the matching side <b>${a*k} cm</b>. A second side in ABC is <b>${b} cm</b>. How long is it in ADE (cm)?`,b*k,[`Scale factor ${k}`],`${b*k} cm`,['sh-sim']);}
]));
V('VC',mk([
 ()=>{const a=R(1,6),b=R(1,6),c=R(1,6),d=R(1,6);return O(vplane(a+c,b+d).arrow(0,0,a,b,FGc.a).arrow(a,b,a+c,b+d,FGc.g).arrow(0,0,a+c,b+d,FGc.r).text(a/2-.3,b/2+.4,'a',FGc.a).text(a+c/2+.3,b+d/2-.4,'b',FGc.g).svg(),`<b>a</b> = (${a}, ${b}) and <b>b</b> = (${c}, ${d}) are column vectors (top, bottom). Find the <b>top number</b> of <b>a + b</b>.`,a+c,[`${a} + ${c}`],String(a+c),['sh-vec']);},
 ()=>{const a=R(1,6),b=R(1,6),c=R(1,6),d=R(1,6);return O(vplane(a+c,b+d).arrow(0,0,a,b,FGc.a).arrow(a,b,a+c,b+d,FGc.g).arrow(0,0,a+c,b+d,FGc.r).text(a/2-.3,b/2+.4,'a',FGc.a).text(a+c/2+.3,b+d/2-.4,'b',FGc.g).svg(),`<b>a</b> = (${a}, ${b}) and <b>b</b> = (${c}, ${d}) (top, bottom). Find the <b>bottom number</b> of <b>a + b</b>.`,b+d,[`${b} + ${d}`],String(b+d),['sh-vec']);},
 ()=>{const a=R(5,9),b=R(5,9),c=R(1,4),d=R(1,4);return O(vplane(a,b).arrow(0,0,a,b,FGc.a).arrow(0,0,c,d,FGc.g).text(a/2-.3,b/2+.4,'a',FGc.a).text(c/2+.3,d/2-.5,'b',FGc.g).svg(),`<b>a</b> = (${a}, ${b}) and <b>b</b> = (${c}, ${d}). Find the <b>top number</b> of <b>a − b</b>.`,a-c,[`${a} − ${c}`],String(a-c),['sh-vec']);},
 ()=>{const k=R(2,5),a=R(1,5),b=R(1,5);return O(vplane(k*a,k*b).arrow(0,0,a,b,FGc.a).arrow(0,0,k*a,k*b,FGc.r).text(a/2+.4,b/2-.4,'a',FGc.a).text(k*a-.4,k*b+.2,k+'a',FGc.r).svg(),`<b>a</b> = (${a}, ${b}). Find the <b>bottom number</b> of <b>${k}a</b>.`,k*b,[`${k} × ${b}`],String(k*b),['sh-vec']);},
 ()=>{const t=pick([[3,4,5],[6,8,10],[5,12,13]]);return O(vplane(t[0],t[1]).seg(0,0,t[0],0,FGc.b,true).seg(t[0],0,t[0],t[1],FGc.b,true).arrow(0,0,t[0],t[1],FGc.a).svg(),`Find the <b>length</b> (magnitude) of the vector <b>(${t[0]}, ${t[1]})</b>.`,t[2],[`√(${t[0]}² + ${t[1]}²)`],String(t[2]),['sh-vec','sh-pyth']);},
 ()=>{const x=R(2,6),y=R(2,6),a=R(1,4),b=R(1,4);return O(vplane(x+a,y+b).pt(x,y,'A').pt(x+a,y+b,'B','#e03131').arrow(x,y,x+a,y+b,FGc.a).svg(),`Find the <b>top number</b> of the vector <b>AB</b> from <b>A(${x}, ${y})</b> to <b>B(${x+a}, ${y+b})</b>.`,a,[`${x+a} − ${x}`],String(a),['sh-vec']);},
 ()=>{const a=R(2,6),b=R(2,6),k=R(2,3);return O(vplane(k*a+b,k+2).arrow(0,0,a,1,FGc.a).arrow(0,0,b,2,FGc.g).text(a/2,.1,'a',FGc.a).text(b/2-.3,1.2,'b',FGc.g).svg(),`<b>a</b> = (${a}, 1) and <b>b</b> = (${b}, 2). Find the <b>top number</b> of <b>${k}a + b</b>.`,k*a+b,[`${k} × ${a} + ${b}`],String(k*a+b),['sh-vec']);},
 ()=>{const a=R(2,5),b=R(2,5);return O(vplane(2*a,2*b).pt(0,0,'A').pt(2*a,2*b,'B').pt(a,b,'M','#2f9e44','dr').arrow(0,0,2*a,2*b,FGc.a).svg(),`<b>AB</b> = (${2*a}, ${2*b}) and M is the <b>midpoint</b> of AB. Find the <b>top number</b> of the vector <b>AM</b>.`,a,['AM is half of AB'],String(a),['sh-vec']);}
]));
V('CT',mk([
 ()=>{const a=R(20,70);return O(FG.circ('tan',{p:a+'°',o:'?'}),`A tangent meets a radius at a point. A triangle formed has one angle <b>${a}°</b> and a right angle at the tangent. Find the <b>third angle</b>.`,90-a,['A tangent is perpendicular to the radius','Angles in a triangle add up to 180°'],`${90-a}°`,['sh-circ']);},
 ()=>{const a=R(2,8)*10;return O(FG.circ('centre',{o:2*a+'°',p:'?'}),`The angle at the <b>centre</b> of a circle is <b>${2*a}°</b>. What is the angle at the <b>circumference</b> on the same arc?`,a,['Angle at centre = 2 × angle at circumference'],`${a}°`,['sh-circ']);},
 ()=>{return O(FG.circ('semi',{p:'?'}),`What is the angle in a <b>semicircle</b> (in degrees)?`,90,['The angle in a semicircle is a right angle'],'90°',['sh-circ']);},
 ()=>{const a=R(5,9)*10;return O(FG.circ('cyc',{b:a+'°',d:'?'}),`Opposite angles in a <b>cyclic quadrilateral</b> add up to 180°. One angle is <b>${a}°</b>. Find the <b>opposite</b> angle.`,180-a,[`180 − ${a}`],`${180-a}°`,['sh-circ']);},
 ()=>{const t=pick([[3,4,5],[5,12,13],[6,8,10]]);return O(FG.circ('chord',{r:t[2]+' cm',c:'',h:t[0]+' cm',d:'?'}),`A circle has radius <b>${t[2]} cm</b>. A chord is <b>${2*t[0]} cm</b> long. How far is the chord from the <b>centre</b> (cm)?`,t[1],[`Half the chord = ${t[0]}`,`${t[2]}² − ${t[0]}² = ${t[1]**2}`],`${t[1]} cm`,['sh-circ','sh-pyth']);},
 ()=>{const t=pick([[3,4,5],[5,12,13],[6,8,10]]);return O(FG.circ('tan',{r:t[1]+' cm',t:t[0]+' cm',d:'?'}),`A tangent of length <b>${t[0]} cm</b> is drawn from a point to a circle of radius <b>${t[1]} cm</b>. How far is the point from the <b>centre</b> (cm)?`,t[2],[`Tangent ⟂ radius`,`${t[0]}² + ${t[1]}² = ${t[2]**2}`],`${t[2]} cm`,['sh-circ','sh-pyth']);},
 ()=>{const a=R(3,8)*10;return O(FG.circ('alt',{t:a+'°',c:'?'}),`In the <b>alternate segment theorem</b>, the angle between a tangent and a chord is <b>${a}°</b>. What is the angle in the alternate segment?`,a,['They are equal'],`${a}°`,['sh-circ']);},
 ()=>{const a=R(3,6)*10;return O(FG.circ('twotan',{p:a+'°',a:'?'}),`Two tangents from a point P touch a circle at A and B. Triangle PAB is isosceles. The angle at P is <b>${a}°</b>. Find angle <b>PAB</b>.`,(180-a)/2,[`Base angles are equal: (180 − ${a}) ÷ 2`],`${(180-a)/2}°`,['sh-circ']);},
 ()=>{const a=R(2,8)*10;return O(FG.circ('same',{x:a+'°',y:'?'}),`Two angles in the <b>same segment</b> of a circle are equal. One is <b>${a}°</b>. What is the other?`,a,['Angles in the same segment are equal'],`${a}°`,['sh-circ']);}
]));
V('EF',mk([
 ()=>{const x=R(1,4)*2,y=R(1,4)*2;return O(vplane(x,y).pt(0,0,'O','#343a40','dl').pt(x,y,'P').pt(x/2,y/2,'P′','#2f9e44','dr').seg(0,0,x,y,'#adb5bd',true).svg(),`Enlarge the point <b>(${x}, ${y})</b> by scale factor <b>½</b> about the <b>origin</b>. What is the new <b>x</b>-coordinate?`,x/2,['Halve both coordinates'],String(x/2),['sh-trans']);},
 ()=>{const x=R(1,4),y=R(1,4);return O(FG.plane({x0:-2*x-1,x1:x+1,y0:-2*y-1,y1:y+1}).pt(0,0,'O','#343a40','ur').pt(x,y,'P').pt(-2*x,-2*y,'P′','#2f9e44','dr').seg(x,y,-2*x,-2*y,'#adb5bd',true).svg(),`Enlarge <b>(${x}, ${y})</b> by scale factor <b>−2</b> about the <b>origin</b>. What is the new <b>x</b>-coordinate?`,-2*x,['Multiply by −2'],sg(-2*x),['sh-trans']);},
 ()=>{const x=R(1,4),y=R(1,4);return O(FG.plane({x0:-3*x-1,x1:x+1,y0:-3*y-1,y1:y+1}).pt(0,0,'O','#343a40','ur').pt(x,y,'P').pt(-3*x,-3*y,'P′','#2f9e44','dr').seg(x,y,-3*x,-3*y,'#adb5bd',true).svg(),`Enlarge <b>(${x}, ${y})</b> by scale factor <b>−3</b> about the <b>origin</b>. What is the new <b>y</b>-coordinate?`,-3*y,['Multiply by −3'],sg(-3*y),['sh-trans']);},
 ()=>{const a=R(1,3);return O(sim('?',a*6+' cm'),`A shape with a side of <b>${a*6} cm</b> is enlarged by scale factor <b>1/3</b>. What is the new side length (cm)?`,a*2,[`${a*6} ÷ 3`],`${a*2} cm`,['sh-trans']);}
]));
V('LS',mk([
 ()=>{const t=pick([[3,4,5],[5,12,13]]);const k=R(1,2);const d=t[0]*2*k,r=t[2]*k;return O((()=>{const f=FG.free(260,170);f.pt(40,70,'A','#e03131','dl').pt(220,70,'B','#e03131','dr').pt(130,140,'P','#2f9e44','u').seg(130,10,130,160,FGc.b,true).seg(40,70,130,140,FGc.a).seg(220,70,130,140,FGc.a).seg(40,70,220,70,'#adb5bd').text(85,115,r+' cm',FGc.a,'end',13).text(40,150,'AB = '+d+' cm',FGc.k,'start',12);return f.svg();})(),`Points A and B are <b>${d} cm</b> apart. A point is exactly <b>${r} cm</b> from both A and B. How far is it from the <b>midpoint</b> of AB (cm)?`,t[1]*k,[`Half of AB = ${d/2}`,`${r}² − ${d/2}² = ${(t[1]*k)**2}`],`${t[1]*k} cm`,['sh-loci','sh-pyth']);},
 ()=>{const r=R(2,9);return O((()=>{const f=FG.free(240,170);f.circle(120,85,65,FGc.g,'#ebfbee',true).pt(120,85,'post','#343a40','d').seg(120,85,185,85,FGc.b).text(152,98,r+' m',FGc.b,'middle',13);return f.svg();})(),`A goat is tied to a post with a <b>${r} m</b> rope. What is the <b>greatest distance</b> between two points the goat can reach (m)?`,2*r,['A circle: the longest distance is the diameter'],`${2*r} m`,['sh-loci']);},
 ()=>{const r=R(2,6);return O((()=>{const f=FG.free(240,170);f.circle(120,85,65,FGc.g,'#ebfbee',true).pt(120,85,'','#343a40').seg(120,85,185,85,FGc.b).text(152,98,r+' cm',FGc.b,'middle',13);return f.svg();})(),`The locus of points <b>${r} cm</b> from a fixed point is a circle. What is the <b>diameter</b> of this circle (cm)?`,2*r,[`2 × ${r}`],`${2*r} cm`,['sh-loci']);},
 ()=>{const r=R(2,6),L=R(4,9);return O((()=>{const f=FG.free(260,150);f.seg(15,75,245,75,FGc.k).seg(15,110,245,110,FGc.g,true).seg(15,40,245,40,FGc.g,true).seg(60,75,60,110,FGc.b).seg(60,75,60,40,FGc.b).text(72,92,r+' cm',FGc.b,'start',12).text(72,58,r+' cm',FGc.b,'start',12);return f.svg();})(),`The locus of points exactly <b>${r} cm</b> from a straight line is a pair of parallel lines. How far apart are these two lines (cm)?`,2*r,['One each side of the line'],`${2*r} cm`,['sh-loci']);},
 ()=>{const a=R(2,9);return O((()=>{const f=FG.free(260,150);f.pt(40,75,'A','#e03131','l').pt(220,75,'B','#e03131','r').seg(40,75,220,75,'#adb5bd').seg(130,10,130,140,FGc.b,true).text(85,64,a+' cm',FGc.k,'middle',12);return f.svg();})(),`The locus of points equidistant from A and B is the perpendicular bisector. A and B are <b>${2*a} cm</b> apart. How far is the bisector from A (cm)?`,a,['It passes through the midpoint'],`${a} cm`,['sh-loci']);}
]));
V('SC',mk([
 ()=>{const s=R(2,5)*10,c=R(3,9);return O(ex(`1 cm : ${s} m`),`A scale drawing uses <b>1 cm</b> for <b>${s} m</b>. A wall is <b>${c} cm</b> on the drawing. How long is it really (m)?`,s*c,[`${c} × ${s}`],`${s*c} m`,['sh-scale']);},
 ()=>{const s=R(2,5)*10,c=R(3,9);return O(ex(`1 cm : ${s} m`),`A scale drawing uses <b>1 cm</b> for <b>${s} m</b>. A path is <b>${s*c} m</b> long. How long is it on the drawing (cm)?`,c,[`${s*c} ÷ ${s}`],`${c} cm`,['sh-scale']);},
 ()=>{const s=R(2,5)*100,c=R(2,8);return O(ex(`1 : ${s}`),`A model uses a scale of <b>1 : ${s}</b>. A building is <b>${s*c} cm</b> tall in real life. How tall is the model (cm)?`,c,[`${s*c} ÷ ${s}`],`${c} cm`,['sh-scale']);},
 ()=>{const k=R(2,6),a=R(2,5);return O(ex(`1 : ${k}`),`A drawing is made at scale <b>1 : ${k}</b>. A line is <b>${a*k} cm</b> in real life. How long is it on the drawing (cm)?`,a,[`${a*k} ÷ ${k}`],`${a} cm`,['sh-scale']);}
]));
V('VO',mk([
 ()=>{const a=R(190,350);return O(big('📐'),`An angle of <b>${a}°</b> is a reflex angle. How many degrees <b>more than 180°</b> is it?`,a-180,[`${a} − 180`],`${a-180}°`,['sh-vocab']);},
 ()=>{const a=R(2,8)*10;return O(big('📐'),`Two angles are <b>supplementary</b> if they add up to 180°. One is <b>${a}°</b>. What is the other?`,180-a,[`180 − ${a}`],`${180-a}°`,['sh-vocab']);},
 ()=>{const a=R(2,8)*10;return O(big('📐'),`Two angles are <b>complementary</b> if they add up to 90°. One is <b>${a}°</b>. What is the other?`,90-a,[`90 − ${a}`],`${90-a}°`,['sh-vocab']);},
 ()=>{const d=R(2,9);return O(big('📏'),`A circle has <b>diameter ${2*d} cm</b>. What is its <b>radius</b> (cm)?`,d,['Radius is half the diameter'],`${d} cm`,['sh-vocab']);}
]));
V('TA',mk([
 ()=>{const [a,b,c]=trip();return O(FG.rtri(a+' cm','?',c+' cm'),`A right-angled triangle has hypotenuse <b>${c} cm</b> and a shorter side <b>${a} cm</b>. Find its <b>area</b> (cm²).`,a*b/2,[`Other side = ${b}`,`½ × ${a} × ${b}`],`${a*b/2} cm²`,['sh-pyth','sh-side']);},
 ()=>{const t=pick([[3,4,5],[5,12,13],[8,15,17]]),k=R(1,2);const b=t[0]*2*k,h=t[1]*k;return O(FG.isos(b+' cm','',t[2]*k+' cm'),`An isosceles triangle has base <b>${b} cm</b> and equal sides <b>${t[2]*k} cm</b>. Find its <b>area</b> (cm²).`,b*h/2,[`Height ${h}`,`½ × ${b} × ${h}`],`${b*h/2} cm²`,['sh-pyth','sh-tri']);},
 ()=>{const [a,b,c]=trip();return O(FG.rectD(a+' cm','?',c+' cm'),`A rectangle has a diagonal of <b>${c} cm</b> and a side of <b>${a} cm</b>. Find its <b>area</b> (cm²).`,a*b,[`Other side ${b}`,`${a} × ${b}`],`${a*b} cm²`,['sh-pyth','sh-side']);},
 ()=>{const [a,b,c]=trip();return O(FG.rectD(a+' cm','?',c+' cm'),`A rectangle has a diagonal of <b>${c} cm</b> and a side of <b>${a} cm</b>. Find its <b>perimeter</b> (cm).`,2*(a+b),[`Other side ${b}`,`2 × (${a} + ${b})`],`${2*(a+b)} cm`,['sh-pyth','sh-side']);}
]));
V('RB',mk([
 ()=>{const [a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13]]);return O(rhD(2*a+' cm',2*b+' cm','?'),`A <b>rhombus</b> has diagonals <b>${2*a} cm</b> and <b>${2*b} cm</b>. Find the length of <b>one side</b> (cm).`,c,[`Half-diagonals ${a} and ${b}`,`${a*a} + ${b*b} = ${c*c}`],`${c} cm`,['sh-pyth','sh-quad']);},
 ()=>{const [a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13]]);return O(rhD(2*a+' cm',2*b+' cm',''),`A <b>rhombus</b> has diagonals <b>${2*a} cm</b> and <b>${2*b} cm</b>. Find its <b>perimeter</b> (cm).`,4*c,[`Side = ${c}`,`4 × ${c}`],`${4*c} cm`,['sh-pyth','sh-quad']);},
 ()=>{const [a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13]]);return O(rhD('?',2*a+' cm',c+' cm'),`A <b>rhombus</b> has side <b>${c} cm</b> and one diagonal <b>${2*a} cm</b>. Find the <b>other diagonal</b> (cm).`,2*b,[`Half-diagonal ${b}`,`${c*c} − ${a*a} = ${b*b}`],`${2*b} cm`,['sh-pyth','sh-quad']);},
 ()=>{const [a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13]]);return O(sp('kite',{}),`A <b>kite</b> has diagonals that cross at right angles, <b>${a}</b> and <b>${b}</b> cm from the crossing point along one side. Find that side (cm).`,c,[`${a*a} + ${b*b} = ${c*c}`],`${c} cm`,['sh-pyth','sh-quad']);}
]));
V('MT',mk([
 ()=>{const [a,b,c]=pick(TR);return O(FG.rtri(a,'x',c),`<b>${a}, x, ${c}</b> is a Pythagorean triple with <b>${c}</b> the largest. Find <b>x</b>.`,b,[`${c*c} − ${a*a} = ${b*b}`],String(b),['sh-pyth','sh-side']);},
 ()=>{const [a,b,c]=pick(TR);return O(FG.rtri(a,b,'x'),`<b>${a}, ${b}, x</b> is a Pythagorean triple. Find <b>x</b>.`,c,[`${a*a} + ${b*b} = ${c*c}`],String(c),['sh-pyth','sh-hyp']);},
 ()=>{const k=R(2,5);return O(FG.rtri(3*k,4*k,'x'),`<b>3, 4, 5</b> is a Pythagorean triple. Multiply each by <b>${k}</b>: <b>${3*k}, ${4*k}, x</b>. Find <b>x</b>.`,5*k,['Scaled triples still work'],String(5*k),['sh-pyth','sh-hyp']);},
 ()=>{const x=R(1,4),y=R(1,4);return O(vplane(3*x,4*x).seg(0,0,3*x,0,FGc.b,true).seg(3*x,0,3*x,4*x,FGc.b,true).seg(0,0,3*x,4*x).svg(),`On a square grid a line goes <b>${3*x}</b> squares across and <b>${4*x}</b> squares up. How many squares long is the line?`,5*x,[`${(3*x)**2} + ${(4*x)**2} = ${(5*x)**2}`],String(5*x),['sh-pyth','sh-coord']);}
]));
const MIXES={H1:['PH','PS','SS','SD'],H2:['PP','CG','SM','VC'],H3:['CT','EF','LS','SC','VO','SM','VC']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});
const SK=[
 ['Pythagoras: the hypotenuse','PH',[3,3,3,4,4,3]],['Pythagoras: a shorter side','PS',[4,4,4,4,5,5]],['Pythagoras: problems and coordinates','PP',[5,5,5,4,6,6,5,5]],
 ['Shapes, symmetry and angles','SS',[1,2,2,3,3,3,3,4,3,3]],['3D shapes, nets and plans','SD',[2,2,2,4,3,3,2,4,4]],['Congruence','CG',[2,2,2,4]],
 ['Similar shapes','SM',[3,3,4,5,6,5,6,4]],['Vectors','VC',[3,3,4,3,5,5,6,5]],['Circle theorems','CT',[5,6,3,4,7,7,6,6,4]],
 ['Fractional and negative enlargements','EF',[5,6,6,5]],['Loci','LS',[6,2,2,3,3]],['Scale drawings','SC',[2,3,3,3]],['Geometry words','VO',[1,2,2,1]],
 ['Pythagoras and area','TA',[5,6,5,6]],['Rhombus and kite with Pythagoras','RB',[5,5,6,6]],['Pythagorean triples','MT',[3,3,3,4]],
 ['Pythagoras boss mix','H1',null,4],['Shapes and similarity boss mix','H2',null,6],['Higher geometry boss mix','H3',null,8]
];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k+': '+ds.length+' vs '+VN[k]);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__sh={QT,POOL,ENT,VN};

REG.push({id:'shapes',name:'Shape Sleuth',emoji:'🕵️',color:'#2b8a3e',cat:'Geometry',qmeta,
 desc:'GCSE geometry: Pythagoras, properties of shapes and symmetry, 3D solids, congruence and similarity, vectors, circle theorems, enlargements, loci and scale drawings. Every question is easy, medium or hard.',
 skills:['Pythagoras','shape properties','3D shapes','similar shapes','vectors','circle theorems'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'Read the question, tap the box and use the calculator pad to work it out, then press ✓. Use the − key for negative answers. For yes/no questions type 1 for yes and 0 for no. Wrong? Keep trying: after three tries you get a hint.',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 62h60V20z"/><path d="M70 62v-8h10"/><circle cx="92" cy="30" r="14"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Shape sleuth!'});}});
})();
