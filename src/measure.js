/* ---------- Measure Master: perimeter, area, volume and surface area (GCSE) ----------
   One question = one entry. Each kind of question has several variants and every variant is its own entry (see SKILLS).
   Answers are numbers typed on the calculator pad. "to 1 d.p." answers also accept a longer calculator answer that rounds to it;
   "in terms of π" answers are the number in front of π. Every question carries tags (t) that feed the level header, the
   student profile and the GCSE map (tools/gcse-map-src.txt, game id: measure). */
(function(){
const TAG={
 'ms-perimeter':['perimeter','周界'],'ms-area':['area','面積'],'ms-volume':['volume','體積'],'ms-sa':['surface area','表面積'],
 'ms-rect':['rectangle','長方形'],'ms-square':['square','正方形'],'ms-triangle':['triangle','三角形'],'ms-parallelogram':['parallelogram','平行四邊形'],'ms-trapezium':['trapezium','梯形'],
 'ms-lshape':['L-shape','L 形'],'ms-compound':['compound shape','複合圖形'],'ms-shaded':['shaded area','陰影面積'],'ms-polygon':['regular polygon','正多邊形'],
 'ms-circle':['circle','圓'],'ms-semicircle':['semicircle','半圓'],'ms-quarter':['quarter circle','四分一圓'],'ms-sector':['sector','扇形'],'ms-arc':['arc length','弧長'],
 'ms-cuboid':['cuboid','長方體'],'ms-cube':['cube','立方體'],'ms-prism':['prism','角柱'],'ms-cylinder':['cylinder','圓柱'],'ms-pyramid':['pyramid','角錐'],
 'ms-cone':['cone','圓錐'],'ms-sphere':['sphere','球'],'ms-hemisphere':['hemisphere','半球'],'ms-frustum':['frustum','截頭錐體'],'ms-composite':['composite solid','組合立體'],
 'ms-formula':['use the formula','用公式'],'ms-find-missing':['find a missing length','求缺失長度'],'ms-find-angle':['find the angle','求角度'],'ms-algebra':['with algebra','代數'],
 'ms-decimals':['decimals','小數'],'ms-in-pi':['answer in terms of π','答案用 π 表示'],'ms-dp':['round the answer','要四捨五入'],'ms-units':['units','單位'],
 'ms-capacity':['capacity (litres)','容量（公升）'],'ms-pythag':['needs Pythagoras','要用畢氏定理'],'ms-radius-diam':['radius and diameter','半徑同直徑'],
 'ms-open':['open shape (no lid)','冇蓋'],'ms-word':['real-life problem','生活應用'],'ms-distractor':['extra length not needed','有多餘長度'],'ms-hole':['solid with a hole','有洞嘅立體'],
 'ms-path':['border / path','邊框'],'ms-curved':['curved surface','曲面'],'ms-slant':['slant height','斜高'],'ms-split':['split into parts','分拆圖形']
};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'shape',en:TAG[k][0],zh:TAG[k][1]};});

/* ---------- helpers ---------- */
const r6=x=>Math.round(x*1e6)/1e6,r2=x=>Math.round(x*100+1e-9)/100;
const f=x=>String(r2(x));
const rd=(x,dp)=>{const m=Math.pow(10,dp);return Math.round(x*m+1e-9)/m;};
const half=(a,b)=>R(a*2,b*2)/2;                                   /* a number in steps of 0.5 */
const int=g=>{let r;for(let i=0;i<300;i++){r=g();if(r)return r;}return g()||{};};
const safe=(v,dp)=>{const t=v*Math.pow(10,dp),fr=t-Math.floor(t);return Math.abs(fr-.5)>.03;};   /* not too close to a rounding boundary */
const X=(steps,res)=>steps.join('<br>')+'<br><b>Answer: '+res+'</b>';
const O=(vis,q,ans,steps,res,t,extra)=>Object.assign({vis,q,ans:r6(ans),ex:X(steps,res),t},extra||{});
const D=(vis,q,v,steps,unit,t,dp)=>{dp=dp==null?1:dp;const a=rd(v,dp);
  return O(vis,q+` Give your answer to <b>${dp===0?'the nearest whole number':dp+' decimal place'+(dp>1?'s':'')}</b>.`,a,steps.concat([`= ${v.toFixed(dp+2)}… which is ${a.toFixed(dp)} to ${dp===0?'the nearest whole number':dp+' d.p.'}`]),a.toFixed(dp)+' '+unit,t.concat(['ms-dp']),{dp});};
const P=(vis,q,c,steps,t)=>O(vis,q+' Leave your answer <b>in terms of π</b>: type the number in front of π.',c,steps,f(c)+'π',t.concat(['ms-in-pi']));
const sq=x=>x*x;

/* ---------- pictures (not drawn to scale) ---------- */
const q1=n=>+(+n).toFixed(1);
const SV=b=>`<svg viewBox="0 0 240 150" class="an-svg ms-svg">${b}</svg>`;
const TX=(x,y,t,a)=>`<text x="${q1(x)}" y="${q1(y)}" class="an-t${/^\?/.test(t)?' unk':''}" text-anchor="${a||'middle'}">${t}</text>`;
const PG=(p,c)=>`<polygon points="${p.map(a=>q1(a[0])+','+q1(a[1])).join(' ')}" class="an-poly ${c||''}"/>`;
const LN=(a,b,c)=>`<line x1="${q1(a[0])}" y1="${q1(a[1])}" x2="${q1(b[0])}" y2="${q1(b[1])}" class="an-l ${c||''}"/>`;
const DS=(a,b)=>LN(a,b,'ms-d');
const RA=(x,y,sx,sy)=>`<path d="M${q1(x+sx*8)} ${q1(y)}L${q1(x+sx*8)} ${q1(y+sy*8)}L${q1(x)} ${q1(y+sy*8)}" class="an-tick"/>`;
const FIT=(w,h,mw,mh)=>Math.min(mw/w,mh/h);
function rectF(w,h,lb,lr,lt,ll){const s=FIT(w,h,130,80),pw=w*s,ph=h*s,x=(240-pw)/2,y=(150-ph)/2;
  return SV(PG([[x,y],[x+pw,y],[x+pw,y+ph],[x,y+ph]])+(lb?TX(x+pw/2,y+ph+17,lb):'')+(lr?TX(x+pw+8,y+ph/2+4,lr,'start'):'')+(lt?TX(x+pw/2,y-7,lt):'')+(ll?TX(x-8,y+ph/2+4,ll,'end'):''));}
/* triangle: o = where the apex sits along the base (0 = right angle at the left, 1 = at the right) */
function triF(b,h,lb,lh,o,l1,l2,noDash){const s=FIT(b,h,140,85),pb=b*s,ph=h*s,x=(240-pb)/2,y0=(150-ph)/2,yb=y0+ph,A=[x,yb],B=[x+pb,yb],C=[x+o*pb,y0];
  let g=PG([A,B,C]);
  if(o>0&&o<1&&!noDash)g+=DS(C,[C[0],yb])+RA(C[0],yb,-1,-1);else if(o===0)g+=RA(x,yb,1,-1);else if(o===1)g+=RA(x+pb,yb,-1,-1);
  if(lb)g+=TX(x+pb/2,yb+17,lb);
  if(lh)g+=o===0?TX(x-8,(y0+yb)/2+4,lh,'end'):o===1?TX(x+pb+8,(y0+yb)/2+4,lh,'start'):TX(C[0]+5,yb-ph*.3,lh,'start');
  if(l1)g+=TX((A[0]+C[0])/2-8,(A[1]+C[1])/2,l1,'end');
  if(l2)g+=TX((B[0]+C[0])/2+8,(B[1]+C[1])/2,l2,'start');
  return SV(g);}
function paraF(b,h,lb,lh,ls){const s=FIT(b+h*.5,h,140,80),pb=b*s,ph=h*s,off=ph*.5,x=(240-pb-off)/2,y0=(150-ph)/2,yb=y0+ph,A=[x,yb],B=[x+pb,yb],C=[x+pb+off,y0],D_=[x+off,y0];
  return SV(PG([A,B,C,D_])+DS(D_,[D_[0],yb])+RA(D_[0],yb,1,-1)+(lb?TX(x+pb/2,yb+17,lb):'')+(lh?TX(D_[0]+5,(y0+yb)/2+4,lh,'start'):'')+(ls?TX((B[0]+C[0])/2+8,(B[1]+C[1])/2+4,ls,'start'):''));}
function trapF(a,b,h,la,lb,lh,ls){const s=FIT(b,h,140,80),pb=b*s,pa=a*s,ph=h*s,x=(240-pb)/2,y0=(150-ph)/2,yb=y0+ph,tl=x+(pb-pa)/2,A=[x,yb],B=[x+pb,yb],C=[tl+pa,y0],D_=[tl,y0];
  return SV(PG([A,B,C,D_])+DS(D_,[D_[0],yb])+RA(D_[0],yb,1,-1)+(la?TX(tl+pa/2,y0-7,la):'')+(lb?TX(x+pb/2,yb+17,lb):'')+(lh?TX(D_[0]+5,(y0+yb)/2+4,lh,'start'):'')+(ls?TX((B[0]+C[0])/2+8,(B[1]+C[1])/2+4,ls,'start'):''));}
