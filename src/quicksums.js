(function(){
/* Quick Sums — column (直式) arithmetic. The student types EVERY digit; a wrong digit gets a hint.
   Add / subtract / multiply with numbers of at most 2 digits, and long division of a 3-digit number by 1 or 2 digits.
   One level = one question. Every question is a "sheet": cells placed on a grid, plus the order they are filled in. */
const NM=['ones','tens','hundreds','thousands'];
const str=n=>String(n);
const dR=(n,i)=>{const s=str(n);return i<s.length?+s[s.length-1-i]:0;};          /* digit number i counted from the right */
const TAG={
 'qs-add':['addition','加法'],'qs-sub':['subtraction','減法'],'qs-mul':['multiplication','乘法'],'qs-div':['division','除法'],
 'qs-2d1d':['2-digit and 1-digit','兩位數同一位數'],'qs-2d2d':['2-digit and 2-digit','兩位數同兩位數'],'qs-3d1d':['3-digit ÷ 1-digit','三位數 ÷ 一位數'],'qs-3d2d':['3-digit ÷ 2-digit','三位數 ÷ 兩位數'],
 'qs-nocarry':['no carrying','唔使進位'],'qs-carry':['carrying','要進位'],'qs-carry-ones':['carry from the ones','個位進位'],'qs-carry-tens':['carry from the tens','十位進位'],'qs-3d-answer':['3-digit answer','答案係三位數'],
 'qs-noborrow':['no borrowing','唔使借位'],'qs-borrow':['borrowing','要借位'],'qs-zero-ones':['top number ends in 0','被減數個位係 0'],
 'qs-missing':['missing digits','搵出缺少嘅數字'],'qs-hide-1':['one digit hidden','隱藏一個數字'],'qs-hide-2':['two digits hidden','隱藏兩個數字'],'qs-hide-each':['a digit hidden in each number','每個數都隱藏一個數字'],'qs-hide-whole':['a whole number hidden','隱藏成個數'],
 'qs-reveal-q':['fill the answer digits','填商嘅數字'],'qs-reveal-prod':['fill the products','填乘積'],'qs-reveal-rem':['fill the remainders','填餘數'],'qs-reveal-mix':['fill a mix of boxes','填部分空格'],
 'qs-partial':['two partial rows','兩行部分積'],'qs-long-division':['long division','長除法'],
 'qs-q1d':['1-digit answer','商係一位數'],'qs-q2d':['2-digit answer','商係兩位數'],'qs-q3d':['3-digit answer','商係三位數'],'qs-zero-quotient':['zero in the answer','商入面有 0']
};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'num',en:TAG[k][0],zh:TAG[k][1]};});

/* ---------- sheet builder ---------- */
function Sheet(eq,tip,cols,rh){this.eq=eq;this.tip=tip;this.say=null;this.cols=cols;this.rh=rh;this.cells=[];this.order=[];this.ans='';this.cw=null;}
Sheet.prototype.fx=function(r,c,txt,cls){this.cells.push({k:'fx',r,c,txt:String(txt),cls:cls||''});};
Sheet.prototype.rule=function(r){for(let c=1;c<=this.cols;c++)this.fx(r,c,'','rule');};
/* an input box. opt.opt = optional (not needed to finish), opt.ans = part of the final answer */
Sheet.prototype.box=function(r,c,exp,h1,h2,lab,opt){opt=opt||{};const id='c'+this.cells.length;
 this.cells.push({k:'in',id,r,c,exp:String(exp),h1,h2,lab,v:opt.v});this.order.push(id);if(opt.ans)this.ans=String(exp)+this.ans;return id;};
/* a small carry reminder: appears above the next digit once the digit `from` has been filled in correctly */
Sheet.prototype.cy=function(r,c,exp,from,txt){if(+exp>0)this.cells.push({k:'cy',r,c,exp:String(exp),from,txt:txt||String(exp)});};
/* a small reminder in the top-left corner of an input box (used inside long division) */
Sheet.prototype.badge=function(tid,from,txt){const c=this.cells.find(x=>x.id===tid);if(c)c.bd={from,txt:String(txt)};};
/* ---------- spoken scripts: arrays of tokens. A number is read as a number, a string is a recorded phrase, '|' is a short pause ---------- */
const LST=a=>a.reduce((o,x,k)=>o.concat(k?['plus',x]:[x]),[]);
const fnv=t=>{let h=0x811c9dc5;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}return h.toString(16).padStart(8,'0');};
const NW=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],TW=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const nw=n=>n<20?NW[n]:TW[Math.floor(n/10)]+(n%10?' '+NW[n%10]:'');
const numClips=n=>{const o=[],th=Math.floor(n/1000),h=Math.floor(n%1000/100),r=n%100;if(th)o.push(nw(th),'thousand');if(h)o.push(nw(h),'hundred');if(r||!o.length){if(o.length)o.push('and');o.push(nw(r));}return o;};
const speech=toks=>{const o=[];(toks||[]).forEach(t=>{if(t==='|')o.push({p:320});else if(typeof t==='number')numClips(t).forEach((w,k)=>o.push({t:w,g:k?30:90}));else o.push({t,g:110});});return o;};
const textsOf=sh=>{const T=new Set();[sh.say,['well done'],...sh.cells.filter(c=>c.v).flatMap(c=>c.v)].forEach(tk=>speech(tk).forEach(x=>{if(x.t)T.add(x.t);}));return T;};
const TIP={add:['let us add. we start at the ones column, and carry when we need to.'],sub:['let us subtract. we start at the ones column, and borrow when the top digit is too small.'],mul:['let us multiply. we start at the ones column, and carry when we need to.'],
 mul2:['first we multiply by the ones digit. then by the tens digit. then we add the two rows.'],div:['long division. for each digit of the answer, we multiply, subtract, and bring down the next digit.'],
 puz:['some digits are hidden. use the other digits in the same column to work them out.'],puzm:['some digits are hidden. think about the times tables, and the last digit of the answer.']};

