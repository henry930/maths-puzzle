/* ---------- Figures: shared SVG helpers (coordinate planes, angle/circle/shape diagrams) ----------
   FG.plane({x0,x1,y0,y1,grid:true,W,H}) -> builder p with p.pt/seg/line/curve/poly/region/arrow/text/circle/arc/ang/ra and p.svg().
   Maths coordinates (y up). With grid:false and a pixel-sized box it is also a free diagram canvas. */
const FG=(()=>{
const C={a:'#1971c2',b:'#e8590c',g:'#2f9e44',r:'#e03131',k:'#343a40',p:'#7048e8',gr:'#adb5bd'};
const fm=n=>String(Math.round(n*100)/100).replace('-','−');
let uid=0;
const D=Math.PI/180;
function plane(o){
 const W=o.W||280,H=o.H||(o.grid===false?W*.8:W*.9),m=o.m!==undefined?o.m:(o.grid===false?0:26);
 const nx=o.x1-o.x0,ny=o.y1-o.y0,ua=Math.min((W-2*m)/nx,(H-2*m)/ny);
 const ns=o.grid!==false&&!o.sq&&(Math.max(nx/ny,ny/nx)>2.2);
 const ux=ns?(W-2*m)/nx:ua,uy=ns?(H-2*m)/ny:ua,u=ux;
 const ox=(W-nx*ux)/2,oy=(H-ny*uy)/2;
 const X=x=>+(ox+(x-o.x0)*ux).toFixed(1),Y=y=>+(H-oy-(y-o.y0)*uy).toFixed(1);
 const nice=n=>{for(const t of [1,2,5,10,20,50,100])if(n/t<=10)return t;return 100;};
 const stx=o.step||nice(nx),sty=o.step||nice(ny);
 const id='fg'+(++uid);
 let s='';
 const p={X,Y,u,
  pt(x,y,l,col,pos){col=col||C.r;s+=`<circle cx="${X(x)}" cy="${Y(y)}" r="4" fill="${col}"/>`;if(l){const d={ur:[7,-7],ul:[-7,-7],dr:[7,14],dl:[-7,14],r:[9,4],l:[-9,4],u:[0,-9],d:[0,16]}[pos||'ur'];s+=`<text x="${X(x)+d[0]}" y="${Y(y)+d[1]}" font-size="13" font-weight="800" fill="${col}" text-anchor="${d[0]<0?'end':d[0]>0?'start':'middle'}">${l}</text>`;}return p;},
  seg(a,b,c,d,col,dash,w){s+=`<line x1="${X(a)}" y1="${Y(b)}" x2="${X(c)}" y2="${Y(d)}" stroke="${col||C.a}" stroke-width="${w||2.5}"${dash?' stroke-dasharray="6 4"':''} stroke-linecap="round"/>`;return p;},
  line(mm,c,col,dash,w){const x0=o.x0-1,x1=o.x1+1;s+=`<line clip-path="url(#${id})" x1="${X(x0)}" y1="${Y(mm*x0+c)}" x2="${X(x1)}" y2="${Y(mm*x1+c)}" stroke="${col||C.a}" stroke-width="${w||2.5}"${dash?' stroke-dasharray="6 4"':''}/>`;return p;},
  vline(x,col,dash){s+=`<line x1="${X(x)}" y1="${Y(o.y0)}" x2="${X(x)}" y2="${Y(o.y1)}" stroke="${col||C.a}" stroke-width="2.5"${dash?' stroke-dasharray="6 4"':''}/>`;return p;},
  hline(y,col,dash){s+=`<line x1="${X(o.x0)}" y1="${Y(y)}" x2="${X(o.x1)}" y2="${Y(y)}" stroke="${col||C.a}" stroke-width="2.5"${dash?' stroke-dasharray="6 4"':''}/>`;return p;},
  curve(fn,col,w){let d='';const n=80;for(let i=0;i<=n;i++){const x=o.x0+(o.x1-o.x0)*i/n,y=fn(x);if(!isFinite(y))continue;d+=(d?'L':'M')+X(x)+' '+Y(y);}s+=`<path clip-path="url(#${id})" d="${d}" fill="none" stroke="${col||C.a}" stroke-width="${w||2.5}"/>`;return p;},
  poly(pts,fill,stroke,dash){s+=`<polygon points="${pts.map(q=>X(q[0])+','+Y(q[1])).join(' ')}" fill="${fill||'#e7f5ff'}" stroke="${stroke||C.a}" stroke-width="2.5" stroke-linejoin="round"${dash?' stroke-dasharray="6 4"':''}/>`;return p;},
  region(cons,fill){ /* each constraint [a,b,c] means a*x+b*y<=c */
    let P=[[o.x0,o.y0],[o.x1,o.y0],[o.x1,o.y1],[o.x0,o.y1]];
    cons.forEach(([a,b,c])=>{const Q=[];for(let i=0;i<P.length;i++){const A=P[i],B=P[(i+1)%P.length],fa=a*A[0]+b*A[1]-c,fb=a*B[0]+b*B[1]-c;if(fa<=0)Q.push(A);if((fa<0&&fb>0)||(fa>0&&fb<0)){const t=fa/(fa-fb);Q.push([A[0]+t*(B[0]-A[0]),A[1]+t*(B[1]-A[1])]);}}P=Q;});
    if(P.length>2)s+=`<polygon points="${P.map(q=>X(q[0])+','+Y(q[1])).join(' ')}" fill="${fill||'#74c0fc'}" fill-opacity=".45" stroke="none"/>`;return p;},
  arrow(a,b,c,d,col,w){const x1=X(a),y1=Y(b),x2=X(c),y2=Y(d),t=Math.atan2(y2-y1,x2-x1),L=11;col=col||C.a;s+=`<line x1="${x1}" y1="${y1}" x2="${x2-Math.cos(t)*6}" y2="${y2-Math.sin(t)*6}" stroke="${col}" stroke-width="${w||3}" stroke-linecap="round"/><polygon points="${x2},${y2} ${x2-L*Math.cos(t-.4)},${y2-L*Math.sin(t-.4)} ${x2-L*Math.cos(t+.4)},${y2-L*Math.sin(t+.4)}" fill="${col}"/>`;return p;},
  text(x,y,t,col,anchor,size){s+=`<text x="${X(x)}" y="${Y(y)+4}" font-size="${size||14}" font-weight="800" fill="${col||C.k}" text-anchor="${anchor||'middle'}">${t}</text>`;return p;},
  circle(cx,cy,r,col,fill,dash){s+=`<ellipse cx="${X(cx)}" cy="${Y(cy)}" rx="${r*ux}" ry="${r*uy}" fill="${fill||'none'}" stroke="${col||C.a}" stroke-width="2.5"${dash?' stroke-dasharray="6 4"':''}/>`;return p;},
  arc(cx,cy,r,a1,a2,col){ /* degrees anticlockwise from a1 to a2 */
    const x1=X(cx+r*Math.cos(a1*D)),y1=Y(cy+r*Math.sin(a1*D)),x2=X(cx+r*Math.cos(a2*D)),y2=Y(cy+r*Math.sin(a2*D));
    s+=`<path d="M${x1} ${y1}A${r*u} ${r*u} 0 ${((a2-a1)%360+360)%360>180?1:0} 0 ${x2} ${y2}" fill="none" stroke="${col||C.b}" stroke-width="2.5"/>`;return p;},
  ang(cx,cy,a1,a2,l,r,col){ /* angle mark with label */
    r=r||0.7;col=col||C.b;p.arc(cx,cy,r,a1,a2,col);
    if(l!==undefined&&l!==null){const m=(a1+(((a2-a1)%360+360)%360)/2)*D,rr=r*1.55+(String(l).length>2?.25:0);s+=`<text x="${X(cx+rr*Math.cos(m))}" y="${Y(cy+rr*Math.sin(m))+4}" font-size="12" font-weight="800" fill="${col}" text-anchor="middle">${l}</text>`;}return p;},
  angp(c,A,B,l,r,col){const a=Math.atan2(A[1]-c[1],A[0]-c[0])/D,b=Math.atan2(B[1]-c[1],B[0]-c[0])/D;const sw=((b-a)%360+360)%360;return sw<=180?p.ang(c[0],c[1],a,a+sw,l,r,col):p.ang(c[0],c[1],b,b+(360-sw),l,r,col);},
  ra(x,y,a,len,col){ /* right-angle square at (x,y), first arm direction a (deg), second a+90 */
    len=len||0.5;const A=[x+len*Math.cos(a*D),y+len*Math.sin(a*D)],B=[x+len*Math.cos(a*D)+len*Math.cos((a+90)*D),y+len*Math.sin(a*D)+len*Math.sin((a+90)*D)],Cc=[x+len*Math.cos((a+90)*D),y+len*Math.sin((a+90)*D)];
    s+=`<polyline points="${[A,B,Cc].map(q=>X(q[0])+','+Y(q[1])).join(' ')}" fill="none" stroke="${col||C.k}" stroke-width="2"/>`;return p;},
  tick(x1,y1,x2,y2,n,col){ /* equal-length marks on a segment */
    const mx=(x1+x2)/2,my=(y1+y2)/2,t=Math.atan2(Y(y2)-Y(y1),X(x2)-X(x1)),px=-Math.sin(t),py=Math.cos(t),cx=X(mx),cy=Y(my);
    for(let i=0;i<(n||1);i++){const k=(i-((n||1)-1)/2)*5;s+=`<line x1="${cx+Math.cos(t)*k-px*6}" y1="${cy+Math.sin(t)*k-py*6}" x2="${cx+Math.cos(t)*k+px*6}" y2="${cy+Math.sin(t)*k+py*6}" stroke="${col||C.k}" stroke-width="2"/>`;}return p;},
  arrows(x1,y1,x2,y2,n,col){ /* parallel-line marks */
    const mx=(x1+x2)/2,my=(y1+y2)/2,t=Math.atan2(Y(y2)-Y(y1),X(x2)-X(x1)),cx=X(mx),cy=Y(my);
    for(let i=0;i<(n||1);i++){const k=(i-((n||1)-1)/2)*8,qx=cx+Math.cos(t)*k,qy=cy+Math.sin(t)*k;s+=`<polyline points="${qx-Math.cos(t)*4-Math.sin(t)*4},${qy-Math.sin(t)*4+Math.cos(t)*4} ${qx+Math.cos(t)*3},${qy+Math.sin(t)*3} ${qx-Math.cos(t)*4+Math.sin(t)*4},${qy-Math.sin(t)*4-Math.cos(t)*4}" fill="none" stroke="${col||C.k}" stroke-width="2"/>`;}return p;},
  raw(str){s+=str;return p;},
  svg(cls){
   let g='';
   if(o.grid!==false){
    for(let x=Math.ceil(o.x0/stx)*stx;x<=o.x1+1e-9;x+=stx)g+=`<line x1="${X(x)}" y1="${Y(o.y0)}" x2="${X(x)}" y2="${Y(o.y1)}" stroke="#dee2e6" stroke-width="1"/>`;
    for(let y=Math.ceil(o.y0/sty)*sty;y<=o.y1+1e-9;y+=sty)g+=`<line x1="${X(o.x0)}" y1="${Y(y)}" x2="${X(o.x1)}" y2="${Y(y)}" stroke="#dee2e6" stroke-width="1"/>`;
    const ax=o.x0<=0&&o.x1>=0?0:o.x0,ay=o.y0<=0&&o.y1>=0?0:o.y0;
    g+=`<line x1="${X(o.x0)}" y1="${Y(ay)}" x2="${X(o.x1)}" y2="${Y(ay)}" stroke="#495057" stroke-width="2"/><line x1="${X(ax)}" y1="${Y(o.y0)}" x2="${X(ax)}" y2="${Y(o.y1)}" stroke="#495057" stroke-width="2"/>`;
    const tsx=o.tick||stx,tsy=o.tick||sty;
    for(let x=Math.ceil(o.x0/tsx)*tsx;x<=o.x1+1e-9;x+=tsx)if(Math.abs(x)>1e-9||ax!==0)g+=`<text x="${X(x)}" y="${Y(ay)+(o.y0<0&&ay===0?-5:13)}" font-size="10" fill="#495057" text-anchor="middle">${fm(x)}</text>`;
    for(let y=Math.ceil(o.y0/tsy)*tsy;y<=o.y1+1e-9;y+=tsy)if(Math.abs(y)>1e-9||ay!==0)g+=`<text x="${X(ax)-4}" y="${Y(y)+3}" font-size="10" fill="#495057" text-anchor="end">${fm(y)}</text>`;
    g+=`<text x="${X(o.x1)+3}" y="${Y(ay)+4}" font-size="12" font-style="italic" fill="#495057" text-anchor="start">${o.xl||'x'}</text><text x="${X(ax)+6}" y="${Y(o.y1)+10}" font-size="12" font-style="italic" fill="#495057">${o.yl||'y'}</text>`;
   }
   return `<svg class="ch-svg fg ${cls||''}" viewBox="0 0 ${W} ${H}"><defs><clipPath id="${id}"><rect x="${X(o.x0)}" y="${Y(o.y1)}" width="${(o.x1-o.x0)*ux}" height="${(o.y1-o.y0)*uy}"/></clipPath></defs>${g}${s}</svg>`;
  }};
 return p;
}
/* free-hand diagram in a W×H box (y up, no grid) */
const free=(W,H)=>plane({x0:0,x1:W,y0:0,y1:H,grid:false,W,H,m:0});
const pol=(cx,cy,r,a)=>[cx+r*Math.cos(a*D),cy+r*Math.sin(a*D)];
/* number line for inequalities: marks=[{v,open}] ; range [a,b]; shade 'l'|'r'|[lo,hi] */
function nline(a,b,o){o=o||{};const W=290,H=70,m=18,u=(W-2*m)/(b-a),X=v=>m+(v-a)*u;let s='';
 s+=`<line x1="${m-8}" y1="38" x2="${W-m+8}" y2="38" stroke="#495057" stroke-width="2.5"/><polygon points="${W-m+12},38 ${W-m+3},33 ${W-m+3},43" fill="#495057"/><polygon points="${m-12},38 ${m-3},33 ${m-3},43" fill="#495057"/>`;
 for(let v=Math.ceil(a);v<=b;v++)s+=`<line x1="${X(v)}" y1="33" x2="${X(v)}" y2="43" stroke="#495057" stroke-width="2"/><text x="${X(v)}" y="60" font-size="12" fill="#495057" text-anchor="middle">${fm(v)}</text>`;
 (o.shade||[]).forEach(r=>{const lo=r[0]===null?m-8:X(r[0]),hi=r[1]===null?W-m+8:X(r[1]);s+=`<line x1="${lo}" y1="28" x2="${hi}" y2="28" stroke="#e8590c" stroke-width="5" stroke-linecap="round"/>`;});
 (o.pts||[]).forEach(q=>{s+=`<circle cx="${X(q.v)}" cy="38" r="6" fill="${q.open?'#fff':'#e8590c'}" stroke="#e8590c" stroke-width="3"/>`;});
 return `<svg class="ch-svg fg" viewBox="0 0 ${W} ${H}">${s}</svg>`;}

const T=(p,x,y,t,col,anchor)=>p.text(x,y,t,col||C.k,anchor,13);
/* right triangle with optional squares on the sides: legs a (bottom), b (right), hypotenuse c */
function rtri(la,lb,lc,sq){const f=free(sq?300:330,sq?280:170);const A=sq?[95,100]:[25,25],B=[A[0]+(sq?100:170),A[1]],Cc=[B[0],A[1]+(sq?75:105)];
 if(sq){f.poly([A,B,[B[0],B[1]-100],[A[0],A[1]-100]].map(q=>q),'#fff3bf','#f59f00');f.poly([B,Cc,[Cc[0]+75,Cc[1]],[B[0]+75,B[1]]],'#d3f9d8','#2f9e44');const dx=Cc[0]-A[0],dy=Cc[1]-A[1];f.poly([A,Cc,[Cc[0]-dy,Cc[1]+dx],[A[0]-dy,A[1]+dx]],'#ffe3e3','#e03131');}
 f.poly([A,B,Cc],'#e7f5ff',C.a).ra(B[0],B[1],90,10);
 if(sq){T(f,(A[0]+B[0])/2,A[1]-50,sq[0],'#e67700');T(f,B[0]+37,B[1]+37,sq[1],'#2b8a3e');const mx=(A[0]+Cc[0])/2,my=(A[1]+Cc[1])/2,dx=Cc[0]-A[0],dy=Cc[1]-A[1];T(f,mx-dy/2,my+dx/2,sq[2],'#c92a2a');}
 else{T(f,(A[0]+B[0])/2,A[1]-12,la);T(f,B[0]+16,(B[1]+Cc[1])/2,lb,C.k,'start');T(f,(A[0]+Cc[0])/2-12,(A[1]+Cc[1])/2+12,lc,C.r,'end');}
 return f.svg();}
function rectD(wl,hl,dl){const f=free(270,150);f.poly([[30,25],[210,25],[210,120],[30,120]]).seg(30,25,210,120,C.r,true);T(f,120,12,wl);T(f,220,72,hl,C.k,'start');if(dl)T(f,100,84,dl,C.r,'end');return f.svg();}
function isos(bl,hl,sl,ang){const f=free(240,170);f.poly([[20,25],[220,25],[120,150]]).seg(120,25,120,150,C.r,true).ra(120,25,90,10);f.tick(20,25,120,150,1).tick(220,25,120,150,1);T(f,70,12,bl,C.k,'middle');if(hl)T(f,112,88,hl,C.r,'end');if(sl)T(f,52,100,sl,C.k,'end');return f.svg();}
/* cuboid in oblique view: l wide, w deep, h tall. diag: 'base' draws base diagonal, 'space' the space diagonal */
function cuboid(ll,wl,hl,diag,hid){const f=free(285,190);const x0=62,y0=25,L=130,H=85,dx=50,dy=38;
 f.poly([[x0,y0],[x0+L,y0],[x0+L,y0+H],[x0,y0+H]],'#e7f5ff');
 f.poly([[x0,y0+H],[x0+dx,y0+H+dy],[x0+L+dx,y0+H+dy],[x0+L,y0+H]],'#d0ebff');
 f.poly([[x0+L,y0],[x0+L+dx,y0+dy],[x0+L+dx,y0+H+dy],[x0+L,y0+H]],'#a5d8ff');
 if(diag==='base')f.seg(x0,y0,x0+L+dx,y0+dy,C.r,true);
 if(diag==='space')f.seg(x0,y0,x0+L+dx,y0+H+dy,C.r,true);
 if(diag==='face')f.seg(x0,y0,x0+L,y0+H,C.r,true);
 T(f,x0+L/2,y0-10,ll);T(f,x0+L+dx/2+12,y0+dy/2-12,wl,C.k,'start');T(f,x0-8,y0+H/2,hl,C.k,'end');
 return f.svg();}
/* circle diagrams. kind: centre|semi|cyc|tan|chord|twotan|alt|same|ext */
function circ(kind,L){L=L||{};const f=free(290,210),O=[125,105],r=78,P=a=>FG.pol(O[0],O[1],r,a);f.circle(O[0],O[1],r,C.a,'#f8f9fa');
 const lab=(q,t,dx,dy,col)=>T(f,q[0]+dx,q[1]+dy,t,col||C.k);const dot=(q,t,dx,dy)=>{f.pt(q[0],q[1],'',C.k);lab(q,t,dx,dy);};
 if(kind==='centre'){const A=P(210),B=P(330),Q=P(90);f.seg(O[0],O[1],A[0],A[1],C.b).seg(O[0],O[1],B[0],B[1],C.b).seg(Q[0],Q[1],A[0],A[1]).seg(Q[0],Q[1],B[0],B[1]);dot(A,'A',-12,-8);dot(B,'B',12,-8);dot(Q,'P',0,14);f.pt(O[0],O[1],'O',C.k,'d');f.angp(O,A,B,L.o,20,C.b);f.angp(Q,A,B,L.p,26,C.g);}
 else if(kind==='semi'){const A=P(180),B=P(0),Q=P(L.pa||65);f.seg(A[0],A[1],B[0],B[1]).seg(A[0],A[1],Q[0],Q[1]).seg(Q[0],Q[1],B[0],B[1]);dot(A,'A',-12,0);dot(B,'B',12,0);dot(Q,'P',0,14);f.pt(O[0],O[1],'O',C.k,'d');f.angp(Q,A,B,L.p,22,C.g);}
 else if(kind==='cyc'){const A=P(110),B=P(200),Cc=P(300),Dd=P(30);f.poly([A,B,Cc,Dd],'rgba(116,192,252,.25)',C.a);dot(A,'A',0,14);dot(B,'B',-12,0);dot(Cc,'C',0,-14);dot(Dd,'D',12,0);f.angp(B,A,Cc,L.b,20,C.b);f.angp(Dd,A,Cc,L.d,20,C.g);}
 else if(kind==='tan'||kind==='ext'){const A=P(250),Pp=[A[0]+(L.far||110),A[1]];f.seg(A[0]-70,A[1],Pp[0]+30,A[1],C.k).seg(O[0],O[1],A[0],A[1],C.b).seg(O[0],O[1],Pp[0],Pp[1],C.r,true);f.ra(A[0],A[1],0,10);f.pt(O[0],O[1],'O',C.k,'ul');dot(A,'A',0,-14);dot(Pp,'P',0,-14);if(L.r)lab([(O[0]+A[0])/2,(O[1]+A[1])/2],L.r,-14,0,C.b);if(L.t)lab([(A[0]+Pp[0])/2,A[1]],L.t,0,12);if(L.d)lab([(O[0]+Pp[0])/2,(O[1]+Pp[1])/2],L.d,14,10,C.r);if(L.o!==undefined)f.angp(O,A,Pp,L.o,24,C.b);if(L.p!==undefined)f.angp(Pp,A,O,L.p,24,C.g);}
 else if(kind==='chord'){const y=O[1]-(L.dist||44),h=Math.sqrt(r*r-(O[1]-y)**2),A=[O[0]-h,y],B=[O[0]+h,y];f.seg(A[0],A[1],B[0],B[1]).seg(O[0],O[1],O[0],y,C.r,true).seg(O[0],O[1],B[0],B[1],C.b);f.ra(O[0],y,90,8);f.pt(O[0],O[1],'O',C.k,'ul');dot(A,'A',-12,0);dot(B,'B',12,0);if(L.d)lab([O[0],(O[1]+y)/2],L.d,14,0,C.r);if(L.r)lab([(O[0]+B[0])/2,(O[1]+B[1])/2],L.r,12,8,C.b);if(L.h)lab([(O[0]+B[0])/2,y],L.h,0,-14);if(L.c)lab([O[0]-h/2,y],L.c,0,-14);}
 else if(kind==='twotan'){const Pp=[O[0]+r/Math.cos(55*D)*0+r*1.75,O[1]],a=Math.acos(r/(Pp[0]-O[0]))/D,A=P(a),B=P(-a);f.seg(Pp[0],Pp[1],A[0],A[1]).seg(Pp[0],Pp[1],B[0],B[1]).seg(A[0],A[1],B[0],B[1],C.k,true).seg(O[0],O[1],A[0],A[1],C.b,true).seg(O[0],O[1],B[0],B[1],C.b,true);f.pt(O[0],O[1],'O',C.k,'l');dot(A,'A',0,-12);dot(B,'B',0,16);dot(Pp,'P',14,4);if(L.p!==undefined)f.angp(Pp,A,B,L.p,28,C.g);if(L.a!==undefined)f.angp(A,Pp,B,L.a,22,C.b);}
 else if(kind==='alt'){const A=P(270),B=P(150),Cc=P(55);f.seg(A[0]-85,A[1],A[0]+85,A[1],C.k).seg(A[0],A[1],B[0],B[1]).seg(B[0],B[1],Cc[0],Cc[1],C.g).seg(Cc[0],Cc[1],A[0],A[1],C.g);dot(A,'A',0,-14);dot(B,'B',-12,0);dot(Cc,'C',10,-8);f.angp(A,[A[0]-50,A[1]],B,L.t,22,C.b);f.angp(Cc,B,A,L.c,26,C.g);}
 else if(kind==='same'){const A=P(205),B=P(335),X1=P(70),X2=P(125);f.seg(A[0],A[1],B[0],B[1],C.k,true);[X1,X2].forEach(q=>{f.seg(q[0],q[1],A[0],A[1]).seg(q[0],q[1],B[0],B[1]);});dot(A,'A',-12,-6);dot(B,'B',12,-6);dot(X1,'C',12,-6);dot(X2,'D',-12,-6);f.angp(X1,A,B,L.x,30,C.b);f.angp(X2,A,B,L.y,30,C.g);}
 else if(kind==='tchord'){const A=P(270),B=P(150);f.seg(A[0]-85,A[1],A[0]+85,A[1],C.k).seg(O[0],O[1],A[0],A[1],C.b).seg(A[0],A[1],B[0],B[1]);f.pt(O[0],O[1],'O',C.k,'u');dot(A,'A',0,-14);dot(B,'B',-12,0);f.angp(A,O,B,L.o,24,C.b);f.angp(A,[A[0]-50,A[1]],B,L.t,34,C.g);}
 else if(kind==='oab'){const A=P(210),B=P(330);f.seg(O[0],O[1],A[0],A[1],C.b).seg(O[0],O[1],B[0],B[1],C.b).seg(A[0],A[1],B[0],B[1]);f.tick(O[0],O[1],A[0],A[1],1).tick(O[0],O[1],B[0],B[1],1);dot(A,'A',-12,-8);dot(B,'B',12,-8);f.pt(O[0],O[1],'O',C.k,'u');f.angp(O,A,B,L.o,20,C.b);f.angp(A,O,B,L.a,26,C.g);}
 else if(kind==='oabc'){const A=P(210),B=P(90),Cc=P(-30);[A,B,Cc].forEach(q=>f.seg(O[0],O[1],q[0],q[1],C.b));f.seg(A[0],A[1],B[0],B[1]).seg(B[0],B[1],Cc[0],Cc[1]);dot(A,'A',-12,-4);dot(B,'B',0,14);dot(Cc,'C',12,-4);f.pt(O[0],O[1],'O',C.k,'d');f.angp(A,O,B,L.a,26,C.g);f.angp(B,O,Cc,L.b,26,C.p);}
 return f.svg();}
/* parallel lines cut by a transversal; labels L: {1:{ang},..} -> simple: draws two parallel lines + transversal and marks listed angles */
function par(marks,o){o=o||{};const f=free(270,190),y1=60,y2=130,t=o.tilt||65;const c1=[130,y1];
 f.seg(15,y1,255,y1,C.k).seg(15,y2,255,y2,C.k).arrows(70,y1,100,y1,o.n||1).arrows(70,y2,100,y2,o.n||1);
 /* transversal from y=170 to y=15 through crossings (y up: lower line is y1=60) */
 const ex=(y)=>c1[0]+(y-c1[1])/Math.tan(t*D);f.seg(ex(15),15,ex(175),175,C.a);
 const cr=[[ex(y1),y1],[ex(y2),y2]];
 const dirs={ur:[0,t],ul:[t,180],dl:[180,180+t],dr:[180+t,360]};
 (marks||[]).forEach(m=>{const c=cr[m.at||0],d=dirs[m.q];f.ang(c[0],c[1],d[0],d[1],m.l,m.r||18,m.col||(m.at?C.g:C.b));});
 return f.svg();}

/* rays from one point: dirs in degrees, labs[i] = label for the sector from dirs[i] to dirs[i+1] (sorted, wrapping); dash = indices of dashed rays */
function rays(dirs,labs,o){o=o||{};const f=free(270,190),c=[135,95],L=o.len||80;const idx=dirs.map((d,i)=>i).sort((a,b)=>dirs[a]-dirs[b]);const dd=idx.map(i=>dirs[i]);
 idx.forEach((i,k)=>{const q=pol(c[0],c[1],L,dd[k]);f.seg(c[0],c[1],q[0],q[1],(o.dash||[]).includes(i)?C.k:C.a,(o.dash||[]).includes(i));});
 if(o.line){const q=pol(c[0],c[1],L,dd[0]+180);f.seg(c[0],c[1],q[0],q[1],C.a);}
 dd.forEach((d,k)=>{const n=dd[(k+1)%dd.length]+(k===dd.length-1?360:0),l=labs[idx[k]];if(l!==null&&l!==undefined&&l!=='')f.ang(c[0],c[1],d,n,l,o.r||24,[C.b,C.g,C.p,C.r][k%4]);});
 if(o.pt)f.pt(c[0],c[1],'',C.k);return f.svg();}
/* polygon with angle labels at the vertices (convex, listed anticlockwise): labs align with pts; marks: 'iso' pairs of equal sides given as [i,j] */
function polya(pts,labs,o){o=o||{};const xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),W=Math.max(...xs)+40,H=Math.max(...ys)+30;const f=free(W,H);f.poly(pts);const n=pts.length;
 (o.eq||[]).forEach(e=>f.tick(pts[e[0]][0],pts[e[0]][1],pts[e[1]][0],pts[e[1]][1],e[2]||1));
 (o.par||[]).forEach(e=>f.arrows(pts[e[0]][0],pts[e[0]][1],pts[e[1]][0],pts[e[1]][1],1));
 pts.forEach((q,i)=>{if(labs[i]!==null&&labs[i]!==undefined&&labs[i]!=='')f.angp(q,pts[(i+n-1)%n],pts[(i+1)%n],labs[i],o.r||24,[C.b,C.g,C.p,C.r][i%4]);});
 (o.names||[]).forEach((t,i)=>{const q=pts[i],cx=xs.reduce((a,b)=>a+b)/n,cy=ys.reduce((a,b)=>a+b)/n,d=Math.hypot(q[0]-cx,q[1]-cy)||1;f.text(q[0]+(q[0]-cx)/d*12,q[1]+(q[1]-cy)/d*12-2,t,C.k,'middle',13);});
 return f.svg();}
const TRI=[[25,30],[235,30],[150,140]],QD=[[30,30],[220,30],[250,130],[60,140]];
/* graph helpers */
const lns=(L,x,y)=>{const p=plane({x0:-1,x1:Math.max(x+4,6),y0:-1,y1:Math.max(y+4,6)});L.forEach((l,i)=>{const col=[C.a,C.b][i%2];if(l[1]===0)p.vline(l[2]/l[0],col);else p.line(-l[0]/l[1],l[2]/l[1],col);});p.pt(x,y,'',C.r);return p.svg();};
const para=(f,x0,x1,y0,y1,o)=>{o=o||{};const p=plane({x0,x1,y0,y1});p.curve(f);(o.roots||[]).forEach(r=>p.pt(r,0,'',C.r));if(o.x!==undefined)p.vline(o.x,'#adb5bd',true);if(o.y0)p.pt(0,f(0),'',C.r);return p.svg();};
const twoP=(a,b,c,d,la,lb)=>{const p=plane({x0:Math.min(0,a,c)-1,x1:Math.max(a,c)+2,y0:Math.min(0,b,d)-1,y1:Math.max(b,d)+2});p.seg(a,b,c,d).pt(a,b,la,C.r,'dl').pt(c,d,lb,C.r,'ul');return p;};
/* protractor with one or more rays (theta measured anticlockwise from the right end; outer scale reads theta, inner reads 180 - theta) */
function protractor(thetas,lab){const f=free(300,170),c=[150,24],R=125;
 f.raw(`<path d="M${c[0]-R} ${170-c[1]}A${R} ${R} 0 0 1 ${c[0]+R} ${170-c[1]}Z" fill="#e7f5ff" stroke="#1971c2" stroke-width="2"/>`);
 for(let a=0;a<=180;a+=10){const q1=pol(c[0],c[1],R,a),q2=pol(c[0],c[1],R-(a%30?7:12),a);f.seg(q1[0],q1[1],q2[0],q2[1],'#495057',false,1.5);
  if(a%30===0){const o1=pol(c[0],c[1],R-22,a),i1=pol(c[0],c[1],R-40,a),up=a%180?0:9;f.text(o1[0],o1[1]+up,a,'#1971c2','middle',10);f.text(i1[0],i1[1]+up,180-a,'#e8590c','middle',10);}}
 f.seg(c[0]-R-8,c[1],c[0]+R+8,c[1],'#343a40').pt(c[0],c[1],'',C.k);
 thetas.forEach((t,i)=>{const q=pol(c[0],c[1],R+10,t);f.seg(c[0],c[1],q[0],q[1],i?C.g:C.r,false,2.5);});
 return f.svg();}

/* pattern pictures: rows of unit squares for patterns 1,2,3 ... ; grid squares n x n */
function rowsq(counts,col){const f=free(280,counts.length*26+14),u=Math.min(13,Math.floor(210/Math.max(...counts)));counts.forEach((n,i)=>{const yy=counts.length*26-i*26-10;f.text(18,yy+u/2,'P'+(i+1),C.k,'middle',12);for(let k=0;k<n;k++)f.poly([[40+k*(u+1),yy],[40+k*(u+1)+u,yy],[40+k*(u+1)+u,yy+u],[40+k*(u+1),yy+u]],col||'#a5d8ff','#1971c2');});return f.svg();}
function gridsq(ns){const f=free(300,130),u=14;let x=12;ns.forEach((n,i)=>{for(let r=0;r<n;r++)for(let c=0;c<n;c++)f.poly([[x+c*u,20+r*u],[x+c*u+u,20+r*u],[x+c*u+u,20+r*u+u],[x+c*u,20+r*u+u]],'#a5d8ff','#1971c2');f.text(x+n*u/2,8,'P'+(i+1),C.k,'middle',12);x+=n*u+24;});return f.svg();}
/* constructions / loci pictures */
function seg2(len,o){o=o||{};const f=free(280,150);f.seg(30,75,250,75,C.a).pt(30,75,'A',C.r,'dl').pt(250,75,'B',C.r,'dr');
 if(o.mid){f.pt(140,75,'M',C.g,'dl');}
 if(o.bis){f.seg(140,20,140,130,C.b,true).ra(140,75,0,9);}
 if(o.arcs){f.circle(30,75,o.arcs[0],'#adb5bd','none',true).circle(250,75,o.arcs[1],'#adb5bd','none',true);}
 if(o.p){f.pt(140,115,'P',C.g,'r').seg(30,75,140,115,C.g).seg(250,75,140,115,C.g);if(o.dl)f.text(75,106,o.dl,C.g,'middle',12);if(o.dr)f.text(205,106,o.dr,C.g,'middle',12);}
 if(len)f.text(88,88,len,C.k,'middle',13);return f.svg();}
function trisides(a,b,c){const f=free(280,170);const A=[30,25],B=[250,25],t=(c*c+a*a-b*b)/(2*c),h=Math.sqrt(Math.max(a*a-t*t,1)),k=220/c;const Cp=[A[0]+t*k,A[1]+Math.min(h*k,125)];f.poly([A,B,Cp]);f.text(140,10,c+' cm',C.k,'middle',13);f.text((A[0]+Cp[0])/2-8,(A[1]+Cp[1])/2+6,a+' cm',C.k,'end',13);f.text((B[0]+Cp[0])/2+8,(B[1]+Cp[1])/2+6,b+' cm',C.k,'start',13);return f.svg();}
function rpoly(n,lab){const f=free(260,190),c=[110,95],R=62;const pts=[];for(let i=0;i<n;i++)pts.push(pol(c[0],c[1],R,-90+360*i/n+180/n));f.poly(pts);const A=pts[0],B=pts[1],d=Math.atan2(B[1]-A[1],B[0]-A[0]);const E=[B[0]+50*Math.cos(d),B[1]+50*Math.sin(d)];f.seg(B[0],B[1],E[0],E[1],C.k);const C2=pts[2%n];if(lab!==null&&lab!==undefined)f.angp(B,E,C2,lab,22,C.b);return f.svg();}
return {C,fm,plane,free,pol,nline,D,rowsq,gridsq,lns,para,twoP,protractor,rays,polya,TRI,QD,seg2,trisides,rpoly,rtri,rectD,isos,cuboid,circ,par};
})();
