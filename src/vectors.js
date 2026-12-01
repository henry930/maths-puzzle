/* ---------- Vector Voyage: column vectors, magnitude, parallel vectors and vector geometry ----------
   Reading vectors from grids, adding and scaling, magnitude, midpoints, translations, vector geometry in triangles and parallelograms.
   One question = one entry (see SK). Answers are numbers typed on the calculator pad. Game id: vectors. */
(function(){
const TAG={'vc-read':['reading column vectors','讀取列向量'],'vc-coord':['vectors from coordinates','由座標求向量'],'vc-add':['adding and subtracting vectors','向量加減'],'vc-scalar':['multiplying a vector by a number','向量的數乘'],'vc-mag':['magnitude of a vector','向量的長度'],'vc-par':['parallel vectors','平行向量'],'vc-mid':['midpoints and dividing lines','中點與分割線段'],'vc-trans':['translations','平移'],'vc-geo':['vector geometry','向量幾何'],'vc-shape':['vectors in shapes','形狀中的向量'],'vc-eq':['vector equations','向量方程'],'vc-col':['collinear points','共線點'],'vc-word':['vectors in context','向量應用題']};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'geometry',en:TAG[k][0],zh:TAG[k][1]};});
const r6=x=>Math.round(x*1e6)/1e6;
const int=g=>{let r;for(let i=0;i<400;i++){r=g();if(r)return r;}return g()||{};};
const X=(steps,res)=>steps.join('<br>')+'<br><b>Answer: '+res+'</b>';
const O=(vis,q,ans,steps,res,t)=>({vis,q,ans:r6(ans),ex:X(steps,res),t});
const sg=n=>n<0?'−'+Math.abs(n):String(n);
const cv=(x,y)=>`<span class="cvx"><i>${sg(x)}</i><i>${sg(y)}</i></span>`;
const ex=s=>`<div class="ch-big nn-ex">${s}</div>`;
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
const {C:FGc}=FG;
const nz=(a,b)=>{let v;do{v=R(a,b);}while(v===0);return v;};
const TRI=[[3,4,5],[5,12,13],[8,15,17],[6,8,10],[9,12,15],[7,24,25],[12,16,20],[20,21,29]];
const trip=()=>{const t=pick(TRI.slice(0,5)),sx=pick([1,-1]),sy=pick([1,-1]),sw=R(0,1);return sw?[sx*t[1],sy*t[0],t[2]]:[sx*t[0],sy*t[1],t[2]];};
const pl=(xs,ys)=>FG.plane({x0:Math.min(0,...xs)-1,x1:Math.max(0,...xs)+1,y0:Math.min(0,...ys)-1,y1:Math.max(0,...ys)+1});
const lab=(p,x,y,t,col,dx,dy)=>p.text(x+(dx||0),y+(dy||0),t,col||FGc.k);

/* RD: read a vector from a grid */
const AB=(a,b,c,d)=>{const p=pl([a,c],[b,d]);p.arrow(a,b,c,d,FGc.a).pt(a,b,'',FGc.r).pt(c,d,'',FGc.r);lab(p,a,b,'A',FGc.k,-.45,.45);lab(p,c,d,'B',FGc.k,.4,.45);return p.svg();};
const vecq=(k,a,b,c,d,ask)=>{const dx=c-a,dy=d-b;return O(AB(a,b,c,d),`The arrow goes from <b>A</b> = (${a}, ${b}) to <b>B</b> = (${c}, ${d}). Write <b>AB</b> as a column vector. Find the <b>${ask==='x'?'top':'bottom'}</b> number.`,ask==='x'?dx:dy,[`Right/left: ${c} − ${a} = ${dx}`,`Up/down: ${d} − ${b} = ${dy}`],ask==='x'?sg(dx):sg(dy),['vc-read']);};
const V={},VN={};const reg=(id,arr)=>{VN[id]=arr.length;V[id]=arr;};
const QT={};const mk=arr=>arr.map(g=>()=>int(g));
const defV=(id,arr)=>{arr=mk(arr);VN[id]=arr.length;QT[id]=()=>{const i=R(0,arr.length-1),r=arr[i]();r.v=id+'.'+i;return r;};arr.forEach((g,i)=>{QT[id+'~'+i]=()=>{const r=g();r.v=id+'.'+i;return r;};});};

defV('RD',[
 ()=>{const a=R(1,4),b=R(1,4),dx=R(1,5),dy=R(-3,4);if(b+dy<0)return null;return vecq(0,a,b,a+dx,b+dy,'x');},
 ()=>{const a=R(1,4),b=R(1,4),dx=R(-3,4),dy=R(1,5);if(a+dx<0)return null;return vecq(0,a,b,a+dx,b+dy,'y');},
 ()=>{const a=R(3,6),b=R(3,6),dx=-R(1,3),dy=-R(1,3);return vecq(0,a,b,a+dx,b+dy,'x');},
 ()=>{const a=R(3,6),b=R(3,6),dx=-R(1,3),dy=-R(1,3);return vecq(0,a,b,a+dx,b+dy,'y');},
 ()=>{const t=pick([[3,4,5],[4,3,5],[6,8,10],[8,6,10]]),a=R(0,2),b=R(0,2);return O(AB(a,b,a+t[0],b+t[1]),`Look at the arrow from A = (${a}, ${b}) to B = (${a+t[0]}, ${b+t[1]}). How <b>long</b> is the vector AB?`,t[2],[`AB = ${cv(t[0],t[1])}`,`Length = √(${t[0]}² + ${t[1]}²) = √${t[2]*t[2]}`],`${t[2]}`,['vc-read','vc-mag']);},
 ()=>{const a=R(1,6),b=R(1,6);const p=pl([a],[b]);p.arrow(0,0,a,b,FGc.a).pt(a,b,'',FGc.r);lab(p,a,b,'P',FGc.k,.4,.45);return O(p.svg(),`The arrow goes from the origin O to the point P. What is the <b>top number</b> of the column vector <b>OP</b>?`,a,[`Count across: ${a}`],`${a}`,['vc-read']);},
 ()=>{const a=-R(1,5),b=R(1,5);const p=pl([a],[b]);p.arrow(0,0,a,b,FGc.a).pt(a,b,'',FGc.r);lab(p,a,b,'P',FGc.k,-.4,.45);return O(p.svg(),`The arrow goes from the origin O to the point P. What is the <b>top number</b> of the column vector <b>OP</b>?`,a,[`Count across to the left: ${sg(a)}`],sg(a),['vc-read']);},
 ()=>{const a=R(1,5),b=-R(1,5);const p=pl([a],[b]);p.arrow(0,0,a,b,FGc.a).pt(a,b,'',FGc.r);lab(p,a,b,'P',FGc.k,.4,-.45);return O(p.svg(),`The arrow goes from the origin O to the point P. What is the <b>bottom number</b> of the column vector <b>OP</b>?`,b,[`Count down: ${sg(b)}`],sg(b),['vc-read']);},
 ()=>{const a=R(1,4),b=R(1,4),dx=R(1,5),dy=R(1,4);const p=pl([a,a+dx],[b,b+dy]);p.arrow(a,b,a+dx,b+dy,FGc.a);lab(p,a+dx/2-.3,b+dy/2+.5,'v',FGc.a);return O(p.svg(),`The vector <b>v</b> is drawn on the grid. What is <b>v</b> as a column vector? Find the <b>sum</b> of the two numbers.`,dx+dy,[`v = ${cv(dx,dy)}`,`${dx} + ${dy}`],`${dx+dy}`,['vc-read']);},
 ()=>{const a=R(1,4),b=R(1,4),dx=R(1,5),dy=R(-3,3);if(b+dy<0)return null;const p=pl([a,a+dx],[b,b+dy]);p.arrow(a+dx,b+dy,a,b,FGc.a);lab(p,a+dx,b+dy,'B',FGc.k,.4,.45);lab(p,a,b,'A',FGc.k,-.45,.45);return O(p.svg(),`The arrow goes from <b>B</b> to <b>A</b>. Write <b>BA</b> as a column vector. Find the <b>top</b> number.`,-dx,[`Moving from B to A goes left ${dx}`],sg(-dx),['vc-read']);}
]);