/* ---------- addition ---------- */
function addSheet(a,b){
 const S=a+b,n=str(S).length,cols=n+1,gc=j=>cols-j,la=str(a).length,lb=str(b).length;
 const sh=new Sheet(`${a} + ${b}`,'Add column by column, starting at the ones (right-hand side). When you carry, a small number shows above the next column — remember to add it!',cols,[26,46,46,10,46]);
 const inf=[];let c=0;
 for(let j=0;j<n;j++){const x=dR(a,j),y=dR(b,j),s=x+y+c;inf.push({x,y,cin:c,s,hx:j<la,hy:j<lb});c=s>=10?1:0;}
 const parts=m=>[m.hx?m.x:null,m.hy?m.y:null,m.cin?m.cin:null].filter(v=>v!=null);
 for(let j=0;j<n;j++)sh.fx(2,gc(j),j<la?dR(a,j):'');
 for(let j=0;j<n;j++)sh.fx(3,gc(j),j<lb?dR(b,j):'');
 sh.fx(3,1,'+','op');sh.rule(4);
 const ids=[];
 sh.say=TIP.add;
 for(let j=0;j<n;j++){const m=inf[j],t=parts(m),tx=[m.hx?m.x:null,m.hy?m.y:null].filter(v=>v!=null);let h1,h2,v1,v2;
  if(!m.hx&&!m.hy){h1=`The carry ${m.cin} comes straight down.`;h2=`Write ${m.s}.`;v1=['the carry comes straight down'];v2=['write',m.s];}
  else if(t.length===1){h1=`${NM[j]} column: nothing to add — just bring the ${t[0]} down.`;h2=`Write ${m.s}.`;v1=[NM[j]+' column','|','nothing to add, just bring down the',t[0]];v2=['write',m.s];}
  else{h1=`${NM[j]} column: add ${[m.hx?m.x:null,m.hy?m.y:null].filter(v=>v!=null).join(' + ')}${m.cin?` and the carry ${m.cin}`:''}.`;h2=`${t.join(' + ')} = ${m.s}. Write ${m.s%10}${m.s>=10?` and carry 1 to the next column`:''}.`;
   v1=[NM[j]+' column','|',...LST(tx),...(m.cin?['and the carry',m.cin]:[])];v2=[...LST(t),'is',m.s,'|','so write',m.s%10,...(m.s>=10?['and carry',1]:[])];}
  ids.push(sh.box(5,gc(j),m.s%10,h1,h2,NM[j]+' digit',{ans:1,v:[v1,v2]}));}
 for(let j=1;j<n;j++)sh.cy(1,gc(j),inf[j].cin,ids[j-1]);
 return sh;
}

/* ---------- subtraction ---------- */
function subSheet(a,b){
 const D=a-b,n=str(a).length,cols=n+1,m=str(D).length,gc=j=>cols-j,lb=str(b).length;
 const sh=new Sheet(`${a} − ${b}`,'Subtract column by column, starting at the ones (right-hand side). If the top digit is too small, borrow 1 from the next column — a small −1 reminds you.',cols,[26,46,46,10,46]);
 for(let j=0;j<n;j++)sh.fx(2,gc(j),dR(a,j));
 for(let j=0;j<n;j++)sh.fx(3,gc(j),j<lb?dR(b,j):'');
 sh.fx(3,1,'−','op');sh.rule(4);
 let br=0;const inf=[];
 for(let j=0;j<n;j++){const t=dR(a,j),u=dR(b,j);let top=t-br,nb=0;const lent=br;if(top<u){top+=10;nb=1;}inf.push({t,u,lent,top,nb,res:top-u});br=nb;}
 const ids=[];sh.say=TIP.sub;
 for(let j=0;j<m;j++){const q=inf[j],cur=q.t-q.lent,need=q.nb;
  const h1=`${NM[j]} column: ${q.u?`${cur} − ${q.u}`:`bring down the ${cur}`}.${q.lent?` (The ${q.t} was lent 1 to the column on its right, so it is now ${cur}.)`:''}${need?` ${cur} is smaller than ${q.u}, so borrow 1 ten from the next column: ${cur} becomes ${cur+10}.`:''}`;
  const h2=`${need?cur+10:cur} − ${q.u} = ${q.res}.`;
  let v1,v2;
  if(!q.u){v1=[NM[j]+' column','|',...(q.lent?['this digit lent one, so it is now']:['bring down the']),cur];v2=['write',q.res];}
  else{v1=[NM[j]+' column','|',...(q.lent?['the top digit lent one, so it is now',cur,'|']:[]),...(need?[cur,'is too small, so borrow ten from the next column','|','now it is',cur+10]:[cur,'minus',q.u])];
   v2=[need?cur+10:cur,'minus',q.u,'is',q.res,'|','write',q.res];}
  ids.push(sh.box(5,gc(j),q.res,h1,h2,NM[j]+' digit',{ans:1,v:[v1,v2]}));}
 for(let j=0;j<m&&j+1<n;j++)if(inf[j].nb)sh.cy(1,gc(j+1),1,ids[j],'−1');
 return sh;
}

/* ---------- multiplication ---------- */
function mulInfo(a,d){const inf=[],la=str(a).length;let c=0;
 for(let j=0;j<la;j++){const x=dR(a,j),p=x*d+c;inf.push({x,d,cin:c,p,dg:p%10,cout:Math.floor(p/10)});c=Math.floor(p/10);}
 if(c>0)inf.push({lead:1,cin:c,p:c,dg:c,cout:0});return inf;}
const mulV=(m,nm,pre)=>m.lead?[[...(pre||[]),'the carry comes straight down'],['write',m.cin]]:
 [[...(pre||[]),nm+' column','|',m.x,'times',m.d,...(m.cin?['and add the carry',m.cin]:[])],[m.x,'times',m.d,...(m.cin?['plus',m.cin]:[]),'is',m.p,'|','so write',m.dg,...(m.cout?['and carry',m.cout]:[])]];
