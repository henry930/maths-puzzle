/* ---------- Histogram Hunt: frequency polygons, histograms and frequency density ----------
   Perpendicular and angle bisectors, compass arcs, loci (circles, lines, regions), garden and range areas, scale drawings,
   equidistant points on coordinate grids. Answers are numbers typed on the calculator pad. Game id: hist. */
(function(){
const TAG={'hs-poly':['frequency polygons','頻數多邊形'],'hs-read':['reading histograms','讀直方圖'],'hs-fd':['frequency density','頻數密度'],'hs-unequal':['unequal class widths','不等組距'],'hs-est':['estimates from grouped data','分組數據估計'],'hs-med':['median and cumulative frequency','中位數與累積頻數']};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'statistics',en:TAG[k][0],zh:TAG[k][1]};});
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
const defV=(id,arr)=>{DS[id]=arr.map(a=>a[0]);const g=arr.map(a=>()=>int(a[1]));VN[id]=g.length;QT[id]=()=>{const i=R(0,g.length-1),r=g[i]();r.v=id+'.'+i;return r;};g.forEach((f,i)=>{QT[id+'~'+i]=()=>{const r=f();r.v=id+'.'+i;return r;};});};
const pl=(x0,x1,y0,y1)=>FG.plane({x0,x1,y0,y1});
const pt=(x,y)=>`(${sg(x)}, ${sg(y)})`;



const hist=(bars,o)=>{o=o||{};const W=310,Hh=205,L=46,B=32,Tp=18,R=12;const xmin=bars[0].lo,xmax=bars[bars.length-1].hi;const ymax=o.ymax||Math.ceil(Math.max(...bars.map(b=>b.h)));const f=FG.free(W,Hh);
 const X=x=>L+(x-xmin)/(xmax-xmin)*(W-L-R),Y=v=>B+v/ymax*(Hh-B-Tp);const step=o.step||(ymax<=6?1:ymax<=12?2:ymax<=30?5:10);
 const mn=/density/.test(o.ylab||'')?0.5:(ymax<=30?1:0);if(mn)for(let v=mn;v<=ymax+1e-9;v+=mn)f.seg(L,Y(v),W-R,Y(v),'#f1f3f5',false,1);
 for(let v=0;v<=ymax+1e-9;v+=step){f.seg(L,Y(v),W-R,Y(v),'#ced4da',false,1);f.text(L-6,Y(v)-4,String(Math.round(v*100)/100),C.k,'end',11);}
 bars.forEach(b=>{if(b.h>0)f.poly([[b.lo,0],[b.lo,b.h],[b.hi,b.h],[b.hi,0]].map(q=>[X(q[0]),(Y(q[1])-0)]),b.fill||'#a5d8ff',C.a);});
 bars.forEach((b,i)=>{f.text(X(b.lo),B-16,String(b.lo),C.k,'middle',11);if(i===bars.length-1)f.text(X(b.hi),B-16,String(b.hi),C.k,'middle',11);});
 f.text(L+(W-L-R)/2,3,o.xlab||'',C.k,'middle',12);f.text(4,Hh-6,o.ylab||'Frequency',C.k,'start',12);return f.svg();};
const fpoly=(cls,o)=>{o=o||{};const W=310,Hh=205,L=46,B=32,Tp=18,R=12;const xmin=cls[0].lo,xmax=cls[cls.length-1].hi;const ymax=Math.ceil(Math.max(...cls.map(b=>b.f))/5)*5||5;const f=FG.free(W,Hh);
 const X=x=>L+(x-xmin)/(xmax-xmin)*(W-L-R),Y=v=>B+v/ymax*(Hh-B-Tp);const step=ymax<=10?2:ymax<=20?5:10;

 for(let v=1;v<=ymax;v++)f.seg(L,Y(v),W-R,Y(v),'#f1f3f5',false,1);
 for(let v=0;v<=ymax;v+=step){f.seg(L,Y(v),W-R,Y(v),'#ced4da',false,1);f.text(L-6,Y(v)-4,String(v),C.k,'end',11);}
 cls.forEach((b,i)=>{f.text(X(b.lo),B-16,String(b.lo),C.k,'middle',11);if(i===cls.length-1)f.text(X(b.hi),B-16,String(b.hi),C.k,'middle',11);});
 for(let i=0;i<cls.length-1;i++){const a=cls[i],b=cls[i+1];f.seg(X((a.lo+a.hi)/2),Y(a.f),X((b.lo+b.hi)/2),Y(b.f),C.a);}
 cls.forEach(b=>f.pt(X((b.lo+b.hi)/2),Y(b.f),'',C.r));f.text(L+(W-L-R)/2,3,o.xlab||'',C.k,'middle',12);f.text(4,Hh-6,'Frequency',C.k,'start',12);return f.svg();};