/* L-shape: a W by H rectangle with a w by h corner cut from the top right. labs = [top, notch-down, notch-across, right, bottom, left] */
function LF(W,H,w,h,labs,split){const s=FIT(W,H,125,82),x=(240-W*s)/2-6,y=(150-H*s)/2,X_=v=>x+v*s,Y_=v=>y+v*s,L=labs||[];
  let g=PG([[X_(0),Y_(0)],[X_(W-w),Y_(0)],[X_(W-w),Y_(h)],[X_(W),Y_(h)],[X_(W),Y_(H)],[X_(0),Y_(H)]]);
  if(split)g+=DS([X_(0),Y_(h)],[X_(W-w),Y_(h)]);
  if(L[0])g+=TX(X_((W-w)/2),Y_(0)-7,L[0]);
  if(L[1])g+=TX(X_(W-w)+6,Y_(h/2)+4,L[1],'start');
  if(L[2])g+=TX(X_(W-w/2),Y_(h)+15,L[2]);
  if(L[3])g+=TX(X_(W)+8,Y_((h+H)/2)+4,L[3],'start');
  if(L[4])g+=TX(X_(W/2),Y_(H)+17,L[4]);
  if(L[5])g+=TX(X_(0)-8,Y_(H/2)+4,L[5],'end');
  return SV(g);}
/* house: a w by h rectangle with a triangular roof of height t */
function houseF(w,h,t,lw,lh,lt,ls){const s=FIT(w,h+t,125,88),pw=w*s,ph=h*s,pt=t*s,x=(240-pw)/2,y0=(150-ph-pt)/2,yr=y0+pt,yb=yr+ph;
  return SV(PG([[x,yr],[x+pw/2,y0],[x+pw,yr],[x+pw,yb],[x,yb]])+LN([x,yr],[x+pw,yr],'ms-edge')+DS([x+pw/2,y0],[x+pw/2,yr])+RA(x+pw/2,yr,1,-1)
   +(lw?TX(x+pw/2,yb+17,lw):'')+(lh?TX(x+pw+8,(yr+yb)/2+4,lh,'start'):'')+(lt?TX(x+pw+8,(y0+yr)/2+4,lt,'start'):'')+(ls?TX(x-6+pw*.2,y0+pt*.4,ls,'end'):''));}
/* outer shape shaded, inner shape white. kind: 'rect' or 'tri' */
function holeF(Wo,Ho,wi,hi,lo,lr,li,lj,kind,lp){const s=FIT(Wo,Ho,140,86),pw=Wo*s,ph=Ho*s,x=(240-pw)/2,y=(150-ph)/2,k=lp?.62:.55,iw=pw*k,ih=ph*k,ix=x+(pw-iw)/2,iy=y+(ph-ih)/2;
  let g=PG([[x,y],[x+pw,y],[x+pw,y+ph],[x,y+ph]],'ms-shade');
  g+=kind==='tri'?PG([[ix,iy+ih],[ix+iw,iy+ih],[ix+iw/2,iy]],'ms-hole'):PG([[ix,iy],[ix+iw,iy],[ix+iw,iy+ih],[ix,iy+ih]],'ms-hole');
  if(lo)g+=TX(x+pw/2,y+ph+17,lo);if(lr)g+=TX(x+pw+8,y+ph/2+4,lr,'start');
  if(kind==='tri'){g+=DS([ix+iw/2,iy],[ix+iw/2,iy+ih]);if(li)g+=TX(ix+iw/2,iy+ih+15,li);if(lj)g+=TX(ix+iw/2+4,iy+ih*.7,lj,'start');}
  else{if(li)g+=TX(ix+iw/2,iy-5,li);if(lj)g+=TX(ix+iw-5,iy+ih/2+4,lj,'end');}
  if(lp)g+=TX(x+(ix-x)/2,y+ph/2+4,lp);
  return SV(g);}
function circF(label,kind){const c=[120,75],R_=52;let g=`<circle cx="120" cy="75" r="${R_}" class="an-poly"/><circle cx="120" cy="75" r="3" fill="#364fc7"/>`;
  if(kind==='d')g+=LN([120-R_,75],[120+R_,75])+TX(120,66,label);else g+=LN(c,[120+R_,75])+TX(178,79,label,'start');return SV(g);}
function semiF(label,kind){return SV(`<path d="M30 105A90 90 0 0 1 210 105Z" class="an-poly"/>`+(kind==='r'?LN([120,105],[210,105])+TX(165,98,label):TX(120,125,label)));}
function sectF(theta,lt,lr){const cx=100,cy=84,R_=64,a=theta*Math.PI/180,ex=cx+R_*Math.cos(a),ey=cy-R_*Math.sin(a),m=a/2;
  return SV(`<path d="M${cx} ${cy}L${cx+R_} ${cy}A${R_} ${R_} 0 ${theta>180?1:0} 0 ${q1(ex)} ${q1(ey)}Z" class="an-poly"/>`+TX(cx+30*Math.cos(m)*(theta>270?-1:1)+(theta>180?0:0),cy-30*Math.sin(m)+4,lt)+TX(cx+R_/2,cy+16,lr));}
function cisF(label){return SV(`<rect x="70" y="20" width="100" height="100" class="an-poly ms-shade"/><circle cx="120" cy="70" r="50" class="ms-hole an-poly"/>`+TX(120,138,label));}
function cuboidF(lb,lh,ld,hole){const x=54,y=52,fw=100,fh=58,dx=44,dy=-30;
  let g=PG([[x,y],[x+dx,y+dy],[x+fw+dx,y+dy],[x+fw,y]],'ms-top')+PG([[x+fw,y],[x+fw+dx,y+dy],[x+fw+dx,y+fh+dy],[x+fw,y+fh]],'ms-side')+PG([[x,y],[x+fw,y],[x+fw,y+fh],[x,y+fh]]);
  if(hole)g+=`<ellipse cx="${x+fw/2+dx/2}" cy="${y+dy/2}" rx="20" ry="7" class="an-poly ms-hole"/>`;
  return SV(g+(lb?TX(x+fw/2,y+fh+17,lb):'')+(lh?TX(x-8,y+fh/2+4,lh,'end'):'')+(ld?TX(x+fw+dx/2+8,y+fh+dy/2+16,ld,'start'):''));}
/* prisms: front face P (pixel points) pushed back by (dx,dy) */
function prismF(Pt,labs,inside,dash){const dx=46,dy=-26,B=Pt.map(p=>[p[0]+dx,p[1]+dy]);let g=PG(B,'ms-side');Pt.forEach((p,i)=>{g+=LN(p,B[i],'ms-edge');});g+=PG(Pt,'ms-top');
  if(dash)g+=DS(dash[0],dash[1])+RA(dash[1][0],dash[1][1],1,-1);
  (labs||[]).forEach(l=>{if(l)g+=TX(l[0],l[1],l[2],l[3]);});if(inside)g+=TX(inside[0],inside[1],inside[2]);return SV('<g transform="translate(14 0)">'+g+'</g>');}
const prismTri=(lb,lh,lc,ll)=>prismF([[50,114],[124,114],[50,62]],[lb&&[87,131,lb],lh&&[42,92,lh,'end'],lc&&[76,99,lc],ll&&[150,126,ll,'start']]);
const prismTrap=(la,lb,ls,lh,ll,mid)=>prismF([[34,114],[134,114],[112,66],[56,66]],[lb&&[84,131,lb],la&&[84,81,la],ls&&[24,92,ls,'end'],lh&&[60,104,lh,'start'],ll&&[170,124,ll,'start']],mid&&[84,96,mid],lh?[[56,66],[56,114]]:null);
const prismL=(lb,lh,lw,lv,ll)=>prismF([[34,114],[34,64],[88,64],[88,88],[132,88],[132,114]],[lb&&[83,131,lb],lh&&[26,92,lh,'end'],lw&&[110,82,lw],lv&&[82,80,lv,'end'],ll&&[158,114,ll,'start']]);
function cylF(lr,lh,cap,hl){const top=cap?64:32,bot=cap?126:116;let g=`<path d="M75 ${top}L75 ${bot}A45 13 0 0 0 165 ${bot}L165 ${top}Z" class="an-poly"/><ellipse cx="120" cy="${top}" rx="45" ry="13" class="an-poly ms-top"/>`;
  if(cap==='hemi')g+=`<path d="M75 ${top}A45 45 0 0 1 165 ${top}" class="an-poly ms-top"/>`;
  if(cap==='cone')g+=`<path d="M75 ${top}L120 14L165 ${top}" class="an-poly ms-top"/>`;
  if(hl)g+=`<ellipse cx="120" cy="${top}" rx="${hl}" ry="${hl*.3}" class="an-poly ms-hole"/>`;
  if(lr)g+=LN([120,top],[165,top])+TX(172,top+4,lr,'start');if(lh)g+=TX(172,(top+bot)/2+16,lh,'start');return SV(g);}
function coneF(lr,lh,ls,cut,lc){const apex=[120,16],cy=118;let g=`<path d="M62 ${cy}L120 16L178 ${cy}A58 14 0 0 1 62 ${cy}Z" class="an-poly"/><ellipse cx="120" cy="${cy}" rx="58" ry="14" class="an-poly ms-top"/>`;
  if(lh)g+=DS(apex,[120,cy])+TX(114,98,lh,'end');if(lr)g+=LN([120,cy],[178,cy])+TX(150,147,lr);if(ls)g+=TX(158,62,ls,'start');
  if(cut){const yc=16+(cy-16)*cut,hw=58*cut;g+=`<path d="M${120-hw} ${yc}L120 16L${120+hw} ${yc}Z" class="an-poly ms-hole"/>`+DS([120-hw,yc],[120+hw,yc]);if(lc)g+=TX(120-hw-8,yc+3,lc,'end');}return SV(g);}
