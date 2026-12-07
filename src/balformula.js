/* ---------- Balance Scale · Formulae (change the subject) ----------
   A symbolic balance: both pans hold a formula, every move (+ − × ÷ ² √) is done to BOTH pans, and the goal is to get one letter alone.
   This file holds (1) a tiny algebra engine, (2) the fixed formula questions, (3) their tags and (4) the game screen.
   Balance Scale (balance.js) hands every question number above 160 over to BF.mount(). The first 160 questions are unchanged. */
const BF=(function(){
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const Q=(p,q=1)=>{if(q<0){p=-p;q=-q}const g=gcd(p,q)||1;return[p/g,q/g]};
const qmul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),qadd=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),qinv=a=>Q(a[1],a[0]);
/* ---- terms: coefficient × product of factors^exponent.  Factor = letter, pi, a sum kept in brackets, or a square root ---- */
const vNode=s=>({k:'v',s}),keyOf=n=>n.k==='v'?'v:'+n.s:n.k==='pi'?'pi':(n.k==='sum'?'S(':'R(')+canonE(n.E)+')';
const sigOf=t=>Object.keys(t.f).sort().map(k=>k+'^'+t.f[k].e).join('*');
const canonT=t=>t.c[0]+'/'+t.c[1]+'*'+sigOf(t),canonE=E=>E.map(canonT).sort().join('+');
const tNum=(p,q=1)=>({c:Q(p,q),f:{}});
const tFac=n=>({c:[1,1],f:{[keyOf(n)]:{n,e:1}}});
const tVar=s=>tFac(vNode(s)),tPi=()=>tFac({k:'pi'});
const sumTerm=E=>E.length===1?E[0]:tFac({k:'sum',E});
const rtTerm=E=>tFac({k:'rt',E});
const nz=t=>t.c[0]!==0;
function termMul(a,b){
  const f={};for(const t of[a,b])for(const k in t.f){const x=t.f[k];f[k]=f[k]?{n:x.n,e:f[k].e+x.e}:{n:x.n,e:x.e};}
  for(const k of Object.keys(f))if(f[k].e===0)delete f[k];
  let r={c:qmul(a.c,b.c),f};
  for(const k of Object.keys(r.f)){const x=r.f[k];                    /* (√E)² = E, 1/(√E)² = 1/E */
    if(x.n.k==='rt'&&Math.abs(x.e)>=2){const pr=Math.trunc(x.e/2),rem=x.e-2*pr;delete r.f[k];if(rem)r.f[k]={n:x.n,e:rem};
      const E=x.n.E;r=termMul(r,E.length===1?termPow(E[0],pr):{c:[1,1],f:{[keyOf({k:'sum',E})]:{n:{k:'sum',E},e:pr}}});}}
  return r;
}
const termInv=t=>{const f={};for(const k in t.f)f[k]={n:t.f[k].n,e:-t.f[k].e};return{c:qinv(t.c),f};};
function termPow(t,n){if(n<0)return termPow(termInv(t),-n);let r=tNum(1);for(let i=0;i<n;i++)r=termMul(r,t);return r;}
const cost=t=>Object.keys(t.f).reduce((a,k)=>a+Math.abs(t.f[k].e),0)+(Math.abs(t.c[0])>1?1:0)+(t.c[1]>1?1:0);
/* ---- expressions: a list of terms (sum), original order kept so formulas read naturally ---- */
function eAdd(A,B){const out=A.map(t=>t);for(const t of B){const s=sigOf(t),i=out.findIndex(o=>sigOf(o)===s);if(i>=0)out[i]={c:qadd(out[i].c,t.c),f:out[i].f};else out.push(t);}return out.filter(nz);}
const eNeg=A=>A.map(t=>({c:Q(-t.c[0],t.c[1]),f:t.f}));
const eSub=(A,B)=>eAdd(A,eNeg(B));
function unwrap(t){if(!nz(t))return[];const ks=Object.keys(t.f);
  if(ks.length===1&&t.f[ks[0]].n.k==='sum'&&t.f[ks[0]].e===1&&Math.abs(t.c[0])===1&&t.c[1]===1){const E=t.f[ks[0]].n.E;return t.c[0]<0?eNeg(E):E;}return[t];}