const mulH=(m,nm)=>m.lead?[`The carry ${m.cin} comes straight down.`,`Write ${m.cin}.`]:
 [`${nm} column: ${m.x} × ${m.d}${m.cin?` and add the carry ${m.cin}`:''}.`,`${m.x} × ${m.d}${m.cin?` + ${m.cin}`:''} = ${m.p}. Write ${m.dg}${m.cout?` and carry ${m.cout}`:''}.`];

function mulSheet(a,b){                                           /* 2-digit × 1-digit */
 const P=a*b,n=str(P).length,cols=n+1,gc=j=>cols-j,la=str(a).length;
 const sh=new Sheet(`${a} × ${b}`,'Multiply each digit by '+b+', starting at the ones (right-hand side). When you carry, a small number shows above the next column — remember to add it!',cols,[26,46,46,10,46]);
 const inf=mulInfo(a,b);
 for(let j=0;j<la;j++)sh.fx(2,gc(j),dR(a,j));
 sh.fx(3,gc(0),b);sh.fx(3,1,'×','op');sh.rule(4);
 const ids=[];
 sh.say=TIP.mul;
 for(let j=0;j<n;j++){const h=mulH(inf[j],NM[j]);ids.push(sh.box(5,gc(j),inf[j].dg,h[0],h[1],NM[j]+' digit',{ans:1,v:mulV(inf[j],NM[j])}));}
 for(let j=1;j<n;j++)sh.cy(1,gc(j),inf[j-1].cout,ids[j-1]);
 return sh;
}

function mul2Sheet(a,b){                                         /* 2-digit × 2-digit, two partial rows */
 const b0=b%10,b1=Math.floor(b/10),p1=a*b0,p2=a*b1,T=a*b,n=str(T).length,cols=n+1,gc=j=>cols-j,la=str(a).length;
 const sh=new Sheet(`${a} × ${b}`,`Multiply ${a} by the ones digit (${b0}) first. Then multiply by the tens digit (${b1}) — the 0 is already written for you. Finally add the two rows. A small number shows when you need to carry.`,cols,[46,46,10,24,46,24,46,10,24,46]);
 for(let j=0;j<la;j++)sh.fx(1,gc(j),dR(a,j));
 sh.fx(2,gc(1),b1);sh.fx(2,gc(0),b0);sh.fx(2,1,'×','op');sh.rule(3);
 const m1=mulInfo(a,b0),m2=mulInfo(a,b1),i1=[],i2=[],i3=[];
 sh.say=TIP.mul2;
 m1.forEach((m,j)=>{const h=mulH(m,NM[j]);i1.push(sh.box(5,gc(j),m.dg,'Row 1 (× '+b0+'). '+h[0],h[1],'row 1 digit',{v:mulV(m,NM[j],j?null:['row one','|'])}));});
 for(let j=1;j<m1.length;j++)sh.cy(4,gc(j),m1[j-1].cout,i1[j-1]);
 sh.fx(7,gc(0),0,'dim');sh.fx(7,1,'+','op');
 m2.forEach((m,j)=>{const h=mulH(m,NM[j]);i2.push(sh.box(7,gc(j+1),m.dg,'Row 2 (× '+b1+' tens). '+h[0],h[1],'row 2 digit',{v:mulV(m,NM[j],j?null:['row two','|'])}));});
 for(let j=1;j<m2.length;j++)sh.cy(6,gc(j+1),m2[j-1].cout,i2[j-1]);
 sh.rule(8);
 let c=0;const cs=[];
 for(let j=0;j<n;j++){const u=j<str(p1).length?dR(p1,j):null,v=j>=1&&j<=str(p2).length?dR(p2,j-1):null,t=[u,v].filter(x=>x!=null),s=t.reduce((x,y)=>x+y,0)+c,cin=c;c=s>=10?1:0;cs.push(c);
  let h1,h2,v1,v2;
  if(!t.length){h1=`The carry ${cin} comes straight down.`;h2=`Write ${s}.`;v1=[...(j===0?['now add the two rows','|']:[]),'the carry comes straight down'];v2=['write',s];}
  else{h1=`${NM[j]} column: add the digits of the two rows${cin?` and the carry ${cin}`:''}.`;h2=`${t.concat(cin?[cin]:[]).join(' + ')} = ${s}. Write ${s%10}${s>=10?' and carry 1 to the next column':''}.`;
   v1=[...(j===0?['now add the two rows','|']:[]),NM[j]+' column','|',...LST(t),...(cin?['and the carry',cin]:[])];v2=[...LST(t.concat(cin?[cin]:[])),'is',s,'|','so write',s%10,...(s>=10?['and carry',1]:[])];}
  i3.push(sh.box(10,gc(j),s%10,h1,h2,NM[j]+' digit',{ans:1,v:[v1,v2]}));}
 for(let j=1;j<n;j++)sh.cy(9,gc(j),cs[j-1],i3[j-1]);
 return sh;
}