function pyrF(lb,lh){return SV(`<path d="M50 108L150 108L192 86L92 86Z" class="an-poly ms-top"/><path d="M50 108L120 20L150 108Z" class="an-poly"/><path d="M150 108L120 20L192 86Z" class="an-poly ms-side"/>`+DS([120,20],[121,97])+(lb?TX(100,126,lb):'')+(lh?TX(114,80,lh,'end'):''));}
function sphF(lr,hemi){return hemi?SV(`<path d="M50 100A70 70 0 0 1 190 100Z" class="an-poly"/><ellipse cx="120" cy="100" rx="70" ry="14" class="an-poly ms-top"/>`+LN([120,100],[190,100])+TX(155,132,lr))
  :SV(`<circle cx="120" cy="75" r="55" class="an-poly"/><ellipse cx="120" cy="75" rx="55" ry="13" fill="none" class="ms-d an-l"/>`+LN([120,75],[175,75])+TX(182,79,lr,'start'));}
const regF=(n)=>{const p=[];for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n;p.push([120+55*Math.cos(a),75+55*Math.sin(a)]);}return SV(PG(p));};
/* ---------- the question types ---------- */
const QT={},VN={};const V=(id,arr)=>{VN[id]=arr.length;QT[id]=()=>{const i=R(0,arr.length-1),r=arr[i]();r.v=id+'.'+i;return r;};arr.forEach((g,i)=>{QT[id+'~'+i]=()=>{const r=g();r.v=id+'.'+i;return r;};});};
const cm='cm',cm2='cm²',cm3='cm³',m2='m²';

/* ===== perimeter ===== */
V('PR',[
 ()=>{const w=R(3,12),h=R(w+1,16);return O(rectF(w,h,w+' cm',h+' cm'),'Find the <b>perimeter</b> of this rectangle.',2*(w+h),['Perimeter = add up all four sides',`${w} + ${h} + ${w} + ${h}`],2*(w+h)+' cm',['ms-perimeter','ms-rect']);},
 ()=>int(()=>{const w=half(2,9),h=half(3,12);if(w===h)return 0;return O(rectF(w,h,f(w)+' cm',f(h)+' cm'),'Find the <b>perimeter</b> of this rectangle.',2*(w+h),['Perimeter = 2 × (length + width)',`2 × (${f(w)} + ${f(h)})`],f(2*(w+h))+' cm',['ms-perimeter','ms-rect','ms-decimals']);}),
 ()=>{const s=R(3,15);return O(rectF(s,s,s+' cm'),'Find the <b>perimeter</b> of this square.',4*s,['A square has 4 equal sides','4 × '+s],4*s+' cm',['ms-perimeter','ms-square']);},
 ()=>{const l=R(8,20),w=R(4,l-1);return O('<div class="ch-big">🌳</div>',`A rectangular garden is <b>${l} m</b> long and <b>${w} m</b> wide. How many metres of fence go all the way round it?`,2*(l+w),['Fence needed = perimeter',`2 × (${l} + ${w})`],2*(l+w)+' m',['ms-perimeter','ms-rect','ms-word']);}
]);
V('PM',[
 ()=>{const l=R(5,14),w=R(2,l-1),Pp=2*(l+w);return O(rectF(l,w,l+' cm','?'),`The perimeter of this rectangle is <b>${Pp} cm</b>. Find the length marked <b>?</b>`,w,[`Half the perimeter = length + width = ${Pp} ÷ 2 = ${Pp/2}`,`Missing side = ${Pp/2} − ${l}`],w+' cm',['ms-perimeter','ms-rect','ms-find-missing']);},
 ()=>{const s=R(3,15);return O(rectF(1,1,'?'),`A square has a perimeter of <b>${4*s} cm</b>. How long is each side?`,s,['4 equal sides, so divide by 4',`${4*s} ÷ 4`],s+' cm',['ms-perimeter','ms-square','ms-find-missing']);},
 ()=>{const a=R(5,12),b=R(5,12),c=R(Math.abs(a-b)+2,a+b-2);return O(triF(a,Math.min(a,b),a+' cm','',0.35,b+' cm','?',1),`The perimeter of this triangle is <b>${a+b+c} cm</b>. Find the side marked <b>?</b>`,c,[`The other two sides add to ${a} + ${b} = ${a+b}`,`Missing side = ${a+b+c} − ${a+b}`],c+' cm',['ms-perimeter','ms-triangle','ms-find-missing']);},
 ()=>{const n=pick([5,6,8,10]),s=R(3,12),nm={5:'pentagon',6:'hexagon',8:'octagon',10:'decagon'}[n];return O(regF(n),`A regular ${nm} has a perimeter of <b>${n*s} cm</b>. How long is one side?`,s,[`A regular ${nm} has ${n} equal sides`,`${n*s} ÷ ${n}`],s+' cm',['ms-perimeter','ms-polygon','ms-find-missing']);}
]);
V('PL',[
 ()=>int(()=>{const W=R(8,14),H=R(7,12),w=R(2,W-3),h=R(2,H-3);return O(LF(W,H,w,h,[W-w+' cm',h+' cm',w+' cm',H-h+' cm',W+' cm',H+' cm']),'Find the <b>perimeter</b> of this L-shape.',2*(W+H),['Add all six sides',`${W-w} + ${h} + ${w} + ${H-h} + ${W} + ${H}`],2*(W+H)+' cm',['ms-perimeter','ms-lshape','ms-compound']);}),
 ()=>int(()=>{const W=R(8,15),H=R(7,13),w=R(2,W-3),h=R(2,H-3);return O(LF(W,H,w,h,['','','','',W+' cm',H+' cm']),`This L-shape is a <b>${W} cm by ${H} cm</b> rectangle with a corner cut out (the cut-out is ${w} cm by ${h} cm). Find its <b>perimeter</b>.`,2*(W+H),['Cutting out a corner does not change the perimeter: the steps add up to the same length as the two sides they replace',`Perimeter = 2 × (${W} + ${H})`],2*(W+H)+' cm',['ms-perimeter','ms-lshape','ms-compound','ms-distractor']);}),
 ()=>{const w=2*R(3,6),h=R(3,7),s=R(5,10);return O(houseF(w,h,4,w+' cm',h+' cm','',s+' cm'),`This house shape has a rectangle <b>${w} cm</b> wide and <b>${h} cm</b> tall, with a triangular roof. Each sloping roof edge is <b>${s} cm</b>. Find the perimeter of the whole shape (the bottom edge counts).`,w+2*h+2*s,['Walk round the outside: bottom + two walls + two roof edges',`${w} + ${h} + ${h} + ${s} + ${s}`],(w+2*h+2*s)+' cm',['ms-perimeter','ms-compound','ms-split']);}
]);
V('PA',[
 ()=>{const x=R(2,10),a=R(1,6),b=R(2,9),Pp=2*(2*x+a+b);return O(rectF(3,2,`x + ${a}`,`x + ${b}`),`The perimeter of this rectangle is <b>${Pp} cm</b>. Find <b>x</b>.`,x,[`Perimeter = 2 × ((x + ${a}) + (x + ${b})) = 4x + ${2*(a+b)}`,`4x + ${2*(a+b)} = ${Pp}`,`4x = ${Pp-2*(a+b)}`],'x = '+x,['ms-perimeter','ms-rect','ms-algebra']);},
 ()=>{const x=R(2,9),a=R(1,5),s=2*x+a;return O(rectF(1,1,`2x + ${a}`),`This square has a perimeter of <b>${4*s} cm</b>. Find <b>x</b>.`,x,[`Side = ${4*s} ÷ 4 = ${s}`,`2x + ${a} = ${s}`,`2x = ${s-a}`],'x = '+x,['ms-perimeter','ms-square','ms-algebra']);},
 ()=>{const x=R(3,9),a=R(1,5),s=3*x-a;return O(triF(10,8.5,`3x − ${a}`,'',0.5,`3x − ${a}`,`3x − ${a}`,1),`This equilateral triangle has a perimeter of <b>${3*s} cm</b>. Find <b>x</b>.`,x,[`Each side = ${3*s} ÷ 3 = ${s}`,`3x − ${a} = ${s}`,`3x = ${s+a}`],'x = '+x,['ms-perimeter','ms-triangle','ms-algebra']);}
]);

