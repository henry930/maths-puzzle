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
 'qs-partial':['two partial rows','兩行部分積'],'qs-long-division':['long division','長除法'],
 'qs-q1d':['1-digit answer','商係一位數'],'qs-q2d':['2-digit answer','商係兩位數'],'qs-q3d':['3-digit answer','商係三位數'],'qs-zero-quotient':['zero in the answer','商入面有 0']
};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'num',en:TAG[k][0],zh:TAG[k][1]};});

/* ---------- sheet builder ---------- */
function Sheet(eq,tip,cols,rh){this.eq=eq;this.tip=tip;this.cols=cols;this.rh=rh;this.cells=[];this.order=[];this.ans='';this.cw=null;}
Sheet.prototype.fx=function(r,c,txt,cls){this.cells.push({k:'fx',r,c,txt:String(txt),cls:cls||''});};
Sheet.prototype.rule=function(r){for(let c=1;c<=this.cols;c++)this.fx(r,c,'','rule');};
/* an input box. opt.opt = optional (not needed to finish), opt.ans = part of the final answer */
Sheet.prototype.box=function(r,c,exp,h1,h2,lab,opt){opt=opt||{};const id='c'+this.cells.length;
 this.cells.push({k:'in',id,r,c,exp:String(exp),h1,h2,lab});this.order.push(id);if(opt.ans)this.ans=String(exp)+this.ans;return id;};
/* a small carry reminder: appears above the next digit once the digit `from` has been filled in correctly */
Sheet.prototype.cy=function(r,c,exp,from){if(+exp>0)this.cells.push({k:'cy',r,c,exp:String(exp),from});};
const num=(n,j)=>n==null?'':n;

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
 for(let j=0;j<n;j++){const m=inf[j],t=parts(m);let h1,h2;
  if(!m.hx&&!m.hy){h1=`The carry ${m.cin} comes straight down.`;h2=`Write ${m.s}.`;}
  else if(t.length===1){h1=`${NM[j]} column: nothing to add — just bring the ${t[0]} down.`;h2=`Write ${m.s}.`;}
  else{h1=`${NM[j]} column: add ${[m.hx?m.x:null,m.hy?m.y:null].filter(v=>v!=null).join(' + ')}${m.cin?` and the carry ${m.cin}`:''}.`;h2=`${t.join(' + ')} = ${m.s}. Write ${m.s%10}${m.s>=10?` and carry 1 to the next column`:''}.`;}
  ids.push(sh.box(5,gc(j),m.s%10,h1,h2,NM[j]+' digit',{ans:1}));}
 for(let j=1;j<n;j++)sh.cy(1,gc(j),inf[j].cin,ids[j-1]);
 return sh;
}

/* ---------- subtraction ---------- */
function subSheet(a,b){
 const D=a-b,n=str(a).length,cols=n+1,m=str(D).length,gc=j=>cols-j,lb=str(b).length;
 const sh=new Sheet(`${a} − ${b}`,'Subtract column by column, starting at the ones (right-hand side). If the top digit is too small, borrow 1 from the next column.',cols,[46,46,10,46]);
 for(let j=0;j<n;j++)sh.fx(1,gc(j),dR(a,j));
 for(let j=0;j<n;j++)sh.fx(2,gc(j),j<lb?dR(b,j):'');
 sh.fx(2,1,'−','op');sh.rule(3);
 let br=0;const inf=[];
 for(let j=0;j<n;j++){const t=dR(a,j),u=dR(b,j);let top=t-br,nb=0;const lent=br;if(top<u){top+=10;nb=1;}inf.push({t,u,lent,top,nb,res:top-u});br=nb;}
 for(let j=0;j<m;j++){const q=inf[j],cur=q.t-q.lent,need=q.nb;
  const h1=`${NM[j]} column: ${q.u?`${cur} − ${q.u}`:`bring down the ${cur}`}.${q.lent?` (The ${q.t} was lent 1 to the column on its right, so it is now ${cur}.)`:''}${need?` ${cur} is smaller than ${q.u}, so borrow 1 ten from the next column: ${cur} becomes ${cur+10}.`:''}`;
  const h2=`${need?cur+10:cur} − ${q.u} = ${q.res}.`;
  sh.box(4,gc(j),q.res,h1,h2,NM[j]+' digit',{ans:1});}
 return sh;
}