/* ---------- long division (exact), 3-digit ÷ 1- or 2-digit ---------- */
function divSheet(a,d,kind){
 const A=str(a),al=A.length,dl=str(d).length,cols=dl+1+al,gc=i=>dl+2+i;
 let k=dl;if(+A.slice(0,k)<d)k++;
 const n=al-k+1,rh=[46,46];for(let i=0;i<n;i++)rh.push(46,10,46);
 const sh=new Sheet(`${a} ÷ ${d}`,'Long division, working down the page: write a digit of the answer on top → multiply → subtract → bring down the next digit. Small orange reminders show a carry (1) or a borrow (−1).',cols,rh);
 sh.cw=Array(cols).fill(44);sh.cw[dl]=12;
 for(let t=0;t<dl;t++)sh.fx(2,1+t,str(d)[t],'dv');
 for(let i=0;i<al;i++)sh.fx(2,gc(i),A[i],'top'+(i===0?' lft':''));
 let p=+A.slice(0,k),Q='';
 for(let i=0;i<n;i++){
  const e=k-1+i,q=Math.floor(p/d),pr=q*d,rem=p-pr,ps=str(pr).length,rs=str(rem).length;Q+=q;
  sh.say=TIP.div;
  sh.box(1,gc(e),q,`How many times does ${d} go into ${p}? Use the ${d} times table — it must not go over ${p}.`,q?`${d} × ${q} = ${pr} fits into ${p}${q<9?`, but ${d} × ${q+1} = ${pr+d} is too big`:''}. Write ${q}.`:`${d} is bigger than ${p}, so it goes in 0 times. Write 0.`,'answer digit',{v:[['how many times does',d,'go into',p],q?[d,'times',q,'is',pr,'|','so write',q]:[d,'is bigger than',p,'so write',0]]});
  sh.fx(3+3*i,gc(e-ps),'−','sg');
  const pids=[],rids=[];
  for(let m=0;m<ps;m++)pids.push(sh.box(3+3*i,gc(e-m),dR(pr,m),`Multiply: ${d} × ${q}.`,`${d} × ${q} = ${pr}.`,'product digit',{v:m?[['and now the next one'],['then write',dR(pr,m)]]:[['multiply',d,'times',q],[d,'times',q,'is',pr,'|',ps===1?'so write':'so start with',dR(pr,0)]]}));
  for(let c=e-ps;c<=e;c++)sh.fx(4+3*i,gc(c),'','rule');                       /* the separator line under the product */
  for(let m=0;m<rs;m++)rids.push(sh.box(5+3*i,gc(e-m),dR(rem,m),`Subtract: ${p} − ${pr}.`,`${p} − ${pr} = ${rem}.`,'remainder digit',{v:m?[['and now the next one'],['then write',dR(rem,m),...(m===rs-1&&i<n-1?['|','now bring down the',+A[k+i]]:[])]]:[['subtract',p,'minus',pr],[p,'minus',pr,'is',rem,'|',rs===1?'so write':'so start with',dR(rem,0),...(rs===1&&i<n-1?['|','now bring down the',+A[k+i]]:[])]]}));
  if(q>0){const mi=mulInfo(d,q);for(let m=0;m+1<ps;m++){const cy=(mi[m]&&mi[m].cout)||0;if(cy)sh.badge(pids[m+1],pids[m],cy);}}   /* carry while multiplying */
  {let br=0;const L_=Math.max(str(p).length,ps);for(let m=0;m<L_;m++){let top=dR(p,m)-br;const u=dR(pr,m);let nb=0;if(top<u){nb=1;}br=nb;if(nb&&m+1<rs)sh.badge(rids[m+1],rids[m],'−1');}}   /* borrow while subtracting */
  if(i<n-1){sh.fx(5+3*i,gc(e+1),A[k+i],'bd');p=rem*10+(+A[k+i]);}
 }
 sh.ans=Q;
 if(kind){                                                  /* gap-fill: only some boxes are left for the student */
  const ins=sh.cells.filter(c=>c.k==='in');let hide;
  if(kind==='q')hide=c=>c.lab==='answer digit';else if(kind==='prod')hide=c=>c.lab==='product digit';else if(kind==='rem')hide=c=>c.lab==='remainder digit';
  else{const hs=new Set();ins.forEach(c=>{if(Math.random()<.5)hs.add(c.id);});const q0=ins.find(c=>c.lab==='answer digit');hs.add(q0.id);while(hs.size<3)hs.add(pick(ins).id);hide=c=>hs.has(c.id);}
  ins.forEach(c=>{if(!hide(c)){c.k='fx';c.txt=c.exp;c.cls='gv';}});
  sh.order=sh.order.filter(id=>sh.cells.find(c=>c.id===id).k==='in');
 }
 return sh;
}

/* ---------- missing-digit puzzles: some digits of the sum are hidden; each puzzle has exactly ONE solution ---------- */
const OPF={'+':(a,b)=>a+b,'−':(a,b)=>a-b,'×':(a,b)=>a*b};
function nSol(op,A,B,Rr,hid){                                      /* how many ways can the hidden digits be filled so the sum is still true? */
 const ch=[A.split(''),B.split(''),Rr.split('')];let n=0;
 const rec=k=>{if(k===hid.length){if(OPF[op](+ch[0].join(''),+ch[1].join(''))===+ch[2].join(''))n++;return;}
  const h=hid[k],idx=ch[h.w].length-1-h.i,keep=ch[h.w][idx],lead=h.i===ch[h.w].length-1;
  for(let d=lead?1:0;d<=9;d++){ch[h.w][idx]=String(d);rec(k+1);}ch[h.w][idx]=keep;};
 rec(0);return n;}