const eqCls=()=>{const w=[5,10,10,20][R(0,3)],s=[0,0,10,20,50][R(0,4)],n=rp(4,6);const cls=[];for(let i=0;i<n;i++)cls.push({lo:s+i*w,hi:s+(i+1)*w,f:rp(2,18)});return{cls,w,s,n};};
const eqBars=c=>c.cls.map(k=>({lo:k.lo,hi:k.hi,h:k.f}));
const mk=()=>{let q,t=0;do{q=eqCls();q.cls.forEach(k=>k.f=rp(2,18));t++;}while(new Set(q.cls.map(k=>k.f)).size<q.n&&t<200);return q;};
const unCls=()=>{let lo=[0,10,20,[0,5,10,20][R(0,3)]][R(0,2)];const ws=[5,10,10,15,20,5,10];const n=rp(4,5);const cls=[];for(let i=0;i<n;i++){const w=ws[R(0,ws.length-1)];const fdc=[0.5,1,1.5,2,2.5,3,4][R(0,6)];if((fdc*w)%1)continue;cls.push({lo,hi:lo+w,w,fd:fdc,f:fdc*w});lo+=w;}return cls.length>=3&&new Set(cls.map(k=>k.fd)).size===cls.length&&new Set(cls.map(k=>k.f)).size===cls.length?cls:null;};
const ub=c=>c.map(k=>({lo:k.lo,hi:k.hi,h:k.fd}));
const rngStr=k=>`${k.lo} &lt; x ≤ ${k.hi}`;
const tbl=(cls,col)=>`<table class="nn-t" style="margin:6px auto;border-collapse:collapse"><tr><th style="border:1px solid #999;padding:2px 8px">Class</th><th style="border:1px solid #999;padding:2px 8px">${col||'Frequency'}</th></tr>${cls.map(k=>`<tr><td style="border:1px solid #999;padding:2px 8px">${k.lo} &lt; x ≤ ${k.hi}</td><td style="border:1px solid #999;padding:2px 8px;text-align:center">${k.f}</td></tr>`).join('')}</table>`;
defV('FP',[
 [1,()=>{const w=rp(2,5)*10,lo=rp(0,3)*10;return O(ex(`${lo} &lt; x ≤ ${lo+w}`),`Frequency polygons are plotted at the <b>midpoint</b> of each class. Find the midpoint of the class <b>${lo} &lt; x ≤ ${lo+w}</b>.`,lo+w/2,[`(${lo} + ${lo+w}) ÷ 2`],`${lo+w/2}`,['hs-poly']);}],
 [2,()=>{const w=rp(1,4)*5,lo=rp(0,6)*5;return O(ex(`${lo} &lt; x ≤ ${lo+w}`),`Find the <b>x-coordinate</b> at which the frequency for the class <b>${lo} &lt; x ≤ ${lo+w}</b> is plotted on a frequency polygon.`,lo+w/2,[`Midpoint = (${lo} + ${lo+w}) ÷ 2`],`${lo+w/2}`,['hs-poly']);}],
 [2,()=>{const q=mk();const k=q.cls[R(0,q.n-1)];return O(fpoly(q.cls),`The frequency polygon shows a point plotted for each class. Which class has the <b>highest frequency</b>? Give the <b>frequency</b> of that class.`,Math.max(...q.cls.map(c=>c.f)),[`Highest point on the polygon`],`${Math.max(...q.cls.map(c=>c.f))}`,['hs-poly']);}],
 [3,()=>{const q=mk();const i=R(0,q.n-1),k=q.cls[i];return O(fpoly(q.cls),`The frequency polygon is plotted from a table. Read the frequency of the class <b>${rngStr(k)}</b>.`,k.f,[`Find the point above the midpoint ${(k.lo+k.hi)/2}`],`${k.f}`,['hs-poly']);}],
 [3,()=>{const q=mk();return O(fpoly(q.cls),`Add up the frequencies shown by the points on the polygon. What is the <b>total frequency</b>?`,q.cls.reduce((s,c)=>s+c.f,0),[q.cls.map(c=>c.f).join(' + ')],`${q.cls.reduce((s,c)=>s+c.f,0)}`,['hs-poly']);}],
 [4,()=>{const q=mk();const k=q.cls.reduce((a,b)=>b.f>a.f?b:a);return O(fpoly(q.cls),`The polygon peaks at the <b>modal class</b>. What is the <b>midpoint</b> of the modal class?`,(k.lo+k.hi)/2,[`The highest point is above ${(k.lo+k.hi)/2}`],`${(k.lo+k.hi)/2}`,['hs-poly']);}],
 [3,()=>{const w=rp(2,4)*5;const lo=rp(0,4)*10;const f1=rp(4,12),f2=rp(4,12);return O(ex(`points (${lo+w/2}, ${f1}) and (${lo+w*1.5}, ${f2})`),`Two points of a frequency polygon are <b>(${lo+w/2}, ${f1})</b> and <b>(${lo+w*1.5}, ${f2})</b>. The classes have equal width. What is the <b>class width</b>?`,w,[`${lo+w*1.5} − ${lo+w/2}`],`${w}`,['hs-poly']);}],
 [4,()=>{const q=mk();const t=q.cls.reduce((s,c)=>s+c.f,0);const i=q.n-1;return O(tbl(q.cls),`The table is used to draw a frequency polygon. What is the <b>x-coordinate of the last point</b>?`,(q.cls[i].lo+q.cls[i].hi)/2,[`Midpoint of ${rngStr(q.cls[i])}`],`${(q.cls[i].lo+q.cls[i].hi)/2}`,['hs-poly']);}],
 [5,()=>{const q=mk();const i=R(0,q.n-2);const a=q.cls[i],b=q.cls[i+1];return O(fpoly(q.cls),`What is the <b>difference in frequency</b> between the classes <b>${rngStr(a)}</b> and <b>${rngStr(b)}</b>? (Give a positive number.)`,Math.abs(a.f-b.f),[`${a.f} and ${b.f}`],`${Math.abs(a.f-b.f)}`,['hs-poly']);}],
 [5,()=>{const q=mk();const t=q.cls.reduce((s,c)=>s+c.f,0);return O(fpoly(q.cls),`How many data values are in the <b>first two classes together</b>?`,q.cls[0].f+q.cls[1].f,[`${q.cls[0].f} + ${q.cls[1].f}`],`${q.cls[0].f+q.cls[1].f}`,['hs-poly']);}]
]);
defV('HE',[
 [1,()=>{const q=mk();const k=q.cls[R(0,q.n-1)];return O(hist(eqBars(q)),`The histogram has equal class widths, so the height is the <b>frequency</b>. Read the frequency of the bar <b>${rngStr(k)}</b>.`,k.f,[`The bar reaches ${k.f}`],`${k.f}`,['hs-read']);}],
 [1,()=>{const q=mk();return O(hist(eqBars(q)),`What is the <b>class width</b> of each bar?`,q.w,[`${q.cls[1].lo} − ${q.cls[0].lo}`],`${q.w}`,['hs-read']);}],
 [2,()=>{const q=mk();return O(hist(eqBars(q)),`How many data values are there <b>in total</b>?`,q.cls.reduce((s,c)=>s+c.f,0),[q.cls.map(c=>c.f).join(' + ')],`${q.cls.reduce((s,c)=>s+c.f,0)}`,['hs-read']);}],
 [2,()=>{const q=mk();const k=q.cls.reduce((a,b)=>b.f>a.f?b:a);return O(hist(eqBars(q)),`What is the <b>frequency of the modal class</b> (the tallest bar)?`,k.f,[`The tallest bar`],`${k.f}`,['hs-read']);}],
 [2,()=>{const q=mk();const k=q.cls.reduce((a,b)=>b.f>a.f?b:a);return O(hist(eqBars(q)),`What is the <b>lower boundary</b> of the modal class?`,k.lo,[`The tallest bar starts at ${k.lo}`],`${k.lo}`,['hs-read']);}],
 [3,()=>{const q=mk();const i=R(1,q.n-1);const s=q.cls.slice(0,i).reduce((t,c)=>t+c.f,0);return O(hist(eqBars(q)),`How many values are <b>less than or equal to ${q.cls[i-1].hi}</b>?`,s,[`Add the bars up to ${q.cls[i-1].hi}`],`${s}`,['hs-read']);}],
 [3,()=>{const q=mk();const i=R(1,q.n-1);const s=q.cls.slice(i).reduce((t,c)=>t+c.f,0);return O(hist(eqBars(q)),`How many values are <b>greater than ${q.cls[i-1].hi}</b>?`,s,[`Add the bars from ${q.cls[i].lo} upwards`],`${s}`,['hs-read']);}],
 [3,()=>{const q=mk();const a=R(0,q.n-2),b=a+1;return O(hist(eqBars(q)),`How many values are in the two classes <b>${rngStr(q.cls[a])}</b> and <b>${rngStr(q.cls[b])}</b> together?`,q.cls[a].f+q.cls[b].f,[`${q.cls[a].f} + ${q.cls[b].f}`],`${q.cls[a].f+q.cls[b].f}`,['hs-read']);}],
 [4,()=>{const q=mk();const k=q.cls.reduce((a,b)=>b.f<a.f?b:a);return O(hist(eqBars(q)),`What is the frequency of the class with the <b>lowest frequency</b>?`,k.f,[`The shortest bar`],`${k.f}`,['hs-read']);}],
 [4,()=>{const q=mk();const t=q.cls.reduce((s,c)=>s+c.f,0);const m=Math.max(...q.cls.map(c=>c.f)),n=Math.min(...q.cls.map(c=>c.f));return O(hist(eqBars(q)),`What is the <b>difference</b> between the tallest and shortest bar?`,m-n,[`${m} − ${n}`],`${m-n}`,['hs-read']);}],
 [5,()=>{const q=mk();const t=q.cls.reduce((s,c)=>s+c.f,0);return O(hist(eqBars(q)),`What <b>percentage</b> of all the data values are in the first class? Give your answer to 1 decimal place.`,q.cls[0].f*100/t,[`Total = ${t}`,`${q.cls[0].f} ÷ ${t} × 100`],`${(q.cls[0].f*100/t).toFixed(1)}`,['hs-read'],1);}],
 [5,()=>{const q=mk();const t=q.cls.reduce((s,c)=>s+c.f,0);return O(hist(eqBars(q)),`The bar for the class ${rngStr(q.cls[1])} is made <b>${q.cls[1].f} units</b> tall. How many values <b>are not</b> in that class?`,t-q.cls[1].f,[`Total ${t} − ${q.cls[1].f}`],`${t-q.cls[1].f}`,['hs-read']);}],
 [3,()=>{const q=mk();const f=q.cls[0].f,w=q.w;return O(ex(`bar height ${f}, width ${w}`),`In a histogram with equal widths, the bar for a class of width <b>${w}</b> is <b>${f}</b> tall. What is the frequency of the class?`,f,[`With equal widths, height = frequency`],`${f}`,['hs-read']);}],
 [4,()=>{const n=rp(3,6),f=rp(3,10),w=rp(1,4)*5;return O(ex(`${n} equal bars of height ${f}`),`A histogram has <b>${n} bars</b>, all the same height of <b>${f}</b> (equal class widths). What is the total frequency?`,n*f,[`${n} × ${f}`],`${n*f}`,['hs-read']);}],
 [6,()=>{const q=mk();const t=q.cls.reduce((s,c)=>s+c.f,0);const m=q.cls.reduce((s,c)=>s+c.f*(c.lo+c.hi)/2,0)/t;return O(hist(eqBars(q)),`Estimate the <b>mean</b> using the midpoint of each class. Give your answer to 1 decimal place.`,m,[`Multiply each frequency by its midpoint and add`,`Divide by the total frequency ${t}`],`${m.toFixed(1)}`,['hs-read','hs-est'],1);}]
]);
defV('FD',[
 [3,()=>{const w=rp(2,6)*5,fd=rp(1,5);return O(ex(`frequency ${w*fd}, class width ${w}`),`A class has frequency <b>${w*fd}</b> and class width <b>${w}</b>. Find the <b>frequency density</b>.`,fd,[`FD = frequency ÷ class width`,`${w*fd} ÷ ${w}`],`${fd}`,['hs-fd']);}],
 [3,()=>{const w=rp(2,6)*5,fd=rp(1,5);return O(ex(`FD ${fd}, class width ${w}`),`A class has frequency density <b>${fd}</b> and class width <b>${w}</b>. Find the <b>frequency</b>.`,fd*w,[`frequency = FD × class width`,`${fd} × ${w}`],`${fd*w}`,['hs-fd']);}],
 [4,()=>{const w=rp(2,6)*5,fd=rp(2,5),f=w*fd;return O(ex(`frequency ${f}, FD ${fd}`),`A class has frequency <b>${f}</b> and frequency density <b>${fd}</b>. Find the <b>class width</b>.`,w,[`width = frequency ÷ FD`,`${f} ÷ ${fd}`],`${w}`,['hs-fd']);}],
 [4,()=>{const lo=rp(2,5)*10,w=[5,10,20][R(0,2)],fd=[1,2,3,4][R(0,3)];const f=fd*w;return O(tbl([{lo,hi:lo+w,f}],'Frequency'),`Complete the frequency density for the class <b>${lo} &lt; x ≤ ${lo+w}</b> with frequency <b>${f}</b>.`,fd,[`${f} ÷ ${w}`],`${fd}`,['hs-fd']);}],
 [4,()=>{const c=unCls();if(!c)return null;const k=c[R(0,c.length-1)];return O(hist(ub(c),{ylab:'Frequency density'}),`The histogram has unequal class widths. Find the <b>frequency</b> of the bar <b>${rngStr(k)}</b>.`,k.f,[`Width = ${k.w}`,`FD = ${k.fd}`,`Frequency = ${k.w} × ${k.fd}`],`${k.f}`,['hs-fd','hs-unequal']);}],
 [5,()=>{const c=unCls();if(!c)return null;const t=c.reduce((s,k)=>s+k.f,0);return O(hist(ub(c),{ylab:'Frequency density'}),`Find the <b>total frequency</b> of the data shown in the histogram.`,t,[c.map(k=>`${k.w} × ${k.fd} = ${k.f}`).join(', ')],`${t}`,['hs-fd','hs-unequal']);}],
 [5,()=>{const c=unCls();if(!c)return null;const k=c.reduce((a,b)=>b.fd>a.fd?b:a);return O(hist(ub(c),{ylab:'Frequency density'}),`Which class is the <b>modal class</b> (the class with the greatest <b>frequency density</b>)? Give the <b>lower boundary</b>.`,k.lo,[`The tallest bar is ${rngStr(k)}`],`${k.lo}`,['hs-fd','hs-unequal']);}],
 [5,()=>{const c=unCls();if(!c)return null;const k=c.reduce((a,b)=>b.f>a.f?b:a);return O(hist(ub(c),{ylab:'Frequency density'}),`Which bar has the <b>greatest frequency</b>? Give the <b>frequency</b> of that bar.`,k.f,[`Frequency = width × height`,c.map(x=>`${x.f}`).join(', ')],`${k.f}`,['hs-fd','hs-unequal']);}],
 [6,()=>{const c=unCls();if(!c)return null;const k=c.reduce((a,b)=>b.fd>a.fd?b:a);const j=c.reduce((a,b)=>b.f>a.f?b:a);if(k===j)return null;return O(hist(ub(c),{ylab:'Frequency density'}),`The tallest bar is not always the class with the greatest frequency. Find the <b>greatest frequency</b> of any bar.`,j.f,[`Frequency = width × height for each bar`],`${j.f}`,['hs-fd','hs-unequal']);}],
 [6,()=>{const lo=rp(0,3)*10,w1=rp(1,2)*5,w2=w1*2;const f1=rp(2,4)*w1,f2=rp(2,4)*w2;return O(tbl([{lo,hi:lo+w1,f:f1},{lo:lo+w1,hi:lo+w1+w2,f:f2}]),`Two bars of a histogram: find the <b>frequency density</b> of the <b>second</b> class <b>${lo+w1} &lt; x ≤ ${lo+w1+w2}</b>.`,f2/w2,[`${f2} ÷ ${w2}`],`${f2/w2}`,['hs-fd','hs-unequal']);}],
 [7,()=>{const w1=rp(1,2)*5,w2=2*w1,d2=rp(1,2),d1=d2*rp(2,4),f1=d1*w1,f2=d2*w2;const lo=rp(1,3)*10;return O(tbl([{lo,hi:lo+w1,f:f1},{lo:lo+w1,hi:lo+w1+w2,f:f2}]),`Class 1 has width <b>${w1}</b> and frequency <b>${f1}</b>. Class 2 has width <b>${w2}</b> and frequency <b>${f2}</b>. How many <b>times taller</b> is bar 1 than bar 2? (Use frequency densities.)`,d1/d2,[`FD1 = ${d1}`,`FD2 = ${d2}`,`${d1} ÷ ${d2}`],`${d1/d2}`,['hs-fd','hs-unequal']);}],
 [6,()=>{const w=rp(2,4)*5,h=[0.5,1,1.5,2][R(0,3)];if((h*w)%1)return null;return O(ex(`bar: width ${w}, height ${h}`),`A bar has <b>width ${w}</b> and <b>height ${h}</b> on a frequency density axis. What is the frequency?`,h*w,[`${w} × ${h}`],`${h*w}`,['hs-fd']);}],
 [5,()=>{const w=rp(2,4)*5,f=rp(6,24);return O(ex(`frequency ${f}, width ${w}`),`A class has frequency <b>${f}</b> and width <b>${w}</b>. Find the <b>frequency density</b>. Give your answer to 2 decimal places if needed.`,f/w,[`${f} ÷ ${w}`],`${Math.round(f/w*100)/100}`,['hs-fd'],2);}],
 [6,()=>{const w=rp(2,6)*5,fd=rp(2,5);const f=fd*w;const g=rp(2,6)*5;return O(ex(`FD ${fd}, widths ${w} and ${g}`),`The bar for a class of width <b>${w}</b> has height <b>${fd}</b> (frequency density). A new class of width <b>${g}</b> has the <b>same height</b>. What is its frequency?`,fd*g,[`FD = ${fd}`,`${fd} × ${g}`],`${fd*g}`,['hs-fd']);}]
]);
defV('HU',[
 [5,()=>{const c=unCls();if(!c)return null;const k=c[R(0,c.length-1)];const sub=rp(1,k.w-1);return O(hist(ub(c),{ylab:'Frequency density'}),`Estimate how many values are in the first <b>${sub}</b> units of the bar <b>${rngStr(k)}</b> (assume they are spread evenly).`,k.fd*sub,[`FD = ${k.fd}`,`${k.fd} × ${sub}`],`${k.fd*sub}`,['hs-est','hs-unequal']);}],
 [6,()=>{const c=unCls();if(!c)return null;const i=R(0,c.length-1);const k=c[i];const cut=k.lo+rp(1,k.w-1);const sub=k.hi-cut;const rest=c.slice(i+1).reduce((s,x)=>s+x.f,0);const est=k.fd*sub+rest;return O(hist(ub(c),{ylab:'Frequency density'}),`Estimate how many values are <b>greater than ${cut}</b>. (Assume the data in a bar is spread evenly.)`,est,[`In the bar ${rngStr(k)}: ${k.fd} × ${sub} = ${k.fd*sub}`,`Plus the bars above: ${rest}`],`${est}`,['hs-est','hs-unequal']);}],
 [6,()=>{const c=unCls();if(!c)return null;const t=c.reduce((s,k)=>s+k.f,0);const m=c.reduce((s,k)=>s+k.f*(k.lo+k.hi)/2,0)/t;return O(hist(ub(c),{ylab:'Frequency density'}),`Estimate the <b>mean</b> of the data using the midpoint of each class. Give your answer to 1 decimal place.`,m,[`Find each frequency: ${c.map(k=>k.f).join(', ')}`,`Total = ${t}`,`Mean = Σ(frequency × midpoint) ÷ ${t}`],`${m.toFixed(1)}`,['hs-est','hs-unequal'],1);}],
 [7,()=>{const c=unCls();if(!c)return null;const t=c.reduce((s,k)=>s+k.f,0);let cum=0,k0=null;for(const k of c){if(cum+k.f>=t/2){k0=k;break;}cum+=k.f;}const m=k0.lo+(t/2-cum)/k0.fd;return O(hist(ub(c),{ylab:'Frequency density'}),`Estimate the <b>median</b> (the ${t/2}th value, assuming data are spread evenly within a bar). Give your answer to 1 decimal place.`,m,[`Total = ${t}, half = ${t/2}`,`Values before the median bar: ${cum}`,`Median ≈ ${k0.lo} + (${t/2} − ${cum}) ÷ ${k0.fd}`],`${m.toFixed(1)}`,['hs-med','hs-unequal'],1);}],
 [7,()=>{const c=unCls();if(!c)return null;const t=c.reduce((s,k)=>s+k.f,0);let cum=0,k0=null;for(const k of c){if(cum+k.f>=t/2){k0=k;break;}cum+=k.f;}return O(hist(ub(c),{ylab:'Frequency density'}),`The total frequency is <b>${t}</b>. In which class does the <b>median</b> lie? Give the <b>lower boundary</b> of that class.`,k0.lo,[`The ${t/2}th value`,`Cumulative frequency passes ${t/2} in ${rngStr(k0)}`],`${k0.lo}`,['hs-med','hs-unequal']);}],
 [6,()=>{const c=unCls();if(!c)return null;const i=R(1,c.length-1);const cum=c.slice(0,i).reduce((s,k)=>s+k.f,0);return O(hist(ub(c),{ylab:'Frequency density'}),`How many values are <b>less than or equal to ${c[i-1].hi}</b>? (Use frequency = width × height for each bar.)`,cum,[c.slice(0,i).map(k=>`${k.w} × ${k.fd} = ${k.f}`).join(', ')],`${cum}`,['hs-med','hs-unequal']);}],
 [8,()=>{const c=unCls();if(!c)return null;const t=c.reduce((s,k)=>s+k.f,0);const k=c[0];return O(hist(ub(c),{ylab:'Frequency density'}),`What <b>percentage</b> of the data is in the <b>first class</b>? Give your answer to 1 decimal place.`,k.f*100/t,[`Frequencies: ${c.map(x=>x.f).join(', ')}`,`${k.f} ÷ ${t} × 100`],`${(k.f*100/t).toFixed(1)}`,['hs-fd','hs-unequal'],1);}],
 [7,()=>{const lo=rp(0,3)*10,w1=5,w2=10,w3=20;const f1=rp(2,6)*w1/5,f2=rp(2,8)*w2/5,f3=rp(2,10)*w3/5;return O(tbl([{lo,hi:lo+w1,f:f1},{lo:lo+w1,hi:lo+w1+w2,f:f2},{lo:lo+w1+w2,hi:lo+w1+w2+w3,f:f3}]),`A histogram is drawn from this table. Find the <b>frequency density</b> of the <b>third</b> class. Give your answer to 2 decimal places if needed.`,f3/w3,[`${f3} ÷ ${w3}`],`${Math.round(f3/w3*100)/100}`,['hs-fd','hs-unequal'],2);}],
 [6,()=>{const w=[5,10,20][R(0,2)],d=[1,2,3,4][R(0,3)];const f1=d*w;const t=rp(2,5);return O(ex(`FD ${d} and ${d*t}`),`Class 1: width ${w}, frequency density <b>${d}</b>. Class 2: same width, frequency density <b>${d*t}</b>. What is the frequency of class 2?`,d*t*w,[`${d*t} × ${w}`],`${d*t*w}`,['hs-fd']);}],
 [5,()=>{const c=unCls();if(!c)return null;const k=c[R(0,c.length-1)];return O(hist(ub(c),{ylab:'Frequency density'}),`Read the <b>frequency density</b> (height) of the bar <b>${rngStr(k)}</b>.`,k.fd,[`The bar reaches ${k.fd}`],`${k.fd}`,['hs-read','hs-unequal']);}],
 [4,()=>{const c=unCls();if(!c)return null;const k=c[R(0,c.length-1)];return O(hist(ub(c),{ylab:'Frequency density'}),`Find the <b>class width</b> of the bar starting at <b>${k.lo}</b>.`,k.w,[`${k.hi} − ${k.lo}`],`${k.w}`,['hs-read','hs-unequal']);}],
 [5,()=>{const c=unCls();if(!c)return null;const t=c.reduce((s,k)=>s+k.f,0);const i=R(0,c.length-1);return O(hist(ub(c),{ylab:'Frequency density'}),`How many values are <b>not</b> in the class <b>${rngStr(c[i])}</b>?`,t-c[i].f,[`Total ${t} − ${c[i].f}`],`${t-c[i].f}`,['hs-fd','hs-unequal']);}]
]);
defV('WD',[
 [4,()=>{const n=rp(20,80),m=rp(20,80);const w=10;return O(ex(`${n} people, 0–${w}`),`In a histogram a bar of width <b>${w}</b> has frequency density <b>${n/10}</b>. How many people does it represent?`,n,[`${n/10} × ${w}`],`${n}`,['hs-fd']);}],
 [5,()=>{const f=rp(2,6)*10,fd=[2,4,5][R(0,2)];const w=f/fd;if(!Number.isInteger(w))return null;return O(ex(`frequency ${f}, FD ${fd}`),`A bar represents <b>${f}</b> people and has frequency density <b>${fd}</b>. How <b>wide</b> is the class?`,w,[`${f} ÷ ${fd}`],`${w}`,['hs-fd']);}],
 [5,()=>{const t=rp(2,6)*10,a=rp(1,3)*10,b=t-a;return O(ex(`${t} people`),`A histogram represents <b>${t}</b> people. One bar has frequency <b>${a}</b>. How many people are in the <b>other</b> bars?`,b,[`${t} − ${a}`],`${b}`,['hs-read']);}],
 [6,()=>{const w=[10,20][R(0,1)],f1=rp(2,5)*w/10;return O(ex(`ages 20–30: ${f1}`),`The bar for <b>20 &lt; age ≤ ${20+w}</b> represents <b>${f1*10}</b> people. Find its <b>frequency density</b>.`,f1*10/w,[`${f1*10} ÷ ${w}`],`${f1*10/w}`,['hs-fd']);}],
 [7,()=>{const w=rp(1,4)*5,f=rp(3,8)*w/5,sub=w/5*rp(1,3);return O(ex(`${f} people in a class of width ${w}`),`<b>${f}</b> people are in a class of width <b>${w}</b>. Estimate how many are in the <b>first ${sub}</b> units of the class (evenly spread).`,f*sub/w,[`FD = ${f}/${w}`,`× ${sub}`],`${f*sub/w}`,['hs-est'],2);}],
 [8,()=>{const w1=5,w2=15;const d1=rp(2,4),d2=rp(1,3);return O(ex(`bars ${w1} and ${w2}`),`Bar 1 has width <b>${w1}</b> and FD <b>${d1}</b>. Bar 2 has width <b>${w2}</b> and FD <b>${d2}</b>. How many <b>more</b> people are in the bar with the greater frequency? (Positive number.)`,Math.abs(d1*w1-d2*w2),[`Bar 1: ${d1*w1}`,`Bar 2: ${d2*w2}`],`${Math.abs(d1*w1-d2*w2)}`,['hs-fd']);}]
]);