/* ===== area of 2D shapes ===== */
V('AR',[
 ()=>{const l=R(3,14),w=R(2,l);return O(rectF(l,w,l+' cm',w+' cm'),'Find the <b>area</b> of this rectangle.',l*w,['Area = length × width',`${l} × ${w}`],l*w+' cm²',['ms-area','ms-rect','ms-formula']);},
 ()=>{const l=half(2,9),w=half(2,6);return O(rectF(l,w,f(l)+' m',f(w)+' m'),'Find the <b>area</b> of this rectangle.',l*w,['Area = length × width',`${f(l)} × ${f(w)}`],f(l*w)+' m²',['ms-area','ms-rect','ms-decimals']);},
 ()=>{const l=R(5,15),w=R(3,12);return O(rectF(l,w,l+' cm','?'),`This rectangle has an area of <b>${l*w} cm²</b>. Find the width marked <b>?</b>`,w,['Area = length × width, so width = area ÷ length',`${l*w} ÷ ${l}`],w+' cm',['ms-area','ms-rect','ms-find-missing']);}
]);
V('AT',[
 ()=>{const b=2*R(2,7),h=R(3,12);return O(triF(b,h,b+' cm',h+' cm',0.4),'Find the <b>area</b> of this triangle.',b*h/2,['Area = ½ × base × height',`½ × ${b} × ${h}`],b*h/2+' cm²',['ms-area','ms-triangle','ms-formula']);},
 ()=>{const a=2*R(2,6),b=R(3,12);return O(triF(b,a,b+' cm',a+' cm',0),'Find the <b>area</b> of this right-angled triangle.',a*b/2,['The two sides at the right angle are the base and the height','Area = ½ × base × height',`½ × ${b} × ${a}`],a*b/2+' cm²',['ms-area','ms-triangle']);},
 ()=>{const b=2*R(2,8),h=R(3,10),A=b*h/2;return O(triF(b,h,b+' cm','?',0.4),`A triangle has a base of <b>${b} cm</b> and an area of <b>${A} cm²</b>. Find its perpendicular height <b>?</b>`,h,['Area = ½ × base × height, so height = 2 × area ÷ base',`2 × ${A} ÷ ${b}`],h+' cm',['ms-area','ms-triangle','ms-find-missing']);},
 ()=>{const b=R(3,12),h=2*R(2,7),A=b*h/2;return O(triF(b,h,'?',h+' cm',0.4),`A triangle has a height of <b>${h} cm</b> and an area of <b>${A} cm²</b>. Find the length of its base <b>?</b>`,b,['Area = ½ × base × height, so base = 2 × area ÷ height',`2 × ${A} ÷ ${h}`],b+' cm',['ms-area','ms-triangle','ms-find-missing']);},
 ()=>{const b=2*R(3,8),h=R(4,9),s1=h+R(2,4),s2=h+R(2,5);return O(triF(b,h,b+' cm',h+' cm',0.4,s1+' cm',s2+' cm'),'Find the <b>area</b> of this triangle. (Not every length is needed.)',b*h/2,['Use the base and the <b>perpendicular</b> height (the dashed line)','The sloping sides are not needed','Area = ½ × base × height',`½ × ${b} × ${h}`],b*h/2+' cm²',['ms-area','ms-triangle','ms-distractor']);}
]);
V('AP',[
 ()=>{const b=R(5,14),h=R(3,9),s=h+R(2,4);return O(paraF(b,h,b+' cm',h+' cm',s+' cm'),'Find the <b>area</b> of this parallelogram.',b*h,['Area = base × perpendicular height','The sloping side is not needed',`${b} × ${h}`],b*h+' cm²',['ms-area','ms-parallelogram','ms-distractor']);},
 ()=>{const b=R(4,12),h=R(3,9),A=b*h;return O(paraF(b,h,b+' cm','?'),`A parallelogram has a base of <b>${b} cm</b> and an area of <b>${A} cm²</b>. Find its perpendicular height <b>?</b>`,h,['Area = base × height, so height = area ÷ base',`${A} ÷ ${b}`],h+' cm',['ms-area','ms-parallelogram','ms-find-missing']);},
 ()=>{const b=R(4,12),h=R(3,9),A=b*h;return O(paraF(b,h,'?',h+' cm'),`A parallelogram has a height of <b>${h} cm</b> and an area of <b>${A} cm²</b>. Find the length of its base <b>?</b>`,b,['Area = base × height, so base = area ÷ height',`${A} ÷ ${h}`],b+' cm',['ms-area','ms-parallelogram','ms-find-missing']);}
]);
V('AZ',[
 ()=>int(()=>{const a=R(3,9),b=a+R(2,6),h=R(3,9);if((a+b)*h%2)return 0;return O(trapF(a,b,h,a+' cm',b+' cm',h+' cm'),'Find the <b>area</b> of this trapezium.',(a+b)*h/2,['Area = ½ × (sum of the parallel sides) × height',`½ × (${a} + ${b}) × ${h}`],(a+b)*h/2+' cm²',['ms-area','ms-trapezium','ms-formula']);}),
 ()=>int(()=>{const a=R(3,9),b=a+R(2,6),h=R(3,9);if((a+b)*h%2)return 0;const A=(a+b)*h/2;return O(trapF(a,b,h,a+' cm',b+' cm','?'),`A trapezium has parallel sides of <b>${a} cm</b> and <b>${b} cm</b> and an area of <b>${A} cm²</b>. Find the height <b>?</b>`,h,[`Area = ½ × (${a} + ${b}) × h`,`${A} = ${(a+b)/2} × h`,`h = ${A} ÷ ${(a+b)/2}`],h+' cm',['ms-area','ms-trapezium','ms-find-missing']);}),
 ()=>{const a=R(3,8),b=a+2*R(1,4),h=R(3,8),A=(a+b)*h/2;return O(trapF(a,b,h,a+' cm','?',h+' cm'),`A trapezium has a top side of <b>${a} cm</b>, a height of <b>${h} cm</b> and an area of <b>${A} cm²</b>. Find the length of the bottom parallel side marked <b>?</b>`,b,[`Area = ½ × (${a} + ?) × ${h}`,`${A} × 2 ÷ ${h} = ${2*A/h} is the sum of the parallel sides`,`? = ${2*A/h} − ${a}`],b+' cm',['ms-area','ms-trapezium','ms-find-missing']);},
 ()=>int(()=>{const a=half(2,6),b=a+half(1,4),h=half(2,6),A=(a+b)*h/2;if(Math.abs(A*100-Math.round(A*100))>1e-9)return 0;return O(trapF(a,b,h,f(a)+' m',f(b)+' m',f(h)+' m'),'Find the <b>area</b> of this trapezium.',A,['Area = ½ × (sum of the parallel sides) × height',`½ × (${f(a)} + ${f(b)}) × ${f(h)}`],f(A)+' m²',['ms-area','ms-trapezium','ms-decimals']);})
]);
V('AU',[
 ()=>{const l=R(2,6),w=R(2,5);return O(rectF(l,w,l+' m',w+' m'),`A rectangle is <b>${l} m</b> by <b>${w} m</b>. What is its area in <b>cm²</b>?`,l*w*10000,[`Area = ${l} × ${w} = ${l*w} m²`,'1 m = 100 cm, so 1 m² = 100 × 100 = 10 000 cm²',`${l*w} × 10 000`],l*w*10000+' cm²',['ms-area','ms-rect','ms-units']);},
 ()=>{const l=R(2,9),w=R(2,8);return O(rectF(l,w,l+' cm',w+' cm'),`A rectangle is <b>${l} cm</b> by <b>${w} cm</b>. What is its area in <b>mm²</b>?`,l*w*100,[`Area = ${l} × ${w} = ${l*w} cm²`,'1 cm = 10 mm, so 1 cm² = 10 × 10 = 100 mm²',`${l*w} × 100`],l*w*100+' mm²',['ms-area','ms-rect','ms-units']);},
 ()=>{const l=pick([100,200,300,400]),w=pick([50,100,150,200,250,300]);return O('<div class="ch-big">🌾</div>',`A field is <b>${l} m</b> by <b>${w} m</b>. What is its area in <b>hectares</b>? (1 hectare = 10 000 m²)`,l*w/10000,[`Area = ${l} × ${w} = ${l*w} m²`,`${l*w} ÷ 10 000`],f(l*w/10000)+' hectares',['ms-area','ms-rect','ms-units','ms-word']);}
]);
/* ===== compound areas ===== */
V('AL',[
 ()=>int(()=>{const W=R(8,14),H=R(7,12),w=R(2,W-3),h=R(2,H-3);return O(LF(W,H,w,h,[W-w+' cm',h+' cm',w+' cm',H-h+' cm',W+' cm',H+' cm']),'Find the <b>area</b> of this L-shape.',W*H-w*h,['Think of the big rectangle, then take away the missing corner',`Big rectangle: ${W} × ${H} = ${W*H}`,`Missing corner: ${w} × ${h} = ${w*h}`,`${W*H} − ${w*h}`],(W*H-w*h)+' cm²',['ms-area','ms-lshape','ms-compound']);}),
 ()=>int(()=>{const W=R(8,14),H=R(7,12),w=R(2,W-3),h=R(2,H-3);return O(LF(W,H,w,h,[W-w+' cm',h+' cm','','',W+' cm',H+' cm'],1),'Split this L-shape along the dashed line, then find its <b>area</b>.',(W-w)*h+W*(H-h),['Top rectangle: '+(W-w)+' × '+h+' = '+(W-w)*h,`Bottom rectangle: ${W} × ${H-h} = ${W*(H-h)}`,'Add the two parts'],((W-w)*h+W*(H-h))+' cm²',['ms-area','ms-lshape','ms-compound','ms-split']);}),
 ()=>{const W=R(9,15),w=R(3,W-4),H=R(7,11),h=R(2,H-3);return O(LF(W,H,w,h,['?',h+' cm',w+' cm','',W+' cm','']),`Find the length marked <b>?</b>`,W-w,[`The top edge plus the ${w} cm step make up the full ${W} cm`,`${W} − ${w}`],(W-w)+' cm',['ms-lshape','ms-compound','ms-find-missing']);},
 ()=>int(()=>{const W=half(4,8),H=half(3,7),w=half(1,W-1),h=half(1,H-1);const A=W*H-w*h;if(Math.abs(A*100-Math.round(A*100))>1e-9)return 0;return O(LF(W,H,w,h,[f(W-w)+' m',f(h)+' m',f(w)+' m',f(H-h)+' m',f(W)+' m',f(H)+' m']),'Find the <b>area</b> of this L-shape.',A,['Big rectangle take away the missing corner',`${f(W)} × ${f(H)} − ${f(w)} × ${f(h)}`],f(A)+' m²',['ms-area','ms-lshape','ms-compound','ms-decimals']);})
]);
V('AC',[
 ()=>{const w=2*R(3,6),h=R(3,8),t=R(3,7);return O(houseF(w,h,t,w+' cm',h+' cm',t+' cm'),'Find the <b>area</b> of this shape (a rectangle with a triangle on top).',w*h+w*t/2,[`Rectangle: ${w} × ${h} = ${w*h}`,`Triangle: ½ × ${w} × ${t} = ${w*t/2}`,'Add the two parts'],(w*h+w*t/2)+' cm²',['ms-area','ms-compound','ms-split']);},
 ()=>{const w=2*R(3,6),h=R(3,8),t=R(3,7),A=w*h+w*t/2;return O(houseF(w,h,t,w+' cm',h+' cm','?'),`This shape (a rectangle with a triangle on top) has a total area of <b>${A} cm²</b>. Find the height <b>?</b> of the triangle.`,t,[`Rectangle: ${w} × ${h} = ${w*h}`,`Triangle area = ${A} − ${w*h} = ${A-w*h}`,`½ × ${w} × ? = ${A-w*h}`],t+' cm',['ms-area','ms-compound','ms-find-missing']);}
]);
V('AS',[
 ()=>{const W=R(9,16),H=R(7,12),w=R(3,W-4),h=R(2,H-3);return O(holeF(W,H,w,h,W+' cm',H+' cm',w+' cm',h+' cm'),'Find the area of the <b>shaded</b> region.',W*H-w*h,['Shaded = whole rectangle − white rectangle',`${W} × ${H} − ${w} × ${h}`,`${W*H} − ${w*h}`],(W*H-w*h)+' cm²',['ms-area','ms-shaded','ms-rect']);},
 ()=>{const l=R(6,12),w=R(4,9),p=R(1,3);return O(holeF(l+2*p,w+2*p,l,w,'','',l+' m',w+' m','rect','p'),`A <b>${l} m by ${w} m</b> lawn has a path of width <b>${p} m</b> all the way round it (the shaded part). Find the area of the path.`,(l+2*p)*(w+2*p)-l*w,[`Whole shape: ${l+2*p} × ${w+2*p} = ${(l+2*p)*(w+2*p)}`,`Lawn: ${l} × ${w} = ${l*w}`,'Path = whole shape − lawn'],((l+2*p)*(w+2*p)-l*w)+' m²',['ms-area','ms-shaded','ms-path','ms-word']);},
 ()=>{const W=R(10,16),H=R(8,12),b=2*R(2,4),h=R(3,6);return O(holeF(W,H,b,h,W+' cm',H+' cm',b+' cm',h+' cm','tri'),'Find the area of the <b>shaded</b> region (a triangle is cut out of a rectangle).',W*H-b*h/2,[`Rectangle: ${W} × ${H} = ${W*H}`,`White triangle: ½ × ${b} × ${h} = ${b*h/2}`,'Shaded = rectangle − triangle'],(W*H-b*h/2)+' cm²',['ms-area','ms-shaded','ms-triangle']);}
]);
/* ===== circles ===== */
V('CP',[
 ()=>{const r=R(2,15);return O(circF('r = '+r+' cm','r'),'The <b>radius</b> of this circle is shown. What is the <b>diameter</b>?',2*r,['The diameter goes right across the circle: it is twice the radius',`2 × ${r}`],2*r+' cm',['ms-circle','ms-radius-diam']);},
 ()=>{const d=2*R(2,15);return O(circF('d = '+d+' cm','d'),'The <b>diameter</b> of this circle is shown. What is the <b>radius</b>?',d/2,['The radius is half of the diameter',`${d} ÷ 2`],d/2+' cm',['ms-circle','ms-radius-diam']);},
 ()=>{const r=R(3,12);return O('<div class="ch-big">⭕</div>',`A circle has a radius of <b>${r} cm</b>. What is the length of its <b>longest chord</b>?`,2*r,['The longest chord of a circle is the diameter','Diameter = 2 × radius',`2 × ${r}`],2*r+' cm',['ms-circle','ms-radius-diam']);}
]);
V('CC',[
 ()=>int(()=>{const r=R(2,15),v=2*Math.PI*r;if(!safe(v,1))return 0;return D(circF('r = '+r+' cm','r'),'Find the <b>circumference</b> of this circle.',v,['Circumference = 2 × π × radius',`2 × π × ${r}`],'cm',['ms-circle','ms-formula']);}),
 ()=>int(()=>{const d=R(4,30),v=Math.PI*d;if(!safe(v,1))return 0;return D(circF('d = '+d+' cm','d'),'Find the <b>circumference</b> of this circle.',v,['Circumference = π × diameter',`π × ${d}`],'cm',['ms-circle','ms-formula']);}),
 ()=>{const r=R(2,12);return P(circF('r = '+r+' cm','r'),'Find the <b>circumference</b> of this circle.',2*r,['Circumference = 2 × π × radius',`2 × π × ${r} = ${2*r}π`],['ms-circle']);},
 ()=>{const r=R(3,15);return O('<div class="ch-big">⭕</div>',`A circle has a circumference of <b>${2*r}π cm</b>. Find its <b>radius</b>.`,r,['Circumference = 2 × π × radius',`2 × π × r = ${2*r}π`,`r = ${2*r} ÷ 2`],r+' cm',['ms-circle','ms-find-missing','ms-in-pi']);},
 ()=>int(()=>{const d=R(4,20),v=Math.PI*d/2+d;if(!safe(v,1))return 0;return D(semiF('d = '+d+' cm'),'Find the <b>perimeter</b> of this semicircle (the curved edge and the straight edge).',v,['Curved edge = ½ × π × diameter','Straight edge = the diameter',`½ × π × ${d} + ${d}`],'cm',['ms-semicircle','ms-perimeter']);}),
 ()=>int(()=>{const d=R(40,80),n=R(5,30),v=n*Math.PI*d;if(!safe(v,1))return 0;return D('<div class="ch-big">🛞</div>',`A wheel has a diameter of <b>${d} cm</b>. How far does it roll in <b>${n} complete turns</b>? (in cm)`,v,['One turn = one circumference = π × diameter',`${n} turns: ${n} × π × ${d}`],'cm',['ms-circle','ms-word']);})
]);
V('CA',[
 ()=>int(()=>{const r=R(2,12),v=Math.PI*r*r;if(!safe(v,1))return 0;return D(circF('r = '+r+' cm','r'),'Find the <b>area</b> of this circle.',v,['Area = π × radius²',`π × ${r}²`],'cm²',['ms-circle','ms-area','ms-formula']);}),
 ()=>int(()=>{const d=2*R(2,12),r=d/2,v=Math.PI*r*r;if(!safe(v,1))return 0;return D(circF('d = '+d+' cm','d'),'Find the <b>area</b> of this circle.',v,['The formula uses the radius, so halve the diameter first',`r = ${d} ÷ 2 = ${r}`,`Area = π × ${r}²`],'cm²',['ms-circle','ms-area','ms-radius-diam']);}),
 ()=>{const r=R(2,12);return P(circF('r = '+r+' cm','r'),'Find the <b>area</b> of this circle.',r*r,['Area = π × radius²',`π × ${r}² = ${r*r}π`],['ms-circle','ms-area']);},
 ()=>{const r=R(3,12);return O('<div class="ch-big">⭕</div>',`A circle has an area of <b>${r*r}π cm²</b>. Find its <b>radius</b>.`,r,['Area = π × r²',`r² = ${r*r}`,`r = √${r*r}`],r+' cm',['ms-circle','ms-area','ms-find-missing','ms-in-pi']);},
 ()=>int(()=>{const d=2*R(3,12),r=d/2,v=Math.PI*r*r/2;if(!safe(v,1))return 0;return D(semiF('d = '+d+' cm'),'Find the <b>area</b> of this semicircle.',v,['Area of a semicircle = ½ × π × radius²',`radius = ${d} ÷ 2 = ${r}`,`½ × π × ${r}²`],'cm²',['ms-semicircle','ms-area']);}),
 ()=>int(()=>{const r=R(3,10),s=2*r,v=s*s-Math.PI*r*r;if(!safe(v,1))return 0;return D(cisF(s+' cm'),'A circle just fits inside a square. Find the area of the <b>shaded</b> region.',v,[`Square: ${s} × ${s} = ${s*s}`,`The circle touches all four sides, so its radius = ${s} ÷ 2 = ${r}`,`Circle: π × ${r}²`,'Shaded = square − circle'],'cm²',['ms-circle','ms-area','ms-shaded']);})
]);
const ARCS=[[90,4],[90,6],[90,8],[90,10],[180,5],[180,7],[60,3],[60,6],[60,9],[120,3],[120,6],[120,9],[45,4],[45,8],[270,4],[270,6]];
const SECS=[[90,4],[90,6],[90,8],[90,10],[180,4],[180,6],[60,6],[60,12],[120,3],[120,6],[120,9],[45,4],[45,8],[270,4],[270,2]];
V('CL',[
 ()=>int(()=>{const th=pick([30,40,50,60,70,80,100,120,140,150]),r=R(4,15),v=th/360*2*Math.PI*r;if(!safe(v,1))return 0;return D(sectF(th,th+'°',r+' cm'),'Find the <b>arc length</b> of this sector.',v,[`Arc length = ${th}/360 × 2 × π × ${r}`],'cm',['ms-arc','ms-sector','ms-formula']);}),
 ()=>{const[th,r]=pick(ARCS),c=th*r/180;return P(sectF(th,th+'°',r+' cm'),'Find the <b>arc length</b> of this sector.',c,[`Arc length = ${th}/360 × 2 × π × ${r}`,`= ${c}π`],['ms-arc','ms-sector']);},
 ()=>{const[th,r]=pick(ARCS),c=th*r/180;return O(sectF(th,'?',r+' cm'),`A sector has a radius of <b>${r} cm</b> and an arc length of <b>${c}π cm</b>. Find the angle <b>?</b> at the centre, in degrees.`,th,[`Arc length = θ/360 × 2 × π × ${r}`,`${c}π = θ/360 × ${2*r}π`,`θ = ${c} × 360 ÷ ${2*r}`],th+'°',['ms-arc','ms-sector','ms-find-angle','ms-in-pi']);},
 ()=>int(()=>{const th=pick([40,60,90,120,150,200,240]),r=R(4,12),v=th/360*2*Math.PI*r+2*r;if(!safe(v,1))return 0;return D(sectF(th,th+'°',r+' cm'),'Find the <b>perimeter</b> of this sector (the arc and the two straight edges).',v,[`Arc = ${th}/360 × 2 × π × ${r}`,`Two straight edges = 2 × ${r} = ${2*r}`,'Perimeter = arc + two radii'],'cm',['ms-sector','ms-perimeter','ms-arc']);})
]);
V('CT',[
 ()=>int(()=>{const th=pick([30,40,50,60,70,80,100,120,140,150]),r=R(4,15),v=th/360*Math.PI*r*r;if(!safe(v,1))return 0;return D(sectF(th,th+'°',r+' cm'),'Find the <b>area</b> of this sector.',v,[`Area = ${th}/360 × π × ${r}²`],'cm²',['ms-sector','ms-area','ms-formula']);}),
 ()=>{const[th,r]=pick(SECS),c=th*r*r/360;return P(sectF(th,th+'°',r+' cm'),'Find the <b>area</b> of this sector.',c,[`Area = ${th}/360 × π × ${r}²`,`= ${c}π`],['ms-sector','ms-area']);},
 ()=>{const[th,r]=pick(SECS),c=th*r*r/360;return O(sectF(th,'?',r+' cm'),`A sector has a radius of <b>${r} cm</b> and an area of <b>${c}π cm²</b>. Find the angle <b>?</b> at the centre, in degrees.`,th,[`Area = θ/360 × π × ${r}²`,`${c}π = θ/360 × ${r*r}π`,`θ = ${c} × 360 ÷ ${r*r}`],th+'°',['ms-sector','ms-area','ms-find-angle','ms-in-pi']);},
 ()=>int(()=>{const r=R(3,14),v=Math.PI*r*r/4;if(!safe(v,1))return 0;return D(sectF(90,'90°',r+' cm'),'Find the <b>area</b> of this quarter circle.',v,['A quarter circle is ¼ of a whole circle',`¼ × π × ${r}²`],'cm²',['ms-quarter','ms-area','ms-sector']);})
]);
/* ===== volume ===== */
V('VC',[
 ()=>{const l=R(3,12),w=R(2,8),h=R(2,8);return O(cuboidF(l+' cm',h+' cm',w+' cm'),'Find the <b>volume</b> of this cuboid.',l*w*h,['Volume = length × width × height',`${l} × ${w} × ${h}`],l*w*h+' cm³',['ms-volume','ms-cuboid','ms-formula']);},
 ()=>{const s=R(2,10);return O(cuboidF(s+' cm',s+' cm',s+' cm'),'Find the <b>volume</b> of this cube.',s*s*s,['A cube has all edges equal','Volume = side × side × side',`${s} × ${s} × ${s}`],s*s*s+' cm³',['ms-volume','ms-cube']);},
 ()=>{const l=R(3,10),w=R(2,8),h=R(2,8),V_=l*w*h;return O(cuboidF(l+' cm','?',w+' cm'),`This cuboid has a volume of <b>${V_} cm³</b>. Find the height <b>?</b>`,h,['Volume = length × width × height, so height = volume ÷ (length × width)',`${V_} ÷ (${l} × ${w}) = ${V_} ÷ ${l*w}`],h+' cm',['ms-volume','ms-cuboid','ms-find-missing']);},
 ()=>{const l=half(2,8),w=half(2,6),h=half(2,6),V_=l*w*h;if(Math.abs(V_*100-Math.round(V_*100))>1e-9)return 0;return O(cuboidF(f(l)+' cm',f(h)+' cm',f(w)+' cm'),'Find the <b>volume</b> of this cuboid.',V_,['Volume = length × width × height',`${f(l)} × ${f(w)} × ${f(h)}`],f(V_)+' cm³',['ms-volume','ms-cuboid','ms-decimals']);}
].map(g=>()=>int(g)));
V('VP',[
 ()=>{const b=2*R(2,6),h=R(3,8),l=R(4,12);return O(prismTri(b+' cm',h+' cm','',l+' cm'),'Find the <b>volume</b> of this triangular prism.',b*h/2*l,['Volume = area of cross-section × length',`Cross-section (triangle) = ½ × ${b} × ${h} = ${b*h/2}`,`${b*h/2} × ${l}`],b*h/2*l+' cm³',['ms-volume','ms-prism','ms-triangle']);},
 ()=>{const A=R(6,40),l=R(3,12);return O(prismTrap('','','','',l+' cm','A = '+A+' cm²'),'This prism has a cross-section with the area shown. Find its <b>volume</b>.',A*l,['Volume = area of cross-section × length',`${A} × ${l}`],A*l+' cm³',['ms-volume','ms-prism','ms-formula']);},
 ()=>int(()=>{const a=R(3,7),b=a+R(2,6),h=R(3,8),l=R(4,10);if((a+b)*h%2)return 0;const A=(a+b)*h/2;return O(prismTrap(a+' cm',b+' cm','',h+' cm',l+' cm'),'Find the <b>volume</b> of this prism. The cross-section is a trapezium.',A*l,[`Cross-section = ½ × (${a} + ${b}) × ${h} = ${A}`,'Volume = area of cross-section × length',`${A} × ${l}`],A*l+' cm³',['ms-volume','ms-prism','ms-trapezium']);}),
 ()=>int(()=>{const W=R(8,12),H=R(7,10),w=R(2,W-3),h=R(2,H-3),l=R(3,9),A=W*H-w*h;return O(prismL(W+' cm',H+' cm',w+' cm',h+' cm',l+' cm'),'Find the <b>volume</b> of this prism. The cross-section is an L-shape.',A*l,[`Cross-section = ${W} × ${H} − ${w} × ${h} = ${A}`,'Volume = area of cross-section × length',`${A} × ${l}`],A*l+' cm³',['ms-volume','ms-prism','ms-lshape','ms-compound']);}),
 ()=>{const A=R(5,30),l=R(3,12),V_=A*l;return O(prismTrap('','','','','?','A = '+A+' cm²'),`A prism has a cross-section area of <b>${A} cm²</b> and a volume of <b>${V_} cm³</b>. Find its length <b>?</b>`,l,['Volume = cross-section area × length, so length = volume ÷ area',`${V_} ÷ ${A}`],l+' cm',['ms-volume','ms-prism','ms-find-missing']);}
]);
V('VY',[
 ()=>int(()=>{const r=R(2,10),h=R(3,14),v=Math.PI*r*r*h;if(!safe(v,1))return 0;return D(cylF('r = '+r+' cm','h = '+h+' cm'),'Find the <b>volume</b> of this cylinder.',v,['Volume = π × radius² × height',`π × ${r}² × ${h}`],'cm³',['ms-volume','ms-cylinder','ms-formula']);}),
 ()=>int(()=>{const d=2*R(2,10),r=d/2,h=R(3,14),v=Math.PI*r*r*h;if(!safe(v,1))return 0;return D(cylF('d = '+d+' cm','h = '+h+' cm'),'Find the <b>volume</b> of this cylinder.',v,['The formula uses the radius, so halve the diameter first',`r = ${d} ÷ 2 = ${r}`,`π × ${r}² × ${h}`],'cm³',['ms-volume','ms-cylinder','ms-radius-diam']);}),
 ()=>{const r=R(2,9),h=R(3,12);return P(cylF('r = '+r+' cm','h = '+h+' cm'),'Find the <b>volume</b> of this cylinder.',r*r*h,['Volume = π × radius² × height',`π × ${r}² × ${h} = ${r*r*h}π`],['ms-volume','ms-cylinder']);},
 ()=>{const r=R(2,5),h=R(2,10),c=r*r*h;return O(cylF('r = '+r+' cm','h = ?'),`A cylinder has a radius of <b>${r} cm</b> and a volume of <b>${c}π cm³</b>. Find its height <b>h</b>.`,h,[`π × ${r}² × h = ${c}π`,`${r*r} × h = ${c}`,`h = ${c} ÷ ${r*r}`],h+' cm',['ms-volume','ms-cylinder','ms-find-missing','ms-in-pi']);}
]);
V('VU',[
 ()=>int(()=>{const l=pick([20,25,40,50,100]),w=pick([10,20,25,40,50]),h=pick([10,20,25,30,40]),v=l*w*h/1000;if(Math.abs(v*100-Math.round(v*100))>1e-9)return 0;return O(cuboidF(l+' cm',h+' cm',w+' cm'),`A tank is <b>${l} cm</b> long, <b>${w} cm</b> wide and <b>${h} cm</b> tall. How many <b>litres</b> of water does it hold when full? (1 litre = 1000 cm³)`,v,[`Volume = ${l} × ${w} × ${h} = ${l*w*h} cm³`,'1000 cm³ = 1 litre',`${l*w*h} ÷ 1000`],f(v)+' litres',['ms-volume','ms-cuboid','ms-capacity','ms-units']);}),
 ()=>{const l=R(4,12),w=R(3,8),h=R(1,3);return O(cuboidF(l+' m',h+' m',w+' m'),`A pool is <b>${l} m</b> long, <b>${w} m</b> wide and <b>${h} m</b> deep. How many <b>litres</b> does it hold? (1 m³ = 1000 litres)`,l*w*h*1000,[`Volume = ${l} × ${w} × ${h} = ${l*w*h} m³`,'1 m³ = 1000 litres',`${l*w*h} × 1000`],l*w*h*1000+' litres',['ms-volume','ms-cuboid','ms-capacity','ms-units']);},
 ()=>{const v=pick([2,3,4,5,6,8]);return O('<div class="ch-big">📦</div>',`A box has a volume of <b>${v} m³</b>. What is its volume in <b>cm³</b>?`,v*1e6,['1 m = 100 cm, so 1 m³ = 100 × 100 × 100 = 1 000 000 cm³',`${v} × 1 000 000`],(v*1e6).toLocaleString('en-GB')+' cm³',['ms-volume','ms-units']);},
 ()=>{const L=pick([1.5,2,2.5,3,4,0.5,0.75]);return O('<div class="ch-big">🧴</div>',`A bottle holds <b>${L} litres</b>. How many <b>cm³</b> is that? (1 litre = 1000 cm³)`,L*1000,['1 litre = 1000 cm³',`${L} × 1000`],L*1000+' cm³',['ms-volume','ms-capacity','ms-units']);}
]);
/* ===== surface area ===== */
V('SC',[
 ()=>{const l=R(3,10),w=R(2,8),h=R(2,8);return O(cuboidF(l+' cm',h+' cm',w+' cm'),'Find the <b>total surface area</b> of this cuboid.',2*(l*w+l*h+w*h),['A cuboid has 3 pairs of matching faces',`Top and bottom: 2 × ${l} × ${w} = ${2*l*w}`,`Front and back: 2 × ${l} × ${h} = ${2*l*h}`,`Left and right: 2 × ${w} × ${h} = ${2*w*h}`],2*(l*w+l*h+w*h)+' cm²',['ms-sa','ms-cuboid','ms-formula']);},
 ()=>{const s=R(2,10);return O(cuboidF(s+' cm',s+' cm',s+' cm'),'Find the <b>total surface area</b> of this cube.',6*s*s,['A cube has 6 identical square faces',`One face: ${s} × ${s} = ${s*s}`,`6 × ${s*s}`],6*s*s+' cm²',['ms-sa','ms-cube']);},
 ()=>{const l=R(4,12),w=R(3,8),h=R(2,8);return O(cuboidF(l+' cm',h+' cm',w+' cm'),`An open box (<b>no lid</b>) is ${l} cm long, ${w} cm wide and ${h} cm tall. Find the area of cardboard needed to make it.`,l*w+2*l*h+2*w*h,[`Base: ${l} × ${w} = ${l*w}`,`Two long sides: 2 × ${l} × ${h} = ${2*l*h}`,`Two short sides: 2 × ${w} × ${h} = ${2*w*h}`,'No lid, so no top face'],(l*w+2*l*h+2*w*h)+' cm²',['ms-sa','ms-cuboid','ms-open','ms-word']);},
 ()=>int(()=>{const l=R(3,10),w=R(2,8),h=R(2,8),S=2*(l*w+l*h+w*h);return O(cuboidF(l+' cm','?',w+' cm'),`A cuboid has a length of <b>${l} cm</b>, a width of <b>${w} cm</b> and a total surface area of <b>${S} cm²</b>. Find the height <b>?</b>`,h,[`2 × (${l}×${w} + ${l}h + ${w}h) = ${S}`,`${l*w} + ${l+w}h = ${S/2}`,`${l+w}h = ${S/2-l*w}`],h+' cm',['ms-sa','ms-cuboid','ms-find-missing','ms-algebra']);}),
 ()=>int(()=>{const l=half(2,8),w=half(2,6),h=half(2,6),S=2*(l*w+l*h+w*h);if(Math.abs(S*100-Math.round(S*100))>1e-9)return 0;return O(cuboidF(f(l)+' cm',f(h)+' cm',f(w)+' cm'),'Find the <b>total surface area</b> of this cuboid.',S,[`Top and bottom: 2 × ${f(l)} × ${f(w)} = ${f(2*l*w)}`,`Front and back: 2 × ${f(l)} × ${f(h)} = ${f(2*l*h)}`,`Left and right: 2 × ${f(w)} × ${f(h)} = ${f(2*w*h)}`],f(S)+' cm²',['ms-sa','ms-cuboid','ms-decimals']);})
]);
const TRIP=[[3,4,5],[5,12,13],[6,8,10],[9,12,15],[8,15,17]];
V('SP',[
 ()=>{const k=pick([1,2,3]),a=3*k,b=4*k,c=5*k,l=R(4,10);return O(prismTri(b+' cm',a+' cm',c+' cm',l+' cm'),'Find the <b>total surface area</b> of this triangular prism.',a*b+(a+b+c)*l,[`Two triangle ends: 2 × ½ × ${b} × ${a} = ${a*b}`,`Three rectangles share the length ${l}: (${b} + ${a} + ${c}) × ${l} = ${(a+b+c)*l}`,'Add the ends and the rectangles'],(a*b+(a+b+c)*l)+' cm²',['ms-sa','ms-prism','ms-triangle']);},
 ()=>{const[a,b,c]=pick(TRIP),l=R(4,10);return O(prismTri(b+' cm',a+' cm','?',l+' cm'),'Find the <b>total surface area</b> of this triangular prism. The sloping side is not given.',a*b+(a+b+c)*l,[`Sloping side (Pythagoras): √(${a}² + ${b}²) = √${a*a+b*b} = ${c}`,`Two triangle ends: 2 × ½ × ${b} × ${a} = ${a*b}`,`Rectangles: (${b} + ${a} + ${c}) × ${l} = ${(a+b+c)*l}`],(a*b+(a+b+c)*l)+' cm²',['ms-sa','ms-prism','ms-triangle','ms-pythag']);},
 ()=>{const[d,h,s]=pick([[3,4,5],[6,8,10],[5,12,13]]),a=R(3,7),b=a+2*d,l=R(4,9);return O(prismTrap(a+' cm',b+' cm',s+' cm',h+' cm',l+' cm'),'Find the <b>total surface area</b> of this prism. The ends are trapezium shapes.',(a+b)*h+(a+b+2*s)*l,[`Two trapezium ends: 2 × ½ × (${a} + ${b}) × ${h} = ${(a+b)*h}`,`Perimeter of the end: ${a} + ${b} + ${s} + ${s} = ${a+b+2*s}`,`Rectangles: ${a+b+2*s} × ${l} = ${(a+b+2*s)*l}`],((a+b)*h+(a+b+2*s)*l)+' cm²',['ms-sa','ms-prism','ms-trapezium']);}
]);
V('SY',[
 ()=>int(()=>{const r=R(2,9),h=R(3,14),v=2*Math.PI*r*h;if(!safe(v,1))return 0;return D(cylF('r = '+r+' cm','h = '+h+' cm'),'Find the <b>curved surface area</b> of this cylinder (not the circular ends).',v,['The curved surface unrolls into a rectangle','Width = circumference = 2 × π × r, height = h','Curved area = 2 × π × r × h',`2 × π × ${r} × ${h}`],'cm²',['ms-sa','ms-cylinder','ms-curved']);}),
 ()=>int(()=>{const r=R(2,9),h=R(3,14),v=2*Math.PI*r*r+2*Math.PI*r*h;if(!safe(v,1))return 0;return D(cylF('r = '+r+' cm','h = '+h+' cm'),'Find the <b>total surface area</b> of this cylinder (curved surface and both circular ends).',v,[`Two circles: 2 × π × ${r}²`,`Curved surface: 2 × π × ${r} × ${h}`,'Add them'],'cm²',['ms-sa','ms-cylinder','ms-formula']);}),
 ()=>{const r=R(2,8),h=R(3,12);return P(cylF('r = '+r+' cm','h = '+h+' cm'),'Find the <b>total surface area</b> of this cylinder.',2*r*r+2*r*h,[`Two circles: 2 × π × ${r}² = ${2*r*r}π`,`Curved surface: 2 × π × ${r} × ${h} = ${2*r*h}π`,'Add them'],['ms-sa','ms-cylinder']);},
 ()=>int(()=>{const r=R(3,10),h=R(4,14),v=Math.PI*r*r+2*Math.PI*r*h;if(!safe(v,1))return 0;return D(cylF('r = '+r+' cm','h = '+h+' cm'),'A tin can has <b>no lid</b> (open at the top). Find the area of metal needed to make it.',v,[`One circle (the base): π × ${r}²`,`Curved surface: 2 × π × ${r} × ${h}`,'Add them'],'cm²',['ms-sa','ms-cylinder','ms-open','ms-word']);})
]);
/* ===== Higher: pyramids, cones, spheres ===== */
V('PV',[
 ()=>{const b=pick([3,6,9,12]),h=R(4,12);return O(pyrF(b+' cm',h+' cm'),`Find the <b>volume</b> of this pyramid. It has a square base of side <b>${b} cm</b>.`,b*b*h/3,['Volume of a pyramid = ⅓ × base area × height',`Base area = ${b} × ${b} = ${b*b}`,`⅓ × ${b*b} × ${h}`],b*b*h/3+' cm³',['ms-volume','ms-pyramid','ms-formula']);},
 ()=>{const l=R(4,10),w=R(3,8),h=pick([3,6,9,12]);return O(pyrF(l+' × '+w+' cm',h+' cm'),`A pyramid has a rectangular base <b>${l} cm by ${w} cm</b> and a height of <b>${h} cm</b>. Find its <b>volume</b>.`,l*w*h/3,['Volume = ⅓ × base area × height',`Base area = ${l} × ${w} = ${l*w}`,`⅓ × ${l*w} × ${h}`],l*w*h/3+' cm³',['ms-volume','ms-pyramid']);}
]);
V('PC',[
 ()=>int(()=>{const r=pick([2,3,4,5,6,9]),h=R(3,12);if((r*r*h)%3)return 0;return P(coneF('r = '+r+' cm',h+' cm'),'Find the <b>volume</b> of this cone.',r*r*h/3,['Volume of a cone = ⅓ × π × r² × h',`⅓ × π × ${r}² × ${h} = ${r*r*h/3}π`],['ms-volume','ms-cone']);}),
 ()=>{const[r,h,l]=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15]]);return P(coneF('r = '+r+' cm',h+' cm','l = '+l+' cm'),'Find the <b>curved surface area</b> of this cone. (l is the slant height.)',r*l,['Curved surface area = π × r × l',`π × ${r} × ${l} = ${r*l}π`],['ms-sa','ms-cone','ms-curved','ms-slant']);},
 ()=>{const[r,h,l]=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15]]);return P(coneF('r = '+r+' cm','','l = '+l+' cm'),'Find the <b>total surface area</b> of this cone, including its circular base. (l is the slant height.)',r*r+r*l,[`Curved surface: π × ${r} × ${l} = ${r*l}π`,`Circular base: π × ${r}² = ${r*r}π`,'Add them'],['ms-sa','ms-cone','ms-slant']);}
]);
V('PS',[
 ()=>{const r=pick([3,6,9]);return P(sphF('r = '+r+' cm'),'Find the <b>volume</b> of this sphere.',4*r*r*r/3,['Volume of a sphere = 4/3 × π × r³',`4/3 × π × ${r}³ = ${4*r*r*r/3}π`],['ms-volume','ms-sphere']);},
 ()=>{const r=R(2,12);return P(sphF('r = '+r+' cm'),'Find the <b>surface area</b> of this sphere.',4*r*r,['Surface area of a sphere = 4 × π × r²',`4 × π × ${r}² = ${4*r*r}π`],['ms-sa','ms-sphere']);},
 ()=>int(()=>{const r=R(2,10),v=4/3*Math.PI*r*r*r;if(!safe(v,1))return 0;return D(sphF('r = '+r+' cm'),'Find the <b>volume</b> of this sphere.',v,['Volume of a sphere = 4/3 × π × r³',`4/3 × π × ${r}³`],'cm³',['ms-volume','ms-sphere']);}),
 ()=>{const r=pick([3,6,9]);return P(sphF('r = '+r+' cm',1),'Find the <b>volume</b> of this hemisphere.',2*r*r*r/3,['A hemisphere is half a sphere','Volume = ½ × 4/3 × π × r³ = 2/3 × π × r³',`2/3 × π × ${r}³ = ${2*r*r*r/3}π`],['ms-volume','ms-hemisphere']);},
 ()=>{const r=R(2,10);return P(sphF('r = '+r+' cm',1),'Find the <b>total surface area</b> of this solid hemisphere, including the flat circular face.',3*r*r,[`Curved part: ½ × 4π × ${r}² = ${2*r*r}π`,`Flat circle: π × ${r}² = ${r*r}π`,'Add them'],['ms-sa','ms-hemisphere']);}
]);
V('FS',[
 ()=>{const r=pick([3,6]),h=R(4,10),c=r*r*h+2*r*r*r/3;return P(cylF('r = '+r+' cm','h = '+h+' cm','hemi'),'A solid is a <b>cylinder with a hemisphere</b> on top. Find its total <b>volume</b>.',c,[`Cylinder: π × ${r}² × ${h} = ${r*r*h}π`,`Hemisphere: 2/3 × π × ${r}³ = ${2*r*r*r/3}π`,'Add the two parts'],['ms-volume','ms-composite','ms-cylinder','ms-hemisphere']);},
 ()=>{const r=pick([2,3,4,5,6]),h1=R(3,9),h2=3*R(1,4),c=r*r*h1+r*r*h2/3;return P(cylF('r = '+r+' cm','h = '+h1+' cm','cone'),`A solid is a <b>cylinder with a cone</b> on top. The cylinder has height ${h1} cm and the cone has height <b>${h2} cm</b>. Find the total <b>volume</b>.`,c,[`Cylinder: π × ${r}² × ${h1} = ${r*r*h1}π`,`Cone: ⅓ × π × ${r}² × ${h2} = ${r*r*h2/3}π`,'Add the two parts'],['ms-volume','ms-composite','ms-cylinder','ms-cone']);},
 ()=>int(()=>{const l=R(8,14),w=R(6,10),h=R(5,9),r=pick([1,2,3]),v=l*w*h-Math.PI*r*r*h;if(!safe(v,1))return 0;return D(cuboidF(l+' cm',h+' cm',w+' cm',1),`A cuboid <b>${l} cm by ${w} cm by ${h} cm</b> has a cylindrical hole of radius <b>${r} cm</b> drilled straight through its height. Find the volume of the solid that is left.`,v,[`Cuboid: ${l} × ${w} × ${h} = ${l*w*h}`,`Hole (a cylinder): π × ${r}² × ${h}`,'Left = cuboid − hole'],'cm³',['ms-volume','ms-composite','ms-hole','ms-cylinder']);})
]);
V('FR',[
 ()=>int(()=>{const H=pick([6,9,12,18]),Rr=pick([3,6,9]),k=1/2;const big=Rr*Rr*H/3,v=big*(1-k*k*k);if(Math.abs(v*100-Math.round(v*100))>1e-9)return 0;return P(coneF('R = '+Rr+' cm',H+' cm','',0.5,'cut off'),`A cone with base radius <b>${Rr} cm</b> and height <b>${H} cm</b> has its top cut off <b>halfway up</b> by a cut parallel to the base. The small cone removed is similar to the big one. Find the <b>volume of the frustum</b> that is left.`,v,[`Big cone: ⅓ × π × ${Rr}² × ${H} = ${f(big)}π`,`The small cone has half the height and half the radius: radius ${f(Rr/2)}, height ${f(H/2)}`,`Small cone: ⅓ × π × ${f(Rr/2)}² × ${f(H/2)} = ${f(big/8)}π`,'Frustum = big cone − small cone'],['ms-volume','ms-frustum','ms-cone','ms-composite']);}),
 ()=>int(()=>{const H=pick([9,12,18]),Rr=pick([3,6,9]),k=1/3,big=Rr*Rr*H/3,v=big*(1-k*k*k);if(Math.abs(v*100-Math.round(v*100))>1e-9)return 0;return P(coneF('R = '+Rr+' cm',H+' cm','',0.33,'cut off'),`A cone with base radius <b>${Rr} cm</b> and height <b>${H} cm</b> has a small cone cut from the top. The small cone is similar to the big one and its height is <b>one third</b> of the big cone's height. Find the <b>volume of the frustum</b> that is left.`,v,[`Big cone: ⅓ × π × ${Rr}² × ${H} = ${f(big)}π`,`Small cone: every length is ⅓ of the big cone's, so its volume is (⅓)³ = 1/27 of it = ${f(big/27)}π`,'Frustum = big cone − small cone'],['ms-volume','ms-frustum','ms-cone','ms-composite']);})
]);
/* ===== boss mixes ===== */
const MIXES={B1:['AR','AT','AP','AZ','AL','AC','AS','CA','CC'],B2:['VC','VP','VY','VU','PV','PC','FS'],B3:['SC','SP','SY','CC','CA','PS','CL','CT']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});