function pickHidden(op,a,b,kind){
 const A=str(a),B=str(b),Rr=str(OPF[op](a,b)),L=[A.length,B.length,Rr.length],all=[];
 [0,1,2].forEach(w=>{for(let i=0;i<L[w];i++)all.push({w,i});});
 const of=w=>all.filter(x=>x.w===w);
 if(kind==='k1')return [pick(all.filter(x=>x.w<2))];
 if(kind==='k2')return [pick(all.filter(x=>x.w<2)),pick(of(2))];
 if(kind==='k3'){if(op==='×'&&L[1]===1)return [{w:1,i:0},pick(of(2))];   /* 2-digit × 1-digit: the multiplier and an answer digit */
  const h=[pick(of(0)),pick(of(1))];if(L[2]>2||op==='×')h.push(pick(of(2)));return h;}
 const w=op==='×'?(L[1]>1?1:0):pick([0,1]);return of(w);                 /* k4: a whole number is hidden */
}
function puzSheet(op,a,b,kind){
 const P=OPF[op](a,b),A=str(a),B=str(b),Rr=str(P),L=[A.length,B.length,Rr.length],N=[a,b,P],S=[A,B,Rr];
 let h,t=0;
 for(;;){h=pickHidden(op,a,b,kind);
  if(++t>60)return null;
  if(op!=='×'&&new Set(h.map(x=>x.i)).size!==h.length)continue;       /* + and −: at most one hidden digit per column, so every column can be solved on its own */
  if(nSol(op,A,B,Rr,h)===1)break;}
 const isH=(w,i)=>h.some(x=>x.w===w&&x.i===i),cols=Math.max(...L)+1,gc=j=>cols-j;
 const msk=w=>S[w].split('').map((ch,k)=>isH(w,S[w].length-1-k)?'?':ch).join('');
 const sh=new Sheet(`${msk(0)} ${op} ${msk(1)} = ${msk(2)}`,op==='×'?'Some digits are hidden. Work out each one — think about the times tables and the last digit of each answer!':'Some digits are hidden. Use the other digits in the same column to work out each missing digit, starting at the ones.',cols,[46,46,10,46]);
 sh.real=`${a} ${op} ${b}`;sh.puz={op,a,b,P,h,A,B,Rr};sh.say=op==='×'?TIP.puzm:TIP.puz;
 const tk=v=>v==='?'?'a missing digit':v;
 const row=[1,2,4],dg=(w,i)=>i<L[w]?dR(N[w],i):null,sh_=(w,i)=>isH(w,i)?'?':dg(w,i);
 for(let w=0;w<3;w++)for(let i=0;i<L[w];i++)if(!isH(w,i))sh.fx(row[w],gc(i),dg(w,i),w===2?'gv':'');
 sh.fx(2,1,op,'op');sh.rule(3);
 /* column info for the + and − hints */
 const inf=[];let c=0;
 for(let j=0;j<cols-1;j++){
  if(op==='+'){const x=dR(a,j),y=dR(b,j),s=x+y+c;inf.push({x,y,cin:c,s});c=s>=10?1:0;}
  else if(op==='−'){const t=dR(a,j),u=dR(b,j);let top=t-c,nb=0;const lent=c;if(top<u){top+=10;nb=1;}inf.push({t,u,lent,top,nb,res:top-u});c=nb;}}
 const hint=(w,i)=>{const exp=dg(w,i);
  if(op==='+'){const m=inf[i],hasX=i<L[0],hasY=i<L[1],X=hasX?sh_(0,i):null,Y=hasY?sh_(1,i):null,R_=i<L[2]?sh_(2,i):0;
   if(!hasX&&!hasY)return[`The carry from the ${NM[i-1]} column goes here.`,`The carry is ${m.s}, so the missing digit is ${exp}.`,['the carry from the last column goes here'],['the carry is',m.s,'|','so the missing digit is',exp]];
   const terms=[X,Y].filter(v=>v!=null).concat(m.cin?[m.cin+' (carry)']:[]);
   return[`${NM[i]} column: ${terms.join(' + ')} must give a total ending in ${R_}.${w===2?' Add the digits up.':''}`,`${[hasX?m.x:null,hasY?m.y:null].filter(v=>v!=null).concat(m.cin?[m.cin]:[]).join(' + ')} = ${m.s}. The missing digit is ${exp}.`,
    [NM[i]+' column','|',...LST([X,Y].filter(v=>v!=null).map(tk)),...(m.cin?['and the carry',m.cin]:[]),'must end in',tk(R_)],[...LST([hasX?m.x:null,hasY?m.y:null].filter(v=>v!=null).concat(m.cin?[m.cin]:[])),'is',m.s,'|','so the missing digit is',exp]];}
  if(op==='−'){const m=inf[i],T=sh_(0,i),U=i<L[1]?sh_(1,i):0,R_=i<L[2]?sh_(2,i):0;
   return[`${NM[i]} column: ${T} − ${U} should give ${R_}.${m.lent?' (The top digit lent 1 to the column on its right, so it is 1 less.)':''} If the top digit is too small, borrow 10 from the next column.`,`${m.top} − ${m.u} = ${m.res}. The missing digit is ${exp}.`,
    [NM[i]+' column','|',tk(T),'minus',tk(U),'should give',tk(R_),...(m.lent?['|','the top digit lent one']:[])],[m.top,'minus',m.u,'is',m.res,'|','so the missing digit is',exp]];}
  const la_=msk(0).slice(-1),lb_=msk(1).slice(-1),lp_=msk(2).slice(-1),nn=x=>x==='?'?'?':+x;
  return[w===2?`Multiply ${msk(0)} × ${msk(1)} to find the missing digit of the answer.`:i===0?`Think about the ones digits: the last digit of ${la_} × ${lb_} must be ${lp_}. Which times-table facts end that way?`:`Use the digits you know: which digit makes ${msk(0)} × ${msk(1)} = ${msk(2)}? Check the size of the answer too.`,`${a} × ${b} = ${P}. The missing digit is ${exp}.`,
   w===2?['use the other digits to multiply, and find the missing digit']:i===0?['look at the last digits','|',tk(nn(la_)),'times',tk(nn(lb_)),'must end in',tk(nn(lp_))]:['use the digits you know, and check the size of the answer'],[a,'times',b,'is',P,'|','so the missing digit is',exp]];};
 const wn=['number 1','number 2','answer'];
 h.slice().sort((x,y)=>x.i-y.i||x.w-y.w).forEach(x=>{const hh=hint(x.w,x.i);sh.box(row[x.w],gc(x.i),dg(x.w,x.i),hh[0],hh[1],wn[x.w]+' digit',{v:[hh[2],hh[3]]});});
 return sh;
}