/* ---------- multiplication ---------- */
function mulInfo(a,d){const inf=[],la=str(a).length;let c=0;
 for(let j=0;j<la;j++){const x=dR(a,j),p=x*d+c;inf.push({x,d,cin:c,p,dg:p%10,cout:Math.floor(p/10)});c=Math.floor(p/10);}
 if(c>0)inf.push({lead:1,cin:c,p:c,dg:c,cout:0});return inf;}
const mulH=(m,nm)=>m.lead?[`The carry ${m.cin} comes straight down.`,`Write ${m.cin}.`]:
 [`${nm} column: ${m.x} × ${m.d}${m.cin?` and add the carry ${m.cin}`:''}.`,`${m.x} × ${m.d}${m.cin?` + ${m.cin}`:''} = ${m.p}. Write ${m.dg}${m.cout?` and carry ${m.cout}`:''}.`];

function mulSheet(a,b){                                           /* 2-digit × 1-digit */
 const P=a*b,n=str(P).length,cols=n+1,gc=j=>cols-j,la=str(a).length;
 const sh=new Sheet(`${a} × ${b}`,'Multiply each digit by '+b+', starting at the ones (right-hand side). When you carry, a small number shows above the next column — remember to add it!',cols,[26,46,46,10,46]);
 const inf=mulInfo(a,b);
 for(let j=0;j<la;j++)sh.fx(2,gc(j),dR(a,j));
 sh.fx(3,gc(0),b);sh.fx(3,1,'×','op');sh.rule(4);
 const ids=[];
 for(let j=0;j<n;j++){const h=mulH(inf[j],NM[j]);ids.push(sh.box(5,gc(j),inf[j].dg,h[0],h[1],NM[j]+' digit',{ans:1}));}
 for(let j=1;j<n;j++)sh.cy(1,gc(j),inf[j-1].cout,ids[j-1]);
 return sh;
}

function mul2Sheet(a,b){                                         /* 2-digit × 2-digit, two partial rows */
 const b0=b%10,b1=Math.floor(b/10),p1=a*b0,p2=a*b1,T=a*b,n=str(T).length,cols=n+1,gc=j=>cols-j,la=str(a).length;
 const sh=new Sheet(`${a} × ${b}`,`Multiply ${a} by the ones digit (${b0}) first. Then multiply by the tens digit (${b1}) — the 0 is already written for you. Finally add the two rows. A small number shows when you need to carry.`,cols,[46,46,10,24,46,24,46,10,24,46]);
 for(let j=0;j<la;j++)sh.fx(1,gc(j),dR(a,j));
 sh.fx(2,gc(1),b1);sh.fx(2,gc(0),b0);sh.fx(2,1,'×','op');sh.rule(3);
 const m1=mulInfo(a,b0),m2=mulInfo(a,b1),i1=[],i2=[],i3=[];
 m1.forEach((m,j)=>{const h=mulH(m,NM[j]);i1.push(sh.box(5,gc(j),m.dg,'Row 1 (× '+b0+'). '+h[0],h[1],'row 1 digit'));});
 for(let j=1;j<m1.length;j++)sh.cy(4,gc(j),m1[j-1].cout,i1[j-1]);
 sh.fx(7,gc(0),0,'dim');sh.fx(7,1,'+','op');
 m2.forEach((m,j)=>{const h=mulH(m,NM[j]);i2.push(sh.box(7,gc(j+1),m.dg,'Row 2 (× '+b1+' tens). '+h[0],h[1],'row 2 digit'));});
 for(let j=1;j<m2.length;j++)sh.cy(6,gc(j+1),m2[j-1].cout,i2[j-1]);
 sh.rule(8);
 let c=0;const cs=[];
 for(let j=0;j<n;j++){const u=j<str(p1).length?dR(p1,j):null,v=j>=1&&j<=str(p2).length?dR(p2,j-1):null,t=[u,v].filter(x=>x!=null),s=t.reduce((x,y)=>x+y,0)+c,cin=c;c=s>=10?1:0;cs.push(c);
  let h1,h2;
  if(!t.length){h1=`The carry ${cin} comes straight down.`;h2=`Write ${s}.`;}
  else{h1=`${NM[j]} column: add the digits of the two rows${cin?` and the carry ${cin}`:''}.`;h2=`${t.concat(cin?[cin]:[]).join(' + ')} = ${s}. Write ${s%10}${s>=10?' and carry 1 to the next column':''}.`;}
  i3.push(sh.box(10,gc(j),s%10,h1,h2,NM[j]+' digit',{ans:1}));}
 for(let j=1;j<n;j++)sh.cy(9,gc(j),cs[j-1],i3[j-1]);
 return sh;
}