function eMulT(A,t){
  if(!A.length||!nz(t))return[];
  if(A.length===1)return unwrap(termMul(A[0],t));
  const prods=A.map(s=>termMul(s,t)),neg1=t.c[0]===-1&&t.c[1]===1&&!Object.keys(t.f).length;
  if(neg1||prods.some((p,i)=>cost(p)<cost(A[i])))return prods.flatMap(unwrap).reduce((a,b)=>eAdd(a,[b]),[]);
  return unwrap(termMul(tFac({k:'sum',E:A}),t));
}
function eMul(A,B){if(B.length===1)return eMulT(A,B[0]);if(A.length===1)return eMulT(B,A[0]);if(!A.length||!B.length)return[];return unwrap(termMul(tFac({k:'sum',E:A}),tFac({k:'sum',E:B})));}
function eDiv(A,B){if(B.length===1)return eMulT(A,termInv(B[0]));return eMulT(A,{c:[1,1],f:{[keyOf({k:'sum',E:B})]:{n:{k:'sum',E:B},e:-1}}});}
function ePow2(A){if(!A.length)return[];if(A.length===1)return unwrap(termPow(A[0],2));return[{c:[1,1],f:{[keyOf({k:'sum',E:A})]:{n:{k:'sum',E:A},e:2}}}];}
function eSqrt(A){
  if(!A.length)return[];
  if(A.length>1)return[rtTerm(A)];
  const t=A[0],isq=n=>{const r=Math.round(Math.sqrt(n));return r*r===n?r:0;},out={c:[1,1],f:{}},inn={c:[1,1],f:{}};
  const sp=isq(Math.abs(t.c[0])),sq=isq(t.c[1]);
  if(t.c[0]>0&&sp&&sq)out.c=Q(sp,sq);else inn.c=t.c;
  for(const k in t.f){const{n,e}=t.f[k],o=e>=0?Math.floor(e/2):-Math.floor(-e/2),r=e-2*o;if(o)out.f[k]={n,e:o};if(r)inn.f[k]={n,e:r};}
  const ik=Object.keys(inn.f);let res=out;
  if(inn.c[0]!==1||inn.c[1]!==1||ik.length){
    const E=inn.c[0]===1&&inn.c[1]===1&&ik.length===1&&inn.f[ik[0]].n.k==='sum'&&inn.f[ik[0]].e===1?inn.f[ik[0]].n.E:[inn];
    res=termMul(out,rtTerm(E));}
  return unwrap(res);
}
const hasV=(E,s)=>E.some(t=>Object.keys(t.f).some(k=>{const n=t.f[k].n;return n.k==='v'?n.s===s:n.k==='pi'?false:hasV(n.E,s);}));
const lettersOf=E=>{const o=new Set();E.forEach(t=>Object.keys(t.f).forEach(k=>{const n=t.f[k].n;if(n.k==='v')o.add(n.s);else if(n.k!=='pi')lettersOf(n.E).forEach(x=>o.add(x));}));return o;};
const hasPi=E=>E.some(t=>Object.keys(t.f).some(k=>{const n=t.f[k].n;return n.k==='pi'||(n.k!=='v'&&hasPi(n.E));}));
function evalE(E,env){return E.reduce((s,t)=>{let v=t.c[0]/t.c[1];for(const k in t.f){const{n,e}=t.f[k];const b=n.k==='v'?env[n.s]:n.k==='pi'?Math.PI:n.k==='sum'?evalE(n.E,env):Math.sqrt(evalE(n.E,env));v*=Math.pow(b,e);}return s+v;},0);}
/* ---- parser: 5f, x/7 - 4, (h+11)/4, 2πr, πr^2, x², √(…) ---- */
function parse(src){
  const s=String(src).replace(/\s+/g,'').replace(/−|–/g,'-').replace(/[×·*]/g,'*').replace(/÷/g,'/').replace(/²/g,'^2').replace(/[Pp][Ii]\b/g,'π'),toks=[];
  for(let i=0;i<s.length;){const ch=s[i];if(/\d/.test(ch)){let j=i;while(j<s.length&&/[\d.]/.test(s[j]))j++;toks.push({t:'n',v:+s.slice(i,j)});i=j;}else{toks.push({t:ch});i++;}}
  let p=0;const pk=()=>toks[p]&&toks[p].t,err=m=>{throw new Error(m);};
  const startsAtom=t=>t&&(t==='n'||t==='('||t==='√'||t==='π'||/^[A-Za-z]$/.test(t));
  function expr(){let neg=false;if(pk()==='-'){neg=true;p++;}else if(pk()==='+')p++;let r=term();if(neg)r=eNeg(r);
    while(pk()==='+'||pk()==='-'){const o=toks[p++].t,b=term();r=o==='+'?eAdd(r,b):eSub(r,b);}return r;}
  function term(){let r=factor();for(;;){const t=pk();if(t==='*'){p++;r=eMul(r,factor());}else if(t==='/'){p++;const d=factor();if(!d.length)err('You cannot divide by 0');r=eDiv(r,d);}else if(startsAtom(t)&&t!=='n'){r=eMul(r,factor());}else break;}return r;}
  function factor(){let a=atom();while(pk()==='^'){p++;const n=toks[p++];if(!n||n.t!=='n'||n.v!==2)err('Only squares (²) are allowed');a=ePow2(a);}return a;}
  function atom(){const tk=toks[p++];if(!tk)err('Something is missing');
    if(tk.t==='n')return tk.v===0?[]:[tNum(tk.v)];
    if(tk.t==='π')return[tPi()];
    if(tk.t==='√')return eSqrt(atom());
    if(tk.t==='('){const e=expr();if(pk()!==')')err('Close the bracket )');p++;return e;}
    if(/^[A-Za-z]$/.test(tk.t))return[tVar(tk.t)];
    err('I did not understand "'+tk.t+'"');}
  const r=expr();if(p<toks.length)err('I did not understand "'+toks[p].t+'"');return r;
}
/* ---- printing: html (stacked fractions, superscripts, radical) or plain text ---- */
const MH={fr:(n,d)=>`<span class="fr"><i>${n}</i><i>${d}</i></span>`,sup:n=>`<sup>${n}</sup>`,rad:s=>`<span class="rd">√<span class="rdb">${s}</span></span>`,par:s=>'('+s+')',v:s=>`<var>${s}</var>`};
const MT={fr:(n,d)=>{const w=x=>/[ +−]/.test(x)?'('+x+')':x;return w(n)+'/'+(d.length>1?'('+d+')':d);},sup:n=>n===2?'²':'^'+n,rad:s=>'√('+s+')',par:s=>'('+s+')',v:s=>s};
const ord=k=>k==='pi'?'0':k[0]==='v'?'1'+k:k[0]==='S'?'2'+k:'3'+k;
function prTerm(t,M){
  const num=[],den=[],p=Math.abs(t.c[0]),q=t.c[1],ks=Object.keys(t.f).sort((a,b)=>ord(a)<ord(b)?-1:1),pos=ks.filter(k=>t.f[k].e>0),lone=p===1&&pos.length===1&&t.f[pos[0]].e===1&&t.f[pos[0]].n.k==='sum';
  for(const k of ks){const{n,e}=t.f[k],a=Math.abs(e);let h;
    if(n.k==='v')h=M.v(n.s)+(a>1?M.sup(a):'');
    else if(n.k==='pi')h='π'+(a>1?M.sup(a):'');
    else if(n.k==='rt')h=M.rad(prE(n.E,M))+(a>1?M.sup(a):'');
    else{const si=prE(n.E,M);h=(lone&&e>0)?si:M.par(si)+(a>1?M.sup(a):'');}
    (e>0?num:den).push(h);}
  if(p!==1||!num.length)num.unshift(String(p));
  if(q>1)den.unshift(String(q));
  const ns=num.join(''),dn=den.length>1?den.join(''):den[0];
  return den.length?M.fr(ns,dn):ns;
}
function prE(E,M){
  if(!E.length)return'0';
  let L=E;if(E[0].c[0]<0){const i=E.findIndex(t=>t.c[0]>0);if(i>0)L=[E[i],...E.filter((_,j)=>j!==i)];}
  return L.map((t,i)=>(t.c[0]<0?(i?' − ':'−'):(i?' + ':''))+prTerm(t,M)).join('');
}
const html=E=>prE(E,MH),text=E=>prE(E,MT);
/* ---- moves ---- */
const OPS={add:{sym:'+',cls:'pl'},sub:{sym:'−',cls:'mi'},mul:{sym:'×',cls:'ml'},div:{sym:'÷',cls:'dv'},sq:{sym:'x²',cls:'ml'},rt:{sym:'√',cls:'dv'}};
function applyMove(E,mv){
  const f=A=>mv.k==='add'?eAdd(A,mv.X):mv.k==='sub'?eSub(A,mv.X):mv.k==='mul'?eMul(A,mv.X):mv.k==='div'?eDiv(A,mv.X):mv.k==='sq'?ePow2(A):eSqrt(A);
  return{L:f(E.L),R:f(E.R)};
}
const moveLabel=(mv,M)=>mv.k==='sq'?'²':mv.k==='rt'?'√':OPS[mv.k].sym+(mv.X.length>1?'('+prE(mv.X,M)+')':prE(mv.X,M));
function solvedBy(E,s){const one=A=>A.length===1&&A[0].c[0]===1&&A[0].c[1]===1&&Object.keys(A[0].f).length===1&&A[0].f['v:'+s]&&A[0].f['v:'+s].e===1;
  return one(E.L)&&!hasV(E.R,s)?'L':one(E.R)&&!hasV(E.L,s)?'R':null;}