/* ---------- levels ---------- */
const till=f=>{for(let t=0;t<2000;t++){const r=f();if(r)return r;}throw new Error('no question');};
const two=()=>R(10,99),dt=n=>Math.floor(n/10);
/* a shape = [description, tags, difficulty, label, number generator] */
const ADD=[
 ['2-digit + 1-digit, no carry',['qs-2d1d','qs-nocarry'],1,'easy',()=>till(()=>{const a=R(10,89),b=R(1,9);return a%10+b<10&&[a,b];})],
 ['2-digit + 2-digit, no carry',['qs-2d2d','qs-nocarry'],2,'easy',()=>till(()=>{const a=two(),b=two();return a%10+b%10<10&&dt(a)+dt(b)<10&&[a,b];})],
 ['2-digit + 1-digit, carry',['qs-2d1d','qs-carry','qs-carry-ones'],2,'easy',()=>till(()=>{const a=R(11,89),b=R(2,9);return a%10+b>=10&&[a,b];})],
 ['2-digit + 2-digit, carry the ones',['qs-2d2d','qs-carry','qs-carry-ones'],3,'medium',()=>till(()=>{const a=two(),b=two();return a%10+b%10>=10&&dt(a)+dt(b)+1<10&&[a,b];})],
 ['2-digit + 2-digit, carry the tens',['qs-2d2d','qs-carry','qs-carry-tens','qs-3d-answer'],3,'medium',()=>till(()=>{const a=two(),b=two();return a%10+b%10<10&&dt(a)+dt(b)>=10&&[a,b];})],
 ['2-digit + 2-digit, carry twice',['qs-2d2d','qs-carry','qs-carry-ones','qs-carry-tens','qs-3d-answer'],4,'hard',()=>till(()=>{const a=two(),b=two();return a%10+b%10>=10&&dt(a)+dt(b)+1>=10&&[a,b];})]];
const SUB=[
 ['2-digit − 1-digit, no borrow',['qs-2d1d','qs-noborrow'],1,'easy',()=>till(()=>{const a=two(),b=R(1,9);return b<=a%10&&[a,b];})],
 ['2-digit − 2-digit, no borrow',['qs-2d2d','qs-noborrow'],2,'easy',()=>till(()=>{const a=R(20,99),b=R(10,a-1);return a%10>=b%10&&[a,b];})],
 ['2-digit − 1-digit, borrow',['qs-2d1d','qs-borrow'],3,'medium',()=>till(()=>{const a=two(),b=R(1,9);return b>a%10&&[a,b];})],
 ['2-digit − 2-digit, borrow',['qs-2d2d','qs-borrow'],4,'medium',()=>till(()=>{const a=R(20,99),b=R(10,a-1);return a%10<b%10&&[a,b];})],
 ['borrow from a number ending in 0',['qs-2d2d','qs-borrow','qs-zero-ones'],5,'hard',()=>till(()=>{const a=R(2,9)*10,b=R(11,a-1);return b%10>0&&[a,b];})]];
const MUL=[
 ['2-digit × 1-digit, no carry',['qs-2d1d','qs-nocarry'],2,'easy',()=>till(()=>{const a=R(11,99),b=R(2,4);return dR(a,0)*b<10&&dR(a,1)*b<10&&[a,b];})],
 ['2-digit × 1-digit, carry the ones',['qs-2d1d','qs-carry','qs-carry-ones'],3,'medium',()=>till(()=>{const a=R(11,99),b=R(2,9),c=Math.floor(dR(a,0)*b/10);return c>0&&dR(a,1)*b+c<10&&[a,b];})],
 ['2-digit × 1-digit, carry twice',['qs-2d1d','qs-carry','qs-carry-ones','qs-carry-tens','qs-3d-answer'],4,'medium',()=>till(()=>{const a=R(11,99),b=R(2,9),c=Math.floor(dR(a,0)*b/10);return c>0&&dR(a,1)*b+c>=10&&[a,b];})],
 ['2-digit × 2-digit, tens digit 1',['qs-2d2d','qs-partial'],5,'medium',()=>[R(11,49),10+R(2,9)]],
 ['2-digit × 2-digit',['qs-2d2d','qs-partial','qs-carry'],6,'hard',()=>till(()=>{const a=R(12,99),b=R(22,99);return a%10&&b%10>1&&dt(b)>1&&[a,b];})]];
const DIV=[
 ['3-digit ÷ 1-digit, 2-digit answer',['qs-3d1d','qs-q2d'],4,'medium',()=>till(()=>{const d=R(2,9),q=R(10,99),a=d*q;return a>=100&&a<=999&&+str(a)[0]<d&&[a,d];})],
 ['3-digit ÷ 1-digit, 3-digit answer',['qs-3d1d','qs-q3d'],5,'medium',()=>till(()=>{const d=R(2,4),q=R(100,Math.floor(999/d));return !str(q).includes('0')&&[d*q,d];})],
 ['3-digit ÷ 1-digit, zero in the answer',['qs-3d1d','qs-zero-quotient'],6,'hard',()=>till(()=>{const d=R(2,9),q=R(10,Math.floor(999/d)),a=d*q;return a>=100&&str(q).slice(1).includes('0')&&[a,d];})],
 ['3-digit ÷ 2-digit, 1-digit answer',['qs-3d2d','qs-q1d'],5,'medium',()=>till(()=>{const d=R(11,49),q=R(3,9),a=d*q;return a>=100&&a<=999&&[a,d];})],
 ['3-digit ÷ 2-digit, 2-digit answer',['qs-3d2d','qs-q2d'],7,'hard',()=>till(()=>{const d=R(11,60),q=R(10,Math.floor(999/d)),a=d*q;return d%10&&q%10&&a>=100&&a<=999&&[a,d];})]];
const lab=d=>d<=2?'easy':d<=4?'medium':'hard',cl=d=>Math.max(1,Math.min(10,d));
const LV=[];
/* 1-21: fill in every digit of the working */
[['Add','qs-add',ADD,addSheet],['Subtract','qs-sub',SUB,subSheet],['Multiply','qs-mul',MUL,(a,b)=>str(b).length>1?mul2Sheet(a,b):mulSheet(a,b)],['Divide','qs-div',DIV,(a,d)=>divSheet(a,d)]].forEach(([nm,tg,SH,bld])=>
 SH.forEach(x=>LV.push({n:`${nm}: ${x[0]} · ${x[3]}`,d:x[2],t:[tg,...(tg==='qs-div'?['qs-long-division']:[]),...x[1]],mk:()=>bld(...x[4]())})));