/* CD: vectors from coordinates */
defV('CD',[
 ()=>{const a=R(0,5),b=R(0,5),c=R(a+1,9),d=R(0,9);return O(ex(`A(${a}, ${b})  B(${c}, ${d})`),`<b>A</b> = (${a}, ${b}) and <b>B</b> = (${c}, ${d}). Find the <b>top</b> number of the vector <b>AB</b>.`,c-a,[`${c} − ${a} = ${c-a}`],`${c-a}`,['vc-coord']);},
 ()=>{const a=R(0,5),b=R(0,5),c=R(0,9),d=R(b+1,9);return O(ex(`A(${a}, ${b})  B(${c}, ${d})`),`<b>A</b> = (${a}, ${b}) and <b>B</b> = (${c}, ${d}). Find the <b>bottom</b> number of the vector <b>AB</b>.`,d-b,[`${d} − ${b} = ${d-b}`],`${d-b}`,['vc-coord']);},
 ()=>{const a=R(3,9),b=R(3,9),c=R(0,a-1),d=R(0,b-1);return O(ex(`A(${a}, ${b})  B(${c}, ${d})`),`<b>A</b> = (${a}, ${b}) and <b>B</b> = (${c}, ${d}). Find the <b>top</b> number of <b>AB</b>.`,c-a,[`${c} − ${a} = ${sg(c-a)}`],sg(c-a),['vc-coord']);},
 ()=>{const a=R(3,9),b=R(3,9),c=R(0,a-1),d=R(0,b-1);return O(ex(`A(${a}, ${b})  B(${c}, ${d})`),`<b>A</b> = (${a}, ${b}) and <b>B</b> = (${c}, ${d}). Find the <b>bottom</b> number of <b>BA</b>.`,b-d,[`BA = A − B: ${b} − ${d} = ${b-d}`],`${b-d}`,['vc-coord']);},
 ()=>{const a=R(-4,4),b=R(-4,4),c=R(-4,4),d=R(-4,4);return O(ex(`A(${a}, ${b})  B(${c}, ${d})`),`<b>A</b> = (${sg(a)}, ${sg(b)}) and <b>B</b> = (${sg(c)}, ${sg(d)}). Find the <b>top</b> number of <b>AB</b>.`,c-a,[`${sg(c)} − (${sg(a)}) = ${sg(c-a)}`],sg(c-a),['vc-coord']);},
 ()=>{const a=R(-4,4),b=R(-4,4),c=R(-4,4),d=R(-4,4);return O(ex(`A(${a}, ${b})  B(${c}, ${d})`),`<b>A</b> = (${sg(a)}, ${sg(b)}) and <b>B</b> = (${sg(c)}, ${sg(d)}). Find the <b>bottom</b> number of <b>AB</b>.`,d-b,[`${sg(d)} − (${sg(b)}) = ${sg(d-b)}`],sg(d-b),['vc-coord']);},
 ()=>{const a=R(0,5),b=R(0,5),x=nz(-4,5),y=nz(-4,5);return O(ex(`A(${a}, ${b})  AB = ${cv(x,y)}`),`<b>A</b> = (${a}, ${b}) and <b>AB</b> = ${cv(x,y)}. Find the <b>x-coordinate</b> of <b>B</b>.`,a+x,[`B = A + AB`,`${a} + (${sg(x)}) = ${a+x}`],sg(a+x),['vc-coord']);},
 ()=>{const c=R(0,5),d=R(0,5),x=nz(-4,5),y=nz(-4,5);return O(ex(`B(${c}, ${d})  AB = ${cv(x,y)}`),`<b>B</b> = (${c}, ${d}) and <b>AB</b> = ${cv(x,y)}. Find the <b>y-coordinate</b> of <b>A</b>.`,d-y,[`A = B − AB`,`${d} − (${sg(y)}) = ${d-y}`],sg(d-y),['vc-coord']);},
 ()=>{const t=pick(TRI.slice(0,5)),a=R(-3,3),b=R(-3,3);return O(ex(`A(${a}, ${b})  B(${a+t[0]}, ${b+t[1]})`),`<b>A</b> = (${sg(a)}, ${sg(b)}) and <b>B</b> = (${sg(a+t[0])}, ${sg(b+t[1])}). How <b>long</b> is the line <b>AB</b>?`,t[2],[`AB = ${cv(t[0],t[1])}`,`√(${t[0]}² + ${t[1]}²) = ${t[2]}`],`${t[2]}`,['vc-coord','vc-mag']);}
]);

/* AD: add and subtract */
const two=()=>({p:R(-5,7),q:R(-5,7),r:R(-5,7),s:R(-5,7)});
defV('AD',[
 ()=>{const p=R(1,7),q=R(1,7),r=R(1,7),s=R(1,7);return O(ex(`a = ${cv(p,q)}   b = ${cv(r,s)}`),`<b>a</b> = ${cv(p,q)} and <b>b</b> = ${cv(r,s)}. Find the <b>top</b> number of <b>a + b</b>.`,p+r,[`Add the top numbers: ${p} + ${r}`],`${p+r}`,['vc-add']);},
 ()=>{const p=R(1,7),q=R(1,7),r=R(1,7),s=R(1,7);return O(ex(`a = ${cv(p,q)}   b = ${cv(r,s)}`),`<b>a</b> = ${cv(p,q)} and <b>b</b> = ${cv(r,s)}. Find the <b>bottom</b> number of <b>a + b</b>.`,q+s,[`Add the bottom numbers: ${q} + ${s}`],`${q+s}`,['vc-add']);},
 ()=>{const p=R(4,9),q=R(4,9),r=R(1,4),s=R(1,4);return O(ex(`a = ${cv(p,q)}   b = ${cv(r,s)}`),`<b>a</b> = ${cv(p,q)} and <b>b</b> = ${cv(r,s)}. Find the <b>top</b> number of <b>a − b</b>.`,p-r,[`${p} − ${r}`],`${p-r}`,['vc-add']);},
 ()=>{const p=R(4,9),q=R(4,9),r=R(1,4),s=R(1,4);return O(ex(`a = ${cv(p,q)}   b = ${cv(r,s)}`),`<b>a</b> = ${cv(p,q)} and <b>b</b> = ${cv(r,s)}. Find the <b>bottom</b> number of <b>a − b</b>.`,q-s,[`${q} − ${s}`],`${q-s}`,['vc-add']);},
 ()=>{const p=R(1,4),q=R(1,4),r=R(4,9),s=R(4,9);return O(ex(`a = ${cv(p,q)}   b = ${cv(r,s)}`),`<b>a</b> = ${cv(p,q)} and <b>b</b> = ${cv(r,s)}. Find the <b>top</b> number of <b>a − b</b>.`,p-r,[`${p} − ${r} = ${sg(p-r)}`],sg(p-r),['vc-add']);},
 ()=>{const {p,q,r,s}=two();return O(ex(`a = ${cv(p,q)}   b = ${cv(r,s)}`),`<b>a</b> = ${cv(p,q)} and <b>b</b> = ${cv(r,s)}. Find the <b>top</b> number of <b>a + b</b>.`,p+r,[`${sg(p)} + (${sg(r)}) = ${sg(p+r)}`],sg(p+r),['vc-add']);},
 ()=>{const {p,q,r,s}=two();return O(ex(`a = ${cv(p,q)}   b = ${cv(r,s)}`),`<b>a</b> = ${cv(p,q)} and <b>b</b> = ${cv(r,s)}. Find the <b>bottom</b> number of <b>a − b</b>.`,q-s,[`${sg(q)} − (${sg(s)}) = ${sg(q-s)}`],sg(q-s),['vc-add']);},
 ()=>{const {p,q,r,s}=two();return O(ex(`a = ${cv(p,q)}   b = ${cv(r,s)}`),`<b>a</b> = ${cv(p,q)} and <b>b</b> = ${cv(r,s)}. Find <b>b − a</b>: the <b>top</b> number.`,r-p,[`${sg(r)} − (${sg(p)}) = ${sg(r-p)}`],sg(r-p),['vc-add']);},
 ()=>{const p=R(1,5),q=R(1,5),r=R(1,5),s=R(1,5),t=R(1,5),u=R(1,5);return O(ex(`a = ${cv(p,q)}  b = ${cv(r,s)}  c = ${cv(t,u)}`),`<b>a</b> = ${cv(p,q)}, <b>b</b> = ${cv(r,s)} and <b>c</b> = ${cv(t,u)}. Find the <b>top</b> number of <b>a + b + c</b>.`,p+r+t,[`${p} + ${r} + ${t}`],`${p+r+t}`,['vc-add']);},
 ()=>{const p=R(5,9),q=R(5,9),r=R(1,3),s=R(1,3),t=R(1,3),u=R(1,3);return O(ex(`a = ${cv(p,q)}  b = ${cv(r,s)}  c = ${cv(t,u)}`),`<b>a</b> = ${cv(p,q)}, <b>b</b> = ${cv(r,s)} and <b>c</b> = ${cv(t,u)}. Find the <b>bottom</b> number of <b>a − b − c</b>.`,q-s-u,[`${q} − ${s} − ${u}`],`${q-s-u}`,['vc-add']);},
 ()=>{const p=R(1,4),q=R(1,4),r=R(1,4),s=R(1,4);const pp=pl([p,p+r],[q,q+s]);pp.arrow(0,0,p,q,FGc.a).arrow(p,q,p+r,q+s,FGc.g).arrow(0,0,p+r,q+s,FGc.r);lab(pp,p/2-.3,q/2+.5,'a',FGc.a);lab(pp,p+r/2+.4,q+s/2-.4,'b',FGc.g);return O(pp.svg(),`<b>a</b> = ${cv(p,q)} and <b>b</b> = ${cv(r,s)} are drawn nose to tail. Find the <b>top</b> number of the <b>resultant a + b</b>.`,p+r,[`a + b = ${cv(p+r,q+s)}`],`${p+r}`,['vc-add']);},
 ()=>{const p=R(1,5),q=R(1,5),r=R(1,5),s=R(1,5);return O(ex(`a + b = ${cv(p+r,q+s)}   a = ${cv(p,q)}`),`<b>a + b</b> = ${cv(p+r,q+s)} and <b>a</b> = ${cv(p,q)}. Find the <b>top</b> number of <b>b</b>.`,r,[`b = (a + b) − a`,`${p+r} − ${p}`],`${r}`,['vc-add']);}
]);