/* the shortest sensible next move (used for hints, for the "steps" tag and for testing) */
function nextMove(E,s){
  const X=hasV(E.L,s)?E.L:E.R,O=X===E.L?E.R:E.L;if(hasV(O,s))return null;
  if(X.length>1){const o=X.find(t=>!hasV([t],s));if(!o)return null;return{k:o.c[0]<0?'add':'sub',X:[{c:Q(Math.abs(o.c[0]),o.c[1]),f:o.f}]};}
  const t=X[0],den={c:[t.c[1],1],f:{}},nu={c:[Math.abs(t.c[0]),1],f:{}};let sk=null;
  for(const k in t.f){const x=t.f[k],isS=x.n.k==='v'&&x.n.s===s||(x.n.k==='sum'&&hasV(x.n.E,s));
    if(isS){sk=x;continue;}if(x.e<0)den.f[k]={n:x.n,e:-x.e};else nu.f[k]={n:x.n,e:x.e};}
  if(!sk)return null;
  if(den.c[0]>1||Object.keys(den.f).length)return{k:'mul',X:[den]};
  if(nu.c[0]>1||Object.keys(nu.f).length)return{k:'div',X:[nu]};
  if(t.c[0]<0)return{k:'mul',X:[tNum(-1)]};
  if(sk.n.k==='v'&&sk.e===2)return{k:'rt'};
  return null;
}
function planOf(E,s){const out=[];let cur=E;for(let i=0;i<8&&!solvedBy(cur,s);i++){const m=nextMove(cur,s);if(!m)return null;out.push(m);cur=applyMove(cur,m);}return solvedBy(cur,s)?out:null;}
/* ---- the fixed questions, in the order the teacher listed them ---- */
const QS=[['g = 5f','f'],['m = p + 4','p'],['y = x − 8','x'],['T = Q/3','Q'],['F = 1/2 B','B'],['y = 3x − 7','x'],['5p + q = 9','p'],['y = mx + c','x'],['H = x/7 − 4','x'],
 ['C = 2πr','r'],['g = (h + 11)/4','h'],['y = x²','x'],['W = 28 − V','V'],['A = πr²','r'],['x² − h² = y²','y']].map(([eq,s])=>{
  const[l,r]=eq.split('=');return{eq:eq.replace('1/2 B','½B'),src:eq,s,E:{L:parse(l),R:parse(r)}};});