const cfig=(cls,o)=>{o=o||{};const W=310,Hh=205,L=46,B=32,Tp=18,R=12;const xmin=cls[0].lo,xmax=cls[cls.length-1].hi;const tot=cls.reduce((a,c)=>a+c.f,0);const ymax=Math.ceil(tot/10)*10;const f=FG.free(W,Hh);
 const X=x=>L+(x-xmin)/(xmax-xmin)*(W-L-R),Y=v=>B+v/ymax*(Hh-B-Tp);const step=ymax<=40?10:ymax<=100?20:50;
 for(let v=0;v<=ymax;v+=step){f.seg(L,Y(v),W-R,Y(v),'#dee2e6',false,1);f.text(L-6,Y(v)-4,String(v),C.k,'end',11);}
 cls.forEach((b,i)=>{f.text(X(b.lo),B-16,String(b.lo),C.k,'middle',11);if(i===cls.length-1)f.text(X(b.hi),B-16,String(b.hi),C.k,'middle',11);});
 let cum=0;f.pt(X(xmin),Y(0),'',C.r);cls.forEach(b=>{const a=cum;cum+=b.f;f.seg(X(b.lo),Y(a),X(b.hi),Y(cum),C.a);f.pt(X(b.hi),Y(cum),'',C.r);});f.text(4,Hh-6,'Cumulative frequency',C.k,'start',12);return f.svg();};
