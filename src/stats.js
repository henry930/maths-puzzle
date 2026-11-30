/* ---------- Data Detective: GCSE statistics ----------
   One question = one entry (see SK). Answers are numbers typed on the calculator pad. Every figure is drawn from the question's own data,
   so the picture and the answer always agree. Every question carries tags (t) for the level header, the student profile and the GCSE map
   (tools/gcse-map-src.txt, game id: stats). */
(function(){
const TAG={
 'st-tally':['tally chart','劃記表'],'st-freqtable':['frequency table','頻數表'],'st-pictogram':['pictogram','象形圖'],'st-bar':['bar chart','棒形圖'],'st-pie':['pie chart','圓餅圖'],
 'st-line':['line graph','折線圖'],'st-stem':['stem-and-leaf','莖葉圖'],'st-scatter':['scatter graph','散點圖'],'st-lobf':['line of best fit','最佳擬合線'],
 'st-mean':['mean','平均數'],'st-median':['median','中位數'],'st-mode':['mode','眾數'],'st-range':['range','全距'],'st-grouped':['grouped data','分組數據'],'st-midpoint':['class midpoint','組中點'],
 'st-polygon':['frequency polygon','頻數多邊形'],'st-hist':['histogram','直方圖'],'st-fd':['frequency density','頻數密度'],'st-cf':['cumulative frequency','累積頻數'],
 'st-quartile':['quartiles','四分位數'],'st-iqr':['interquartile range','四分位數間距'],'st-box':['box plot','箱線圖'],'st-compare':['compare distributions','比較分佈'],
 'st-sample':['sampling','抽樣'],'st-strat':['stratified sample','分層抽樣'],'st-capture':['capture–recapture','捉放法'],'st-angle':['angles in a pie chart','圓餅圖角度'],
 'st-missing':['find a missing value','求缺失數值'],'st-reverse':['work backwards','逆向思考'],'st-word':['real-life problem','生活應用'],'st-total':['find a total','求總數'],'st-diff':['find a difference','求差'],
 'st-decimals':['decimals','小數'],'st-outlier':['outlier','離群值'],'st-freqdensity-area':['area of a bar','長條面積']
};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'data',en:TAG[k][0],zh:TAG[k][1]};});

/* ---------- helpers ---------- */
const r6=x=>Math.round(x*1e6)/1e6,r2=x=>Math.round(x*100+1e-9)/100,f=x=>String(r2(x));
const int=g=>{let r;for(let i=0;i<400;i++){r=g();if(r)return r;}return g()||{};};
const X=(steps,res)=>steps.join('<br>')+'<br><b>Answer: '+res+'</b>';
const O=(vis,q,ans,steps,res,t,extra)=>Object.assign({vis,q,ans:r6(ans),ex:X(steps,res),t},extra||{});
const sum=a=>a.reduce((s,x)=>s+x,0);
const mean=a=>sum(a)/a.length;
const sorted=a=>a.slice().sort((x,y)=>x-y);
const median=a=>{const s=sorted(a),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;};
const lowerHalf=a=>{const s=sorted(a),n=s.length;return s.slice(0,Math.floor(n/2));};
const upperHalf=a=>{const s=sorted(a),n=s.length;return s.slice(Math.ceil(n/2));};
const Q1=a=>median(lowerHalf(a)),Q3=a=>median(upperHalf(a));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
const uniq=(n,lo,hi)=>{const s=new Set();while(s.size<n)s.add(R(lo,hi));return[...s];};
const NAMES=['Ali','Bea','Cai','Dev','Eve','Fay','Gus','Hal','Ina','Jo','Kim','Leo'];
const CATS=[['cats','dogs','fish','rabbits','birds'],['football','netball','tennis','swimming','rugby'],['pizza','pasta','curry','salad','burgers'],['red','blue','green','yellow','pink'],
 ['bus','car','bike','walk','train'],['maths','art','music','drama','science'],['apples','bananas','grapes','oranges','pears']];
const SUBJ=[['pets','Pet'],['sports','Sport'],['lunches','Lunch'],['colours','Colour'],['journeys','Travel'],['subjects','Subject'],['fruits','Fruit']];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const list=a=>a.join(', ');

/* ---------- pictures ---------- */
const q1=n=>+(+n).toFixed(1);
const SV=(b,w,h)=>`<svg viewBox="0 0 ${w||260} ${h||170}" class="an-svg st-svg">${b}</svg>`;
const TX=(x,y,t,a,c)=>`<text x="${q1(x)}" y="${q1(y)}" class="st-t${c?' '+c:''}" text-anchor="${a||'middle'}">${t}</text>`;
const LN=(x1,y1,x2,y2,c)=>`<line x1="${q1(x1)}" y1="${q1(y1)}" x2="${q1(x2)}" y2="${q1(y2)}" class="st-l ${c||''}"/>`;
const RC=(x,y,w,h,c)=>`<rect x="${q1(x)}" y="${q1(y)}" width="${q1(Math.max(w,0))}" height="${q1(Math.max(h,0))}" class="st-r ${c||''}"/>`;
/* chart scales: gridline every `step`; values are always multiples of the step so every point sits exactly on a gridline */
const scale=mx=>{const st=[1,2,5,10,20,25,50,100].find(x=>Math.ceil(mx/x)<=10);return{step:st,top:Math.max(Math.ceil(mx/st)*st,st*4)};};
const BV=n=>{const e=R(0,1);return Array.from({length:n},()=>e?R(1,10)*2:R(2,10));};
const uBV=n=>{for(let k=0;k<200;k++){const a=BV(n);if(new Set(a).size===n)return a;}return uniq(n,2,20).map(x=>x-x%2||2);};
const MY=(m,c)=>5*Math.ceil((10*m+c+2)/5);
const nice=m=>{const s=[1,2,5,10,20,25,50,100,200,500,1000];return s.find(x=>x>=m)||m;};
/* axes: x0,y0 = bottom-left, W,H = size; returns {g, Y(v)} with horizontal gridlines every `step` up to `top` */
function axes(x0,y0,W,H,top,step,ylab){let g='';const Y=v=>y0-v/top*H;
  for(let v=0;v<=top+1e-9;v+=step){g+=LN(x0,Y(v),x0+W,Y(v),v===0?'st-ax':'st-gr')+TX(x0-5,Y(v)+4,f(v),'end','st-sm');}
  g+=LN(x0,y0,x0,y0-H,'st-ax');if(ylab)g+=TX(x0-30,y0-H-8,ylab,'start','st-sm');
  return{g,Y};}
function barF(labels,vals,ylab,xlab){const n=vals.length,{top,step:stp}=scale(Math.max(...vals));
  const x0=34,y0=132,W=214,H=106,{g,Y}=axes(x0,y0,W,H,top,stp,ylab),bw=W/n;let b='';
  vals.forEach((v,i)=>{b+=RC(x0+i*bw+bw*.15,Y(v),bw*.7,y0-Y(v),'st-bar')+TX(x0+i*bw+bw/2,y0+14,labels[i],'middle','st-sm');});
  return SV(g+b+(xlab?TX(x0+W/2,y0+30,xlab,'middle','st-sm'):''));}
function pieF(labels,degs,hide){const cx=130,cy=84,r=64;let a0=-90,g='';const cols=['#74c0fc','#ffd43b','#8ce99a','#ffa8a8','#d0bfff','#ffc078','#99e9f2'];
  degs.forEach((d,i)=>{const a1=a0+d,p=a=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)],P0=p(a0),P1=p(a1);
    g+=`<path d="M${cx} ${cy}L${q1(P0[0])} ${q1(P0[1])}A${r} ${r} 0 ${d>180?1:0} 1 ${q1(P1[0])} ${q1(P1[1])}Z" fill="${cols[i%7]}" class="st-pie"/>`;
    const m=a0+d/2,k=d<50?.8:.62,lx=cx+(r*k)*Math.cos(m*Math.PI/180),ly=cy+(r*k)*Math.sin(m*Math.PI/180);
    g+=TX(lx,ly+3,labels[i]+(hide&&hide[i]!=null?'<tspan x="'+q1(lx)+'" dy="12">'+hide[i]+'</tspan>':''),'middle','st-sm');a0=a1;});
  return SV(g);}
function picF(labels,counts,key,sym){const x0=60,rowH=26,H=labels.length*rowH+34;let g='';const S=sym||'⭐';
  labels.forEach((l,i)=>{const y=22+i*rowH;g+=TX(x0-6,y+5,l,'end');const full=Math.floor(counts[i]),half=counts[i]-full>0.01;
    g+=TX(x0+2,y+6,S.repeat(full)+(half?'<tspan class="st-half">'+S+'</tspan>':''),'start','st-sym');});
  g+=TX(130,H-8,'Key: '+S+' = '+key,'middle','st-sm');return SV(g,260,H);}