/* 22+: missing-digit puzzles (+ − ×) and long-division gap-fills */
const KINDS=[['k1','one digit hidden',1,'qs-hide-1'],['k2','two digits hidden',2,'qs-hide-2'],['k3','a digit hidden in each number',2,'qs-hide-each'],['k4','a whole number hidden',3,'qs-hide-whole']];
[['Add','+','qs-add',ADD],['Subtract','−','qs-sub',SUB],['Multiply','×','qs-mul',MUL]].forEach(([nm,op,tg,SH])=>SH.forEach(x=>KINDS.forEach(k=>{const d=cl(x[2]+k[2]);
 LV.push({n:`Missing digits · ${nm}: ${x[0]} — ${k[1]} · ${lab(d)}`,d,t:[tg,'qs-missing',k[3],...x[1]],mk:()=>till(()=>{const[a,b]=x[4]();return puzSheet(op,a,b,k[0]);})});})));
const DK=[['q','only the answer digits to fill',-1,'qs-reveal-q'],['prod','only the products to fill',0,'qs-reveal-prod'],['rem','only the remainders to fill',0,'qs-reveal-rem'],['mix','a mix of boxes to fill',1,'qs-reveal-mix']];
DIV.forEach(x=>DK.forEach(k=>{const d=cl(x[2]+k[2]);
 LV.push({n:`Fill the gaps · Divide: ${x[0]} — ${k[1]} · ${lab(d)}`,d,t:['qs-div','qs-long-division',k[3],...x[1]],mk:()=>{const[a,dd]=x[4]();return divSheet(a,dd,k[0]);}});}));
const qq=(L,lv,sh)=>({v:1,tags:[...L.t].sort(),diff:L.d,score:L.d,qt:'Q'+lv,eq:sh.eq});
const qmeta=lv=>{const L=LV[lv-1];return{tags:[...L.t].sort(),sometimes:[],types:['Q'+lv],diff:L.d,score:L.d};};
window.__qs={LV,TAG,puzSheet,ADD,SUB,MUL,DIV,fnv,numClips,speech,textsOf,nw};

/* ---------- the teaching voice: recorded phrases (audio/quicksums/<hash>.mp3), played back to back with the Web Audio API ---------- */
const ABUF={};let AEL=null;
const SIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
function audioOn(){try{if(!AEL){AEL=new Audio();AEL.preload='auto';}AEL.src=SIL;const pr=AEL.play();if(pr&&pr.catch)pr.catch(()=>{});return true;}catch(e){return false;}}   /* unlock inside the click */
async function loadClip(t){const id=fnv(t);if(ABUF[id])return ABUF[id];if(typeof QSA==='undefined'||!QSA.has(id))throw new Error('no clip: '+t);
 const r=await fetch(ROOT+'audio/quicksums/'+id+'.mp3');if(!r.ok)throw new Error('fetch '+t);ABUF[id]=URL.createObjectURL(await r.blob());return ABUF[id];}
function playClip(t,H){return new Promise(res=>{const e=AEL;e.onended=()=>res(true);e.onerror=()=>res(false);e.src=ABUF[fnv(t)];const pr=e.play();if(pr&&pr.catch)pr.catch(()=>res(false));});}
const plainSpeech=toks=>toks.map(t=>t==='|'?'.':String(t)).join(' ');