/* SC: scalar multiples */
defV('SC',[
 ()=>{const p=nz(-5,6),q=nz(-5,6),k=R(2,4);return O(ex(`a = ${cv(p,q)}`),`<b>a</b> = ${cv(p,q)}. Find the <b>top</b> number of <b>${k}a</b>.`,k*p,[`${k} × ${sg(p)}`],sg(k*p),['vc-scalar']);},
 ()=>{const p=nz(-5,6),q=nz(-5,6),k=R(2,4);return O(ex(`a = ${cv(p,q)}`),`<b>a</b> = ${cv(p,q)}. Find the <b>bottom</b> number of <b>${k}a</b>.`,k*q,[`${k} × ${sg(q)}`],sg(k*q),['vc-scalar']);},
 ()=>{const p=nz(-5,6),q=nz(-5,6);return O(ex(`a = ${cv(p,q)}`),`<b>a</b> = ${cv(p,q)}. Find the <b>top</b> number of <b>−a</b>.`,-p,[`Change the sign: −${sg(p)}`],sg(-p),['vc-scalar']);},
 ()=>{const p=R(-3,3)*2,q=R(-3,3)*2;if(!p)return null;return O(ex(`a = ${cv(p,q)}`),`<b>a</b> = ${cv(p,q)}. Find the <b>top</b> number of <b>½a</b>.`,p/2,[`Half of ${sg(p)}`],sg(p/2),['vc-scalar']);},
 ()=>{const p=R(1,5),q=R(1,5),r=R(1,5),s=R(1,5);return O(ex(`a = ${cv(p,q)}   b = ${cv(r,s)}`),`<b>a</b> = ${cv(p,q)} and <b>b</b> = ${cv(r,s)}. Find the <b>top</b> number of <b>2a + b</b>.`,2*p+r,[`2 × ${p} + ${r}`],`${2*p+r}`,['vc-scalar','vc-add']);},
 ()=>{const p=R(1,5),q=R(1,5),r=R(1,5),s=R(1,5);return O(ex(`a = ${cv(p,q)}   b = ${cv(r,s)}`),`<b>a</b> = ${cv(p,q)} and <b>b</b> = ${cv(r,s)}. Find the <b>bottom</b> number of <b>3a − 2b</b>.`,3*q-2*s,[`3 × ${q} − 2 × ${s}`],sg(3*q-2*s),['vc-scalar','vc-add']);},
 ()=>{const {p,q,r,s}=two();return O(ex(`a = ${cv(p,q)}   b = ${cv(r,s)}`),`<b>a</b> = ${cv(p,q)} and <b>b</b> = ${cv(r,s)}. Find the <b>top</b> number of <b>2a − b</b>.`,2*p-r,[`2 × ${sg(p)} − (${sg(r)})`],sg(2*p-r),['vc-scalar','vc-add']);},
 ()=>{const {p,q,r,s}=two();return O(ex(`a = ${cv(p,q)}   b = ${cv(r,s)}`),`<b>a</b> = ${cv(p,q)} and <b>b</b> = ${cv(r,s)}. Find the <b>bottom</b> number of <b>4a − 3b</b>.`,4*q-3*s,[`4 × ${sg(q)} − 3 × (${sg(s)})`],sg(4*q-3*s),['vc-scalar','vc-add']);},
 ()=>{const p=R(1,5),q=R(1,5),k=R(2,5);return O(ex(`a = ${cv(p,q)}`),`<b>a</b> = ${cv(p,q)}. Find the <b>bottom</b> number of <b>−${k}a</b>.`,-k*q,[`−${k} × ${q}`],sg(-k*q),['vc-scalar']);},
 ()=>{const p=R(1,5)*2,q=R(1,5)*2,r=R(1,5)*2,s=R(1,5)*2;return O(ex(`a = ${cv(p,q)}   b = ${cv(r,s)}`),`<b>a</b> = ${cv(p,q)} and <b>b</b> = ${cv(r,s)}. Find the <b>top</b> number of <b>½(a + b)</b>.`,(p+r)/2,[`a + b = ${cv(p+r,q+s)}`,`Half the top number: ${(p+r)/2}`],`${(p+r)/2}`,['vc-scalar','vc-add']);}
]);

