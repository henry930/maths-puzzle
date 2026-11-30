/* ---------- Trig Trail: right-angled trigonometry (GCSE) ----------
   One question = one level. The questions live in src/trigdata.js (generated from data/trig-questions.json, which an
   independent script re-checks: tools/verify_trig_bank.py). The first time a level is played you get the checked question;
   "Try another" / "Play again" gives a fresh variant (new angle and length) for the "find a side" and bearing levels.
   The game grows one knowledge point at a time: see RELEASED in tools/make-trig-src.js. */
(function(){
const TAG={
 'tg-label':['label the sides','認邊'],'tg-opp':['opposite','對邊'],'tg-adj':['adjacent','鄰邊'],'tg-hyp':['hypotenuse','斜邊'],
 'tg-angle-a':['angle at A','A 角'],'tg-angle-b':['angle at B','B 角'],
 'tg-choose-ratio':['choose sin, cos or tan','揀 sin、cos 定 tan'],'tg-choose-for-side':['…to find a side','求邊'],'tg-choose-for-angle':['…to find an angle','求角'],
 'tg-sin':['sin','sin'],'tg-cos':['cos','cos'],'tg-tan':['tan','tan'],'tg-soh-cah-toa':['SOH CAH TOA','SOH CAH TOA'],
 'tg-fraction':['ratio as a fraction','比值寫成分數'],'tg-find-side':['find a side','求邊長'],
 'tg-find-opp':['find the opposite','求對邊'],'tg-find-adj':['find the adjacent','求鄰邊'],'tg-find-hyp':['find the hypotenuse','求斜邊'],
 'tg-unknown-top':['unknown on top','未知數喺上面'],'tg-unknown-bottom':['unknown underneath','未知數喺下面'],
 'tg-decimals':['decimal lengths','小數長度'],'tg-bearing':['bearings','方位角'],
 'tg-find-angle':['find an angle','求角'],'tg-inverse':['inverse sin, cos, tan','反三角函數'],'tg-inverse-button':['the inverse button','用反函數鍵'],
 'tg-context':['real-life triangles','生活中嘅三角形'],'tg-isosceles':['isosceles triangle','等腰三角形'],'tg-rectangle':['rectangle diagonal','長方形對角線'],
 'tg-ramp':['ramps','斜坡'],'tg-ladder':['ladders','梯子'],
 'tg-exact':['exact values','精確值'],'tg-exact-value':['exact trig values','三角函數精確值'],'tg-exact-angle':['angle from an exact value','由精確值求角'],
 'tg-exact-length':['exact lengths','精確長度'],'tg-exact-combine':['add or multiply exact values','精確值加或乘'],
 'tg-deg-0':['0°','0°'],'tg-deg-30':['30°','30°'],'tg-deg-45':['45°','45°'],'tg-deg-60':['60°','60°'],'tg-deg-90':['90°','90°'],
 'tg-elevation':['angle of elevation','仰角'],'tg-depression':['angle of depression','俯角'],'tg-concept':['meaning of the angle','角嘅意思'],
 'tg-alternate':['elevation = depression','仰角等於俯角'],'tg-find-height':['find a height','求高度'],'tg-find-distance':['find a distance','求距離'],'tg-eye-level':['add eye level','加眼睛高度'],
 'tg-sine-rule':['sine rule','正弦定理'],'tg-cosine-rule':['cosine rule','餘弦定理'],'tg-area-sin':['area = ½ab sin C','面積 = ½ab sin C'],
 'tg-choose-rule':['choose the rule','揀公式'],'tg-recall-formula':['recall the formula','記公式'],'tg-obtuse':['obtuse angle','鈍角'],
 'tg-aas':['two angles and a side','兩角一邊'],'tg-ssa':['two sides and a non-included angle','兩邊及非夾角'],'tg-sas':['two sides and the angle between','兩邊夾角'],'tg-sss':['three sides','三邊'],
 'tg-find-area':['find the area','求面積'],
 'tg-3d':['3D shapes','立體圖形'],'tg-cuboid':['cuboid','長方體'],'tg-pyramid':['pyramid','角錐'],'tg-space-diagonal':['space diagonal','空間對角線'],
 'tg-sloping-edge':['sloping edge','斜稜'],'tg-angle-base':['angle with the base','同底面嘅夾角'],
 'tg-graph-value':['values from the graph','由圖像讀值'],'tg-graph-solve':['solve using the graph','用圖像解方程'],'tg-graph-feature':['features of the graph','圖像特徵'],
 'tg-graph-max':['maximum value','最大值'],'tg-graph-min':['minimum value','最小值'],'tg-graph-period':['period','週期'],'tg-graph-count':['number of solutions','解嘅數目'],'tg-identity':['trig identities','三角恆等式']
};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'shape',en:TAG[k][0],zh:TAG[k][1]};});