const NQ=QS.length;
const nameOf=i=>{const q=QS[i];return (q.pow?'Formula with powers: ':'Formula: ')+q.eq+', find '+q.s;};
QS.forEach(q=>{q.pow=/²|\^2/.test(q.eq)&&true;});
const names=QS.map((q,i)=>nameOf(i));
/* tags, in the shared vocabulary (see tags.js) */
function analyse(i){
  const q=QS[i],P=planOf(q.E,q.s),ops=[...new Set(P.map(m=>m.k))],steps=P.length,tags=['formula'];
  ops.forEach(o=>tags.push('op-'+o));if(ops.length===1)tags.push('only-'+ops[0]);
  tags.push('steps-'+Math.min(3,steps));
  const both=[...q.E.L,...q.E.R],sideOf=hasV(q.E.R,q.s)?'R':'L';if(sideOf==='R')tags.push('x-on-right');
  const dens=/\//.test(q.src);if(dens)tags.push('fractions');
  if(both.some(t=>t.c[0]<0&&Object.keys(t.f).length===0))tags.push('neg-const');
  if(hasPi(q.E.L)||hasPi(q.E.R))tags.push('pi');
  if(q.pow)tags.push('power');
  if(both.some(t=>t.c[0]<0&&t.f['v:'+q.s]))tags.push('neg-subject');
  const letters=new Set([...lettersOf(q.E.L),...lettersOf(q.E.R)]);if(letters.size>=3)tags.push('three-letters');
  const has=t=>tags.includes(t);
  const d=steps+(has('fractions')?1:0)+(has('power')?2:0)+(has('pi')?.5:0)+(has('neg-subject')?1:0)+(has('neg-const')?.5:0)+(has('three-letters')?.5:0)+(q.eq==='x² − h² = y²'?1:0);
  const score=Math.round((d*1.3+.5)*10)/10;
  return{v:1,eq:q.src.replace('1/2 B','½B'),tags:tags.sort(),sometimes:[],ops,steps,diff:Math.max(1,Math.min(10,Math.round(score))),score};
}
const meta=i=>analyse(i-1);   /* i = 1..NQ */
/* ---------- the game screen ---------- */
function mount(root,lv,ctx,NUMQ){
  const qi=lv-NUMQ-1,q=QS[qi],s=q.s;
  const letters=[...new Set([...lettersOf(q.E.L),...lettersOf(q.E.R)])].sort(),usePi=hasPi(q.E.L)||hasPi(q.E.R);
  if(bankSimple(ctx,1,()=>q.eq+' (find '+s+')',()=>q.src))return;
  let E,E0,snap=[],steps=[],over=false,nHint=0,nUndo=0,nRestart=0,solved=null,ang=0,vel=0,tgt=0,raf=0,kick=0,pad=null;
  root.innerHTML=`<div class="px bf"><div class="sc-top"><div class="sc-eq" id="eq"></div></div>
   <div class="sc-scene" id="scene"><div class="sc-opb" id="opb"></div><svg class="sc-svg" id="svg"></svg><div class="sc-beam" id="beam"><i></i></div>
    <div class="sc-pan" data-p="L"><div class="sc-tiles"></div><div class="sc-dish"></div></div><div class="sc-pan" data-p="Rr"><div class="sc-tiles"></div><div class="sc-dish"></div></div>
    <div class="sc-post"></div><div class="sc-base"></div></div>
   <div class="msg" id="msg">&nbsp;</div>
   <div class="bf-ops" id="ops">${['add','sub','mul','div','sq','rt'].map(k=>`<button class="o-${OPS[k].cls}" data-k="${k}" aria-label="${k}">${OPS[k].sym}</button>`).join('')}</div>
   <div class="toolrow"><button class="btn alt" id="un">↶ Undo</button><button class="btn alt" id="rs">⟲ Restart</button><button class="btn alt" id="hn">💡 Hint</button><button class="btn" id="nw">Start again ⏭</button></div></div>`;
  const scene=$('#scene',root),svg=$('#svg',root),beam=$('#beam',root),pans={L:$('.sc-pan[data-p=L]',root),Rr:$('.sc-pan[data-p=Rr]',root)};
  const W=()=>Math.max(260,Math.min(root.clientWidth||340,440));
  function place(){
    const w=scene.clientWidth||W(),pw=Math.round(w*.44),h=(w-pw)/2,cx=w/2,fy=46,a=ang*Math.PI/180,sn=Math.sin(a),cs=Math.cos(a);
    const ex={L:[cx-h*cs,fy+h*sn],Rr:[cx+h*cs,fy-h*sn]};
    beam.style.width=(2*h+24)+'px';beam.style.left=(cx-h-12)+'px';beam.style.top=(fy-6)+'px';beam.style.transform=`rotate(${-ang}deg)`;
    let sv='';for(const p of['L','Rr']){const pe=pans[p],px=ex[p][0]-pw/2,py=ex[p][1]+30,ph=pe.offsetHeight||90;
      pe.style.width=pw+'px';pe.style.left=px+'px';pe.style.top=py+'px';
      sv+=`<line x1="${ex[p][0]}" y1="${ex[p][1]}" x2="${px+10}" y2="${py+ph-5}" class="sc-str"/><line x1="${ex[p][0]}" y1="${ex[p][1]}" x2="${px+pw-10}" y2="${py+ph-5}" class="sc-str"/><circle cx="${ex[p][0]}" cy="${ex[p][1]}" r="4" class="sc-pin"/>`;}
    svg.setAttribute('viewBox',`0 0 ${w} 360`);svg.innerHTML=sv+`<circle cx="${cx}" cy="${fy}" r="9" class="sc-pin big"/>`;
  }
  function spring(){cancelAnimationFrame(raf);const st=()=>{vel+=(tgt-ang)*.11;vel*=.84;ang+=vel;place();if(Math.abs(vel)>.01||Math.abs(tgt-ang)>.04)raf=requestAnimationFrame(st);else{ang=tgt;place();}};raf=requestAnimationFrame(st);}
  ctx.cleanups.push(()=>cancelAnimationFrame(raf));
  const eqH=S=>`${html(S.L)} <b class="eqb">=</b> ${html(S.R)}`,clone=o=>({L:o.L,R:o.R});
  const answerHTML=()=>{const sd=solvedBy(E,s);return sd?`<var>${s}</var> = ${html(sd==='L'?E.R:E.L)}`:'';};
  const answerText=()=>{const sd=solvedBy(E,s);return sd?s+' = '+text(sd==='L'?E.R:E.L):'';};
  function update(msg){
    $('#eq',root).innerHTML=`<div class="el orig">${eqH(E0)}</div>`+steps.map((t,i)=>`<div class="el ${i===steps.length-1?'last':'old'}"><span class="otg ${t.cls}">${t.lab}</span>${t.eq}<span class="otg ${t.cls}">${t.lab}</span></div>`).join('')+(solved?`<div class="el fin">✅ ${solved}</div>`:'');
    $('#eq',root).scrollTop=1e5;
    const l=steps[steps.length-1],b=$('#opb',root);
    if(l&&!solved){b.style.display='block';b.innerHTML=l.lab;b.className='sc-opb '+l.cls;void b.offsetWidth;b.classList.add('bump');}else b.style.display='none';
    for(const p of['L','Rr']){const box=$('.sc-tiles',pans[p]);box.innerHTML='';const d=document.createElement('div');d.className='t chip big tx';d.innerHTML=html(E[p==='L'?'L':'R']);box.appendChild(d);}
    tgt=0;vel+=kick;kick=0;spring();
    if(!over)$('#msg',root).innerHTML=msg||`⚖️ Balanced — get <b>${s}</b> on its own`;
  }
  function finish(){
    const ans=answerText(),ansH=answerHTML();solved=ansH;over=true;
    $('#msg',root).innerHTML='✅ '+ansH;
    try{const u=me();if(u){u.rv=u.rv||{};u.rv['balance_'+lv]={F:1,E0:{L:E0.L,R:E0.R},steps:JSON.parse(JSON.stringify(steps)),solved:ansH};persist();}}catch(e){}
    const best=planOf(E0,s).length;
    ctx.perf={moves:steps.length,best,undos:nUndo,hints:nHint,restarts:nRestart,work:steps.map(x=>x.lab.replace(/<[^>]+>/g,'')+'  →  '+x.eq.replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()),answer:ans};
    update();
    const note=q.src==='y = x²'?' (Strictly x = ±√y: here we take the positive root.)':'';
    ctx.timeout(()=>ctx.win('Balanced!',`${ansH}. You did the same to both pans every time.${note}`,build,'Again',{stay:true}),700);
  }
  function commit(mv){
    if(over)return'';
    if((mv.k==='mul'||mv.k==='div')&&(!mv.X.length))return mv.k==='div'?'You cannot divide by 0':'Multiplying by 0 would lose everything';
    if((mv.k==='add'||mv.k==='sub')&&!mv.X.length)return'Add or take away something other than 0';
    let nE;try{nE=applyMove(E,mv);}catch(e){return'That move did not work';}
    if(canonE(nE.L).length+canonE(nE.R).length>900)return'Those expressions are getting too big — try something else.';
    snap.push({E:clone(E),st:JSON.stringify(steps)});E=nE;
    steps.push({lab:moveLabel(mv,MH).replace(/^([+−×÷])/,'$1'),cls:OPS[mv.k].cls,eq:eqH(E)});
    kick=mv.k==='add'||mv.k==='mul'?3:-3;
    if(solvedBy(E,s)){finish();return'';}
    update();return'';
  }
  /* ---- the "type a move" sheet: pick + − × ÷, then type what to do ---- */
  function closePad(){if(pad){pad.remove();pad=null;}}
  ctx.cleanups.push(closePad);
  function openPad(op){
    if(over||pad)return;let buf='',cur=op;
    const sh=document.createElement('div');sh.className='padsheet mvpad bfpad';pad=sh;
    const draw=m=>{
      sh.innerHTML='<div class="padbar"><span>⚖️ Do the same to both pans</span><button class="padx" id="mvx">✕ Close</button></div>'+
      '<div class="bf-opsel">'+['add','sub','mul','div'].map(k=>`<button class="o-${OPS[k].cls}${k===cur?' on':''}" data-k="${k}">${OPS[k].sym}</button>`).join('')+'</div>'+
      '<div class="ch-in" style="margin:4px 0;min-height:46px;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:800">'+OPS[cur].sym+' '+(buf?buf.replace(/\^2/g,'²'):'<span style="opacity:.45;font-size:18px;font-weight:600">e.g. 5  or  2π  or  m</span>')+'</div>'+
      '<div class="msg" style="min-height:20px;text-align:center;font-size:14px">'+(m||'&nbsp;')+'</div><div class="npad cp" id="mvk"></div>';
      sh.querySelectorAll('.bf-opsel button').forEach(b=>b.onclick=()=>{cur=b.dataset.k;draw('');});
      const keys=['7','8','9','4','5','6','1','2','3','0',...letters,...(usePi?['π']:[]),'²','√','(',')','del','ok'];
      const kk=sh.querySelector('#mvk');
      keys.forEach(c=>{const b=document.createElement('button');b.className='key'+(c==='del'?' del':c==='ok'?' ok':letters.includes(c)?' var':'');b.textContent=c==='del'?'⌫':c==='ok'?'✓':c;
        b.onclick=()=>{
          if(c==='del')buf=buf.slice(0,-1);
          else if(c==='ok'){const e=tryMove(cur,buf);if(e){draw('⚠️ '+e);return;}closePad();return;}
          else buf+=c==='²'?'^2':c;
          draw('');};kk.appendChild(b);});
      sh.querySelector('#mvx').onclick=closePad;};
    draw('');root.appendChild(sh);if(EXM)setTimeout(()=>{try{sh.scrollIntoView({block:'end'});}catch(e){}},30);
  }
  function tryMove(k,txt){
    let X;try{X=parse(txt);}catch(e){return e.message;}
    if(!String(txt).trim())return'Type what to do, e.g. 5 or m';
    const bad=[...lettersOf(X)].find(c=>!letters.includes(c));if(bad)return'The letter '+bad+' is not in this formula';
    if(!usePi&&hasPi(X))return'π is not in this formula';
    return commit({k,X});
  }
  root.querySelectorAll('#ops button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(over)return;if(k==='sq'||k==='rt'){const m=commit({k});if(m)$('#msg',root).innerHTML='⚠️ '+m;}else openPad(k);});
  $('#scene',root).addEventListener('click',()=>openPad('sub'));
  /* ---- buttons ---- */
  function build(){return seedBlock(ctx,'',build_,1);}
  function build_(){E={L:q.E.L,R:q.E.R};E0=clone(E);ctx.q=analyse(qi);ctx.perf=null;nUndo=nHint=nRestart=0;snap=[];steps=[];solved=null;over=false;ang=0;vel=0;
    const nb=$('#nw',root);if(nb){nb.textContent='Start again ⏭';nb.onclick=build;}update();}
  $('#un',root).onclick=()=>{if(over||!snap.length)return;nUndo++;const sn=snap.pop();E=sn.E;steps=JSON.parse(sn.st);update();};
  $('#rs',root).onclick=()=>{if(over)return;nRestart++;E=clone(E0);snap=[];steps=[];update();};
  $('#nw',root).onclick=build;
  $('#hn',root).onclick=()=>{if(over)return;nHint++;const m=nextMove(E,s);let h;
    if(!m)h='Do the same thing to both pans to get '+s+' on its own.';
    else{const X=m.X?prE(m.X,MH):'';h=m.k==='sub'?`Take ${X} away from both pans: press <b>−</b> and type ${X}.`:m.k==='add'?`Add ${X} to both pans: press <b>+</b> and type ${X}.`:m.k==='mul'?`Multiply both pans by ${X}: press <b>×</b> and type ${X}.`:m.k==='div'?`Divide both pans by ${X}: press <b>÷</b> and type ${X}.`:m.k==='rt'?'Take the square root of both pans: press <b>√</b>.':'Square both pans: press <b>x²</b>.';}
    $('#msg',root).innerHTML='💡 '+h;};
  window.addEventListener('resize',place);ctx.cleanups.push(()=>window.removeEventListener('resize',place));
  root.__E=()=>E;root.__bal=()=>true;root.__steps=()=>steps.map(t=>t.lab);
  root.__test={move:(k,txt)=>{const r=(k==='sq'||k==='rt')?commit({k}):tryMove(k,txt);return r;}};
  function restore(rv){E0={L:rv.E0.L,R:rv.E0.R};E=clone(E0);steps=rv.steps;solved=rv.solved;snap=[];over=true;ctx.q=analyse(qi);update();$('#msg',root).innerHTML='📖 Your solution — tap <b>Start again</b> to play it again';}
  {const u=me(),rv=!replayParam()&&u&&u.rv&&u.rv['balance_'+lv];if(rv&&rv.F){try{restore(rv);}catch(e){build();}}else build();}
}
return{QS,NQ,names,meta,analyse,mount,parse,html,text,applyMove,solvedBy,planOf,nextMove,evalE,lettersOf,hasV,eAdd,eSub,eMul,eDiv,canonE};
})();