/* MG: magnitude */
defV('MG',[
 ()=>{const t=pick(TRI.slice(0,2));return O(ex(`|${cv(t[0],t[1])}|`),`Find the <b>length</b> (magnitude) of the vector ${cv(t[0],t[1])}.`,t[2],[`√(${t[0]}² + ${t[1]}²) = √${t[2]*t[2]}`],`${t[2]}`,['vc-mag']);},
 ()=>{const t=pick(TRI.slice(1,5)),sw=R(0,1);return O(ex(`|${cv(t[sw],t[1-sw])}|`),`Find the <b>length</b> (magnitude) of the vector ${cv(t[sw],t[1-sw])}.`,t[2],[`√(${t[sw]}² + ${t[1-sw]}²) = √${t[2]*t[2]}`],`${t[2]}`,['vc-mag']);},
 ()=>{const [x,y,m]=trip();return O(ex(`|${cv(x,y)}|`),`Find the <b>length</b> (magnitude) of the vector ${cv(x,y)}.`,m,[`Squares make positive: ${x*x} + ${y*y} = ${m*m}`],`${m}`,['vc-mag']);},
 ()=>{const x=R(2,9),y=R(2,9);return O(ex(`|${cv(x,y)}|²`),`Find the <b>length squared</b> of the vector ${cv(x,y)}: |v|² = ?`,x*x+y*y,[`${x}² + ${y}²`],`${x*x+y*y}`,['vc-mag']);},
 ()=>{const [x,y,m]=trip();const a=R(1,4),b=R(1,4);return O(ex(`a = ${cv(a,b)}   b = ${cv(x-a,y-b)}`),`<b>a</b> = ${cv(a,b)} and <b>b</b> = ${cv(x-a,y-b)}. Find the <b>length</b> of <b>a + b</b>.`,m,[`a + b = ${cv(x,y)}`,`√(${x*x} + ${y*y}) = ${m}`],`${m}`,['vc-mag','vc-add']);},
 ()=>{const t=pick(TRI.slice(0,3)),k=R(2,3);return O(ex(`a = ${cv(t[0],t[1])}`),`<b>a</b> = ${cv(t[0],t[1])}. Find the <b>length</b> of <b>${k}a</b>.`,k*t[2],[`|a| = ${t[2]}`,`${k} × ${t[2]}`],`${k*t[2]}`,['vc-mag','vc-scalar']);},
 ()=>{const t=pick(TRI.slice(0,2)),y0=R(-2,2),x0=R(-2,2);return O(ex(`A(${x0}, ${y0})  B(${x0+t[0]}, ${y0+t[1]})`),`<b>A</b> = (${sg(x0)}, ${sg(y0)}) and <b>B</b> = (${sg(x0+t[0])}, ${sg(y0+t[1])}). Find the <b>length of AB</b>.`,t[2],[`AB = ${cv(t[0],t[1])}`,`√(${t[0]*t[0]} + ${t[1]*t[1]})`],`${t[2]}`,['vc-mag','vc-coord']);},
 ()=>{const t=pick(TRI.slice(0,3)),sg1=pick([-1,1]);return O(ex(`|${cv(t[0],sg1*t[1])}|`),`Find the <b>length</b> of ${cv(t[0],sg1*t[1])}.`,t[2],['A negative squared is positive'],`${t[2]}`,['vc-mag']);},
 ()=>{const t=pick(TRI.slice(0,3)),x=t[0];return O(ex(`|${cv('x',t[1])}| = ${t[2]}`),`The vector ${cv('x',t[1])} has length <b>${t[2]}</b> and <b>x</b> is positive. Find <b>x</b>.`,x,[`x² + ${t[1]}² = ${t[2]}²`,`x² = ${t[2]*t[2]-t[1]*t[1]}`],`${x}`,['vc-mag','vc-eq']);},
 ()=>{const p=R(1,4),q=R(1,4),m=pick(TRI.slice(0,3));return O(ex(`|${cv(m[0],m[1])}|`),`A boat sails ${m[0]} km east and ${m[1]} km north. How far is it from where it started? (km)`,m[2],[`√(${m[0]}² + ${m[1]}²)`],`${m[2]}`,['vc-mag','vc-word']);},
 ()=>{const [x,y,m]=trip();const a=R(1,3);return O(ex(`a = ${cv(x+a,y+a)}   b = ${cv(a,a)}`),`<b>a</b> = ${cv(x+a,y+a)} and <b>b</b> = ${cv(a,a)}. Find the <b>length</b> of <b>a − b</b>.`,m,[`a − b = ${cv(x,y)}`,`√(${x*x} + ${y*y}) = ${m}`],`${m}`,['vc-mag','vc-add']);},
 ()=>{const t=pick(TRI.slice(0,2)),s=R(0,1),x=t[s],y=t[1-s];const p=pl([x],[y]);p.arrow(0,0,x,y,FGc.a).pt(x,y,'',FGc.r);lab(p,x,y,'P',FGc.k,.4,.45);return O(p.svg(),`The vector <b>OP</b> goes to P = (${x}, ${y}). How <b>long</b> is OP?`,t[2],[`√(${x}² + ${y}²)`],`${t[2]}`,['vc-mag','vc-read']);}
]);

/* PA: parallel vectors */
defV('PA',[
 ()=>{const p=R(1,4),q=R(1,4),m=R(2,4);return O(ex(`${cv(p,q)} ∥ ${cv('k',m*q)}`),`${cv(p,q)} is parallel to ${cv('k',m*q)}. Find <b>k</b>.`,m*p,[`Scale factor: ${m*q} ÷ ${q} = ${m}`,`k = ${m} × ${p}`],`${m*p}`,['vc-par']);},
 ()=>{const p=R(1,4),q=R(1,4),m=R(2,4);return O(ex(`${cv(p,q)} ∥ ${cv(m*p,'k')}`),`${cv(p,q)} is parallel to ${cv(m*p,'k')}. Find <b>k</b>.`,m*q,[`Scale factor: ${m*p} ÷ ${p} = ${m}`,`k = ${m} × ${q}`],`${m*q}`,['vc-par']);},
 ()=>{const p=R(1,4),q=R(1,4),m=R(2,3);return O(ex(`${cv(p,q)} ∥ ${cv(-m*p,'k')}`),`${cv(p,q)} is parallel to ${cv(-m*p,'k')}. Find <b>k</b>.`,-m*q,[`Scale factor: −${m}`,`k = −${m} × ${q}`],sg(-m*q),['vc-par']);},
 ()=>{const p=R(1,4),q=R(1,4),m=R(2,5);return O(ex(`b = ${cv(m*p,m*q)}   a = ${cv(p,q)}`),`<b>b</b> = ${cv(m*p,m*q)} and <b>a</b> = ${cv(p,q)}. Write b = λa. Find <b>λ</b>.`,m,[`${m*p} ÷ ${p} = ${m}`],`${m}`,['vc-par']);},
 ()=>{const p=R(1,4),q=R(1,4),m=R(2,4);return O(ex(`b = ${cv(m*p,m*q)}   a = ${cv(p,q)}`),`<b>b</b> = ${cv(m*p,m*q)} is parallel to <b>a</b> = ${cv(p,q)}. How many <b>times longer</b> is b than a?`,m,[`b = ${m}a`],`${m}`,['vc-par','vc-mag']);},
 ()=>{const p=R(1,4),q=R(1,4),m=R(2,3);return O(ex(`${cv(p,q)}  and  ${cv(m*p,m*q)}`),`Are ${cv(p,q)} and ${cv(m*p,m*q)} parallel? Type 1 for yes, 0 for no.`,1,[`${cv(m*p,m*q)} = ${m} × ${cv(p,q)}`],'yes (1)',['vc-par']);},
 ()=>{const p=R(2,4),q=R(2,4),m=R(2,3);return O(ex(`${cv(p,q)}  and  ${cv(m*p+1,m*q)}`),`Are ${cv(p,q)} and ${cv(m*p+1,m*q)} parallel? Type 1 for yes, 0 for no.`,0,[`The scale factors are different for the top and the bottom`],'no (0)',['vc-par']);},
 ()=>{const p=R(1,4),q=R(2,4),m=R(2,3);return O(ex(`a = ${cv(p,q)}`),`Which scalar λ makes <b>λa</b> = ${cv(-m*p,-m*q)}? (a = ${cv(p,q)})`,-m,[`${sg(-m*p)} ÷ ${p}`],sg(-m),['vc-par','vc-scalar']);}
]);