const rad=d=>d*Math.PI/180,sinD=d=>Math.sin(rad(d)),cosD=d=>Math.cos(rad(d)),tanD=d=>Math.tan(rad(d));
const NAME={opp:'BC',adj:'AC',hyp:'AB'},WORD={opp:'opposite',adj:'adjacent',hyp:'hypotenuse'},MNEM={sin:'SOH',cos:'CAH',tan:'TOA'};
const NUMER={sin:'opp',cos:'adj',tan:'opp'};                                   /* the side on top of each ratio */
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(s);return isNaN(v)?null:{v,n:null,d:1};};
const tie=x=>{const t=x*10,f=t-Math.floor(t);return Math.abs(f-.5)<.04;};      /* too close to a rounding boundary: choose other numbers */
const r1=x=>Math.round(x*10)/10;
const exH=lines=>lines.map(l=>esc(l)).join('<br>');
const optH=t=>/^\d+\/\d+$/.test(t)?t.replace(/^(\d+)\/(\d+)$/,'<span class="fr"><i>$1</i><i>$2</i></span>'):esc(t);

/* ---- right-angled triangle picture (angle at A, right angle at C, a = BC opposite, b = AC adjacent, c = AB hypotenuse) ---- */
function figSvg(f){
  if(!f)return '';
  if(f.type==='triangle')return f.rightAngleAt==='C'?rtSvg(f):triSvg(f);
  if(f.type==='scene')return rtSvg(f,f.kind||'slope');
  if(f.type==='cuboid')return cuboidSvg(f);
  if(f.type==='pyramid')return pyramidSvg(f);
  if(f.type==='graph')return graphSvg(f);
  return '';
}
const q1=n=>+n.toFixed(1);
const TXT=(x,y,t,anchor,unk)=>`<text x="${q1(x)}" y="${q1(y)}" class="an-t${unk?' unk':''}" text-anchor="${anchor||'middle'}">${t}</text>`;
const SHOW=(v,U)=>v==='?'?'?':v+(U||'');
/* right-angled triangle (a plain triangle, or a scene: elevation / depression / slope) */
function rtSvg(f,scene){
  const sh=f.show||{},U=f.unit?' '+f.unit:'';
  let asp=f.aspect;
  if(!asp&&f.tri)asp=f.tri.a/f.tri.b;
  if(!asp){const n=k=>typeof sh[k]==='number'?sh[k]:null,a=n('a'),b=n('b'),c=n('c');
    asp=typeof sh.A==='number'?tanD(sh.A):typeof sh.B==='number'?1/tanD(sh.B):a&&b?a/b:a&&c&&c>a?a/Math.sqrt(c*c-a*a):b&&c&&c>b?Math.sqrt(c*c-b*b)/b:.75;}
  asp=Math.max(.4,Math.min(2.4,asp));
  let W=170,H=W*asp;if(H>112){H=112;W=H/asp;}
  const Ax=44,Ay=150,Cx=Ax+W,Cy=150,By=Cy-H,Bx=Cx;
  const al=Math.atan2(H,W)*180/Math.PI;                                          /* drawn angle at A */
  const P=(cx,cy,r,d)=>[cx+r*Math.cos(rad(d)),cy-r*Math.sin(rad(d))],q=n=>+n.toFixed(1);
  const arc=(cx,cy,r,a0,a1,cls)=>{const s=P(cx,cy,r,a0),e=P(cx,cy,r,a1);return`<path d="M${q(s[0])} ${q(s[1])}A${r} ${r} 0 0 0 ${q(e[0])} ${q(e[1])}" class="an-a${cls?' '+cls:''}"/>`;};
  const val=k=>sh[k]==null?null:sh[k]==='?'?'?':(typeof sh[k]==='number'?sh[k]:sh[k]);
  const txt=(x,y,t,anchor,unk)=>`<text x="${q(x)}" y="${q(y)}" class="an-t${unk?' unk':''}" text-anchor="${anchor||'middle'}">${t}</text>`;
  let s=`<polygon points="${Ax},${Ay} ${Cx},${Cy} ${Bx},${By}" class="an-poly"/><path d="M${Cx-12} ${Cy}V${Cy-12}H${Cx}" class="an-tick"/>`;
  if(!scene)s+=txt(Ax-14,Ay+5,'A','middle')+txt(Cx+12,Cy+16,'C','middle')+txt(Bx+12,By-2,'B','middle');
  /* sides */
  const sideT=(k,x,y,anchor)=>{const v=val(k);if(v==null)return '';return txt(x,y,v==='?'?'?':v+U,anchor,v==='?');};
  s+=sideT('b',(Ax+Cx)/2,Cy+20,'middle')+sideT('a',Cx+10,(By+Cy)/2+5,'start');
  {const L=Math.hypot(W,H),mx=(Ax+Bx)/2-12*H/L,my=(Ay+By)/2-12*W/L;s+=sideT('c',mx,my,'end');}
  /* angles: a number, a '?', or a marked θ */
  const angT=(at,a0,a1,cx,cy)=>{const v=val(at),mk=f.markAngle===at;if(v==null&&!mk)return '';
    const m=(a0+a1)/2,p=P(cx,cy,at==='A'?50:38,m);
    return arc(cx,cy,at==='A'?28:22,a0,a1,mk?'mk':'')+txt(p[0],p[1]+5,mk&&v==null?'θ':v==='?'?'?':v+'°','middle',mk||v==='?');};
  if(scene==='depression'){                                                       /* the angle is measured down from the horizontal at the top (equal to the angle at A) */
    const v=val('A'),m=180+al/2,pp=P(Bx,By,52,m);
    s+=`<line x1="${Bx}" y1="${By}" x2="${Math.max(12,Ax-24)}" y2="${By}" class="tg-dash"/>`+arc(Bx,By,34,180,180+al)+txt(pp[0],pp[1]+5,v==='?'?'?':v+'°','middle',v==='?');
    s+=`<text x="${Ax-4}" y="${Ay-6}" class="tg-em" text-anchor="middle">⛵</text><text x="${Bx-2}" y="${By-6}" class="tg-em" text-anchor="middle">🧍</text>`;
  }else{
    s+=angT('A',0,al,Ax,Ay);if(!scene)s+=angT('B',180+al,270,Bx,By);
    if(scene==='elevation')s+=`<text x="${Ax-8}" y="${Ay-4}" class="tg-em" text-anchor="middle">🧍</text>`;
  }
  if(scene)s=`<line x1="8" y1="${Cy}" x2="272" y2="${Cy}" class="tg-gr"/>`+s;
  if(scene)s+=`<text x="272" y="14" class="tg-cap" text-anchor="end">${{elevation:'angle of elevation',depression:'angle of depression',slope:''}[scene]||''}</text>`;
  return`<svg viewBox="0 0 280 185" class="an-svg tg-svg">${s}</svg>`;
}