REG.push({id:'quicksums',name:'Quick Sums',emoji:'🧮',color:'#e8590c',cat:'Arithmetic',qmeta,
 desc:'Column (直式) sums on paper-style grids. Add, subtract and multiply numbers up to 2 digits, then long division of a 3-digit number. Type every digit — a wrong digit gets a hint.',
 skills:['column addition','column subtraction','column multiplication','long division','mental arithmetic'],
 levels:LV.map(l=>l.n),
 how:'',
 art:'<div class="minibal sm">🧮<br>＋−×÷</div>',
 mount(root,lv,ctx){ctx=replayCtx(ctx,root);
  const L=LV[lv-1];let sh,val,cur,wr,hl,slips,done,bad;
  root.innerHTML=`<div class="qs"><div class="qs-top"><span class="qs-eq" id="qseq"></span><button class="btn alt" id="qsw">🎬 How to do</button></div><div class="qs-g" id="qsg"></div><div class="msg" id="qsm">&nbsp;</div><div class="qs-pad" id="qsp"></div><div class="toolrow"><button class="btn alt" id="qsh">💡 Hint</button></div></div>`;
  const $q=s=>root.querySelector(s),msg=h=>{$q('#qsm').innerHTML=h||'&nbsp;';};
  const cell=id=>sh.cells.find(c=>c.id===id);
  const firstOpen=()=>sh.order.find(id=>val[id]==null);
  function render(g,V,C,live,bd){
    g.style.gridTemplateColumns=(sh.cw||Array(sh.cols).fill(44)).map(w=>w+'px').join(' ');g.style.gridTemplateRows=sh.rh.map(h=>h+'px').join(' ');
    g.innerHTML=sh.cells.map(c=>{
      const pos=`style="grid-row:${c.r};grid-column:${c.c}"`;
      if(c.k==='fx')return `<div class="qs-c qf ${c.cls}" ${pos}>${c.txt}</div>`;
      if(c.k==='cy')return V[c.from]!=null?`<div class="qs-c cy" ${pos}>${c.txt}</div>`:'';
      const ok=V[c.id]!=null,b=bd&&bd.id===c.id;
      const sc=c.bd&&cell(c.bd.from),hb=c.bd&&!ok&&sc&&(sc.k==='fx'||V[c.bd.from]!=null);
      return `<div class="qs-c ${c.k} ${ok?'ok':''} ${b?'bad':''} ${c.id===C&&!ok?'act':''} ${hb?'hb':''}" ${hb?`data-b="${c.bd.txt}"`:''} data-id="${c.id}" ${pos}>${ok?V[c.id]:b?bd.k:''}</div>`;}).join('');
    if(live)g.querySelectorAll('[data-id]').forEach(e=>e.onclick=()=>{if(done)return;const id=e.dataset.id;if(val[id]==null){cur=id;draw();}});
  }
  const draw=()=>render($q('#qsg'),val,cur,true,bad);
  /* 🎬 How to do: the current question is solved step by step by a recorded voice — no text on screen */
  let how=null;
  function closeHow(){if(how){how.tok=-1;try{AEL&&AEL.pause();}catch(e){}try{speechSynthesis.cancel();}catch(e){}how.o.remove();how=null;}}
  ctx.cleanups.push(closeHow);
  function showHow(){
    if(done)return;closeHow();slips++;
    const o=el('div','qs-ov');
    o.innerHTML=`<div class="qs-pn"><div class="qs-g" id="qsg2"></div><div class="qs-spk" id="qsspk">🔊</div><div class="toolrow"><button class="btn alt" id="qspp">⏸ Pause</button><button class="btn alt" id="qsrp">↻ Replay</button><button class="btn" id="qsx">Got it ✕</button></div></div>`;
    document.body.appendChild(o);
    const H={o,tok:0,paused:false,src:null,tts:!audioOn()};how=H;
    const g=o.querySelector('#qsg2'),spk=on=>{const e=o.querySelector('#qsspk');if(e)e.classList.toggle('on',on);};
    const wait=(ms,my)=>new Promise(r=>{let t=0;const iv=setInterval(()=>{if(H.tok!==my){clearInterval(iv);r(false);return;}if(!H.paused){t+=40;if(t>=ms){clearInterval(iv);r(true);}}},40);});
    async function say(toks,my){
      if(!toks||!toks.length)return true;
      if(H.tts){                                                              /* only if the recorded clips cannot be used */
        return new Promise(res=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(plainSpeech(toks));u.lang='en-GB';u.rate=.9;u.onend=()=>res(H.tok===my);u.onerror=()=>res(H.tok===my);speechSynthesis.speak(u);}catch(e){res(H.tok===my);}});}
      spk(true);
      for(const x of speech(toks)){
        if(H.tok!==my){spk(false);return false;}
        if(x.p){if(!await wait(x.p,my)){spk(false);return false;}continue;}
        if(!await playClip(x.t,H)&&H.tok===my){H.tts=true;return say(toks,my);}
        if(!await wait(x.g,my)){spk(false);return false;}
      }
      spk(false);return true;
    }
    async function play(){
      const my=++H.tok;try{AEL&&AEL.pause();}catch(e){}try{speechSynthesis.cancel();}catch(e){}
      let V={};render(g,V,null,false);
      if(!H.tts){try{await Promise.all([...textsOf(sh)].map(loadClip));}catch(e){H.tts=true;}}
      if(H.tok!==my)return;
      if(!await wait(400,my)||!await say(sh.say,my)||!await wait(500,my))return;
      for(const id of sh.order){const c=cell(id);render(g,V,id,false);
        if(!await say(c.v&&c.v[0],my)||!await wait(350,my))return;
        V[id]=c.exp;render(g,V,id,false);
        if(!await say(c.v&&c.v[1],my)||!await wait(450,my))return;}
      render(g,V,null,false);await say(['well done'],my);
    }
    o.querySelector('#qspp').onclick=e=>{H.paused=!H.paused;e.target.textContent=H.paused?'▶ Play':'⏸ Pause';if(!H.tts&&AEL){if(H.paused)AEL.pause();else AEL.play();}else if(H.tts){try{H.paused?speechSynthesis.pause():speechSynthesis.resume();}catch(er){}}};
    o.querySelector('#qsrp').onclick=()=>{H.paused=false;o.querySelector('#qspp').textContent='⏸ Pause';play();};
    o.querySelector('#qsx').onclick=closeHow;
    play();
  }
  function start(){return seedBlock(ctx,'',start_);}function start_(){
    sh=L.mk();window.__qsSheet=sh;   /* test hook */val={};wr={};hl={};slips=0;done=false;bad=null;cur=sh.order[0];ctx.q=qq(L,lv,sh);
    $q('#qseq').textContent=sh.eq;msg('&nbsp;');draw();
  }
  function advance(){
    const i=sh.order.indexOf(cur);let nx=null;
    for(let t=1;t<=sh.order.length;t++){const id=sh.order[(Math.max(i,0)+t)%sh.order.length];if(val[id]==null){nx=id;break;}}
    if(i<0){nx=firstOpen()||null;}
    if(!nx){finish();return;}
    cur=nx;draw();
  }
  function press(k){
    if(done||!cur||val[cur]!=null||bad)return;
    const c=cell(cur);
    if(k===c.exp){val[cur]=k;msg('✅');advance();return;}
    wr[cur]=(wr[cur]||0)+1;slips++;
    ctx.log('wrong',{typed:k,expect:c.exp,cell:c.lab,err:'wrong_digit'});
    bad={id:cur,k};draw();
    msg('❌ Not quite. 💡 '+(wr[cur]>=2?c.h2:c.h1));
    ctx.timeout(()=>{bad=null;draw();},700);
  }
  function finish(){
    done=true;ctx.perf={hints:slips,undos:0,restarts:0};draw();
    msg('🎉 Every digit is right!');
    ctx.timeout(()=>ctx.win('Quick sums!',slips?`All digits right — ${slips} hint${slips>1?'s':''} used.`:'Every digit right first time!',start,'Next question'),600);
  }
  const pad=$q('#qsp');for(let d=1;d<=10;d++){const k=String(d%10),b=el('button','key',k);b.onclick=()=>press(k);pad.appendChild(b);}
  $q('#qsw').onclick=showHow;
  $q('#qsh').onclick=()=>{if(done)return;const id=cur&&val[cur]==null?cur:firstOpen();if(!id)return;cur=id;const c=cell(id);hl[id]=(hl[id]||0)+1;slips++;msg('💡 '+(hl[id]>=2?c.h2:c.h1));draw();};
  ctx.keys=e=>{if(how)return;if(/^[0-9]$/.test(e.key))press(e.key);};
  start();
 }});
})();