/* MP: midpoints and dividing lines */
defV('MP',[
 ()=>{const a=R(0,4)*2,b=R(0,4),c=R(5,9)*2,d=R(5,9);return O(ex(`A(${a}, ${b})  B(${c}, ${d})`),`<b>A</b> = (${a}, ${b}) and <b>B</b> = (${c}, ${d}). Find the <b>x-coordinate</b> of the midpoint of AB.`,(a+c)/2,[`(${a} + ${c}) ÷ 2`],`${(a+c)/2}`,['vc-mid']);},
 ()=>{const a=R(0,4),b=R(0,4)*2,c=R(5,9),d=R(5,9)*2;return O(ex(`A(${a}, ${b})  B(${c}, ${d})`),`<b>A</b> = (${a}, ${b}) and <b>B</b> = (${c}, ${d}). Find the <b>y-coordinate</b> of the midpoint of AB.`,(b+d)/2,[`(${b} + ${d}) ÷ 2`],`${(b+d)/2}`,['vc-mid']);},
 ()=>{const a=R(0,3)*2,b=R(0,3)*2,c=R(4,7)*2,d=R(4,7)*2,p=pl([a,c],[b,d]);p.seg(a,b,c,d,FGc.a).pt(a,b,'',FGc.r).pt(c,d,'',FGc.r);lab(p,a,b,'A',FGc.k,-.4,.45);lab(p,c,d,'B',FGc.k,.4,.45);return O(p.svg(),`A = (${a}, ${b}) and B = (${c}, ${d}). M is the midpoint of AB. Find the <b>x-coordinate</b> of M.`,(a+c)/2,[`(${a} + ${c}) ÷ 2`],`${(a+c)/2}`,['vc-mid']);},
 ()=>{const a=R(0,3)*2,b=R(0,3)*2,c=R(4,7)*2,d=R(4,7)*2,p=pl([a,c],[b,d]);p.seg(a,b,c,d,FGc.a).pt(a,b,'',FGc.r).pt(c,d,'',FGc.r);lab(p,a,b,'A',FGc.k,-.4,.45);lab(p,c,d,'B',FGc.k,.4,.45);return O(p.svg(),`A = (${a}, ${b}) and B = (${c}, ${d}). M is the midpoint of AB. Find the <b>y-coordinate</b> of M.`,(b+d)/2,[`(${b} + ${d}) ÷ 2`],`${(b+d)/2}`,['vc-mid']);},
 ()=>{const a=R(0,5),m=R(a+1,9);return O(ex(`A(${a}, 2)  M(${m}, 5)`),`<b>M</b> = (${m}, 5) is the midpoint of AB and <b>A</b> = (${a}, 2). Find the <b>x-coordinate</b> of B.`,2*m-a,[`B = 2M − A`,`2 × ${m} − ${a}`],`${2*m-a}`,['vc-mid']);},
 ()=>{const b=R(0,5),m=R(b+1,9);return O(ex(`A(1, ${b})  M(4, ${m})`),`<b>M</b> = (4, ${m}) is the midpoint of AB and <b>A</b> = (1, ${b}). Find the <b>y-coordinate</b> of B.`,2*m-b,[`B = 2M − A`,`2 × ${m} − ${b}`],`${2*m-b}`,['vc-mid']);},
 ()=>{const a=R(0,4),b=R(0,4),dx=R(1,5)*4,dy=R(1,5)*4;return O(ex(`A(${a}, ${b})  AB = ${cv(dx,dy)}`),`<b>A</b> = (${a}, ${b}) and <b>AB</b> = ${cv(dx,dy)}. P is on AB with <b>AP : PB = 1 : 3</b>. Find the <b>x-coordinate</b> of P.`,a+dx/4,[`AP = ¼ of AB = ${cv(dx/4,dy/4)}`,`${a} + ${dx/4}`],`${a+dx/4}`,['vc-mid']);},
 ()=>{const a=R(0,4),b=R(0,4),dx=R(1,4)*3,dy=R(1,4)*3;return O(ex(`A(${a}, ${b})  AB = ${cv(dx,dy)}`),`<b>A</b> = (${a}, ${b}) and <b>AB</b> = ${cv(dx,dy)}. P is on AB with <b>AP : PB = 2 : 1</b>. Find the <b>y-coordinate</b> of P.`,b+2*dy/3,[`AP = ⅔ of AB = ${cv(2*dx/3,2*dy/3)}`,`${b} + ${2*dy/3}`],`${b+2*dy/3}`,['vc-mid']);}
]);

/* TR: translations */
defV('TR',[
 ()=>{const a=R(-3,5),b=R(-3,5),x=nz(-4,5),y=nz(-4,5);return O(ex(`P(${a}, ${b})   ${cv(x,y)}`),`<b>P</b> = (${sg(a)}, ${sg(b)}) is translated by ${cv(x,y)}. Find the new <b>x-coordinate</b>.`,a+x,[`${sg(a)} + (${sg(x)})`],sg(a+x),['vc-trans']);},
 ()=>{const a=R(-3,5),b=R(-3,5),x=nz(-4,5),y=nz(-4,5);return O(ex(`P(${a}, ${b})   ${cv(x,y)}`),`<b>P</b> = (${sg(a)}, ${sg(b)}) is translated by ${cv(x,y)}. Find the new <b>y-coordinate</b>.`,b+y,[`${sg(b)} + (${sg(y)})`],sg(b+y),['vc-trans']);},
 ()=>{const a=R(-3,5),b=R(-3,5),x=nz(-5,5),y=nz(-5,5);return O(ex(`P(${a}, ${b})  Q(${a+x}, ${b+y})`),`A translation takes <b>P</b> = (${sg(a)}, ${sg(b)}) to <b>Q</b> = (${sg(a+x)}, ${sg(b+y)}). Find the <b>top</b> number of the translation vector.`,x,[`${sg(a+x)} − (${sg(a)})`],sg(x),['vc-trans','vc-coord']);},
 ()=>{const a=R(-3,5),b=R(-3,5),x=nz(-5,5),y=nz(-5,5);return O(ex(`P(${a}, ${b})  Q(${a+x}, ${b+y})`),`A translation takes <b>P</b> = (${sg(a)}, ${sg(b)}) to <b>Q</b> = (${sg(a+x)}, ${sg(b+y)}). Find the <b>bottom</b> number of the translation vector.`,y,[`${sg(b+y)} − (${sg(b)})`],sg(y),['vc-trans','vc-coord']);},
 ()=>{const x=R(1,4),y=R(1,4);const p=FG.plane({x0:-1,x1:9,y0:-1,y1:7});const T0=[[1,1],[3,1],[1,3]];p.poly(T0).poly(T0.map(([a,b])=>[a+x,b+y]));lab(p,2,2,'A',FGc.k);lab(p,2+x,2+y,'B',FGc.k);return O(p.svg(),`Shape <b>A</b> is translated to shape <b>B</b>. Find the <b>top</b> number of the translation vector.`,x,[`Every point moves right by ${x}`],`${x}`,['vc-trans','vc-read']);},
 ()=>{const x=R(1,4),y=R(1,4);const p=FG.plane({x0:-1,x1:9,y0:-1,y1:7});const T0=[[1,1],[3,1],[1,3]];p.poly(T0).poly(T0.map(([a,b])=>[a+x,b+y]));lab(p,2,2,'A',FGc.k);lab(p,2+x,2+y,'B',FGc.k);return O(p.svg(),`Shape <b>A</b> is translated to shape <b>B</b>. Find the <b>bottom</b> number of the translation vector.`,y,[`Every point moves up by ${y}`],`${y}`,['vc-trans','vc-read']);}
]);

/* GM: vector geometry (OA = a, OB = b) */
const tri=(opts)=>{const f=FG.free(300,190),O0=[40,30],A=[250,30],B=[130,160];f.arrow(O0[0],O0[1],A[0],A[1],FGc.a).arrow(O0[0],O0[1],B[0],B[1],FGc.g).seg(A[0],A[1],B[0],B[1],FGc.k);
 f.text(O0[0]-12,O0[1]-8,'O',FGc.k).text(A[0]+12,A[1]-8,'A',FGc.k).text(B[0],B[1]+16,'B',FGc.k).text(145,16,'a',FGc.a).text(70,105,'b',FGc.g);
 (opts||[]).forEach(o=>{f.pt(o[1],o[2],'',FGc.r).text(o[1]+(o[4]||14),o[2]+(o[5]||12),o[0],FGc.r);});return f.svg();};