/* a general triangle drawn to scale from f.tri (sides a,b,c opposite A,B,C); f.show says which values are printed */
function triSvg(f){
  const t=f.tri,sh=f.show||{},U=f.unit?' '+f.unit:'';if(!t)return '';
  const A=[0,0],B=[t.c,0],C=[t.b*cosD(t.A),t.b*sinD(t.A)];
  const minx=Math.min(0,C[0]),maxx=Math.max(t.c,C[0]),k=Math.min(180/(maxx-minx),118/C[1]);
  const ox=140-(minx+maxx)/2*k,P=v=>[ox+v[0]*k,152-v[1]*k],pA=P(A),pB=P(B),pC=P(C),cen=[(pA[0]+pB[0]+pC[0])/3,(pA[1]+pB[1]+pC[1])/3];
  const val=key=>sh[key]==null?null:sh[key];
  let s=`<polygon points="${pA} ${pB} ${pC}" class="an-poly"/>`;
  const out=(p,d)=>{const dx=p[0]-cen[0],dy=p[1]-cen[1],L=Math.hypot(dx,dy)||1;return[p[0]+dx/L*d,p[1]+dy/L*d];};
  [['A',pA],['B',pB],['C',pC]].forEach(([n,p])=>{const o=out(p,15);s+=TXT(o[0],o[1]+5,n);});
  const side=(key,p,q)=>{const v=val(key);if(v==null)return '';const m=[(p[0]+q[0])/2,(p[1]+q[1])/2],dx=m[0]-cen[0],dy=m[1]-cen[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;
    return TXT(m[0]+ux*9,m[1]+uy*9+(uy>.5?11:uy<-.5?-1:5),SHOW(v,v==='?'?'':U),ux>.5?'start':ux<-.5?'end':'middle',v==='?');};
  s+=side('a',pB,pC)+side('b',pA,pC)+side('c',pA,pB);
  const ang=(key,V,P1,P2)=>{const v=val(key);if(v==null)return '';
    const d1=Math.atan2(P1[1]-V[1],P1[0]-V[0])*180/Math.PI,d2=Math.atan2(P2[1]-V[1],P2[0]-V[0])*180/Math.PI;let dl=((d2-d1+540)%360)-180;
    const r=20,e1=[V[0]+r*Math.cos(rad(d1)),V[1]+r*Math.sin(rad(d1))],e2=[V[0]+r*Math.cos(rad(d2)),V[1]+r*Math.sin(rad(d2))];
    const m=d1+dl/2,rr=Math.abs(dl)<45?50:36,tp=[V[0]+rr*Math.cos(rad(m)),V[1]+rr*Math.sin(rad(m))];
    return`<path d="M${q1(e1[0])} ${q1(e1[1])}A${r} ${r} 0 0 ${dl>0?1:0} ${q1(e2[0])} ${q1(e2[1])}" class="an-a"/>`+TXT(tp[0],tp[1]+5,v==='?'?'?':v+'°','middle',v==='?');};
  s+=ang('A',pA,pB,pC)+ang('B',pB,pC,pA)+ang('C',pC,pA,pB);
  return`<svg viewBox="0 0 280 185" class="an-svg tg-svg">${s}</svg>`;
}
/* cuboid in oblique view: front face l × h, depth w going up-right */
function cuboidSvg(f){
  const l=f.l,w=f.w,h=f.h,U=f.unit?' '+f.unit:'',k=Math.min(165/(l+w*.5),112/(h+w*.38));
  const x0=62,y0=158,X=(a,b,c)=>[x0+a*k+b*k*.5,y0-c*k-b*k*.38];             /* a along l, b along w (depth), c up h */
  const pt=p=>`${q1(p[0])},${q1(p[1])}`,L=(p,q,cls)=>`<line x1="${q1(p[0])}" y1="${q1(p[1])}" x2="${q1(q[0])}" y2="${q1(q[1])}" class="${cls||'tg-ed'}"/>`;
  const v={};[0,l].forEach(a=>[0,w].forEach(b=>[0,h].forEach(c=>{v[a+','+b+','+c]=X(a,b,c);})));
  const g=(a,b,c)=>v[a+','+b+','+c];
  let s=`<polygon points="${pt(g(0,0,0))} ${pt(g(l,0,0))} ${pt(g(l,0,h))} ${pt(g(0,0,h))}" class="an-poly"/><polygon points="${pt(g(0,0,h))} ${pt(g(l,0,h))} ${pt(g(l,w,h))} ${pt(g(0,w,h))}" class="an-poly tg-top"/><polygon points="${pt(g(l,0,0))} ${pt(g(l,w,0))} ${pt(g(l,w,h))} ${pt(g(l,0,h))}" class="an-poly tg-side"/>`;
  s+=L(g(0,0,0),g(0,w,0),'tg-hid')+L(g(0,w,0),g(l,w,0),'tg-hid')+L(g(0,w,0),g(0,w,h),'tg-hid');
  s+=TXT((g(0,0,0)[0]+g(l,0,0)[0])/2,g(0,0,0)[1]+17,l+U)+TXT(g(0,0,0)[0]-8,(g(0,0,0)[1]+g(0,0,h)[1])/2+5,h+U,'end')+TXT((g(l,0,0)[0]+g(l,w,0)[0])/2+14,(g(l,0,0)[1]+g(l,w,0)[1])/2+14,w+U,'start');
  const F=g(0,0,0),Hh=g(l,w,h),G=g(l,w,0);
  s+=L(F,Hh,'tg-dg');
  if(f.ask==='diagonal-base-angle'){
    s+=L(F,G,'tg-hid')+L(G,Hh,'tg-hid');
    const d1=Math.atan2(G[1]-F[1],G[0]-F[0])*180/Math.PI,d2=Math.atan2(Hh[1]-F[1],Hh[0]-F[0])*180/Math.PI,r=30,e1=[F[0]+r*Math.cos(rad(d1)),F[1]+r*Math.sin(rad(d1))],e2=[F[0]+r*Math.cos(rad(d2)),F[1]+r*Math.sin(rad(d2))];
    s+=`<path d="M${q1(e1[0])} ${q1(e1[1])}A${r} ${r} 0 0 0 ${q1(e2[0])} ${q1(e2[1])}" class="an-a mk"/>`+TXT(F[0]+50,F[1]-18,'θ','middle',1);
  }else s+=TXT((F[0]+Hh[0])/2-12,(F[1]+Hh[1])/2-8,'?','middle',1);
  return`<svg viewBox="0 0 280 185" class="an-svg tg-svg">${s}</svg>`;
}
/* square-based pyramid: base side s, height h */
function pyramidSvg(f){
  const sd=f.s,h=f.h,U=f.unit?' '+f.unit:'',k=Math.min(120/sd,100/h),x0=44,y0=150;
  const X=(a,b)=>[x0+a*k+b*k*.55,y0-b*k*.4],F0=X(0,0),F1=X(sd,0),B1=X(sd,sd),B0=X(0,sd),O=X(sd/2,sd/2),T=[O[0],O[1]-h*k];
  const pt=p=>`${q1(p[0])},${q1(p[1])}`,L=(p,q,cls)=>`<line x1="${q1(p[0])}" y1="${q1(p[1])}" x2="${q1(q[0])}" y2="${q1(q[1])}" class="${cls||'tg-ed'}"/>`;
  let s=`<polygon points="${pt(F0)} ${pt(F1)} ${pt(B1)} ${pt(B0)}" class="an-poly tg-top"/><polygon points="${pt(F0)} ${pt(F1)} ${pt(T)}" class="an-poly"/><polygon points="${pt(F1)} ${pt(B1)} ${pt(T)}" class="an-poly tg-side"/>`;
  s+=L(B0,F0,'tg-hid')+L(B0,B1,'tg-hid')+L(B0,T,'tg-hid')+L(T,O,'tg-hid');
  s+=TXT((F0[0]+F1[0])/2,F0[1]+17,sd+U)+TXT(O[0]+6,(O[1]+T[1])/2+5,h+U,'start');
  s+=L(F0,T,'tg-dg');
  if(f.ask==='edge-angle'){
    s+=L(F0,O,'tg-hid');
    const d1=Math.atan2(O[1]-F0[1],O[0]-F0[0])*180/Math.PI,d2=Math.atan2(T[1]-F0[1],T[0]-F0[0])*180/Math.PI,r=30,e1=[F0[0]+r*Math.cos(rad(d1)),F0[1]+r*Math.sin(rad(d1))],e2=[F0[0]+r*Math.cos(rad(d2)),F0[1]+r*Math.sin(rad(d2))];
    s+=`<path d="M${q1(e1[0])} ${q1(e1[1])}A${r} ${r} 0 0 0 ${q1(e2[0])} ${q1(e2[1])}" class="an-a mk"/>`+TXT(F0[0]+48,F0[1]-24,'θ','middle',1);
  }else s+=TXT((F0[0]+T[0])/2-14,(F0[1]+T[1])/2,'?','middle',1);
  return`<svg viewBox="0 0 280 185" class="an-svg tg-svg">${s}</svg>`;
}
/* graph of y = amp·fn(x) + off for 0° ≤ x ≤ 360°, with an optional point (pt) or a horizontal line (k) */
function graphSvg(f){
  const fn=f.fn,amp=f.amp||1,off=f.off||0,tn=fn==='tan',X0=34,X1=266,Yc=92,
    ymax=tn?3:Math.ceil(amp+off),ymin=tn?-3:Math.floor(-amp+off),sc=Math.min(58/Math.max(Math.abs(ymax),Math.abs(ymin),1),58),
    X=d=>X0+d/360*(X1-X0),Y=v=>Yc-v*sc,F=d=>{const r=rad(d);return fn==='sin'?amp*Math.sin(r)+off:fn==='cos'?amp*Math.cos(r)+off:Math.tan(r);};
  let s=`<line x1="${X0}" y1="${Yc}" x2="${X1+6}" y2="${Yc}" class="tg-ax"/><line x1="${X0}" y1="${Y(ymax)-6}" x2="${X0}" y2="${Y(ymin)+6}" class="tg-ax"/>`;
  [0,90,180,270,360].forEach(d=>{s+=`<line x1="${X(d)}" y1="${Yc-3}" x2="${X(d)}" y2="${Yc+3}" class="tg-ax"/>`+(d?TXT(X(d),Yc+(fn==='cos'&&d===180||fn==='sin'&&d===270?-8:15),d+'°','middle').replace('class="an-t"','class="tg-tk"'):'');});
  for(let v=ymin;v<=ymax;v++)if(v)s+=`<line x1="${X0-3}" y1="${Y(v)}" x2="${X0+3}" y2="${Y(v)}" class="tg-ax"/>`+TXT(X0-6,Y(v)+4,v,'end').replace('class="an-t"','class="tg-tk"');
  if(f.k!=null)s+=`<line x1="${X0}" y1="${Y(f.k)}" x2="${X1}" y2="${Y(f.k)}" class="tg-dash"/>`+TXT(X1-2,Y(f.k)-6,'y = '+f.k,'end').replace('class="an-t"','class="tg-tk"');
  let d='',pen=false;
  for(let a=0;a<=360;a+=2){const y=F(a);if(tn&&(Math.abs(y)>3.4||Math.abs(a-90)<1||Math.abs(a-270)<1)){pen=false;continue;}d+=(pen?'L':'M')+q1(X(a))+' '+q1(Y(y));pen=true;}
  s+=`<path d="${d}" class="tg-cv"/>`;
  if(tn)[90,270].forEach(a=>{s+=`<line x1="${X(a)}" y1="${Y(3.3)}" x2="${X(a)}" y2="${Y(-3.3)}" class="tg-dash"/>`;});
  if(f.pt!=null){const y=F(f.pt);s+=`<line x1="${X(f.pt)}" y1="${Yc}" x2="${X(f.pt)}" y2="${Y(y)}" class="tg-dash"/><circle cx="${X(f.pt)}" cy="${Y(y)}" r="4.5" class="tg-pt"/>`;}
  s+=TXT(X1+4,Yc+4,'x','start').replace('class="an-t"','class="tg-tk"')+TXT(X0+8,14,'y','start').replace('class="an-t"','class="tg-tk"');
  return`<svg viewBox="0 0 280 185" class="an-svg tg-svg">${s}</svg>`;
}

/* ---- fresh numbers for the replayable levels ---- */
function solveSide(known,find,th,kv){
  let a,b,c;
  if(known==='hyp'){c=kv;a=c*sinD(th);b=c*cosD(th);}else if(known==='opp'){a=kv;c=a/sinD(th);b=a/tanD(th);}else{b=kv;a=b*tanD(th);c=b/cosD(th);}
  return{opp:a,adj:b,hyp:c}[find];
}
function sideText(v,th,kv,val){
  const name=NAME[v.find],top=NUMER[v.fn]===v.find;
  const eq=top?[`${v.fn} ${th}° = ${name} / ${kv}`,`${name} = ${kv} × ${v.fn} ${th}°`]:[`${v.fn} ${th}° = ${kv} / ${name}`,`${name} = ${kv} ÷ ${v.fn} ${th}°`];
  return{
    prompt:`In triangle ABC, angle C = 90°, angle A = ${th}° and ${NAME[v.known]} = ${kv} ${v.unit}. Find ${name}. Give your answer to 1 decimal place.`,
    explain:[`From angle A: ${NAME[v.known]} is the ${WORD[v.known]}, ${name} is the ${WORD[v.find]}.`,`You know the ${WORD[v.known]} and want the ${WORD[v.find]} → ${v.fn} (${MNEM[v.fn]}).`,...eq],
    figure:{type:'triangle',rightAngleAt:'C',unit:v.unit,show:{C:90,A:th,[{opp:'a',adj:'b',hyp:'c'}[v.known]]:kv,[{opp:'a',adj:'b',hyp:'c'}[v.find]]:'?'}}};
}
/* ---------- fresh numbers for every other numeric question ("Try another") ----------
   The same question with new numbers: the numbers that can change are q.vals (found in the prompt exactly once each), the solver
   is chosen by q.vt, the prompt/explanation/figure are rewritten with the new numbers, and the answer is worked out again. */
const dec=x=>(String(x).split('.')[1]||'').length;
const jl=x=>{const d=dec(x);let y=+(x*(.8+Math.random()*.45)).toFixed(d);if(d===0)y=Math.max(3,Math.round(y));return y;};
const ja=(x,lo,hi)=>Math.max(lo,Math.min(hi,x+pick([-4,-3,-2,-1,1,2,3,4])));
const rnd=(x,d)=>{const f=Math.pow(10,d);return Math.round(x*f+1e-9)/f;};
const tieD=(x,d)=>{const t=x*Math.pow(10,d),f=t-Math.floor(t);return Math.abs(f-.5)<.04;};
const deg=r=>r*180/Math.PI;
function rtSolve(g){                                  /* right angle at C: a opposite A, b adjacent, c hypotenuse; know two of a, b, c, A, B */
  let A=g.A!=null?g.A:g.B!=null?90-g.B:null,a=g.a,b=g.b,c=g.c;
  if(A!=null){if(a!=null){b=a/tanD(A);c=a/sinD(A);}else if(b!=null){a=b*tanD(A);c=b/cosD(A);}else if(c!=null){a=c*sinD(A);b=c*cosD(A);}else return null;}
  else if(a!=null&&b!=null)c=Math.hypot(a,b);
  else if(a!=null&&c!=null){if(c<=a)return null;b=Math.sqrt(c*c-a*a);}
  else if(b!=null&&c!=null){if(c<=b)return null;a=Math.sqrt(c*c-b*b);}
  else return null;
  if(A==null)A=deg(Math.atan2(a,b));
  return{a,b,c,A,B:90-A,C:90};
}
function triSolve(g){                                 /* any triangle: know three of a, b, c, A, B, C (sides opposite their capital letters) */
  const L=['A','B','C'],opp={a:'A',b:'B',c:'C'},ang=L.filter(k=>g[k]!=null),sd=['a','b','c'].filter(k=>g[k]!=null);
  if(ang.length+sd.length!==3||!sd.length)return null;
  let t={};
  if(ang.length===2){                                  /* two angles and a side */
    const m=L.find(k=>g[k]==null),A3=180-ang.reduce((x,k)=>x+g[k],0);if(A3<=5)return null;
    t=Object.assign({},g);t[m]=A3;const K=g[sd[0]]/sinD(t[opp[sd[0]]]);
    return{A:t.A,B:t.B,C:t.C,a:K*sinD(t.A),b:K*sinD(t.B),c:K*sinD(t.C)};}
  if(ang.length===1){
    const X=ang[0],x=X.toLowerCase();
    if(g[x]!=null){                                    /* two sides and an angle opposite one of them: the other angle is acute */
      const y=sd.find(k=>k!==x),Y=opp[y],sv=g[y]*sinD(g[X])/g[x];if(sv>.99)return null;
      const Yv=deg(Math.asin(sv)),Z=180-g[X]-Yv,z=L.find(k=>k!==X&&k!==Y);if(Z<=3)return null;
      const K=g[x]/sinD(g[X]);const r={[X]:g[X],[Y]:Yv,[z]:Z};return{A:r.A,B:r.B,C:r.C,a:K*sinD(r.A),b:K*sinD(r.B),c:K*sinD(r.C)};}
    const [p,q]=sd,third=L.map(k=>k.toLowerCase()).find(k=>k!==p&&k!==q);   /* two sides and the angle between them */
    const r=Math.sqrt(g[p]*g[p]+g[q]*g[q]-2*g[p]*g[q]*cosD(g[X]));const S={a:g.a,b:g.b,c:g.c};S[third]=r;
    return withAngles(S);}
  return withAngles({a:g.a,b:g.b,c:g.c});
}
function withAngles(S){
  const ca=(x,y,z)=>(y*y+z*z-x*x)/(2*y*z),A=ca(S.a,S.b,S.c),B=ca(S.b,S.a,S.c),C=ca(S.c,S.a,S.b);
  if([A,B,C].some(v=>!(v>-.995&&v<.995)))return null;
  return Object.assign({A:deg(Math.acos(A)),B:deg(Math.acos(B)),C:deg(Math.acos(C))},S);
}
const subst=(text,map)=>{const ks=Object.keys(map);if(!ks.length)return text;
  return text.replace(new RegExp('(?<![\\d.])('+ks.map(k=>k.replace('.','\\.')).join('|')+')(?![\\d]|\\.\\d)','g'),m=>map[m]);};
const r4=x=>+x.toFixed(4);
function genNew(q){                                   /* → {nv: new values, x: unrounded answer, S: solved triangle|null, fig changes} or null */
  const keys=Object.keys(q.vals),nv={};
  if(q.vt==='eq'){nv.ang=R(10,70);if(nv.ang===q.vals.ang)return null;return{nv,x:nv.ang};}
  if(q.vt==='rt'){
    const hasAng=keys.some(k=>k==='A'||k==='B');
    keys.forEach(k=>{nv[k]=(k==='A'||k==='B')?ja(q.vals[k],12,78):jl(q.vals[k]);});
    if(!hasAng&&nv.c!=null&&nv.c<=Math.max(nv.a||0,nv.b||0)*1.08)return null;
    const S=rtSolve(nv);if(!S||S.A<8||S.A>82)return null;
    return{nv,S,x:S[q.ask]+(q.extra||0)};}
  if(q.vt==='tri'){
    keys.forEach(k=>{const v=q.vals[k];nv[k]=/[ABC]/.test(k)?(v>90?R(Math.max(95,v-4),Math.min(150,v+4)):ja(v,20,80)):jl(v);});
    const S=triSolve(nv);if(!S||[S.A,S.B,S.C].some(v=>v<8||v>168))return null;
    if(/[ABC]/.test(q.ask)&&(S[q.ask]>90)!==(q.answer.value>90))return null;
    return{nv,S,x:S[q.ask]};}
  if(q.vt==='area'){
    const g={};
    if(q.ask==='area'){keys.forEach(k=>{const v=q.vals[k];nv[k]=k==='C'?(v>90?R(100,150):ja(v,20,80)):jl(v);});const S=triSolve(nv);if(!S)return null;return{nv,S,x:.5*nv.a*nv.b*sinD(nv.C)};}
    if(q.ask==='C'){nv.a=jl(q.vals.a);nv.b=jl(q.vals.b);const Ct=R(20,70);nv.area=Math.round(.5*nv.a*nv.b*sinD(Ct));if(nv.area<5)return null;
      const sv=2*nv.area/(nv.a*nv.b);if(sv>.97||sv<.2)return null;const C=deg(Math.asin(sv));const S=triSolve({a:nv.a,b:nv.b,C});return S?{nv,S,x:C}:null;}
    if(q.ask==='b'){nv.a=jl(q.vals.a);nv.C=ja(q.vals.C,25,75);const bT=+(q.answer.value*(.8+Math.random()*.45)).toFixed(1);nv.area=Math.round(.5*nv.a*bT*sinD(nv.C));if(nv.area<5)return null;
      const b=2*nv.area/(nv.a*sinD(nv.C));const S=triSolve({a:nv.a,b,C:nv.C});return S?{nv,S,x:b}:null;}
    return null;}
  if(q.vt==='3d'){
    keys.forEach(k=>{nv[k]=Math.max(2,Math.min(16,q.vals[k]+pick([-3,-2,-1,1,2,3])));});
    if(new Set(Object.values(nv)).size!==keys.length)return null;
    const sd=q.solid,ak=q.ask;let x;
    if(sd.type==='cuboid'){const base=Math.hypot(nv.l,nv.w);x=ak==='space-diagonal'?Math.sqrt(nv.l*nv.l+nv.w*nv.w+nv.h*nv.h):deg(Math.atan(nv.h/base));}
    else{const half=nv.s/Math.SQRT2;x=ak==='edge'?Math.hypot(half,nv.h):deg(Math.atan(nv.h/half));}
    if(/angle/.test(ak)&&(x<15||x>75))return null;
    return{nv,x};}
  return null;
}
function genVariant(q){
  const dp=+((/(\d+) decimal place/.exec(q.prompt)||[])[1]||(q.answer.dp!=null?q.answer.dp:1));
  for(let i=0;i<200;i++){
    const r=genNew(q);if(!r||!isFinite(r.x))continue;
    const ans=rnd(r.x,dp);if(tieD(r.x,dp)||ans===q.answer.value||!(ans>0))continue;
    const map={};Object.keys(q.vals).forEach(k=>{map[String(q.vals[k])]=String(r.nv[k]);});
    let fig=null;
    if(q.figure){fig=JSON.parse(JSON.stringify(q.figure));
      if(fig.show)for(const k in fig.show)if(typeof fig.show[k]==='number'&&r.nv[k]!=null)fig.show[k]=r.nv[k];
      if(fig.type==='cuboid'||fig.type==='pyramid')for(const k of ['l','w','h','s'])if(r.nv[k]!=null)fig[k]=r.nv[k];
      if(r.S){fig.tri={a:r4(r.S.a),b:r4(r.S.b),c:r4(r.S.c),A:r4(r.S.A),B:r4(r.S.B),C:r4(r.S.C)};if(fig.aspect!=null)fig.aspect=+(r.S.a/r.S.b).toFixed(2);}}
    return{ans,prompt:subst(q.prompt,map),explain:q.vexplain.map(l=>subst(l,map)),figure:fig};
  }
  return null;
}
function variantOf(q){
  if(q.vt)return genVariant(q);
  const v=q.variant;if(!v)return null;
  if(v.t==='side'){
    const dec=(String(v.kv).split('.')[1]||'').length;
    for(let i=0;i<80;i++){
      const th=Math.max(12,Math.min(78,v.theta+pick([-4,-3,-2,-1,1,2,3,4])));
      let kv=+(v.kv*(.8+Math.random()*.5)).toFixed(dec);if(dec===0)kv=Math.max(2,Math.round(kv));if(!(kv>0)||(th===v.theta&&kv===v.kv))continue;
      const val=solveSide(v.known,v.find,th,kv);if(tie(val))continue;
      const t=sideText(v,th,kv,val);t.ans=r1(val);return t;
    }
    return null;
  }
  if(v.t==='bearing'){
    for(let i=0;i<80;i++){
      const d=R(10,40),b=R(15,85),val=v.dir==='north'?d*cosD(b):d*sinD(b);if(tie(val)||(d===v.d&&b===v.b))continue;
      return{ans:r1(val),prompt:`A ship sails ${d} km on a bearing of ${String(b).padStart(3,'0')}°. How far ${v.dir} of its starting point is it? Give your answer to 1 decimal place.`,
        explain:['Draw a north line and the bearing angle measured clockwise from north.','Make a right-angled triangle with the sailed distance as the hypotenuse.',v.dir==='north'?`North = ${d} × cos ${b}°`:`East = ${d} × sin ${b}°`],figure:null};
    }
  }
  return null;
}

/* ---- one question object for mountQuiz ---- */
function build(q,v){
  const prompt=v?v.prompt:q.prompt,fig=v&&v.figure!==undefined?v.figure:q.figure,lines=(v?v.explain:q.explain).slice();
  const meta={v:1,tags:q.tags.slice(),diff:q.diff,score:q.diff,qt:q.id,eq:plain(prompt)};
  const base={k:q.id,vis:fig?figSvg(fig):'<div class="ch-big">🧭</div>',q:esc(prompt),meta};
  if(q.kind==='numeric'){
    const ans=v?v.ans:q.answer.value,u=q.answer.unit;
    const dm=/(\d+) decimal place/.exec(prompt);   /* "to 1 decimal place" → a long calculator answer that rounds to it is accepted */
    return Object.assign(base,{ans,dp:dm?+dm[1]:null,ex:exH(lines)+`<br><b>Answer: ${ans}${u?' '+u:''}</b>`});
  }
  const opts=q.options;meta.opts=opts;meta.correct=q.correct;
  const cur=Object.assign(base,{ans:q.correct,start:-1,nopad:true,chosen:null,ex:exH(lines)+`<br><b>Answer: ${esc(opts[q.correct])}</b>`,
    after(root,api){
      const box=root.querySelector('#chp');if(!box)return;const done=cur.chosen!=null;
      box.className='tg-opts';
      const tried=cur.tried||[];                                          /* options already tried (wrong) stay greyed out; the player keeps trying */
      box.innerHTML=opts.map((o,i)=>{const wrongTry=tried.includes(i)&&i!==q.correct;return`<button class="tg-opt${done?(i===q.correct?' good':wrongTry?' bad':i===cur.chosen?' bad':' dim'):wrongTry?' bad':''}" data-i="${i}"${i===q.correct?' data-ok="1"':''}${done||wrongTry?' disabled':''}>${optH(o)}</button>`;}).join('');
      if(!done)box.querySelectorAll('.tg-opt').forEach(b=>{b.onclick=()=>{cur.chosen=+b.dataset.i;api.set(cur.chosen);api.submit();};});
    }});
  return cur;
}
const plays={};
const QT={};
TRIGQ.forEach((q,i)=>{QT['L'+(i+1)]=()=>{const n=plays[i]=(plays[i]||0)+1;return build(q,n>1?variantOf(q):null);};});
const LV=TRIGQ.map(q=>q.skill+' · '+q.difficulty);
const qmeta=lv=>{const q=TRIGQ[lv-1];return{tags:q.tags.slice(),sometimes:[],types:[q.id],diff:q.diff,score:q.diff};};
const qq=(key,cur)=>cur.meta;
window.__trig={QT,TRIGQ,variantOf,figSvg,solveSide,build,rtSolve,triSolve,subst};

REG.push({id:'trig',name:'Trig Trail',emoji:'🧭',color:'#1864ab',cat:'Geometry',qmeta,
 desc:'GCSE trigonometry from the ground up: name the sides, learn SOH CAH TOA, find sides and angles, exact values, elevation and depression, then the sine rule, cosine rule, area ½ab sin C, 3D problems and the trig graphs. Every question is easy, medium or hard.',
 skills:['naming the sides','SOH CAH TOA','sin, cos, tan as fractions','finding a side','finding an angle','exact values','elevation and depression','sine rule','cosine rule','area with sine','3D trigonometry','trig graphs','bearings'],levels:LV,unit:'Question',
 how:'Read the question and look at the figure. Wrong? Just keep trying: after three tries you get a hint. Some questions ask you to tap an answer; others ask for a number (tap the box, use the calculator or type it, then press ✓). Number questions open a calculator: work it out, then type your answer (a long decimal that rounds correctly is fine). Lengths and angles are rounded to 1 decimal place unless the question says otherwise.',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 68H104V14Z"/><path d="M92 68V56H104"/><path d="M30 68A18 18 0 0 0 26 59"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:['L'+lv],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Trig tracker!'});}});
})();