/* ---------- long division (exact), 3-digit ÷ 1- or 2-digit ---------- */
function divSheet(a,d){
 const A=str(a),al=A.length,dl=str(d).length,cols=dl+1+al,gc=i=>dl+2+i;
 let k=dl;if(+A.slice(0,k)<d)k++;
 const n=al-k+1,rh=[46,46];for(let i=0;i<n;i++)rh.push(46,46);
 const sh=new Sheet(`${a} ÷ ${d}`,'Long division, working down the page: write a digit of the answer on top → multiply → subtract → bring down the next digit.',cols,rh);
 sh.cw=Array(cols).fill(44);sh.cw[dl]=12;
 for(let t=0;t<dl;t++)sh.fx(2,1+t,str(d)[t],'dv');
 for(let i=0;i<al;i++)sh.fx(2,gc(i),A[i],'top'+(i===0?' lft':''));
 let p=+A.slice(0,k),Q='';
 for(let i=0;i<n;i++){
  const e=k-1+i,q=Math.floor(p/d),pr=q*d,rem=p-pr,ps=str(pr).length,rs=str(rem).length;Q+=q;
  sh.box(1,gc(e),q,`How many times does ${d} go into ${p}? Use the ${d} times table — it must not go over ${p}.`,q?`${d} × ${q} = ${pr} fits into ${p}${q<9?`, but ${d} × ${q+1} = ${pr+d} is too big`:''}. Write ${q}.`:`${d} is bigger than ${p}, so it goes in 0 times. Write 0.`,'answer digit');
  sh.fx(3+2*i,gc(e-ps),'−','sg');
  for(let m=0;m<ps;m++)sh.box(3+2*i,gc(e-m),dR(pr,m),`Multiply: ${d} × ${q}.`,`${d} × ${q} = ${pr}.`,'product digit');
  for(let m=0;m<rs;m++)sh.box(4+2*i,gc(e-m),dR(rem,m),`Subtract: ${p} − ${pr}.`,`${p} − ${pr} = ${rem}.`,'remainder digit');
  if(i<n-1){sh.fx(4+2*i,gc(e+1),A[k+i],'bd');p=rem*10+(+A[k+i]);}
 }
 sh.ans=Q;return sh;
}