const mid=(A,B)=>[(A[0]+B[0])/2,(A[1]+B[1])/2],OA=[250,30],OB=[130,160],OO=[40,30];
const pt2=(A,B,p,q)=>[A[0]+(B[0]-A[0])*p/(p+q),A[1]+(B[1]-A[1])*p/(p+q)];
const RAT=[[1,1],[1,3],[3,1],[1,4],[4,1],[2,3],[3,2],[1,9],[3,7],[7,3],[3,5],[1,7]];
const dv=(p,q)=>p+q;
defV('GM',[
 ()=>O(tri(),`<b>OA = a</b> and <b>OB = b</b>. Write <b>AB</b> in the form <b>pa + qb</b>. Find <b>p</b>.`,-1,[`AB = AO + OB = −a + b`],'−1',['vc-geo']),
 ()=>O(tri(),`<b>OA = a</b> and <b>OB = b</b>. Write <b>AB</b> in the form <b>pa + qb</b>. Find <b>q</b>.`,1,[`AB = AO + OB = −a + b`],'1',['vc-geo']),
 ()=>O(tri(),`<b>OA = a</b> and <b>OB = b</b>. Write <b>BA</b> in the form <b>pa + qb</b>. Find <b>p</b>.`,1,[`BA = BO + OA = −b + a`],'1',['vc-geo']),
 ()=>O(tri([['M',...mid(OA,OB),12,12]]),`<b>OA = a</b>, <b>OB = b</b> and <b>M</b> is the midpoint of AB. Write <b>OM</b> as <b>pa + qb</b>. Find <b>p</b>.`,0.5,[`OM = a + ½AB = a + ½(b − a)`,`= ½a + ½b`],'½ (0.5)',['vc-geo','vc-mid']),
 ()=>O(tri([['M',...mid(OA,OB),12,12]]),`<b>OA = a</b>, <b>OB = b</b> and <b>M</b> is the midpoint of AB. Write <b>AM</b> as <b>pa + qb</b>. Find <b>q</b>.`,0.5,[`AM = ½AB = ½(b − a)`],'½ (0.5)',['vc-geo','vc-mid']),
 ()=>O(tri([['M',...mid(OA,OB),12,12]]),`<b>OA = a</b>, <b>OB = b</b> and <b>M</b> is the midpoint of AB. Write <b>AM</b> as <b>pa + qb</b>. Find <b>p</b>.`,-0.5,[`AM = ½AB = ½(b − a) = −½a + ½b`],'−½ (−0.5)',['vc-geo','vc-mid']),
 ()=>{const [p,q]=pick(RAT),n=p+q,P=pt2(OA,OB,p,q);return O(tri([['P',...P,12,12]]),`<b>OA = a</b>, <b>OB = b</b> and <b>P</b> is on AB with <b>AP : PB = ${p} : ${q}</b>. Write <b>AP</b> as <b>ka + mb</b>. Find <b>m</b>.`,p/n,[`AP = ${p}/${n} of AB = ${p}/${n}(b − a)`],`${p}/${n} (${r6(p/n)})`,['vc-geo','vc-mid']);},
 ()=>{const [p,q]=pick(RAT),n=p+q,P=pt2(OA,OB,p,q);return O(tri([['P',...P,12,12]]),`<b>OA = a</b>, <b>OB = b</b> and <b>P</b> is on AB with <b>AP : PB = ${p} : ${q}</b>. Write <b>OP</b> as <b>ka + mb</b>. Find <b>k</b>.`,q/n,[`OP = a + ${p}/${n}(b − a)`,`= ${q}/${n} a + ${p}/${n} b`],`${q}/${n} (${r6(q/n)})`,['vc-geo','vc-mid']);},
 ()=>{const [p,q]=pick(RAT),n=p+q,P=pt2(OA,OB,p,q);return O(tri([['P',...P,12,12]]),`<b>OA = a</b>, <b>OB = b</b> and <b>P</b> is on AB with <b>AP : PB = ${p} : ${q}</b>. Write <b>OP</b> as <b>ka + mb</b>. Find <b>m</b>.`,p/n,[`OP = ${q}/${n} a + ${p}/${n} b`],`${p}/${n} (${r6(p/n)})`,['vc-geo','vc-mid']);},
 ()=>{const f=pick([[1,2],[1,4],[1,5],[3,4],[2,5]]);const [p,n]=f;const P=[OO[0]+(OA[0]-OO[0])*p/n,OO[1]+(OA[1]-OO[1])*p/n],Q=[OO[0]+(OB[0]-OO[0])*p/n,OO[1]+(OB[1]-OO[1])*p/n];return O(tri([['P',...P,0,-14],['Q',...Q,-14,0]]),`<b>OA = a</b>, <b>OB = b</b>. P is on OA with <b>OP = ${p}/${n} OA</b> and Q is on OB with <b>OQ = ${p}/${n} OB</b>. Write <b>PQ = k × AB</b>. Find <b>k</b>.`,p/n,[`PQ = OQ − OP = ${p}/${n}(b − a)`,`AB = b − a`],`${p}/${n} (${r6(p/n)})`,['vc-geo']);},
 ()=>{const f=pick([[1,2],[1,4],[3,4],[2,5],[3,5]]);const [p,n]=f;const P=[OO[0]+(OA[0]-OO[0])*p/n,OO[1]+(OA[1]-OO[1])*p/n];return O(tri([['P',...P,0,-14]]),`<b>OA = a</b>, <b>OB = b</b>. P is on OA with <b>OP = ${p}/${n} OA</b>. Write <b>PB</b> as <b>ka + mb</b>. Find <b>k</b>.`,-p/n,[`PB = PO + OB = −${p}/${n} a + b`],`−${p}/${n} (${r6(-p/n)})`,['vc-geo']);},
 ()=>{const [p,q]=pick([[1,1],[1,3],[3,1]]),n=p+q;const P=pt2(OA,OB,p,q);return O(tri([['P',...P,12,12]]),`<b>OA = a</b>, <b>OB = b</b> and <b>P</b> divides AB in the ratio <b>${p} : ${q}</b>. Find the <b>coefficient of b</b> in <b>OP</b>.`,p/n,[`OP = ${q}/${n}a + ${p}/${n}b`],`${r6(p/n)}`,['vc-geo','vc-mid']);},
 ()=>{const f=pick([[1,2],[1,4],[3,4]]);const [p,n]=f,P=[OO[0]+(OB[0]-OO[0])*p/n,OO[1]+(OB[1]-OO[1])*p/n];return O(tri([['N',...P,-14,0]]),`<b>OA = a</b>, <b>OB = b</b>. N is on OB with <b>ON = ${p}/${n} OB</b>. Write <b>AN</b> as <b>ka + mb</b>. Find <b>m</b>.`,p/n,[`AN = AO + ON = −a + ${p}/${n} b`],`${p}/${n} (${r6(p/n)})`,['vc-geo']);},
 ()=>O(tri([['M',...mid(OA,OB),12,12]]),`<b>OA = a</b>, <b>OB = b</b> and <b>M</b> is the midpoint of AB. M, O and the other points are joined. Write <b>MB</b> as <b>pa + qb</b>. Find <b>p</b>.`,-0.5,[`MB = ½AB = ½(b − a)`],'−½ (−0.5)',['vc-geo','vc-mid'])
]);