function lineF(labels,vals,ylab){const n=vals.length,{top,step:stp}=scale(Math.max(...vals));
  const x0=34,y0=132,W=214,H=106,{g,Y}=axes(x0,y0,W,H,top,stp,ylab),dx=W/(n-1||1);let pts=[],d='';
  vals.forEach((v,i)=>{const x=x0+10+i*(W-20)/(n-1||1);pts.push([x,Y(v)]);d+=(i?'L':'M')+q1(x)+' '+q1(Y(v));});
  return SV(g+`<path d="${d}" class="st-poly"/>`+pts.map((p,i)=>`<circle cx="${q1(p[0])}" cy="${q1(p[1])}" r="3.5" class="st-dot"/>`+TX(p[0],y0+14,labels[i],'middle','st-sm')).join(''));}
function stemF(data,key){const s=sorted(data),by={};s.forEach(v=>{const st=Math.floor(v/10);(by[st]=by[st]||[]).push(v%10);});
  const stems=Object.keys(by).map(Number);let g='';const lo=Math.min(...stems),hi=Math.max(...stems);let row=0;
  for(let st=lo;st<=hi;st++){const y=24+row*18;g+=TX(40,y,String(st),'end','st-mono')+TX(46,y,'|','start')+TX(58,y,(by[st]||[]).join(' '),'start','st-mono');row++;}
  g+=TX(40,10,'Stem','end','st-sm')+TX(58,10,'Leaf','start','st-sm')+TX(120,24+row*18+6,key,'start','st-sm');
  return SV(g,260,Math.max(150,24+row*18+20));}
function scatF(pts,line,xl,yl,mx,my){const x0=38,y0=140,W=205,H=118,X_=v=>x0+v/mx*W,Y_=v=>y0-v/my*H;let g='';
  for(let v=0;v<=mx;v+=mx/5)g+=LN(X_(v),y0,X_(v),y0-H,'st-gr')+TX(X_(v),y0+13,f(v),'middle','st-sm');
  for(let v=0;v<=my;v+=my/5)g+=LN(x0,Y_(v),x0+W,Y_(v),'st-gr')+TX(x0-4,Y_(v)+4,f(v),'end','st-sm');
  g+=LN(x0,y0,x0+W,y0,'st-ax')+LN(x0,y0,x0,y0-H,'st-ax')+TX(x0+W/2,y0+28,xl,'middle','st-sm')+TX(x0-30,y0-H-8,yl,'start','st-sm');
  if(line)g+=LN(X_(line[0][0]),Y_(line[0][1]),X_(line[1][0]),Y_(line[1][1]),'st-fit');
  pts.forEach(p=>{g+=`<circle cx="${q1(X_(p[0]))}" cy="${q1(Y_(p[1]))}" r="3.6" class="st-dot${p[2]?' st-unk':''}"/>`;});
  return SV(g,260,172);}
/* histogram / frequency polygon / cumulative / box plot share a numeric x-axis */
function histF(edges,heights,ylab,lab){const n=heights.length,top=nice(Math.ceil(Math.max(...heights)*1.1*10)/10),x0=40,y0=134,W=200,H=100,mx=edges[n]-edges[0];
  const Xv=v=>x0+(v-edges[0])/mx*W,Yv=v=>y0-v/top*H;let g='';const stp=top<=1?.2:top<=2?.5:top<=5?1:top<=10?2:top<=20?5:top/5;
  for(let v=0;v<=top+1e-9;v+=stp)g+=LN(x0,Yv(v),x0+W,Yv(v),v===0?'st-ax':'st-gr')+TX(x0-4,Yv(v)+4,f(v),'end','st-sm');
  heights.forEach((h,i)=>{g+=RC(Xv(edges[i]),Yv(h),Xv(edges[i+1])-Xv(edges[i]),y0-Yv(h),'st-bar');});
  edges.forEach(e=>{g+=TX(Xv(e),y0+13,f(e),'middle','st-sm');});g+=LN(x0,y0,x0,y0-H,'st-ax')+TX(x0-32,y0-H-8,ylab||'Frequency density','start','st-sm')+(lab?TX(x0+W/2,y0+28,lab,'middle','st-sm'):'');
  return SV(g,260,172);}
function polyF(mids,freqs,xl){const n=mids.length,{top,step:stp}=scale(Math.max(...freqs)),x0=40,y0=134,W=200,H=100;
  const mn=mids[0]-(mids[1]-mids[0]),mx=mids[n-1]+(mids[1]-mids[0]),Xv=v=>x0+(v-mn)/(mx-mn)*W,Yv=v=>y0-v/top*H;let g='';
  for(let v=0;v<=top;v+=stp)g+=LN(x0,Yv(v),x0+W,Yv(v),v===0?'st-ax':'st-gr')+TX(x0-4,Yv(v)+4,f(v),'end','st-sm');
  let d='';mids.forEach((m,i)=>{d+=(i?'L':'M')+q1(Xv(m))+' '+q1(Yv(freqs[i]));});
  g+=`<path d="${d}" class="st-poly"/>`+mids.map((m,i)=>`<circle cx="${q1(Xv(m))}" cy="${q1(Yv(freqs[i]))}" r="3.5" class="st-dot"/>`+TX(Xv(m),y0+13,f(m),'middle','st-sm')).join('');
  g+=LN(x0,y0,x0,y0-H,'st-ax')+TX(x0-32,y0-H-8,'Frequency','start','st-sm')+TX(x0+W/2,y0+28,xl||'','middle','st-sm');return SV(g,260,172);}
function cfF(xs,cum,xl,mk){const x0=40,y0=134,W=200,H=100,top=cum[cum.length-1],stp=10,T=Math.ceil(top/20)*20,mn=xs[0],mx=xs[xs.length-1],Xv=v=>x0+(v-mn)/(mx-mn)*W,Yv=v=>y0-v/T*H;let g='';
  for(let v=0;v<=T;v+=stp)g+=LN(x0,Yv(v),x0+W,Yv(v),v===0?'st-ax':'st-gr')+(v%20===0?TX(x0-4,Yv(v)+4,f(v),'end','st-sm'):'');
  xs.forEach(x=>{g+=TX(Xv(x),y0+13,f(x),'middle','st-sm');});
  let d='';xs.forEach((x,i)=>{d+=(i?'L':'M')+q1(Xv(x))+' '+q1(Yv(cum[i]));});
  g+=`<path d="${d}" class="st-poly"/>`+xs.map((x,i)=>`<circle cx="${q1(Xv(x))}" cy="${q1(Yv(cum[i]))}" r="3.2" class="st-dot"/>`).join('');
  g+=LN(x0,y0,x0,y0-H,'st-ax')+TX(x0-32,y0-H-8,'Cumulative frequency','start','st-sm')+TX(x0+W/2,y0+28,xl||'','middle','st-sm');
  (mk||[]).forEach(m=>{g+=LN(x0,Yv(m[0]),Xv(m[1]),Yv(m[0]),'st-guide')+LN(Xv(m[1]),Yv(m[0]),Xv(m[1]),y0,'st-guide');});
  return SV(g,260,172);}
function boxF(sets,xl){/* sets: [{name,min,q1,med,q3,max}] */const mn=Math.min(...sets.map(s=>s.min)),mx=Math.max(...sets.map(s=>s.max)),lo=Math.floor(mn/10)*10,hi=Math.ceil(mx/10)*10,x0=34,W=206,Xv=v=>x0+(v-lo)/(hi-lo)*W,rowH=46;let g='';
  const step=(hi-lo)<=40?5:10;for(let v=lo;v<=hi;v+=step)g+=LN(Xv(v),16,Xv(v),16+sets.length*rowH,'st-gr')+TX(Xv(v),16+sets.length*rowH+13,String(v),'middle','st-sm');
  sets.forEach((s,i)=>{const y=24+i*rowH,m=y+14;g+=LN(Xv(s.min),m,Xv(s.q1),m)+LN(Xv(s.q3),m,Xv(s.max),m)+LN(Xv(s.min),m-8,Xv(s.min),m+8)+LN(Xv(s.max),m-8,Xv(s.max),m+8)
    +RC(Xv(s.q1),m-12,Xv(s.q3)-Xv(s.q1),24,'st-box')+LN(Xv(s.med),m-12,Xv(s.med),m+12,'st-med')+(s.name?TX(4,m+4,s.name,'start','st-sm'):'');});
  g+=TX(x0+W/2,16+sets.length*rowH+28,xl||'','middle','st-sm');return SV(g,260,16+sets.length*rowH+36);}