/* ---------- levels ---------- */
const till=f=>{for(let t=0;t<2000;t++){const r=f();if(r)return r;}throw new Error('no question');};
const two=()=>R(10,99);
const LV=[
 {n:'Add: 2-digit + 1-digit, no carry · easy',d:1,t:['qs-add','qs-2d1d','qs-nocarry'],mk:()=>till(()=>{const a=R(10,89),b=R(1,9);return a%10+b<10&&addSheet(a,b);})},
 {n:'Add: 2-digit + 2-digit, no carry · easy',d:2,t:['qs-add','qs-2d2d','qs-nocarry'],mk:()=>till(()=>{const a=two(),b=two();return a%10+b%10<10&&Math.floor(a/10)+Math.floor(b/10)<10&&addSheet(a,b);})},
 {n:'Add: 2-digit + 1-digit, carry · easy',d:2,t:['qs-add','qs-2d1d','qs-carry','qs-carry-ones'],mk:()=>till(()=>{const a=R(11,89),b=R(2,9);return a%10+b>=10&&addSheet(a,b);})},
 {n:'Add: 2-digit + 2-digit, carry the ones · medium',d:3,t:['qs-add','qs-2d2d','qs-carry','qs-carry-ones'],mk:()=>till(()=>{const a=two(),b=two();return a%10+b%10>=10&&Math.floor(a/10)+Math.floor(b/10)+1<10&&addSheet(a,b);})},
 {n:'Add: 2-digit + 2-digit, carry the tens · medium',d:3,t:['qs-add','qs-2d2d','qs-carry','qs-carry-tens','qs-3d-answer'],mk:()=>till(()=>{const a=two(),b=two();return a%10+b%10<10&&Math.floor(a/10)+Math.floor(b/10)>=10&&addSheet(a,b);})},
 {n:'Add: 2-digit + 2-digit, carry twice · hard',d:4,t:['qs-add','qs-2d2d','qs-carry','qs-carry-ones','qs-carry-tens','qs-3d-answer'],mk:()=>till(()=>{const a=two(),b=two();return a%10+b%10>=10&&Math.floor(a/10)+Math.floor(b/10)+1>=10&&addSheet(a,b);})},
 {n:'Subtract: 2-digit − 1-digit, no borrow · easy',d:1,t:['qs-sub','qs-2d1d','qs-noborrow'],mk:()=>till(()=>{const a=two(),b=R(1,9);return b<=a%10&&subSheet(a,b);})},
 {n:'Subtract: 2-digit − 2-digit, no borrow · easy',d:2,t:['qs-sub','qs-2d2d','qs-noborrow'],mk:()=>till(()=>{const a=R(20,99),b=R(10,a-1);return a%10>=b%10&&subSheet(a,b);})},
 {n:'Subtract: 2-digit − 1-digit, borrow · medium',d:3,t:['qs-sub','qs-2d1d','qs-borrow'],mk:()=>till(()=>{const a=two(),b=R(1,9);return b>a%10&&subSheet(a,b);})},
 {n:'Subtract: 2-digit − 2-digit, borrow · medium',d:4,t:['qs-sub','qs-2d2d','qs-borrow'],mk:()=>till(()=>{const a=R(20,99),b=R(10,a-1);return a%10<b%10&&subSheet(a,b);})},
 {n:'Subtract: borrow from a number ending in 0 · hard',d:5,t:['qs-sub','qs-2d2d','qs-borrow','qs-zero-ones'],mk:()=>till(()=>{const a=R(2,9)*10,b=R(11,a-1);return b%10>0&&subSheet(a,b);})},
 {n:'Multiply: 2-digit × 1-digit, no carry · easy',d:2,t:['qs-mul','qs-2d1d','qs-nocarry'],mk:()=>till(()=>{const a=R(11,99),b=R(2,4);return dR(a,0)*b<10&&dR(a,1)*b<10&&mulSheet(a,b);})},
 {n:'Multiply: 2-digit × 1-digit, carry the ones · medium',d:3,t:['qs-mul','qs-2d1d','qs-carry','qs-carry-ones'],mk:()=>till(()=>{const a=R(11,99),b=R(2,9),c=Math.floor(dR(a,0)*b/10);return c>0&&dR(a,1)*b+c<10&&mulSheet(a,b);})},
 {n:'Multiply: 2-digit × 1-digit, carry twice · medium',d:4,t:['qs-mul','qs-2d1d','qs-carry','qs-carry-ones','qs-carry-tens','qs-3d-answer'],mk:()=>till(()=>{const a=R(11,99),b=R(2,9),c=Math.floor(dR(a,0)*b/10);return c>0&&dR(a,1)*b+c>=10&&mulSheet(a,b);})},
 {n:'Multiply: 2-digit × 2-digit, tens digit 1 · medium',d:5,t:['qs-mul','qs-2d2d','qs-partial'],mk:()=>till(()=>{const a=R(11,49),b=10+R(2,9);return mul2Sheet(a,b);})},
 {n:'Multiply: 2-digit × 2-digit · hard',d:6,t:['qs-mul','qs-2d2d','qs-partial','qs-carry'],mk:()=>till(()=>{const a=R(12,99),b=R(22,99);return a%10&&b%10>1&&Math.floor(b/10)>1&&mul2Sheet(a,b);})},
 {n:'Divide: 3-digit ÷ 1-digit, 2-digit answer · medium',d:4,t:['qs-div','qs-3d1d','qs-long-division','qs-q2d'],mk:()=>till(()=>{const d=R(2,9),q=R(10,99),a=d*q;return a>=100&&a<=999&&+str(a)[0]<d&&divSheet(a,d);})},
 {n:'Divide: 3-digit ÷ 1-digit, 3-digit answer · medium',d:5,t:['qs-div','qs-3d1d','qs-long-division','qs-q3d'],mk:()=>till(()=>{const d=R(2,4),q=R(100,Math.floor(999/d)),a=d*q;return !str(q).includes('0')&&divSheet(a,d);})},
 {n:'Divide: 3-digit ÷ 1-digit, zero in the answer · hard',d:6,t:['qs-div','qs-3d1d','qs-long-division','qs-zero-quotient'],mk:()=>till(()=>{const d=R(2,9),q=R(10,Math.floor(999/d)),a=d*q;return a>=100&&str(q).slice(1).includes('0')&&divSheet(a,d);})},
 {n:'Divide: 3-digit ÷ 2-digit, 1-digit answer · medium',d:5,t:['qs-div','qs-3d2d','qs-long-division','qs-q1d'],mk:()=>till(()=>{const d=R(11,49),q=R(3,9),a=d*q;return a>=100&&a<=999&&divSheet(a,d);})},
 {n:'Divide: 3-digit ÷ 2-digit, 2-digit answer · hard',d:7,t:['qs-div','qs-3d2d','qs-long-division','qs-q2d'],mk:()=>till(()=>{const d=R(11,60),q=R(10,Math.floor(999/d)),a=d*q;return d%10&&q%10&&a>=100&&a<=999&&divSheet(a,d);})}
];
const qq=(L,lv,sh)=>({v:1,tags:[...L.t].sort(),diff:L.d,score:L.d,qt:'Q'+lv,eq:sh.eq});
const qmeta=lv=>{const L=LV[lv-1];return{tags:[...L.t].sort(),sometimes:[],types:['Q'+lv],diff:L.d,score:L.d};};
window.__qs={LV,TAG};