/* PG: parallelograms and shapes with numbers */
const pgram=(a,b,c,d)=>{const p=FG.plane({x0:-1,x1:a+c+1,y0:-1,y1:Math.max(b,d,b+d)+1});p.poly([[0,0],[a,b],[a+c,b+d],[c,d]]);lab(p,0,0,'O',FGc.k,-.4,-.4);lab(p,a,b,'A',FGc.k,.4,-.4);lab(p,a+c,b+d,'B',FGc.k,.4,.4);lab(p,c,d,'C',FGc.k,-.4,.4);return p.svg();};
defV('PG',[
 ()=>{const a=R(2,5),b=R(0,2),c=R(0,3),d=R(2,4);return O(pgram(a,b,c,d),`<b>OABC</b> is a parallelogram with <b>OA</b> = ${cv(a,b)} and <b>OC</b> = ${cv(c,d)}. Find the <b>top</b> number of <b>OB</b>.`,a+c,[`OB = OA + OC = ${cv(a+c,b+d)}`],`${a+c}`,['vc-shape']);},
 ()=>{const a=R(2,5),b=R(0,2),c=R(0,3),d=R(2,4);return O(pgram(a,b,c,d),`<b>OABC</b> is a parallelogram with <b>OA</b> = ${cv(a,b)} and <b>OC</b> = ${cv(c,d)}. Find the <b>bottom</b> number of <b>OB</b>.`,b+d,[`OB = OA + OC = ${cv(a+c,b+d)}`],`${b+d}`,['vc-shape']);},
 ()=>{const a=R(2,5),b=R(0,2),c=R(0,3),d=R(2,4);return O(pgram(a,b,c,d),`<b>OABC</b> is a parallelogram with <b>OA</b> = ${cv(a,b)} and <b>OC</b> = ${cv(c,d)}. Find the <b>top</b> number of <b>AC</b>.`,c-a,[`AC = AO + OC = −OA + OC`,`${c} − ${a}`],sg(c-a),['vc-shape']);},
 ()=>{const a=R(2,5),b=R(0,2),c=R(0,3),d=R(2,4);return O(pgram(a,b,c,d),`<b>OABC</b> is a parallelogram with <b>OA</b> = ${cv(a,b)} and <b>OC</b> = ${cv(c,d)}. Find the <b>bottom</b> number of <b>AC</b>.`,d-b,[`AC = OC − OA`,`${d} − ${b}`],sg(d-b),['vc-shape']);},
 ()=>{const a=R(2,5),b=R(0,2),c=R(0,3),d=R(2,4);return O(pgram(a,b,c,d),`<b>OABC</b> is a parallelogram with <b>OA</b> = ${cv(a,b)} and <b>OC</b> = ${cv(c,d)}. Find <b>CB</b>: its <b>top</b> number.`,a,[`CB is parallel and equal to OA`],`${a}`,['vc-shape']);},
 ()=>{const [x,y,m]=trip();return O(ex(`OA = ${cv(x,0)}   OC = ${cv(0,y)}`),`<b>OABC</b> is a rectangle with <b>OA</b> = ${cv(x,0)} and <b>OC</b> = ${cv(0,y)}. How long is the diagonal <b>OB</b>?`,m,[`OB = ${cv(x,y)}`,`√(${x*x} + ${y*y})`],`${m}`,['vc-shape','vc-mag']);},
 ()=>{const a=R(0,2),b=R(0,2),c=R(5,7),d=R(1,3),e=R(5,7),f=R(5,7);return O(ex(`A(${a}, ${b})  B(${c}, ${d})  C(${e}, ${f})`),`<b>ABCD</b> is a parallelogram with <b>A</b> = (${a}, ${b}), <b>B</b> = (${c}, ${d}) and <b>C</b> = (${e}, ${f}). Find the <b>x-coordinate</b> of D.`,a+e-c,[`D = A + C − B`,`${a} + ${e} − ${c}`],`${a+e-c}`,['vc-shape']);},
 ()=>{const a=R(0,2),b=R(0,2),c=R(5,7),d=R(1,3),e=R(5,7),f=R(5,7);return O(ex(`A(${a}, ${b})  B(${c}, ${d})  C(${e}, ${f})`),`<b>ABCD</b> is a parallelogram with <b>A</b> = (${a}, ${b}), <b>B</b> = (${c}, ${d}) and <b>C</b> = (${e}, ${f}). Find the <b>y-coordinate</b> of D.`,b+f-d,[`D = A + C − B`,`${b} + ${f} − ${d}`],`${b+f-d}`,['vc-shape']);}
]);

/* EQ: vector equations */
defV('EQ',[
 ()=>{const p=R(1,4),q=R(1,4),r=R(-3,3),s=R(-3,3),k=R(2,4);return O(ex(`k${cv(p,q)} + ${cv(r,s)} = ${cv(k*p+r,k*q+s)}`),`Solve: <b>k</b>${cv(p,q)} + ${cv(r,s)} = ${cv(k*p+r,k*q+s)}. Find <b>k</b>.`,k,[`Top numbers: ${p}k + ${sg(r)} = ${k*p+r}`],`${k}`,['vc-eq']);},
 ()=>{const p=R(1,4),q=R(1,4),r=R(1,4),s=R(1,4),k=R(2,4);return O(ex(`${cv(p,q)} + k${cv(r,s)} = ${cv(p+k*r,q+k*s)}`),`<b>${cv(p,q)} + k${cv(r,s)} = ${cv(p+k*r,q+k*s)}</b>. Find <b>k</b>.`,k,[`Bottom numbers: ${q} + ${s}k = ${q+k*s}`],`${k}`,['vc-eq']);},
 ()=>{const x=R(1,3),y=R(1,3);return O(ex(`x${cv(2,1)} + y${cv(1,3)} = ${cv(2*x+y,x+3*y)}`),`<b>x</b>${cv(2,1)} + <b>y</b>${cv(1,3)} = ${cv(2*x+y,x+3*y)}. Find <b>x</b>.`,x,[`2x + y = ${2*x+y}`,`x + 3y = ${x+3*y}`,`Solve the simultaneous equations`],`${x}`,['vc-eq']);},
 ()=>{const x=R(1,3),y=R(1,3);return O(ex(`x${cv(2,1)} + y${cv(1,3)} = ${cv(2*x+y,x+3*y)}`),`<b>x</b>${cv(2,1)} + <b>y</b>${cv(1,3)} = ${cv(2*x+y,x+3*y)}. Find <b>y</b>.`,y,[`2x + y = ${2*x+y}`,`x + 3y = ${x+3*y}`],`${y}`,['vc-eq']);},
 ()=>{const x=R(1,4),y=R(1,4);return O(ex(`${cv('2x + 1','3 − y')} = ${cv(2*x+1,3-y)}`),`${cv('2x + 1','3 − y')} = ${cv(2*x+1,3-y)}. Find <b>x</b>.`,x,[`2x + 1 = ${2*x+1}`],`${x}`,['vc-eq']);},
 ()=>{const x=R(1,4),y=R(-2,3);return O(ex(`${cv('x + 2','3y')} = ${cv(x+2,3*y)}`),`${cv('x + 2','3y')} = ${cv(x+2,3*y)}. Find <b>y</b>.`,y,[`3y = ${3*y}`],sg(y),['vc-eq']);},
 ()=>{const r=R(1,3),q=R(1,4),t=R(1,3),k=R(2,4);return O(ex(`a = ${cv(k*r,q)}   b = ${cv(-r,t)}`),`<b>a</b> = ${cv(k*r,q)} and <b>b</b> = ${cv(-r,t)}. <b>a + kb</b> is parallel to the y-axis (the top number is 0). Find <b>k</b>.`,k,[`Top: ${k*r} + k(${sg(-r)}) = 0`],`${k}`,['vc-eq','vc-par']);},
 ()=>{const p=R(2,5),k=R(2,4),s=R(1,3);return O(ex(`a = ${cv(p,k*s)}   b = ${cv(-p+0,-s)}`),`<b>a</b> = ${cv(p,k*s)} and <b>b</b> = ${cv(0,-s)}. <b>a + kb</b> is parallel to the x-axis (bottom number 0). Find <b>k</b>.`,k,[`Bottom: ${k*s} − ${s}k = 0`],`${k}`,['vc-eq','vc-par']);}
]);