const cum=(cls,i)=>cls.slice(0,i+1).reduce((a,c)=>a+c.f,0);
const tabFD=(cls,hide)=>`<table class="nn-t" style="margin:6px auto;border-collapse:collapse"><tr>${['Class','Frequency','Width','Freq. density'].map(h=>`<th style="border:1px solid #999;padding:2px 6px">${h}</th>`).join('')}</tr>${cls.map((k,i)=>`<tr><td style="border:1px solid #999;padding:2px 6px">${k.lo} &lt; x ≤ ${k.hi}</td><td style="border:1px solid #999;padding:2px 6px;text-align:center">${hide==='f'&&i===0?'?':k.f}</td><td style="border:1px solid #999;padding:2px 6px;text-align:center">${k.w}</td><td style="border:1px solid #999;padding:2px 6px;text-align:center">${hide==='d'&&i===0?'?':k.fd}</td></tr>`).join('')}</table>`;
defV('TB',[
 [2,()=>{const c=unCls();if(!c)return null;const k=c[R(0,c.length-1)];return O(tabFD(c),`Look at the table of classes. What is the <b>class width</b> of <b>${rngStr(k)}</b>?`,k.w,[`${k.hi} − ${k.lo}`],`${k.w}`,['hs-fd']);}],
 [3,()=>{const c=unCls();if(!c)return null;const k=c[0];return O(tabFD(c,'d'),`Find the missing <b>frequency density</b> (marked ?) for the first class.`,k.fd,[`${k.f} ÷ ${k.w}`],`${k.fd}`,['hs-fd']);}],
 [3,()=>{const c=unCls();if(!c)return null;const k=c[0];return O(tabFD(c,'f'),`Find the missing <b>frequency</b> (marked ?) for the first class.`,k.f,[`${k.fd} × ${k.w}`],`${k.f}`,['hs-fd']);}],
 [4,()=>{const c=unCls();if(!c)return null;const t=c.reduce((a,k)=>a+k.f,0);return O(tabFD(c),`Add up the frequencies in the table. What is the <b>total frequency</b>?`,t,[c.map(k=>k.f).join(' + ')],`${t}`,['hs-fd']);}],
 [5,()=>{const c=unCls();if(!c)return null;const k=c.reduce((a,b)=>b.fd>a.fd?b:a);return O(tabFD(c),`Which class has the <b>highest frequency density</b>? Give its <b>frequency</b>.`,k.f,[`Highest FD is ${k.fd}`],`${k.f}`,['hs-fd','hs-unequal']);}],
 [5,()=>{const c=unCls();if(!c)return null;const t=c.reduce((a,k)=>a+k.f,0);const k=c[R(0,c.length-1)];return O(tabFD(c),`What <b>fraction</b> of all values are in <b>${rngStr(k)}</b>? Give your answer as a percentage to 1 decimal place.`,k.f*100/t,[`Total = ${t}`,`${k.f} ÷ ${t} × 100`],`${(k.f*100/t).toFixed(1)}`,['hs-fd'],1);}],
 [6,()=>{const c=unCls();if(!c)return null;const t=c.reduce((a,k)=>a+k.f,0);const k=c[0];const o=c.slice(1);return O(tbl(c.map((x,i)=>({lo:x.lo,hi:x.hi,f:i===0?'?':x.f}))),`The <b>total frequency</b> is <b>${t}</b>. Find the missing frequency (?) of the first class.`,k.f,[`${t} − (${o.map(x=>x.f).join(' + ')})`],`${k.f}`,['hs-fd']);}],
 [6,()=>{const c=unCls();if(!c)return null;const k=c[R(0,c.length-1)];const wn=[5,10][R(0,1)];return O(tabFD(c),`A new class of width <b>${wn}</b> has the <b>same frequency density</b> as <b>${rngStr(k)}</b>. What is its frequency?`,k.fd*wn,[`FD = ${k.fd}`,`${k.fd} × ${wn}`],`${k.fd*wn}`,['hs-fd']);}],
 [6,()=>{const c=unCls();if(!c)return null;const k=c.reduce((a,b)=>b.f>a.f?b:a),j=c.reduce((a,b)=>b.fd>a.fd?b:a);return O(tabFD(c),`What is the <b>difference</b> between the greatest and least <b>frequency density</b> in the table? (Give a number; up to 2 decimal places.)`,Math.max(...c.map(x=>x.fd))-Math.min(...c.map(x=>x.fd)),[`Greatest ${Math.max(...c.map(x=>x.fd))}, least ${Math.min(...c.map(x=>x.fd))}`],`${Math.max(...c.map(x=>x.fd))-Math.min(...c.map(x=>x.fd))}`,['hs-fd'],2);}],
 [7,()=>{const c=unCls();if(!c)return null;const t=c.reduce((a,k)=>a+k.f,0);let cm=0,k0=null;for(const k of c){if(cm+k.f>=t/2){k0=k;break;}cm+=k.f;}return O(tabFD(c),`In which class does the <b>median</b> lie? Give the <b>upper boundary</b> of that class.`,k0.hi,[`Total = ${t}, half = ${t/2}`,`Cumulative passes ${t/2} in ${rngStr(k0)}`],`${k0.hi}`,['hs-med']);}]
]);
const cq=()=>{const w=[5,10,10,20][R(0,3)],s=[0,10,20][R(0,2)],n=rp(4,5),cls=[];for(let i=0;i<n;i++)cls.push({lo:s+i*w,hi:s+(i+1)*w,f:rp(2,12)});return cls;};
defV('CF',[
 [3,()=>{const c=cq();const i=R(1,c.length-1);return O(tbl(c),`Work out the <b>cumulative frequency</b> up to <b>${c[i].hi}</b> (add the frequencies up to and including the class ${rngStr(c[i])}).`,cum(c,i),[c.slice(0,i+1).map(x=>x.f).join(' + ')],`${cum(c,i)}`,['hs-med']);}],
 [3,()=>{const c=cq();return O(tbl(c),`What is the <b>total frequency</b>? (This is the last cumulative frequency.)`,cum(c,c.length-1),[c.map(x=>x.f).join(' + ')],`${cum(c,c.length-1)}`,['hs-med']);}],
 [4,()=>{const c=cq();const t=cum(c,c.length-1);return O(tbl(c),`The total frequency is <b>${t}</b>. The <b>median</b> is at position <b>n ÷ 2</b> of the cumulative frequency graph. What is n ÷ 2?`,t/2,[`${t} ÷ 2`],`${t/2}`,['hs-med']);}],
 [4,()=>{const c=cq();const t=cum(c,c.length-1);return O(tbl(c),`The total frequency is <b>${t}</b>. Where is the <b>lower quartile</b> on the cumulative frequency axis? (Use n ÷ 4.) Give a number, to 2 decimal places if needed.`,t/4,[`${t} ÷ 4`],`${t/4}`,['hs-med'],2);}],
 [5,()=>{const c=cq();const i=R(0,c.length-2);const t=cum(c,c.length-1);return O(tbl(c),`How many values are <b>greater than ${c[i].hi}</b>?`,t-cum(c,i),[`Total ${t} − cumulative up to ${c[i].hi} (${cum(c,i)})`],`${t-cum(c,i)}`,['hs-med']);}],
 [5,()=>{const c=cq();const t=cum(c,c.length-1);let k0=null;for(let i=0;i<c.length;i++){if(cum(c,i)>=t/2){k0=c[i];break;}}return O(tbl(c),`In which class does the <b>median</b> lie (the ${t/2}th value)? Give the <b>lower boundary</b> of that class.`,k0.lo,[`Total ${t}, half = ${t/2}`,`Cumulative frequency reaches ${t/2} in ${rngStr(k0)}`],`${k0.lo}`,['hs-med']);}],
 [4,()=>{const c=cq();const i=R(1,c.length-1);const cf=c.map((_,j)=>({lo:c[j].lo,hi:c[j].hi,f:cum(c,j)}));return O(tbl(cf,'Cumulative frequency'),`The table gives <b>cumulative frequencies</b>. How many values are in the class <b>${rngStr(c[i])}</b>?`,c[i].f,[`${cum(c,i)} − ${cum(c,i-1)}`],`${c[i].f}`,['hs-med']);}],
 [5,()=>{const c=cq();return O(cfig(c),`The cumulative frequency graph is plotted at the <b>upper</b> class boundaries. Read the cumulative frequency at <b>x = ${c[1].hi}</b>.`,cum(c,1),[`Read up from ${c[1].hi}`],`${cum(c,1)}`,['hs-med']);}],
 [5,()=>{const c=cq();const t=cum(c,c.length-1);return O(cfig(c),`How many values are in the data set? (Read the top of the cumulative frequency graph.)`,t,[`The last point is at ${t}`],`${t}`,['hs-med']);}],
 [6,()=>{const c=cq();const a=1,b=c.length-1;return O(cfig(c),`How many values are <b>between x = ${c[a-1].hi} and x = ${c[b].hi}</b>? (Subtract the two cumulative frequencies.)`,cum(c,b)-cum(c,a-1),[`${cum(c,b)} − ${cum(c,a-1)}`],`${cum(c,b)-cum(c,a-1)}`,['hs-med']);}],
 [6,()=>{const c=cq();const t=cum(c,c.length-1);const i=R(0,c.length-2);return O(cfig(c),`How many values are <b>more than ${c[i].hi}</b>?`,t-cum(c,i),[`${t} − ${cum(c,i)}`],`${t-cum(c,i)}`,['hs-med']);}],
 [7,()=>{const c=cq();const t=cum(c,c.length-1);const i=R(0,c.length-2);const p=(t-cum(c,i))*100/t;return O(cfig(c),`What <b>percentage</b> of the values are <b>more than ${c[i].hi}</b>? Give your answer to 1 decimal place.`,p,[`Total ${t}`,`Above ${c[i].hi}: ${t-cum(c,i)}`,`÷ ${t} × 100`],`${p.toFixed(1)}`,['hs-med'],1);}],
 [6,()=>{const c=cq();const t=cum(c,c.length-1);return O(tbl(c),`The <b>interquartile range</b> uses positions n ÷ 4 and 3n ÷ 4. With a total of <b>${t}</b>, find 3n ÷ 4 − n ÷ 4 (the number of values between the quartile positions).`,t/2,[`${3*t/4} − ${t/4}`],`${t/2}`,['hs-med'],2);}]
]);
const ms=()=>{const w=[10,10,20][R(0,2)],s=[0,0,10][R(0,2)],n=rp(4,5),cls=[];for(let i=0;i<n;i++)cls.push({lo:s+i*w,hi:s+(i+1)*w,f:rp(2,12)});return cls;};
defV('MS',[
 [5,()=>{const c=ms();const t=cum(c,c.length-1);const m=c.reduce((a,k)=>a+k.f*(k.lo+k.hi)/2,0)/t;return O(tbl(c),`Estimate the <b>mean</b> from the grouped frequency table using class midpoints. Give your answer to 1 decimal place.`,m,[`Midpoints: ${c.map(k=>(k.lo+k.hi)/2).join(', ')}`,`Σ f × midpoint ÷ ${t}`],`${m.toFixed(1)}`,['hs-est'],1);}],
 [4,()=>{const c=ms();const k=c.reduce((a,b)=>b.f>a.f?b:a);return O(tbl(c),`Find the <b>midpoint</b> of the <b>modal class</b> (highest frequency).`,(k.lo+k.hi)/2,[`Modal class: ${rngStr(k)}`],`${(k.lo+k.hi)/2}`,['hs-est']);}],
 [5,()=>{const c=ms();const t=cum(c,c.length-1);const s=c.reduce((a,k)=>a+k.f*(k.lo+k.hi)/2,0);return O(tbl(c),`Estimate the <b>total</b> of all the values (use class midpoints).`,s,[`Σ f × midpoint`],`${s}`,['hs-est']);}],
 [4,()=>{const c=ms();return O(tbl(c),`Find the <b>midpoint</b> of the <b>first</b> class.`,(c[0].lo+c[0].hi)/2,[`(${c[0].lo} + ${c[0].hi}) ÷ 2`],`${(c[0].lo+c[0].hi)/2}`,['hs-est']);}],
 [6,()=>{const c=ms();const t=cum(c,c.length-1);const r=c[c.length-1].hi-c[0].lo;return O(tbl(c),`Estimate the <b>range</b> using the highest class boundary minus the lowest class boundary.`,r,[`${c[c.length-1].hi} − ${c[0].lo}`],`${r}`,['hs-est']);}],
 [6,()=>{const c=ms();const t=cum(c,c.length-1);const m=c.reduce((a,k)=>a+k.f*(k.lo+k.hi)/2,0)/t;return O(tbl(c),`The estimated mean is found with midpoints. Is the estimate <b>exactly right</b>, or only an estimate? Type 1 for "exactly right", 0 for "only an estimate".`,0,[`We do not know the real values inside each class`],`0`,['hs-est']);}]
]);
defV('RD',[
 [3,()=>{const q=mk();const k=q.cls[R(0,q.n-1)];return O(hist(eqBars(q)),`How many classes have a frequency of <b>more than ${Math.floor((Math.max(...q.cls.map(c=>c.f))+Math.min(...q.cls.map(c=>c.f)))/2)}</b>?`,q.cls.filter(c=>c.f>Math.floor((Math.max(...q.cls.map(c=>c.f))+Math.min(...q.cls.map(c=>c.f)))/2)).length,[`Count the bars taller than the line`],`${q.cls.filter(c=>c.f>Math.floor((Math.max(...q.cls.map(c=>c.f))+Math.min(...q.cls.map(c=>c.f)))/2)).length}`,['hs-read']);}],
 [4,()=>{const q=mk();const t=q.cls.reduce((s,c)=>s+c.f,0);return O(hist(eqBars(q)),`What is the <b>mean frequency per class</b>? Give your answer to 1 decimal place.`,t/q.n,[`Total ${t} ÷ ${q.n} bars`],`${(t/q.n).toFixed(1)}`,['hs-read'],1);}],
 [3,()=>{const q=mk();const k=q.cls[q.n-1];return O(hist(eqBars(q)),`How many values are in the <b>last</b> class?`,k.f,[`The last bar reaches ${k.f}`],`${k.f}`,['hs-read']);}],
 [3,()=>{const q=mk();const k=q.cls[0];return O(hist(eqBars(q)),`How many values are in the <b>first</b> class?`,k.f,[`The first bar reaches ${k.f}`],`${k.f}`,['hs-read']);}],
 [4,()=>{const q=mk();const t=q.cls.reduce((s,c)=>s+c.f,0);return O(hist(eqBars(q)),`How many <b>bars</b> are there on the histogram?`,q.n,[`Count the bars`],`${q.n}`,['hs-read']);}],
 [5,()=>{const q=mk();const t=q.cls.reduce((s,c)=>s+c.f,0);const m=q.cls.reduce((s,c)=>s+c.f*(c.lo+c.hi)/2,0);return O(hist(eqBars(q)),`Estimate the <b>total of all the values</b> using the midpoint of each class.`,m,[`Σ frequency × midpoint`],`${m}`,['hs-read','hs-est']);}],
 [5,()=>{const q=mk();const k=q.cls.reduce((a,b)=>b.f>a.f?b:a);const t=q.cls.reduce((s,c)=>s+c.f,0);return O(hist(eqBars(q)),`What <b>percentage</b> of the values are in the <b>modal class</b>? Give your answer to 1 decimal place.`,k.f*100/t,[`${k.f} out of ${t}`],`${(k.f*100/t).toFixed(1)}`,['hs-read'],1);}],
 [6,()=>{const q=mk();const t=q.cls.reduce((s,c)=>s+c.f,0);let cm=0,k0=null;for(const k of q.cls){if(cm+k.f>=t/2){k0=k;break;}cm+=k.f;}return O(hist(eqBars(q)),`In which class does the <b>median</b> lie? Give the <b>lower boundary</b> of that class.`,k0.lo,[`Total ${t}, half = ${t/2}`,`Running total passes ${t/2} in ${rngStr(k0)}`],`${k0.lo}`,['hs-med']);}]
]);
defV('FQ',[
 [2,()=>{const q=mk();const k=q.cls[R(0,q.n-1)];return O(tbl(q.cls),`A frequency polygon is drawn from this table. Find the <b>midpoint</b> of the class <b>${rngStr(k)}</b>.`,(k.lo+k.hi)/2,[`(${k.lo} + ${k.hi}) ÷ 2`],`${(k.lo+k.hi)/2}`,['hs-poly']);}],
 [3,()=>{const q=mk();const k=q.cls[R(0,q.n-1)];return O(tbl(q.cls),`When the frequency polygon is drawn, the point for <b>${rngStr(k)}</b> has what <b>y-coordinate</b>?`,k.f,[`The y-coordinate is the frequency`],`${k.f}`,['hs-poly']);}],
 [4,()=>{const q=mk();const i=R(0,q.n-2);const a=q.cls[i],b=q.cls[i+1];return O(tbl(q.cls),`Two neighbouring points on the polygon are for <b>${rngStr(a)}</b> and <b>${rngStr(b)}</b>. How far apart are their <b>x-coordinates</b>?`,q.w,[`Midpoints differ by the class width`],`${q.w}`,['hs-poly']);}],
 [4,()=>{const q=mk();const k=q.cls.reduce((a,b)=>b.f>a.f?b:a);return O(tbl(q.cls),`Which point is the <b>highest</b> on the polygon? Give its <b>x-coordinate</b>.`,(k.lo+k.hi)/2,[`Highest frequency is ${k.f}, in ${rngStr(k)}`],`${(k.lo+k.hi)/2}`,['hs-poly']);}],
 [5,()=>{const q=mk();const t=q.cls.reduce((s,c)=>s+c.f,0);return O(tbl(q.cls),`The frequency polygon is drawn using all the classes. What is the <b>sum of the y-coordinates</b> of all the plotted points?`,t,[`Add the frequencies`],`${t}`,['hs-poly']);}],
 [5,()=>{const q=mk();const t=q.cls.reduce((s,c)=>s+c.f,0);return O(tbl(q.cls),`How many points are plotted on the frequency polygon?`,q.n,[`One for each class`],`${q.n}`,['hs-poly']);}]
]);
const MIXES={B1:['FP','HE'],B2:['FD','HU','WD','TB'],B3:['FP','HE','FD','HU','WD','TB','CF','MS','RD','FQ']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});
const SK=[['Frequency polygons','FP',DS.FP],['Reading histograms','HE',DS.HE],['Frequency density','FD',DS.FD],['Unequal class widths','HU',DS.HU],['Worded histogram problems','WD',DS.WD],['Frequency density from tables','TB',DS.TB],['Cumulative frequency','CF',DS.CF],['Estimates from grouped data','MS',DS.MS],['More histogram reading','RD',DS.RD],['Plotting frequency polygons','FQ',DS.FQ],
 ['Polygons and histograms boss mix','B1',null,3],['Frequency density boss mix','B2',null,6],['All histograms boss mix','B3',null,7]];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k+': '+ds.length+' vs '+VN[k]);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__hs={QT,POOL,ENT,VN};

REG.push({id:'hist',name:'Histogram Hunt',emoji:'📊',color:'#c2255c',cat:'Statistics',qmeta,
 desc:'GCSE frequency polygons, histograms and frequency density: read bars, find frequencies, deal with unequal class widths, estimate means and medians. Almost every question shows a graph. Every question is easy, medium or hard.',
 skills:['frequency polygons','histograms','frequency density','unequal class widths','estimates'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="#fff" stroke="none"><rect x="20" y="40" width="16" height="30"/><rect x="38" y="20" width="16" height="50"/><rect x="56" y="30" width="30" height="40"/><rect x="88" y="52" width="12" height="18"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Plotted!'});}});
})();