REG.push({id:'quicksums',name:'Quick Sums',emoji:'🧮',color:'#e8590c',cat:'Arithmetic',qmeta,
 desc:'Column (直式) sums on paper-style grids. Add, subtract and multiply numbers up to 2 digits, then long division of a 3-digit number. Type every digit — a wrong digit gets a hint.',
 skills:['column addition','column subtraction','column multiplication','long division','mental arithmetic'],
 levels:LV.map(l=>l.n),
 how:'Fill every box using the number pad — the glowing box is the one you are on. A wrong digit shows a hint (try again and you get the full working). When you need to carry, a small orange number pops up above the next column — don’t forget to add it! 💡 gives a hint any time.',
 art:'<div class="minibal sm">🧮<br>＋−×÷</div>',
 mount(root,lv,ctx){
  const L=LV[lv-1];let sh,val,cur,wr,hl,slips,done,bad;
  root.innerHTML=`<div class="qs"><div class="qs-eq" id="qseq"></div><div class="qs-tip" id="qstip"></div><div class="qs-g" id="qsg"></div><div class="msg" id="qsm">&nbsp;</div><div class="qs-pad" id="qsp"></div><div class="toolrow"><button class="btn alt" id="qsh">💡 Hint</button></div></div>`;
  const $q=s=>root.querySelector(s),msg=h=>{$q('#qsm').innerHTML=h||'&nbsp;';};
  const cell=id=>sh.cells.find(c=>c.id===id);
  const firstOpen=()=>sh.order.find(id=>val[id]==null);
  function draw(){
    const g=$q('#qsg');g.style.gridTemplateColumns=(sh.cw||Array(sh.cols).fill(44)).map(w=>w+'px').join(' ');g.style.gridTemplateRows=sh.rh.map(h=>h+'px').join(' ');
    g.innerHTML=sh.cells.map(c=>{
      const pos=`style="grid-row:${c.r};grid-column:${c.c}"`;
      if(c.k==='fx')return `<div class="qs-c qf ${c.cls}" ${pos}>${c.txt}</div>`;
      if(c.k==='cy')return val[c.from]!=null?`<div class="qs-c cy" ${pos}>${c.exp}</div>`:'';
      const ok=val[c.id]!=null,b=bad&&bad.id===c.id;
      return `<div class="qs-c ${c.k} ${ok?'ok':''} ${b?'bad':''} ${c.id===cur&&!ok?'act':''}" data-id="${c.id}" ${pos}>${ok?val[c.id]:b?bad.k:''}</div>`;}).join('');
    g.querySelectorAll('[data-id]').forEach(e=>e.onclick=()=>{if(done)return;const id=e.dataset.id;if(val[id]==null){cur=id;draw();}});
  }
  function start(){
    sh=L.mk();window.__qsSheet=sh;val={};wr={};hl={};slips=0;done=false;bad=null;cur=sh.order[0];ctx.q=qq(L,lv,sh);
    $q('#qseq').textContent=sh.eq;$q('#qstip').textContent=sh.tip;msg('&nbsp;');draw();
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
  $q('#qsh').onclick=()=>{if(done)return;const id=cur&&val[cur]==null?cur:firstOpen();if(!id)return;cur=id;const c=cell(id);hl[id]=(hl[id]||0)+1;slips++;msg('💡 '+(hl[id]>=2?c.h2:c.h1));draw();};
  ctx.keys=e=>{if(/^[0-9]$/.test(e.key))press(e.key);};
  start();
 }});
})();