/* CL: collinear */
defV('CL',[
 ()=>{const a=R(0,3),b=R(0,3),dx=R(1,3),dy=R(1,3),m=R(2,3);return O(ex(`A(${a}, ${b})  B(${a+dx}, ${b+dy})  C(${a+dx*(1+m)}, ${b+dy*(1+m)})`),`<b>A</b> = (${a}, ${b}), <b>B</b> = (${a+dx}, ${b+dy}), <b>C</b> = (${a+dx*(1+m)}, ${b+dy*(1+m)}). Are A, B and C on a straight line? Type 1 for yes, 0 for no.`,1,[`AB = ${cv(dx,dy)}`,`BC = ${cv(dx*m,dy*m)} = ${m} × AB`,`Parallel and sharing B, so a straight line`],'yes (1)',['vc-col']);},
 ()=>{const a=R(0,3),b=R(0,3),dx=R(1,3),dy=R(1,3),m=R(2,3);return O(ex(`A(${a}, ${b})  B(${a+dx}, ${b+dy})  C(${a+dx*(1+m)+1}, ${b+dy*(1+m)})`),`<b>A</b> = (${a}, ${b}), <b>B</b> = (${a+dx}, ${b+dy}), <b>C</b> = (${a+dx*(1+m)+1}, ${b+dy*(1+m)}). Are A, B and C on a straight line? Type 1 for yes, 0 for no.`,0,[`AB = ${cv(dx,dy)}`,`BC = ${cv(dx*m+1,dy*m)}, not a multiple of AB`],'no (0)',['vc-col']);},
 ()=>{const m=R(2,4),dx=R(1,3),dy=R(1,3);return O(ex(`A(1, 2)  B(${1+dx}, ${2+dy})  C(k, ${2+dy*(1+m)})`),`<b>A</b> = (1, 2), <b>B</b> = (${1+dx}, ${2+dy}) and <b>C</b> = (k, ${2+dy*(1+m)}) are on a straight line. Find <b>k</b>.`,1+dx*(1+m),[`BC = ${m} × AB`,`AB = ${cv(dx,dy)}, so k − ${1+dx} = ${m*dx}`],`${1+dx*(1+m)}`,['vc-col','vc-eq']);},
 ()=>{const m=R(2,5),p=R(1,3),q=R(1,3);return O(ex(`AB = ${cv(p,q)}   BC = ${cv(m*p,m*q)}`),`<b>AB</b> = ${cv(p,q)} and <b>BC</b> = ${cv(m*p,m*q)}. A, B and C are on a line. How many times <b>longer</b> is <b>BC</b> than <b>AB</b>?`,m,[`BC = ${m} × AB`],`${m}`,['vc-col','vc-par']);},
 ()=>{const m=R(2,4),p=R(1,3),q=R(1,3);return O(ex(`AB = ${cv(p,q)}   AC = ${cv((m+1)*p,(m+1)*q)}`),`<b>AB</b> = ${cv(p,q)} and <b>AC</b> = ${cv((m+1)*p,(m+1)*q)}. What is the ratio <b>AB : BC</b> written as 1 : n? Find <b>n</b>.`,m,[`AC = ${m+1} AB, so BC = ${m} AB`],`${m}`,['vc-col']);}
]);

/* WD: vectors in context */
defV('WD',[
 ()=>{const t=pick(TRI.slice(0,3));return O(ex(`${t[0]} km east<br>${t[1]} km north`),`A hiker walks <b>${t[0]} km east</b> then <b>${t[1]} km north</b>. How far is she from the start in a straight line? (km)`,t[2],[`√(${t[0]}² + ${t[1]}²)`],`${t[2]}`,['vc-word','vc-mag']);},
 ()=>{const t=pick(TRI.slice(0,3));return O(ex(`${t[0]} m left<br>${t[1]} m up`),`A drone flies <b>${t[0]} m west</b> and <b>${t[1]} m up</b>. What is its direct distance from where it started? (m)`,t[2],[`√(${t[0]}² + ${t[1]}²)`],`${t[2]}`,['vc-word','vc-mag']);},
 ()=>{const p=R(2,6),q=R(1,5),r=R(1,4),s=R(1,4);return O(ex(`boat ${cv(p,q)}   current ${cv(r,s)}`),`A boat moves ${cv(p,q)} km/h in still water. The current moves ${cv(r,s)} km/h. What is the <b>top</b> number of its resultant velocity?`,p+r,[`${p} + ${r}`],`${p+r}`,['vc-word','vc-add']);},
 ()=>{const p=R(2,6),q=R(1,5),r=R(1,4),s=R(1,4);return O(ex(`plane ${cv(p,q)}   wind ${cv(-r,s)}`),`A plane flies ${cv(p,q)} (km/h) and the wind blows ${cv(-r,s)} km/h. Find the <b>top</b> number of the plane’s resultant velocity.`,p-r,[`${p} + (${sg(-r)})`],sg(p-r),['vc-word','vc-add']);},
 ()=>{const t=pick(TRI.slice(0,3)),h=R(1,3);return O(ex(`speed ${cv(t[0],t[1])} km/h`),`A ship has velocity ${cv(t[0],t[1])} km/h. What is its <b>speed</b> (km/h)?`,t[2],[`Speed is the length of the velocity vector`],`${t[2]}`,['vc-word','vc-mag']);},
 ()=>{const t=pick(TRI.slice(0,3)),h=R(2,3);return O(ex(`${cv(t[0],t[1])} km/h for ${h} hours`),`A ship travels at velocity ${cv(t[0],t[1])} km/h for <b>${h} hours</b>. How far does it go? (km)`,h*t[2],[`Distance = speed × time`,`${t[2]} × ${h}`],`${h*t[2]}`,['vc-word','vc-mag','vc-scalar']);}
]);

const MIXES={W1:['RD','CD','AD','SC'],W2:['MG','PA','MP','TR','EQ'],W3:['GM','PG','CL','EQ','WD','MG']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});
const SK=[
 ['Reading vectors from a grid','RD',[2,2,3,3,4,2,3,3,3,3]],['Vectors from coordinates','CD',[2,2,3,3,3,3,4,4,4]],
 ['Adding and subtracting vectors','AD',[2,2,3,3,4,4,4,4,4,5,4,4]],['Multiplying by a number','SC',[2,2,2,3,4,5,5,5,3,4]],
 ['Magnitude (length)','MG',[3,3,4,4,5,5,4,4,5,4,5,4]],['Parallel vectors','PA',[3,3,4,3,4,3,4,4]],
 ['Midpoints and ratios','MP',[3,3,3,3,4,4,6,6]],['Translations','TR',[2,2,3,3,3,3]],
 ['Vector geometry','GM',[5,5,5,5,5,6,6,6,7,7,7,7,7,7]],['Vectors in shapes','PG',[4,4,4,4,4,4,5,5]],
 ['Vector equations','EQ',[5,5,6,6,4,4,7,7]],['Collinear points','CL',[4,4,6,6,6]],['Vectors in context','WD',[3,3,4,5,4,5]],
 ['Basics boss mix','W1',null,4],['Magnitude and midpoints boss mix','W2',null,6],['Vector geometry boss mix','W3',null,8]
];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k+': '+ds.length+' vs '+VN[k]);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__vc={QT,POOL,ENT,VN};

REG.push({id:'vectors',name:'Vector Voyage',emoji:'🧭',color:'#1971c2',cat:'Geometry',qmeta,
 desc:'GCSE vectors: read column vectors from a grid, add, subtract and scale them, find lengths, midpoints, translations, parallel and collinear vectors, and solve vector geometry in triangles and parallelograms. Every question is easy, medium or hard.',
 skills:['column vectors','adding and scaling','magnitude','parallel vectors','vector geometry'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'Read the question, tap the box and use the calculator pad to work it out, then press ✓. A column vector shows the top number (across) over the bottom number (up). Use the − key for negatives and the dot for decimals like 0.5. Wrong? Keep trying: after three tries you get a hint.',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 65L95 25M80 22L97 24L88 39"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Voyage complete!'});}});
})();