/* ---------- entries: one per variant (difficulty 1-10 each), named "skill · easy|medium|hard" ---------- */
const SK=[
 ['Perimeter of a rectangle','PR',[1,2,1,2]],['Perimeter: find a missing length','PM',[2,2,3,3]],['Perimeter of compound shapes','PL',[3,4,4]],['Perimeter with algebra','PA',[5,5,6]],
 ['Area of a rectangle','AR',[1,2,2]],['Area of a triangle','AT',[2,2,3,3,4]],['Area of a parallelogram','AP',[3,3,3]],['Area of a trapezium','AZ',[4,5,5,5]],['Area units','AU',[4,4,5]],
 ['Area of L-shapes','AL',[4,4,3,5]],['Area of compound shapes','AC',[5,6]],['Shaded areas','AS',[4,5,6]],
 ['Parts of a circle','CP',[1,1,2]],['Circumference of a circle','CC',[3,3,3,4,5,5]],['Area of a circle','CA',[3,4,4,5,5,6]],
 ['Arc length','CL',[6,7,8,7]],['Area of a sector','CT',[6,7,8,6]],
 ['Volume of a cuboid','VC',[1,1,2,3]],['Volume of a prism','VP',[3,3,4,4,4]],['Volume of a cylinder','VY',[4,4,4,5]],['Volume and capacity units','VU',[4,4,5,3]],
 ['Surface area of a cuboid','SC',[2,2,3,5,4]],['Surface area of a prism','SP',[5,6,7]],['Surface area of a cylinder','SY',[4,4,5,5]],
 ['Volume of a pyramid','PV',[6,6]],['Cones','PC',[7,7,8]],['Spheres and hemispheres','PS',[7,7,7,8,8]],['Composite solids','FS',[8,8,8]],['Frustums','FR',[9,9]],
 ['Area boss mix','B1',null,7],['Volume boss mix','B2',null,8],['Surface area and circles boss mix','B3',null,8]
];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds)ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(s);return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__ms={QT,POOL,ENT,VN};

REG.push({id:'measure',name:'Measure Master',emoji:'📏',color:'#2f9e44',cat:'Geometry',qmeta,
 desc:'GCSE area, perimeter, volume and surface area: rectangles, triangles, parallelograms, trapeziums, compound shapes, circles, sectors, prisms, cylinders, pyramids, cones and spheres. Every question is easy, medium or hard.',
 skills:['perimeter','area of 2D shapes','compound and shaded areas','circles and sectors','volume of prisms and cylinders','surface area','pyramids, cones and spheres','units'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'Read the question and look at the picture (not drawn to scale). Tap the box, use the calculator pad to work it out, then press ✓. Wrong? Keep trying: after three tries you get a hint. "In terms of π" questions: type the number in front of π.',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="26" width="46" height="34"/><circle cx="86" cy="43" r="22"/><path d="M10 70H56M86 70H86"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:false,dot:true,compact:true,calc:true,retry:true,winTitle:'Measure master!'});}});
})();