const tableF=(head,rows)=>`<table class="st-tbl"><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const rowTable=(a,b)=>`<table class="st-tbl st-row"><tr><th>${a[0]}</th>${a.slice(1).map(x=>`<td>${x}</td>`).join('')}</tr><tr><th>${b[0]}</th>${b.slice(1).map(x=>`<td>${x}</td>`).join('')}</tr></table>`;
const datalist=a=>`<div class="st-data">${a.join(' &nbsp; ')}</div>`;
const tally=n=>'<span class="st-tally">'+'<s class="st-tb">||||</s> '.repeat(Math.floor(n/5))+'|'.repeat(n%5)+'</span>';
const CATW=()=>{const i=R(0,CATS.length-1);return{c:CATS[i].slice(),s:SUBJ[i]};};

const QT={},VN={};const V=(id,arr)=>{VN[id]=arr.length;QT[id]=()=>{const i=R(0,arr.length-1),r=arr[i]();r.v=id+'.'+i;return r;};arr.forEach((g,i)=>{QT[id+'~'+i]=()=>{const r=g();r.v=id+'.'+i;return r;};});};
const mk=arr=>arr.map(g=>()=>int(g));

/* ===== tally and frequency tables ===== */
V('TL',mk([
 ()=>{const{c,s}=CATW(),n=c.slice(0,4).map(()=>R(3,14)),i=R(0,3);return O(tableF([s[1],'Tally'],c.slice(0,4).map((x,j)=>[cap(x),tally(n[j])])),`How many chose <b>${c[i]}</b>?`,n[i],[`Count the tally marks for ${c[i]}: each bundle ✗ is 5`],String(n[i]),['st-tally','st-freqtable']);},
 ()=>{const{c,s}=CATW(),n=c.slice(0,4).map(()=>R(3,14));return O(tableF([s[1],'Tally'],c.slice(0,4).map((x,j)=>[cap(x),tally(n[j])])),'How many people were asked <b>altogether</b>?',sum(n),['Count each row: '+n.join(', '),'Add them: '+n.join(' + ')],String(sum(n)),['st-tally','st-freqtable','st-total']);},
 ()=>{const{c}=CATW(),n=c.slice(0,4).map(()=>R(4,15)),i=R(0,3),j=(i+R(1,3))%4;if(n[i]===n[j])return 0;return O(tableF(['Choice','Frequency'],c.slice(0,4).map((x,k)=>[cap(x),n[k]])),`How many <b>more</b> chose ${c[i]} than ${c[j]}? (If fewer, give the difference.)`,Math.abs(n[i]-n[j]),[`${Math.max(n[i],n[j])} − ${Math.min(n[i],n[j])}`],String(Math.abs(n[i]-n[j])),['st-freqtable','st-diff']);},
 ()=>{const{c}=CATW(),n=c.slice(0,4).map(()=>R(4,15)),t=sum(n),i=R(0,3);return O(tableF(['Choice','Frequency'],c.slice(0,4).map((x,k)=>[cap(x),k===i?'?':n[k]]))+`<div class="st-note">Total: ${t}</div>`,`${t} people were asked. Find the missing frequency <b>?</b>.`,n[i],[`Add the known frequencies: ${n.filter((_,k)=>k!==i).join(' + ')} = ${t-n[i]}`,`${t} − ${t-n[i]}`],String(n[i]),['st-freqtable','st-missing','st-total']);},
 ()=>{const{c}=CATW(),n=c.slice(0,4).map(()=>R(3,14)),i=R(0,3),j=(i+R(1,3))%4;if(n[i]===n[j])return 0;return O(tableF(['Choice','Tally'],c.slice(0,4).map((x,k)=>[cap(x),tally(n[k])])),`How many <b>more</b> chose ${c[i]} than ${c[j]}? (If fewer, give the difference.)`,Math.abs(n[i]-n[j]),[`${c[i]}: ${n[i]}, ${c[j]}: ${n[j]}`,'Subtract the smaller from the larger'],String(Math.abs(n[i]-n[j])),['st-tally','st-diff']);}
]));
/* ===== pictograms ===== */
V('PG',mk([
 ()=>{const{c,s}=CATW(),k=pick([2,4,5,10]),n=c.slice(0,4).map(()=>R(2,8)),i=R(0,3);return O(picF(c.slice(0,4).map(cap),n,k),`Each symbol stands for <b>${k}</b>. How many chose <b>${c[i]}</b>?`,n[i]*k,[`${n[i]} symbols × ${k}`],String(n[i]*k),['st-pictogram']);},
 ()=>{const{c}=CATW(),k=pick([2,4,10,20]),n=c.slice(0,4).map(()=>R(2,7)),i=R(0,3);n[i]=R(2,6)+.5;return O(picF(c.slice(0,4).map(cap),n,k),`Each symbol stands for <b>${k}</b> (half a symbol is ${k/2}). How many chose <b>${c[i]}</b>?`,n[i]*k,[`${Math.floor(n[i])} whole symbols and a half`,`${n[i]} × ${k}`],String(n[i]*k),['st-pictogram']);},
 ()=>{const{c}=CATW(),k=pick([2,5,10]),n=c.slice(0,4).map(()=>R(2,7));return O(picF(c.slice(0,4).map(cap),n,k),`Each symbol stands for <b>${k}</b>. How many people are shown <b>altogether</b>?`,sum(n)*k,[`${n.join(' + ')} = ${sum(n)} symbols`,`${sum(n)} × ${k}`],String(sum(n)*k),['st-pictogram','st-total']);},
 ()=>{const{c}=CATW(),k=pick([2,4,5,10]),n=c.slice(0,4).map(()=>R(2,8)),i=R(0,3),j=(i+R(1,3))%4;if(n[i]===n[j])return 0;return O(picF(c.slice(0,4).map(cap),n,k),`Each symbol stands for <b>${k}</b>. How many <b>more</b> chose ${c[i]} than ${c[j]}? (If fewer, give the difference.)`,Math.abs(n[i]-n[j])*k,[`Difference in symbols: ${Math.abs(n[i]-n[j])}`,`× ${k}`],String(Math.abs(n[i]-n[j])*k),['st-pictogram','st-diff']);},
 ()=>{const{c}=CATW(),k=pick([2,4,5,10]),i=R(0,3),m=R(3,8),n=[R(2,7),R(2,7),R(2,7),R(2,7)];n[i]=m;const N=m*k;return O(picF(c.slice(0,4).map(cap),n,'?'),`In a pictogram, <b>${c[i]}</b> has <b>${m} symbols</b> and stands for <b>${N}</b> people. What number does <b>one symbol</b> stand for?`,k,[`${N} ÷ ${m}`],String(k),['st-pictogram','st-reverse']);}
]));
/* ===== bar charts ===== */
V('BR',mk([
 ()=>{const{c,s}=CATW(),n=BV(5),i=R(0,4);return O(barF(c.map(cap),n,'Frequency'),`Read the bar chart. How many chose <b>${c[i]}</b>?`,n[i],['Read across from the top of the bar to the scale'],String(n[i]),['st-bar']);},
 ()=>{const{c}=CATW(),n=BV(5),t=sum(n);return O(barF(c.map(cap),n,'Frequency'),'How many people are shown in the bar chart <b>altogether</b>?',t,['Read each bar: '+n.join(', '),'Add them up'],String(t),['st-bar','st-total']);},
 ()=>{const{c}=CATW(),n=uBV(5),i=R(0,4),j=(i+R(1,4))%5;return O(barF(c.map(cap),n,'Frequency'),`How many <b>more</b> chose <b>${c[i]}</b> than <b>${c[j]}</b>? (If fewer, give the difference.)`,Math.abs(n[i]-n[j]),[`${c[i]} = ${n[i]}, ${c[j]} = ${n[j]}`,'Subtract'],String(Math.abs(n[i]-n[j])),['st-bar','st-diff']);},
 ()=>{const{c}=CATW(),n=uBV(5),mx=Math.max(...n);return O(barF(c.map(cap),n,'Frequency'),'What is the frequency of the <b>mode</b> (the tallest bar)?',mx,['The mode is the most common choice: the tallest bar'],String(mx),['st-bar','st-mode']);},
 ()=>{const{c}=CATW(),n=BV(5),t=sum(n),i=R(0,4);return O(barF(c.map(cap),n,'Frequency'),`What <b>percentage</b> chose ${c[i]}? Give your answer to the nearest whole number.`,Math.round(n[i]/t*100),[`${n[i]} out of ${t} altogether`,`${n[i]} ÷ ${t} × 100 = ${(n[i]/t*100).toFixed(1)}`],Math.round(n[i]/t*100)+'%',['st-bar','st-total'],{dp:0});},
 ()=>{const m=['Jan','Feb','Mar','Apr','May'],a=m.map(()=>R(2,10)*2),b=m.map(()=>R(2,10)*2),i=R(0,4);if(a[i]===b[i])return 0;const x0=34,y0=132,W=214,H=106,{top,step:stp}=scale(Math.max(...a,...b)),{g,Y}=axes(x0,y0,W,H,top,stp,'Sales'),bw=W/5;let bb='';
  m.forEach((l,k)=>{bb+=RC(x0+k*bw+bw*.1,Y(a[k]),bw*.38,y0-Y(a[k]),'st-bar')+RC(x0+k*bw+bw*.5,Y(b[k]),bw*.38,y0-Y(b[k]),'st-bar2')+TX(x0+k*bw+bw/2,y0+14,l,'middle','st-sm');});
  bb+=RC(150,10,10,8,'st-bar')+TX(164,18,'Shop A','start','st-sm')+RC(204,10,10,8,'st-bar2')+TX(218,18,'B','start','st-sm');
  return O(SV(g+bb),`The dual bar chart shows sales for two shops. In <b>${m[i]}</b>, how many <b>more</b> sales did the higher shop make than the lower one?`,Math.abs(a[i]-b[i]),[`Shop A: ${a[i]}, Shop B: ${b[i]}`,'Subtract'],String(Math.abs(a[i]-b[i])),['st-bar','st-diff']);},
 ()=>{const{c}=CATW(),n=BV(5),i=R(0,4),j=(i+R(1,4))%5;return O(barF(c.map(cap),n,'Frequency'),`How many people chose <b>${c[i]} or ${c[j]}</b>?`,n[i]+n[j],[`${c[i]} = ${n[i]}, ${c[j]} = ${n[j]}`,'Add them'],String(n[i]+n[j]),['st-bar','st-total']);}
]));
/* ===== pie charts ===== */
const pieData=()=>{const parts=pick([[90,90,90,90],[180,90,60,30],[120,90,60,60,30],[180,60,60,60],[150,90,60,60],[144,108,72,36],[120,120,60,60],[200,80,40,40]]);return shuf(parts);};
V('PI',mk([
 ()=>{const n=R(4,9)*10,pc=pick([10,20,25,30,40,50]);const d=pc*3.6;if(Math.round(d)!==d)return 0;const N=pc*n/100;if(N%1)return 0;
   return O('<div class="ch-big">🥧</div>',`In a survey of <b>${n}</b> people, <b>${N}</b> chose pizza. What angle is the pizza sector in a pie chart?`,N/n*360,[`${N}/${n} of 360°`,`${N} ÷ ${n} × 360`],(N/n*360)+'°',['st-pie','st-angle']);},
 ()=>{const t=pick([20,30,40,60,90,120,180]),a=pick([30,60,72,90,120,150,180]),N=a*t/360;if(N%1||N<2)return 0;return O('<div class="ch-big">🥧</div>',`A pie chart shows <b>${t}</b> people. The sector for football is <b>${a}°</b>. How many people chose football?`,N,[`${a}/360 × ${t}`,`= ${N}`],String(N),['st-pie','st-angle']);},
 ()=>{const t=pick([24,30,36,40,45,60,72,90,120]),N=pick([4,5,6,8,9,10,12,15,18,20]);if(N>=t||(N*360/t)%1)return 0;const d=N*360/t;return O('<div class="ch-big">🥧</div>',`A survey of <b>${t}</b> people has <b>${N}</b> who chose tea. What angle is the tea sector in a pie chart?`,d,[`360° ÷ ${t} = ${360/t}° for each person`,`${N} × ${360/t}`],d+'°',['st-pie','st-angle']);},
 ()=>{const d=pieData(),c=CATS[R(0,6)].slice(0,d.length),i=R(0,d.length-1),t=pick([36,40,60,72,90,120,180,360]),N=d[i]*t/360;if(N%1)return 0;return O(pieF(c.map(cap),d,d.map(x=>x+'°')),`The pie chart shows <b>${t}</b> people. How many chose <b>${c[i]}</b>?`,N,[`${d[i]}/360 × ${t}`],String(N),['st-pie','st-angle']);},
 ()=>{const d=pieData(),i=R(0,d.length-1),j=(i+1)%d.length,c=CATS[R(0,6)].slice(0,d.length),N=pick([6,9,12,15,18,20,24,30]);const t=N*360/d[i];if(t%1||t>400)return 0;return O(pieF(c.map(cap),d,d.map(x=>x+'°')),`In the pie chart, <b>${N}</b> people chose <b>${c[i]}</b>. How many people were asked <b>altogether</b>?`,t,[`${d[i]}° stands for ${N} people`,`Whole circle: 360 ÷ ${d[i]} × ${N}`],String(t),['st-pie','st-angle','st-total']);},
 ()=>{const d=pieData(),i=R(0,d.length-1),j=(i+1)%d.length,c=CATS[R(0,6)].slice(0,d.length),t=pick([36,60,72,90,120,180]),Ni=d[i]*t/360,Nj=d[j]*t/360;if(Ni%1||Nj%1||Ni===Nj)return 0;return O(pieF(c.map(cap),d,d.map(x=>x+'°')),`The pie chart shows <b>${t}</b> people. How many <b>more</b> chose ${c[i]} than ${c[j]}? (If fewer, give the difference.)`,Math.abs(Ni-Nj),[`${c[i]}: ${d[i]}/360 × ${t} = ${Ni}`,`${c[j]}: ${d[j]}/360 × ${t} = ${Nj}`,'Subtract'],String(Math.abs(Ni-Nj)),['st-pie','st-angle','st-diff']);},
 ()=>{const n=R(2,4),vals=[R(5,30),R(5,30),R(5,30),R(5,30)],t=sum(vals),i=R(0,3),d=vals[i]/t*360;if(Math.abs(d-Math.round(d))>0.04)return 0;return O(tableF(['Choice','Frequency'],vals.map((v,k)=>[CATS[0][k],v])),`Draw a pie chart for this data. What is the angle for <b>${CATS[0][i]}</b>?`,Math.round(d),[`Total = ${t}`,`${vals[i]} ÷ ${t} × 360`],Math.round(d)+'°',['st-pie','st-angle','st-freqtable'],{dp:0});}
]));
/* ===== line graphs ===== */
const MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul'];
V('LG',mk([
 ()=>{const v=BV(7),i=R(0,6);return O(lineF(MONTHS,v,'Temp °C'),`Read the line graph. What was the value in <b>${MONTHS[i]}</b>?`,v[i],['Read across from the point to the scale'],String(v[i]),['st-line']);},
 ()=>{const v=uBV(7),i=R(0,5),j=i+1;const a=v.map((x,k)=>k);return O(lineF(MONTHS,v,'Sales'),`What is the <b>change</b> in value from ${MONTHS[i]} to ${MONTHS[j]}? (Give the size of the change.)`,Math.abs(v[j]-v[i]),[`${MONTHS[i]} = ${v[i]}, ${MONTHS[j]} = ${v[j]}`,'Subtract'],String(Math.abs(v[j]-v[i])),['st-line','st-diff']);},
 ()=>{const v=uBV(7),mx=Math.max(...v),mn=Math.min(...v);return O(lineF(MONTHS,v,'Sales'),'What is the <b>range</b> of the values on this line graph?',mx-mn,[`Highest = ${mx}, lowest = ${mn}`,`${mx} − ${mn}`],String(mx-mn),['st-line','st-range']);},
 ()=>{const v=BV(7),t=sum(v);return O(lineF(MONTHS,v,'Visitors'),'What is the <b>total</b> of all seven values?',t,['Read each point: '+v.join(', '),'Add them'],String(t),['st-line','st-total']);},
 ()=>{const v=BV(7),m=mean(v);if(Math.abs(m*10-Math.round(m*10))>1e-9)return 0;return O(lineF(MONTHS,v,'Visitors'),`What is the <b>mean</b> of the seven values? (To 1 d.p. if needed.)`,m,[`Total = ${sum(v)}`,`${sum(v)} ÷ 7`],f(m),['st-line','st-mean']);},
 ()=>{const v=uBV(7),i=R(1,6);return O(lineF(MONTHS,v,'Sales'),`Which is the <b>highest</b> value on the graph?`,Math.max(...v),['Find the highest point and read across'],String(Math.max(...v)),['st-line','st-range']);}
]));
/* ===== stem and leaf ===== */
const stemData=(n,lo,hi)=>{const a=[];while(a.length<n)a.push(R(lo,hi));return sorted(a);};
V('SL',mk([
 ()=>{const d=stemData(R(9,13),11,58),n=d.length;return O(stemF(d,'Key: 2 | 3 = 23'),'How many values are there <b>altogether</b>?',n,['Count every leaf'],String(n),['st-stem','st-total']);},
 ()=>{const d=stemData(R(9,15),11,58),mx=Math.max(...d),mn=Math.min(...d);return O(stemF(d,'Key: 2 | 3 = 23'),'What is the <b>range</b>?',mx-mn,[`Largest ${mx}, smallest ${mn}`,`${mx} − ${mn}`],String(mx-mn),['st-stem','st-range']);},
 ()=>{const n=pick([9,11,13]),d=stemData(n,11,58);return O(stemF(d,'Key: 2 | 3 = 23'),'What is the <b>median</b>?',median(d),[`There are ${n} values, so the median is the ${(n+1)/2}th`,'The leaves are in order'],String(median(d)),['st-stem','st-median']);},
 ()=>{const n=pick([10,12,14]),d=stemData(n,11,58);return O(stemF(d,'Key: 2 | 3 = 23'),'What is the <b>median</b>?',median(d),[`There are ${n} values: the median is halfway between the ${n/2}th and ${n/2+1}th`,`(${sorted(d)[n/2-1]} + ${sorted(d)[n/2]}) ÷ 2`],f(median(d)),['st-stem','st-median']);},
 ()=>{const m=R(12,55),d=stemData(R(8,11),11,58);d.push(m,m);const s=sorted(d);if(d.filter(x=>x===m).length<2)return 0;const cnt={};d.forEach(x=>cnt[x]=(cnt[x]||0)+1);const mx=Math.max(...Object.values(cnt));if(Object.values(cnt).filter(c=>c===mx).length>1)return 0;const mo=+Object.keys(cnt).find(k=>cnt[k]===mx);return O(stemF(d,'Key: 2 | 3 = 23'),'What is the <b>mode</b>?',mo,['The mode appears most often'],String(mo),['st-stem','st-mode']);}
]));
/* ===== mean, median, mode, range of a list ===== */
V('MN',mk([
 ()=>{const n=R(4,6),a=Array.from({length:n},()=>R(2,15)),m=mean(a);if(m%1)return 0;return O(datalist(a),'Find the <b>mean</b>.',m,[`Total = ${a.join(' + ')} = ${sum(a)}`,`${sum(a)} ÷ ${n}`],String(m),['st-mean']);},
 ()=>{const n=R(5,7),a=Array.from({length:n},()=>R(10,60)),m=mean(a);if(m%1)return 0;return O(datalist(a),'Find the <b>mean</b>.',m,[`Total = ${sum(a)}`,`${sum(a)} ÷ ${n}`],String(m),['st-mean']);},
 ()=>{const n=R(4,6),a=Array.from({length:n},()=>R(2,15)),m=mean(a);if(Math.abs(m*10-Math.round(m*10))>1e-9||m%1===0)return 0;return O(datalist(a),'Find the <b>mean</b>. Give your answer to 1 decimal place.',m,[`Total = ${sum(a)}`,`${sum(a)} ÷ ${n} = ${m}`],f(m),['st-mean','st-decimals']);},
 ()=>{const n=R(5,9),a=Array.from({length:n},()=>R(3,40));return O(datalist(shuf(a)),'Find the <b>median</b>. (Put the numbers in order first.)',median(a),[`In order: ${sorted(a).join(', ')}`,n%2?`The middle one is the ${(n+1)/2}th`:`Halfway between the ${n/2}th and ${n/2+1}th`],f(median(a)),['st-median']);},
 ()=>{const a=Array.from({length:R(6,9)},()=>R(2,40)),mx=Math.max(...a),mn=Math.min(...a);return O(datalist(shuf(a)),'Find the <b>range</b>.',mx-mn,[`Largest ${mx}, smallest ${mn}`,`${mx} − ${mn}`],String(mx-mn),['st-range']);},
 ()=>{const m=R(3,30),o=uniq(5,2,40).filter(x=>x!==m).slice(0,4),a=shuf(o.concat([m,m]));return O(datalist(a),'Find the <b>mode</b>.',m,[`${m} appears most often`],String(m),['st-mode']);},
 ()=>{const n=R(4,6),a=Array.from({length:n},()=>R(4,20)),t=sum(a),mm=R(5,15),mn=(t+mm)/(n+1);if(mn%1)return 0;return O(datalist(a),`The mean of these ${n} numbers is ${f(t/n)}. A new number, <b>${mm}</b>, is added. Find the new <b>mean</b>.`.replace(f(t/n),f(t/n)),mn,[`Total of the ${n} numbers = ${t}`,`New total = ${t} + ${mm} = ${t+mm}`,`${t+mm} ÷ ${n+1}`],String(mn),['st-mean','st-reverse']);},
 ()=>{const n=R(4,6),m=R(5,20),a=Array.from({length:n-1},()=>R(2,25)),x=m*n-sum(a);if(x<1||x>40)return 0;return O(datalist(a.concat(['?'])),`${n} numbers have a <b>mean of ${m}</b>. The numbers are shown (one is missing). Find the missing number <b>?</b>`,x,[`Total = ${m} × ${n} = ${m*n}`,`Known numbers add to ${sum(a)}`,`${m*n} − ${sum(a)}`],String(x),['st-mean','st-missing','st-reverse']);},
 ()=>{const n=R(4,8),m=R(10,40),t=m*n;return O('<div class="ch-big">📊</div>',`The mean of <b>${n}</b> numbers is <b>${m}</b>. What is the <b>total</b> of the numbers?`,t,[`Total = mean × number of values`,`${m} × ${n}`],String(t),['st-mean','st-reverse','st-total']);},
 ()=>{const a=uniq(R(4,6),3,40),lg=a.length,i=R(0,lg-1),b=a.slice();b[i]=R(60,120);const m1=mean(a),m2=mean(b);const md1=median(a),md2=median(b);if(median(a)===median(b))return 0;return O(datalist(shuf(b)),`The numbers here include one large <b>outlier</b>. Find the <b>median</b>.`,md2,[`In order: ${sorted(b).join(', ')}`,`The median is not affected much by an outlier`],f(md2),['st-median','st-outlier']);},
 ()=>{const a=Array.from({length:R(5,7)},()=>R(2,30)),n=a.length,t=sum(a);const a2=mean(a);if(a2%1)return 0;const x=R(1,9);return O(datalist(a.map(v=>v+'')),`Each number is <b>increased by ${x}</b>. The original mean is ${a2}. What is the <b>new mean</b>?`,a2+x,['Adding the same amount to every number adds it to the mean',`${a2} + ${x}`],String(a2+x),['st-mean','st-reverse']);}
]));
/* ===== frequency tables ===== */
const freqSet=()=>{const v=pick([[1,2,3,4,5],[0,1,2,3,4],[2,3,4,5,6],[1,2,3,4],[0,1,2,3]]),f_=v.map(()=>R(2,9));return{v,f_};};
V('FT',mk([
 ()=>{const{v,f_}=freqSet(),t=sum(f_);return O(tableF(['Number','Frequency'],v.map((x,i)=>[x,f_[i]])),'How many values are there <b>altogether</b>?',t,[f_.join(' + ')],String(t),['st-freqtable','st-total']);},
 ()=>{const{v,f_}=freqSet(),t=sum(v.map((x,i)=>x*f_[i])),n=sum(f_);if(t%n)return 0;return O(tableF(['Number','Frequency'],v.map((x,i)=>[x,f_[i]])),'Find the <b>mean</b> number.',t/n,[`Multiply each number by its frequency: ${v.map((x,i)=>x+'×'+f_[i]).join(' + ')} = ${t}`,`Total frequency = ${n}`,`${t} ÷ ${n}`],String(t/n),['st-freqtable','st-mean']);},
 ()=>{const{v,f_}=freqSet(),mx=Math.max(...f_);if(f_.filter(x=>x===mx).length>1)return 0;const mo=v[f_.indexOf(mx)];if(!mo)return 0;return O(tableF(['Number','Frequency'],v.map((x,i)=>[x,f_[i]])),'Find the <b>mode</b>.',mo,['The mode has the highest frequency'],String(mo),['st-freqtable','st-mode']);},
 ()=>{const{v,f_}=freqSet(),n=sum(f_);if(n%2===0)return 0;const pos=(n+1)/2;let c=0,med;for(let i=0;i<v.length;i++){c+=f_[i];if(c>=pos){med=v[i];break;}}return O(tableF(['Number','Frequency'],v.map((x,i)=>[x,f_[i]])),'Find the <b>median</b>.',med,[`Total frequency ${n}, so the median is the ${pos}th value`,'Add the frequencies until you reach it'],String(med),['st-freqtable','st-median']);},
 ()=>{const{v,f_}=freqSet(),mx=v[v.length-1],mn=v[0];return O(tableF(['Number','Frequency'],v.map((x,i)=>[x,f_[i]])),'Find the <b>range</b>.',mx-mn,[`${mx} − ${mn}`],String(mx-mn),['st-freqtable','st-range']);},
 ()=>{const{v,f_}=freqSet(),t=sum(f_),i=R(0,v.length-1);const j=R(0,v.length-1);return O(tableF(['Number','Frequency'],v.map((x,k)=>[x,f_[k]])),`How many values are <b>greater than ${v[1]}</b>?`,sum(f_.filter((_,k)=>v[k]>v[1])),[`Add the frequencies of the numbers above ${v[1]}`],String(sum(f_.filter((_,k)=>v[k]>v[1]))),['st-freqtable','st-total']);},
 ()=>{const{v,f_}=freqSet(),n=sum(f_),M=pick([2,3,4]);const mean_=sum(v.map((x,i)=>x*f_[i]))/n;if(mean_%1)return 0;const k=R(0,v.length-1);if(v[k]===mean_)return 0;const g=f_.slice();g[k]='?';const rest=sum(f_)-f_[k],tot=sum(v.map((x,i)=>x*f_[i]));return O(tableF(['Number','Frequency'],v.map((x,i)=>[x,g[i]]))+`<div class="st-note">Mean = ${mean_}</div>`,`The mean number is <b>${mean_}</b>. Find the missing frequency <b>?</b>`,f_[k],[`Let ? = f. Total frequency = ${rest} + f; total of numbers = ${tot-v[k]*f_[k]} + ${v[k]}f`,`Mean × total frequency: ${mean_}(${rest} + f) = ${tot-v[k]*f_[k]} + ${v[k]}f`,`Solve: f = ${f_[k]}`],String(f_[k]),['st-freqtable','st-mean','st-missing']);}
]));
/* ===== grouped frequency ===== */
const GCL=[[0,10,20,30,40],[10,20,30,40,50],[0,20,40,60,80],[20,30,40,50,60],[0,5,10,15,20]];
const gTable=(e,fr)=>tableF(['Class','Frequency'],fr.map((x,i)=>[`${e[i]} &lt; x ≤ ${e[i+1]}`,x]));
V('GR',mk([
 ()=>{const e=pick(GCL),fr=[R(2,9),R(2,9),R(2,9),R(2,9)],i=R(0,3);return O(gTable(e,fr),`What is the <b>midpoint</b> of the class ${e[i]} &lt; x ≤ ${e[i+1]}?`,(e[i]+e[i+1])/2,[`(${e[i]} + ${e[i+1]}) ÷ 2`],String((e[i]+e[i+1])/2),['st-grouped','st-midpoint']);},
 ()=>{const e=pick(GCL),fr=[R(2,9),R(2,9),R(2,9),R(2,9)],mx=Math.max(...fr);if(fr.filter(x=>x===mx).length>1)return 0;const i=fr.indexOf(mx);return O(gTable(e,fr),'Which is the <b>modal class</b>? Type the <b>upper</b> limit of the modal class.',e[i+1],['The modal class has the highest frequency'],String(e[i+1]),['st-grouped','st-mode']);},
 ()=>{const e=pick(GCL),fr=[R(2,9),R(2,9),R(2,9),R(2,9)],t=sum(fr);return O(gTable(e,fr),'How many values are there <b>altogether</b>?',t,[fr.join(' + ')],String(t),['st-grouped','st-total']);},
 ()=>{const e=pick(GCL),fr=[R(2,9),R(2,9),R(2,9),R(2,9)],mids=[0,1,2,3].map(i=>(e[i]+e[i+1])/2),t=sum(fr.map((x,i)=>x*mids[i])),n=sum(fr),m=t/n;if(Math.abs(m*10-Math.round(m*10))>1e-9)return 0;return O(gTable(e,fr),'Estimate the <b>mean</b>. (Use the class midpoints. Answer to 1 d.p. if needed.)',m,[`Midpoints: ${mids.join(', ')}`,`f × midpoint: ${fr.map((x,i)=>x+'×'+mids[i]).join(' + ')} = ${t}`,`Total frequency = ${n}`,`${t} ÷ ${n}`],f(m),['st-grouped','st-midpoint','st-mean']);},
 ()=>{const e=pick(GCL),fr=[R(2,9),R(2,9),R(2,9),R(2,9)],n=sum(fr),pos=(n+1)/2;let c=0,i=0;while(c+fr[i]<pos){c+=fr[i];i++;}return O(gTable(e,fr),`Which class contains the <b>median</b>? Type the <b>upper</b> limit of that class.`,e[i+1],[`Total frequency ${n}: the median is around the ${pos}th value`,'Add frequencies until you reach it'],String(e[i+1]),['st-grouped','st-median']);},
 ()=>{const e=pick(GCL),fr=[R(2,9),R(2,9),R(2,9),R(2,9)],lim=e[2];const cnt=fr[0]+fr[1];return O(gTable(e,fr),`How many values are <b>${lim} or less</b>?`,cnt,[`Add the frequencies of the first two classes: ${fr[0]} + ${fr[1]}`],String(cnt),['st-grouped','st-total']);}
]));
/* ===== quartiles ===== */
V('QR',mk([
 ()=>{const n=pick([7,9,11]),a=uniq(n,3,60);return O(datalist(shuf(a)),'Find the <b>lower quartile</b> (Q1).',Q1(a),[`In order: ${sorted(a).join(', ')}`,`Lower half: ${lowerHalf(a).join(', ')} → median`],f(Q1(a)),['st-quartile']);},
 ()=>{const n=pick([7,9,11]),a=uniq(n,3,60);return O(datalist(shuf(a)),'Find the <b>upper quartile</b> (Q3).',Q3(a),[`In order: ${sorted(a).join(', ')}`,`Upper half: ${upperHalf(a).join(', ')} → median`],f(Q3(a)),['st-quartile']);},
 ()=>{const n=pick([8,10,12]),a=uniq(n,3,60),iq=Q3(a)-Q1(a);return O(datalist(shuf(a)),'Find the <b>interquartile range</b>.',iq,[`In order: ${sorted(a).join(', ')}`,`Q1 = ${Q1(a)}, Q3 = ${Q3(a)}`,`${Q3(a)} − ${Q1(a)}`],f(iq),['st-quartile','st-iqr']);},
 ()=>{const n=pick([7,9]),a=uniq(n,3,70),iq=Q3(a)-Q1(a);return O(datalist(shuf(a)),'Find the <b>interquartile range</b>.',iq,[`In order: ${sorted(a).join(', ')}`,`Q1 = ${Q1(a)}, Q3 = ${Q3(a)}`,`${Q3(a)} − ${Q1(a)}`],f(iq),['st-quartile','st-iqr']);},
 ()=>{const N=pick([20,40,60,80,100,120]);return O('<div class="ch-big">📈</div>',`On a cumulative frequency graph with <b>${N}</b> values, at which cumulative frequency do you read the <b>lower quartile</b>?`,N/4,[`Lower quartile is at ¼ of ${N}`,`${N} ÷ 4`],String(N/4),['st-cf','st-quartile']);},
 ()=>{const N=pick([20,40,60,80,100,120]);return O('<div class="ch-big">📈</div>',`On a cumulative frequency graph with <b>${N}</b> values, at which cumulative frequency do you read the <b>upper quartile</b>?`,N*3/4,[`Upper quartile is at ¾ of ${N}`,`${N} × 3 ÷ 4`],String(N*3/4),['st-cf','st-quartile']);}
]));
/* ===== box plots ===== */
const boxSet=()=>{const mn=R(2,14),q1_=mn+R(3,10),md=q1_+R(3,10),q3=md+R(3,10),mx=q3+R(3,12);return{min:mn*2,q1:q1_*2,med:md*2,q3:q3*2,max:mx*2};};
V('BX',mk([
 ()=>{const s=boxSet();return O(boxF([s],'Score'),'What is the <b>median</b> shown by the box plot?',s.med,['The median is the line inside the box'],String(s.med),['st-box','st-median']);},
 ()=>{const s=boxSet();return O(boxF([s],'Score'),'What is the <b>range</b> shown by the box plot?',s.max-s.min,[`Highest ${s.max}, lowest ${s.min}`,`${s.max} − ${s.min}`],String(s.max-s.min),['st-box','st-range']);},
 ()=>{const s=boxSet();return O(boxF([s],'Score'),'What is the <b>interquartile range</b> shown by the box plot?',s.q3-s.q1,[`The box runs from Q1 = ${s.q1} to Q3 = ${s.q3}`,`${s.q3} − ${s.q1}`],String(s.q3-s.q1),['st-box','st-iqr']);},
 ()=>{const s=boxSet();return O(boxF([s],'Score'),'What is the <b>upper quartile</b> shown by the box plot?',s.q3,['Q3 is the right-hand edge of the box'],String(s.q3),['st-box','st-quartile']);},
 ()=>{const a=boxSet(),b=boxSet();if(a.q3-a.q1===b.q3-b.q1)return 0;const A={...a,name:'A'},B={...b,name:'B'};return O(boxF([A,B],'Score'),'Two box plots, A and B. How many <b>more</b> is the interquartile range of the <b>wider</b> box than the narrower one?',Math.abs((a.q3-a.q1)-(b.q3-b.q1)),[`A: ${a.q3} − ${a.q1} = ${a.q3-a.q1}`,`B: ${b.q3} − ${b.q1} = ${b.q3-b.q1}`,'Subtract'],String(Math.abs((a.q3-a.q1)-(b.q3-b.q1))),['st-box','st-iqr','st-compare']);},
 ()=>{const a=boxSet(),b=boxSet();if(a.med===b.med)return 0;const A={...a,name:'A'},B={...b,name:'B'};return O(boxF([A,B],'Score'),'Two box plots, A and B. What is the <b>difference between the medians</b>?',Math.abs(a.med-b.med),[`A median ${a.med}, B median ${b.med}`,'Subtract'],String(Math.abs(a.med-b.med)),['st-box','st-median','st-compare']);}
]));
/* ===== scatter graphs ===== */
V('SC',mk([
 ()=>{const m=pick([1,2,3]),c=pick([0,5,10]),mx=10,my=MY(m,c),pts=[];for(let i=0;i<9;i++){const x=R(1,9)+(R(0,1)?.5:0),y=c+m*x+R(-3,3)*.7;pts.push([x,Math.max(1,y)]);}const xv=pick([2,4,6,8]),yv=c+m*xv;
   return O(scatF(pts,[[0,c],[10,c+m*10]],'x','y',10,my),`Use the line of best fit. Estimate <b>y</b> when <b>x = ${xv}</b>.`,yv,['Go up from x = '+xv+' to the line, then across to the y-axis'],String(yv),['st-scatter','st-lobf']);},
 ()=>{const m=pick([1,2,3]),c=pick([0,5,10]),my=MY(m,c),pts=[];for(let i=0;i<9;i++){const x=R(1,9),y=c+m*x+R(-3,3)*.7;pts.push([x,Math.max(1,y)]);}const yv=c+m*pick([2,4,6,8]);const xx=(yv-c)/m;
   return O(scatF(pts,[[0,c],[10,c+m*10]],'x','y',10,my),`Use the line of best fit. Estimate <b>x</b> when <b>y = ${yv}</b>.`,xx,['Go across from y = '+yv+' to the line, then down to the x-axis'],String(xx),['st-scatter','st-lobf']);},
 ()=>{const m=pick([1,2,3,4]),c=pick([0,5,10]),my=MY(m,c);const pts=[[2,c+2*m],[3,c+3*m+1],[5,c+5*m],[6,c+6*m-1],[8,c+8*m],[9,c+9*m+1]];return O(scatF(pts,[[0,c],[10,c+m*10]],'x','y',10,my),'Use the line of best fit to find its <b>gradient</b> (the increase in y for each 1 increase in x).',m,[`The line goes from (0, ${c}) to (10, ${c+m*10})`,`Gradient = ${m*10} ÷ 10`],String(m),['st-scatter','st-lobf']);},
 ()=>{const m=pick([1,2,3]),c=pick([0,5,10]),my=MY(m,c),pts=[];for(let i=0;i<8;i++){const x=R(1,8),y=c+m*x+R(-2,2)*.6;pts.push([x,Math.max(1,y)]);}const ox=R(2,8),oy=c+m*ox+pick([-1,1])*(m*2+5);pts.push([ox,Math.max(1,Math.min(my-.5,oy)),1]);return O(scatF(pts,[[0,c],[10,c+m*10]],'x','y',10,my),'One point (the <b>red</b> one) is an <b>outlier</b>. What is its <b>x-coordinate</b>?',ox,['The outlier is the point far from the line, with x = '+ox],String(ox),['st-scatter','st-outlier']);},
 ()=>{const m=pick([2,3]),c=pick([0,5]),my=MY(m,c),pts=[];for(let i=0;i<8;i++){const x=R(1,9),y=c+m*x+R(-2,2)*.5;pts.push([x,Math.max(1,y)]);}const xv=pick([11,12]);const my2=Math.max(my,m*xv+c+4);return O(scatF(pts,[[0,c],[10,c+m*10]],'x','y',10,my),`The line of best fit is y = ${m}x${c?' + '+c:''}. Use the equation to estimate y when <b>x = ${xv}</b> (this is <b>extrapolating</b>, so it may be unreliable).`,m*xv+c,[`${m} × ${xv} + ${c}`],String(m*xv+c),['st-scatter','st-lobf']);}
]));
/* ===== polygons and histograms ===== */
V('FP',mk([
 ()=>{const m=pick([[5,15,25,35,45],[10,20,30,40,50],[2.5,7.5,12.5,17.5,22.5]]),fr=m.map(()=>R(2,7)*2),i=R(0,4);return O(polyF(m,fr,'Length'),`Read the frequency polygon. What is the frequency at the midpoint <b>${f(m[i])}</b>?`,fr[i],['Read across from the point to the scale'],String(fr[i]),['st-polygon']);},
 ()=>{const m=pick([[5,15,25,35,45],[10,20,30,40,50]]),fr=m.map(()=>R(2,7)*2),t=sum(fr);return O(polyF(m,fr,'Length'),'How many values are there <b>altogether</b>?',t,['Read each point: '+fr.join(', '),'Add them'],String(t),['st-polygon','st-total']);},
 ()=>{const m=pick([[5,15,25,35,45],[10,20,30,40,50]]),fr=m.map(()=>R(2,7)*2),mx=Math.max(...fr);if(fr.filter(x=>x===mx).length>1)return 0;const i=fr.indexOf(mx);return O(polyF(m,fr,'Length'),'The highest point is the <b>modal class</b>. What is its <b>midpoint</b>?',m[i],['The highest point shows the modal class'],String(m[i]),['st-polygon','st-mode','st-midpoint']);}
]));
V('HG',mk([
 ()=>{const w=pick([5,10]),e=[0,1,2,3,4].map(i=>20+i*w),h=[R(1,5),R(1,5),R(1,5),R(1,5)].map(x=>x/pick([1])),i=R(0,3),fr=h[i]*w;return O(histF(e,h,'Frequency density','Length'),`In this histogram the class widths are <b>${w}</b>. Frequency = frequency density × class width. Find the <b>frequency</b> of the class ${e[i]} to ${e[i+1]}.`,fr,[`Frequency density = ${h[i]}`,`${h[i]} × ${w}`],String(fr),['st-hist','st-fd']);},
 ()=>{const e=[0,10,20,40,60],fr=[R(2,6)*5,R(2,6)*5,R(2,6)*8,R(2,6)*10];const w=[10,10,20,20],fd=fr.map((x,i)=>x/w[i]),i=R(0,3);if(fd.some(x=>Math.abs(x*10-Math.round(x*10))>1e-9))return 0;return O(tableF(['Class','Frequency'],fr.map((x,k)=>[`${e[k]} &lt; x ≤ ${e[k+1]}`,x])),`To draw a histogram, find the <b>frequency density</b> for the class ${e[i]} &lt; x ≤ ${e[i+1]}.`,fd[i],['Frequency density = frequency ÷ class width',`${fr[i]} ÷ ${w[i]}`],String(fd[i]),['st-hist','st-fd']);},
 ()=>{const e=[0,10,20,40,60],h=[R(1,4),R(1,4),R(1,3),R(1,3)],w=[10,10,20,20],i=R(0,3);return O(histF(e,h,'Frequency density','Time'),`This histogram has unequal class widths. Find the <b>frequency</b> of the class ${e[i]} to ${e[i+1]}.`,h[i]*w[i],[`Class width = ${w[i]}`,`Frequency = frequency density × class width = ${h[i]} × ${w[i]}`],String(h[i]*w[i]),['st-hist','st-fd','st-freqdensity-area']);},
 ()=>{const e=[0,10,20,40,60],h=[R(1,4),R(1,4),R(1,3),R(1,3)],w=[10,10,20,20],fr=h.map((x,i)=>x*w[i]);return O(histF(e,h,'Frequency density','Time'),'Use the histogram to find the <b>total frequency</b>.',sum(fr),[`Frequency of each class: ${h.map((x,i)=>x+'×'+w[i]+'='+fr[i]).join(', ')}`,'Add them'],String(sum(fr)),['st-hist','st-fd','st-total']);},
 ()=>{const e=[0,5,10,20,30],h=[R(1,4),R(1,4),R(1,3),R(1,3)],w=[5,5,10,10],i=2;const fr=h[i]*w[i];const tot=sum(h.map((x,k)=>x*w[k]));return O(histF(e,h,'Frequency density','Time'),`Find the <b>frequency</b> of the class ${e[i]} to ${e[i+1]}.`,fr,[`Class width = ${w[i]}`,`${h[i]} × ${w[i]}`],String(fr),['st-hist','st-fd']);},
 ()=>{const e=[0,10,20,40,60],h=[R(1,4),R(1,4),R(1,3),R(1,3)],w=[10,10,20,20],i=R(0,3),fr=h[i]*w[i];return O(histF(e,h,'Frequency density','Time'),`How many values are in the classes <b>0 to 20</b> altogether?`,h[0]*10+h[1]*10,[`First class: ${h[0]} × 10 = ${h[0]*10}`,`Second class: ${h[1]} × 10 = ${h[1]*10}`,'Add them'],String(h[0]*10+h[1]*10),['st-hist','st-fd','st-total']);}
]));
/* ===== cumulative frequency ===== */
const cfData=()=>{const xs=pick([[0,10,20,30,40,50],[20,30,40,50,60,70],[0,20,40,60,80,100],[10,20,30,40,50,60]]),inc=[R(1,2),R(2,3),R(3,4),R(2,3),R(1,2)].map(x=>x*10),cum=[0];inc.forEach(v=>cum.push(cum[cum.length-1]+v));return{xs,cum};};
V('CF',mk([
 ()=>{const{xs,cum}=cfData(),N=cum[5];return O(cfF(xs,cum,'Mass (kg)'),'How many values are there <b>altogether</b>? (Read the top of the graph.)',N,['The total is the highest cumulative frequency'],String(N),['st-cf','st-total']);},
 ()=>{const{xs,cum}=cfData(),i=R(1,4);return O(cfF(xs,cum,'Mass (kg)'),`How many values are <b>${xs[i]} or less</b>?`,cum[i],[`Read up from ${xs[i]} to the curve`],String(cum[i]),['st-cf']);},
 ()=>{const{xs,cum}=cfData(),i=R(1,4),N=cum[5];return O(cfF(xs,cum,'Mass (kg)'),`How many values are <b>more than ${xs[i]}</b>?`,N-cum[i],[`Values up to ${xs[i]}: ${cum[i]}`,`${N} − ${cum[i]}`],String(N-cum[i]),['st-cf','st-diff']);},
 ()=>{const{xs,cum}=cfData(),N=cum[5];return O(cfF(xs,cum,'Mass (kg)'),'What cumulative frequency should you read across from to find the <b>median</b>?',N/2,[`Median is at half of the total: ${N} ÷ 2`],String(N/2),['st-cf','st-median']);},
 ()=>{const{xs,cum}=cfData(),i=R(1,4),j=i+1,N=cum[5];return O(cfF(xs,cum,'Mass (kg)'),`How many values are <b>between ${xs[i]} and ${xs[j]}</b>?`,cum[j]-cum[i],[`${cum[j]} − ${cum[i]}`],String(cum[j]-cum[i]),['st-cf','st-diff']);},
 ()=>{const{xs,cum}=cfData(),N=cum[5],i=R(1,4);return O(cfF(xs,cum,'Mass (kg)'),`What <b>percentage</b> of the values are ${xs[i]} or less? Give your answer to the nearest whole number.`,Math.round(cum[i]/N*100),[`${cum[i]} out of ${N}`,`${cum[i]} ÷ ${N} × 100`],Math.round(cum[i]/N*100)+'%',['st-cf','st-total'],{dp:0});}
]));
/* ===== sampling ===== */
V('SM',mk([
 ()=>{const pop=pick([200,300,400,500,600,800,1000]),n=pick([20,25,40,50,60]),g=R(2,9)*pop/10,k=Math.round(g*n/pop);const x=g*n/pop;if(x%1)return 0;return O('<div class="ch-big">🏫</div>',`A school has <b>${pop}</b> students, <b>${g}</b> of them in Year 10. A <b>stratified sample of ${n}</b> students is taken. How many Year 10 students should be in the sample?`,x,[`${g}/${pop} × ${n}`],String(x),['st-sample','st-strat']);},
 ()=>{const g1=R(2,9)*20,g2=R(2,9)*20,n=pick([10,20,30,40]),pop=g1+g2,x=g1*n/pop;if(x%1)return 0;return O(tableF(['Group','Number'],[['Boys',g1],['Girls',g2],['Total',pop]]),`A stratified sample of <b>${n}</b> is taken from the ${pop} people. How many <b>boys</b> should be sampled?`,x,[`${g1}/${pop} × ${n}`],String(x),['st-sample','st-strat']);},
 ()=>{const M=R(20,60),n=R(20,60),m=R(4,20),T=Math.round(M*n/m);if((M*n)%m)return 0;return O('<div class="ch-big">🐟</div>',`<b>${M}</b> fish are caught, tagged and returned to a lake. Later <b>${n}</b> fish are caught and <b>${m}</b> have tags. Estimate the number of fish in the lake.`,T,['Capture–recapture: tagged ÷ total ≈ tagged in sample ÷ sample size',`Total ≈ ${M} × ${n} ÷ ${m}`],String(T),['st-sample','st-capture']);},
 ()=>{const M=R(25,100),n=R(30,100),m=R(5,20),T=M*n/m;if(Math.abs(T-Math.round(T))>1e-9)return 0;return O('<div class="ch-big">🦌</div>',`<b>${M}</b> deer in a park are tagged. A week later <b>${n}</b> are seen and <b>${m}</b> are tagged. Estimate the total number of deer in the park.`,T,[`${M} × ${n} ÷ ${m}`],String(T),['st-sample','st-capture']);},
 ()=>{const pop=R(2,9)*100,n=pick([20,25,50]),g=R(2,8)*pop/10,x=g*n/pop;if(x%1)return 0;const tot=n;return O('<div class="ch-big">🏫</div>',`A stratified sample of <b>${n}</b> is taken from a population of <b>${pop}</b>. A group has <b>${x}</b> people in the sample. How many are in that group in the whole population?`,g,[`${x} ÷ ${n} × ${pop}`],String(g),['st-sample','st-strat','st-reverse']);}
]));
/* ===== compare distributions ===== */
V('CP',mk([
 ()=>{const a=Array.from({length:R(5,7)},()=>R(10,40)),b=Array.from({length:R(5,7)},()=>R(10,40)),da=Math.max(...a)-Math.min(...a),db=Math.max(...b)-Math.min(...b);if(da===db)return 0;return O(datalist(['<b>A</b>: '+a.join(', '),'<b>B</b>: '+b.join(', ')]),'Two sets of data. How much <b>bigger</b> is the range of the set with the larger range?',Math.abs(da-db),[`Range A = ${da}, Range B = ${db}`,'Subtract'],String(Math.abs(da-db)),['st-range','st-compare']);},
 ()=>{const a=Array.from({length:5},()=>R(10,40)),b=Array.from({length:5},()=>R(10,40)),ma=mean(a),mb=mean(b);if(ma%1||mb%1||ma===mb)return 0;return O(datalist(['<b>A</b>: '+a.join(', '),'<b>B</b>: '+b.join(', ')]),'Find the <b>difference between the means</b> of sets A and B.',Math.abs(ma-mb),[`Mean A = ${ma}`,`Mean B = ${mb}`,'Subtract'],String(Math.abs(ma-mb)),['st-mean','st-compare']);},
 ()=>{const a=Array.from({length:7},()=>R(5,40)),b=Array.from({length:7},()=>R(5,40)),ia=Q3(a)-Q1(a),ib=Q3(b)-Q1(b);if(ia===ib)return 0;return O(datalist(['<b>A</b>: '+a.join(', '),'<b>B</b>: '+b.join(', ')]),'Find the <b>difference between the interquartile ranges</b> of A and B.',Math.abs(ia-ib),[`IQR A = ${Q3(a)} − ${Q1(a)} = ${ia}`,`IQR B = ${Q3(b)} − ${Q1(b)} = ${ib}`,'Subtract'],String(Math.abs(ia-ib)),['st-iqr','st-compare']);}
]));
/* ===== boss mixes ===== */
const MIXES={B1:['TL','PG','BR','PI','LG'],B2:['SL','MN','FT','GR','QR','CP'],B3:['BX','SC','FP','HG','CF','SM']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});

/* ---------- entries: one per variant (difficulty 1-10 each), named "skill · easy|medium|hard" ---------- */
const SK=[
 ['Tally charts and frequency tables','TL',[1,1,2,2,2]],['Pictograms','PG',[1,2,2,3,4]],['Bar charts','BR',[1,1,2,2,3,3,2]],['Pie charts: angles','PI',[3,3,4,4,4,5,5]],
 ['Line graphs','LG',[1,2,2,3,3,1]],['Stem-and-leaf diagrams','SL',[2,3,3,4,4]],['Mean, median, mode and range','MN',[1,2,3,2,2,2,4,4,3,5,5]],
 ['Frequency tables: averages','FT',[2,3,3,4,2,3,6]],['Grouped frequency tables','GR',[3,3,2,5,5,4]],['Quartiles and IQR','QR',[4,4,5,5,6,6]],
 ['Box plots','BX',[4,4,5,5,6,6]],['Scatter graphs and lines of best fit','SC',[3,3,4,5,5]],['Frequency polygons','FP',[3,3,4]],['Histograms','HG',[6,6,7,7,7,7]],
 ['Cumulative frequency','CF',[5,5,5,5,6,6]],['Sampling and capture–recapture','SM',[5,5,6,6,7]],['Comparing distributions','CP',[4,4,6]],
 ['Foundation boss mix','B1',null,5],['Averages and spread boss mix','B2',null,7],['Higher boss mix','B3',null,9]
];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds)ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(s);return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__st={QT,POOL,ENT,VN};

REG.push({id:'stats',name:'Data Detective',emoji:'🔍',color:'#7048e8',cat:'Probability',qmeta,
 desc:'GCSE statistics: tally charts, pictograms, bar charts, pie charts, line graphs, stem-and-leaf, mean/median/mode/range, frequency tables, grouped data, quartiles, box plots, scatter graphs, histograms, cumulative frequency, sampling and capture–recapture. Every question is easy, medium or hard.',
 skills:['reading charts','pie charts','averages and range','frequency tables','grouped data','quartiles and box plots','scatter graphs','histograms','cumulative frequency','sampling'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'Read the question and look at the chart or data (pictures are not always to scale). Tap the box, use the calculator pad to work it out, then press ✓. Wrong? Keep trying: after three tries you get a hint.',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 66V14M14 66h92"/><rect x="26" y="40" width="14" height="26"/><rect x="48" y="26" width="14" height="40"/><rect x="70" y="48" width="14" height="18"/><circle cx="96" cy="26" r="9"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:false,dot:true,compact:true,calc:true,retry:true,winTitle:'Data detective!'});}});
})();
