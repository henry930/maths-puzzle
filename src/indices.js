/* ---------- Power Balance: powers, indices and logs, shown on a balance ----------
   Every question is an equation with a "?" on one pan. The pans show the two sides and the beam tilts as you type, so
   you SEE when both sides are equal. A button swaps the equation between its index form and its log form (or, for the
   log laws, between the log version and the index version). One question per entry. */
(function(){
const TAG={
 'ix-repeat':['repeated multiplication','repeated multiplication'],'ix-eval':['evaluate a power','evaluate a power'],'ix-find-index':['find the index','find the index'],
 'ix-find-base':['find the base','find the base'],'ix-zero':['zero index','zero index'],'ix-neg':['negative index','negative index'],'ix-neg-frac-base':['negative index, fraction base','negative index, fraction base'],
 'ix-frac':['fractional index','fractional index'],'ix-frac-pq':['index p/q','index p/q'],'ix-frac-neg':['negative fractional index','negative fractional index'],
 'ix-law-mul':['index law: multiply','index law: multiply'],'ix-law-div':['index law: divide','index law: divide'],'ix-law-pow':['index law: power of a power','index law: power of a power'],
 'ix-law-neg':['laws with negative indices','laws with negative indices'],'ix-letters':['laws with letters','laws with letters'],'ix-missing':['missing index','missing index'],'ix-combine':['combine index laws','combine index laws'],
 'lg-convert':['index ↔ log form','index ↔ log form'],'lg-value':['find a log','find a log'],'lg-special':['log 1 and log a','log 1 and log a'],'lg-neg':['negative log','negative log'],
 'lg-frac':['fractional log','fractional log'],'lg-base':['find the base','find the base'],'lg-add':['log law: add','log law: add'],'lg-sub':['log law: subtract','log law: subtract'],
 'lg-pow':['log law: power','log law: power'],'lg-mix':['combine log laws','combine log laws'],'lg-simplify':['log laws to a number','log laws to a number']
};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'num',en:TAG[k][0],zh:TAG[k][1]};});

/* ---- number formatting ---- */
const fmtV=v=>{const neg=v<0,a=Math.abs(v);if(Math.abs(a-Math.round(a))<1e-9)return(neg?'−':'')+Math.round(a);
  for(let d=2;d<=1000;d++){const n=a*d;if(Math.abs(n-Math.round(n))<1e-7)return(neg?'−':'')+Math.round(n)+'/'+d;}return(neg?'−':'')+a.toFixed(3);};
const frH=s=>{const m=/^(−?)(\d+)\/(\d+)$/.exec(s);return m?`${m[1]}<span class="fr"><i>${m[2]}</i><i>${m[3]}</i></span>`:s;};
const H=v=>frH(fmtV(v));
const bv=b=>/^[a-z]$/i.test(String(b))?`<var>${b}</var>`:b;               /* letters are italic, like printed maths */
const xfr=e=>String(e).replace(/<span class="fr"><i>(.*?)<\/i><i>(.*?)<\/i><\/span>/g,'<span class="xf"><b>$1</b><b>$2</b></span>');   /* stacked fraction for use in an exponent */
const pw=(b,e)=>{const x=xfr(e),f=x!==String(e);return `<span class="pwr">${bv(b)}<sup${f?' class="sf"':''}>${x}</sup></span>`;};
const pe=(b,e)=>e===1?bv(b):pw(b,typeof e==='number'?eT(e):e);              /* x¹ is written x */
const lg=(b,x)=>`log<sub>${b}</sub> ${x}`;
const log2=x=>Math.log(x)/Math.LN2;
const tiles=(b,n)=>Array.from({length:n},()=>`<b class="btl">${b}</b>`).join('<span class="tmul">×</span>');
const par=s=>`(${s})`;
function parseT(buf){const s=String(buf).trim().replace('−','-');if(!s||s==='-')return null;const m=/^(-?)(\d*\.?\d+)(?:\/(\d*\.?\d+))?$/.exec(s);if(!m)return null;
  const a=parseFloat(m[2]),d=m[3]!=null?parseFloat(m[3]):1;if(!d)return null;return(m[1]?-1:1)*a/d;}
const typedH=buf=>{const s=String(buf).trim();return s?frH(s.replace('-','−')):'?';};
const num=s=>{const v=parseT(s);return v==null?null:{v,n:null,d:1};};

/* ---- the balance picture ----
   forms[i] = {L(T),R(T),tl(v),btn}:  L/R give the HTML of each pan (T = what has been typed so far),
   tl(v) = left − right in "steps" for a typed value v, and is 0 exactly when the balance is level. */

/* ---- solve mode: equations b^(a·x) = N, worked with buttons that act on the whole equation ---- */
const nice=r=>{for(let d=1;d<=12;d++){const n=r*d;if(Math.abs(n-Math.round(n))<1e-9)return Math.round(n)/d;}return null;};
const cbN=(b,N)=>{for(let c=2;c<=b;c++){const u=Math.round(Math.log(b)/Math.log(c)),v=Math.round(Math.log(N)/Math.log(c));
  if(u>=1&&Math.abs(Math.pow(c,u)-b)<1e-9&&Math.abs(Math.pow(c,v)-N)<1e-9*Math.max(1,N)&&Math.abs(v)<=12)return{c,u,v};}return null;};
const lin=s=>s.form==='lin';
const pwrOf=(x,c)=>{const e=Math.round(Math.log(x)/Math.log(c));return Math.abs(Math.pow(c,e)-x)<1e-9*Math.max(1,x)?e:null;};
const baseFor=(s,c)=>{c=+c;if(!Number.isInteger(c)||c<2)return null;const u=pwrOf(s.b,c),v=pwrOf(s.N,c);return u!=null&&u>=1&&v!=null&&Math.abs(v)<=12?{c,u,v}:null;};
const sCan={sb:(s,n)=>s.form==='pow'&&!s.nb&&(n?!!baseFor(s,n):!!cbN(s.b,s.N)),
  pn:(s,n)=>{n=n||2;if(s.form!=='pow'||!Number.isInteger(n)||n<2||n>9)return false;const v=Math.pow(s.N,n);return v<=1e6&&v>=1e-6;},
  rn:(s,n)=>{n=n||2;return s.form==='pow'&&Number.isInteger(n)&&n>=2&&n<=9&&nice(Math.pow(s.N,1/n))!=null&&(!s.nb||Number.isInteger(s.ne/n));},
  log:s=>s.form!=='lin',eq:s=>s.form==='pow'&&!!s.nb,
  add:(s,n)=>lin(s)&&n>0&&n<1e4,sub:(s,n)=>lin(s)&&n>0&&n<1e4,mul:(s,n)=>lin(s)&&n>0&&n<1e3&&Math.abs(s.r)*n<1e5&&Math.abs(s.a)*n<1e5,div:(s,n)=>lin(s)&&n>0&&n<1e4};
const supH=n=>`<sup>${n}</sup>`;
const sTagOf=(op,n)=>({sb:['same base '+n,'dv'],pn:['( )'+supH(n),'ml'],rn:[n===2?'√':n===3?'∛':n+'th root','dv'],log:['log ⇄ power','dv'],eq:['match indices','ml'],
  add:['+'+n+' both sides','ml'],sub:['−'+n+' both sides','ml'],mul:['×'+n+' both sides','ml'],div:['÷'+n+' both sides','ml']})[op];
/* why an operation did not work: shown as a hint, so the student has to choose and fix it themselves */
const sWhy=(op,s,n)=>{if(sCan[op](s,n))return '';
  if(op==='sb')return s.form==='lin'?'No bases left: this is a plain equation already.':s.form==='log'?'Same base works on a power equation. Try log ⇄ power first.':s.nb?'Both sides are already in the same base.':n?`${s.b} and ${H(s.N)} cannot both be written as powers of ${n}.`:'These two numbers are not powers of one common base.';
  if(op==='pn')return s.form!=='pow'?'A power of both sides works on a power equation. Try log ⇄ power first.':'That would make the number too big (or n is not a whole number from 2 to 9).';
  if(op==='rn')return s.form!=='pow'?'Roots work on a power equation.':`That number has no neat ${n}th root, or the index would not stay whole.`;
  if(op==='log')return 'This is a plain equation, there is no log to convert.';
  if(op==='eq')return s.form!=='pow'?'Match indices works on a power equation.':'First make both sides the same base: use “same base”.';
  return 'Adding, subtracting, multiplying and dividing work on a plain equation. Use same base, then match indices, to get one. (And the number must be positive.)';};
const sn=v=>{const r=nice(v);return r!=null?r:Math.round(v*1e9)/1e9;};
const sApply=(op,s,n)=>{n=n||2;s.k=s.k||0;
  if(op==='sb'){const c=baseFor(s,n)||cbN(s.b,s.N),u=c.u;s.a*=u;s.k*=u;s.nb=c.c;s.ne=c.v;s.b=c.c;}
  else if(op==='pn'){s.a*=n;s.k*=n;s.N=Math.pow(s.N,n);if(s.nb)s.ne*=n;}
  else if(op==='rn'){s.a/=n;s.k/=n;s.N=nice(Math.pow(s.N,1/n));if(s.nb)s.ne/=n;}
  else if(op==='log')s.form=s.form==='pow'?'log':'pow';
  else if(op==='eq'){s.form='lin';s.r=s.ne;}
  else if(op==='add'){s.k+=n;s.r+=n;}else if(op==='sub'){s.k-=n;s.r-=n;}
  else if(op==='mul'){s.a*=n;s.k*=n;s.r*=n;}else if(op==='div'){s.a/=n;s.k/=n;s.r/=n;}
  s.a=sn(s.a);s.k=sn(s.k);if(s.r!=null)s.r=sn(s.r);};
const pushH=(q,op,n)=>{const sv=q.sv,snap=JSON.parse(JSON.stringify(sv));sApply(op,sv,n);const e=sEq(sv),tg=sTagOf(op,n);q.shist.push({tag:tg[0],cls:tg[1],L:e.L,R:e.R,snap});};
const noteH=(q,html)=>q.shist.push({note:1,tag:'✔',cls:'dv',L:html});
const cX=a=>{const r=Math.round(a);if(Math.abs(a-r)<1e-9)return r===1?'<var>x</var>':`${r}<var>x</var>`;
  for(let d=2;d<=12;d++){const n=a*d;if(Math.abs(n-Math.round(n))<1e-9){const m=Math.round(n);return `<span class="fr"><i>${m===1?'<var>x</var>':m+'<var>x</var>'}</i><i>${d}</i></span>`;}}return a.toFixed(2)+'<var>x</var>';};
const kT=k=>Math.abs(k)<1e-9?'':(k>0?' + ':' − ')+H(Math.abs(k));
const idxH=s=>cX(s.a)+kT(s.k||0);
const sEq=s=>{const rhs=s.nb?pw(s.nb,eT(s.ne)):H(s.N);
  if(s.form==='pow')return{L:pw(s.b,idxH(s)),R:rhs};
  if(s.form==='log')return{L:idxH(s),R:`log<sub>${s.b}</sub> ${rhs}`};
  return{L:idxH(s),R:H(s.r)};};
/* tap the equation: a menu of every operation; the player types the base / power / number themselves */
function openOps(q,api){
  const ov=document.createElement('div');ov.className='overlay solpop';document.body.appendChild(ov);const close=()=>ov.remove();
  const G=[['sb','same base…'],['pn','( )ⁿ…'],['rn','root…'],['log','log ⇄ power…'],['eq','match indices…']],B=[['add','+ …'],['sub','− …'],['mul','× …'],['div','÷ …']];
  const POS=(n)=>n>0?'':'Type a positive number.';
  /* each operation asks the player for what it needs; a wrong entry is explained and nothing changes */
  const STEPS=s=>({
    sb:[{h:'Which base? Write both sides as powers of…',ph:'e.g. 2',chk:POS}],
    pn:[{h:'Raise both sides to the power…',ph:'2 to 9',chk:POS}],
    rn:[{h:'Take which root of both sides? (2 = √, 3 = ∛)',ph:'2 to 9',chk:POS}],
    add:[{h:'Add what to both sides?',ph:'',chk:POS}],sub:[{h:'Subtract what from both sides?',ph:'',chk:POS}],
    mul:[{h:'Multiply both sides by…',ph:'',chk:POS}],div:[{h:'Divide both sides by…',ph:'',chk:POS}],
    log:s.form==='pow'?[{h:'Change to log form. What is the base of the log?',ph:'',chk:n=>Math.abs(n-s.b)<1e-9?'':'The base of the log is the base of the power, here '+s.b+'.'},
                        {h:`…log base ${s.b} of what number?`,ph:'',chk:n=>Math.abs(n-s.N)<1e-9*Math.max(1,Math.abs(s.N))?'':'The number inside the log is the number the power equals.'}]
                      :[{h:'Change to power form. What is the base of the power?',ph:'',chk:n=>Math.abs(n-s.b)<1e-9?'':'The base of the power is the base of the log, here '+s.b+'.'},
                        {h:`…${s.b} to the power of the left side equals what number?`,ph:'',chk:n=>Math.abs(n-s.N)<1e-9*Math.max(1,Math.abs(s.N))?'':'It equals the number inside the log.'}],
    eq:[{h:'The bases match, so the indices are equal. Type the number the right-hand index equals.',ph:'',chk:n=>s.nb&&Math.abs(n-s.ne)<1e-9?'':'Look at the index on the right-hand side.'}]});
  const done=(op,n)=>{close();q.hint='';pushH(q,op,n);if(q.goal&&q.goal(q.sv)){api.set('1');api.submit();return;}if(q.solve&&!q.goal&&q.sv.form==='lin'&&Math.abs(q.sv.a-1)<1e-9&&Math.abs(q.sv.k||0)<1e-9){api.set(String(q.sv.r));api.submit();return;}   /* x = … is on the screen: that is the answer, no need to type it */api.set(api.buf());};
  /* a calculator: pick an operation key, type its number(s), press = to apply it to both sides */
  const NAME={sb:'same base',pn:'( )ⁿ',rn:'root',log:'log ⇄ power',eq:'match indices',add:'+',sub:'−',mul:'×',div:'÷'};
  let op=null,i=0,vals=[],buf='',msg='';
  const draw=()=>{const sv=q.sv,e=sEq(sv),stp=op?STEPS(sv)[op][i]:null;
    const shown=op?(['add','sub','mul','div'].includes(op)?`${NAME[op]} ${buf||'?'}`:`${NAME[op]}: ${buf||'?'}`):'choose an operation';
    const K=(k,l,c)=>`<button class="ck ${c||''}" data-key="${k}">${l}</button>`;
    ov.innerHTML=`<div class="tutcard solcard calc"><button class="tutx" id="sx">✕</button>
      <div class="cd"><div class="cd-eq">${e.L} <b>=</b> ${e.R}</div><div class="cd-prompt">${stp?stp.h:'Tap an operation, type a number, then press ='}</div><div class="cd-main">${shown}</div><div class="cd-msg">${msg||'&nbsp;'}</div></div>
      <div class="ckg">${K('sb','same base','fn')}${K('pn','( )ⁿ','fn')}${K('rn','root','fn')}${K('del','⌫','fn')}
      ${K('log','log ⇄ power','fn w2')}${K('eq','match indices','fn w2')}
      ${K('7','7')}${K('8','8')}${K('9','9')}${K('div','÷','op'+(op==='div'?' on':''))}
      ${K('4','4')}${K('5','5')}${K('6','6')}${K('mul','×','op'+(op==='mul'?' on':''))}
      ${K('1','1')}${K('2','2')}${K('3','3')}${K('sub','−','op'+(op==='sub'?' on':''))}
      ${K('neg','±')}${K('0','0')}${K('/','/')}${K('add','+','op'+(op==='add'?' on':''))}
      ${K('go','= apply to both sides','go w4')}</div></div>`;
    ov.querySelector('#sx').onclick=close;
    ov.querySelectorAll('.ck').forEach(b=>b.onclick=()=>key(b.dataset.key));
    document.querySelectorAll('.cd-main').forEach(m=>{m.classList.toggle('on',!!op);});};
  const key=k=>{
    if(k==='eq'){const sv=q.sv;if(!sCan.eq(sv)){op=null;msg=sWhy('eq',sv);draw();return;}done('eq');return;}   /* match indices needs no typing: the bases already match, so the indices are equal */
    if(NAME[k]){const sv=q.sv;op=k;i=0;vals=[];buf='';msg='';
      if(['log','eq'].includes(k)&&!sCan[k](sv)){msg=sWhy(k,sv);op=null;}draw();return;}
    if(k==='del'){buf=buf.slice(0,-1);msg='';draw();return;}
    if(k==='neg'){if(!op){msg='Choose an operation first.';draw();return;}buf=buf.startsWith('-')?buf.slice(1):'-'+buf;draw();return;}
    if(/^[0-9/]$/.test(k)){if(!op){msg='Choose an operation first.';draw();return;}if(buf.length<7)buf+=k;msg='';draw();return;}
    if(k==='go'){if(!op){msg='Choose an operation first.';draw();return;}
      const p=num(buf);if(!p){msg='Type a number first.';draw();return;}const st=STEPS(q.sv)[op][i],m=st.chk(p.v);if(m){msg=m;draw();return;}
      vals.push(p.v);buf='';
      if(i+1<STEPS(q.sv)[op].length){i++;msg='';draw();return;}
      const arg=vals[0],why=sWhy(op,q.sv,arg);if(why){msg=why;vals=[];i=0;draw();return;}
      done(op,['log','eq'].includes(op)?undefined:arg);}};
  ov.onclick=e=>{if(e.target===ov)close();};draw();}
function Q(o){
  const q={k:o.k,q:o.q,ans:o.ans,ex:o.ex,forms:o.forms,form:0,start:o.start,build:o.build,hist:[],nopad:!!o.build||!!o.goal||!!o.solve,goal:o.goal||null,qf:o.qf||null,hint:'',proc:o.proc||null,ms:0,solve:!!o.solve,shist:[]};
  if(o.solve){q.sv=Object.assign({form:'pow',a:1,k:0,nb:null,ne:null},o.solve);q.eq0=sEq(q.sv);}
  const bs=o.build;if(o.build){q.st=mkSt(o.start);}
  const eh=e=>Math.abs(e)<1e-9?'1':Math.abs(e-1)<1e-9?bv(bs):pw(bs,eT(e));
  const OPS={p2:['pow',2,'( )²'],p3:['pow',3,'( )³'],r2:['root',2,'√'],r3:['root',3,'∛']};
  const rsym=k=>k===2?'√':k===3?'∛':`<sup>${k}</sup>√`;
  const hline=h=>{const t=h.kind==='mul'?`${eh(h.from)} × ${bv(bs)}`:h.kind==='div'?`${eh(h.from)} ÷ ${bv(bs)}`:h.kind==='pow'?`(${eh(h.from)})<sup>${h.k}</sup>`:`${rsym(h.k)}(${eh(h.from)})`;
    const tag=h.kind==='mul'?'×'+bs:h.kind==='div'?'÷'+bs:h.kind==='pow'?'( )'+(h.k===2?'²':'³'):rsym(h.k);
    return {t:`${t} <b>=</b> ${eh(h.to)}`,tag,cls:h.kind==='mul'||h.kind==='pow'?'ml':'dv'};};
  /* the scene uses the Balance Scale game's own classes: .sc-top / .sc-box / .sc-wts / .wt (weights), .sc-eq / .el / .otg (working lines),
     .sc-scene / .sc-beam / .sc-pan / .sc-tiles / .t (tiles) / .sc-dish / .sc-post / .sc-base (+ .lv.go buttons) */
  q.visf=function(buf,answered,ok){
    if(o.solve){const sv=q.sv,e=answered&&!o.goal?{L:'<var>x</var>',R:H(q.ans)}:sEq(sv);
      const lines=q.shist.map((h,i)=>`<div class="el ${i===q.shist.length-1?'last':'old'}"><span class="otg ${h.cls}">${h.tag}</span>${h.note?h.L:`${h.L} <b class="eqb">=</b> ${h.R}`}</div>`).join('');
      const chp=x=>`<div class="t chip tn big"><span>${x}</span></div>`;
      const btn=(k,l)=>`<button class="lv go op" data-sop="${k}">${l}</button>`;
      const ctl=answered?'':`<div class="opr"><button class="lv go" id="opsb" style="flex:1">✋ Tap the equation to operate</button><button class="lv go" id="sun" style="background:#868e96;flex:0 0 52px" ${q.shist.length?'':'disabled'}>↶</button></div>`;
      return `<div class="px sv ${answered?'lv done':''} ${answered?'':'ops2'}"><div class="sc-top"><div class="sc-eq" id="bklog"><div class="el orig">${q.eq0.L} <b class="eqb">=</b> ${q.eq0.R}</div>${lines}${answered?`<div class="el fin">${o.goal?'✅ You did it!':'✅ x = '+H(q.ans)}</div>`:q.hint?`<div class="el hint">💡 ${q.hint}</div>`:''}</div></div>
       <div class="sc-scene" data-a="0" data-p="0"><svg class="sc-svg"></svg><div class="sc-beam"><i></i></div>
        <div class="sc-pan" data-p="L"><div class="sc-tiles">${chp(e.L)}</div><div class="sc-dish"></div></div><div class="sc-pan" data-p="R"><div class="sc-tiles">${chp(e.R)}</div><div class="sc-dish"></div></div>
        <div class="sc-post"></div><div class="sc-base">${ctl}</div></div></div>`;}
    const f=q.forms[q.form||0];
    let v=answered?q.ans:parseT(buf);
    if(o.build&&!answered)v=evalSt(q.st);
    else if(v==null&&q.start!=null&&!answered)v=q.start;
    const T=answered?H(q.ans):(q.start!=null&&v!=null?H(v):typedH(buf));
    const tl=v==null?0:f.tl(v),level=v!=null&&Math.abs(tl)<1e-7;
    const ang=v==null?0:Math.max(-16,Math.min(16,tl*7));   /* same sign as Balance Scale: positive = left pan lower */
    const prev=q._a==null?0:q._a;q._a=ang;
    const dl=o.build?[]:[].concat(f.dis||[]),dz=dl.length&&q.dis&&!answered;const Lt=String(f.L(T,v)),Rt=o.build?stH(bs,q.st,true):String(f.R(T,v)),sp=sd=>dl.find(x=>(x.side||'L')===sd),nst=Math.max(0,...dl.map(x=>dsS(x).length)),stg=x=>{const a=dsS(x);return a[Math.min(q.dis|0,a.length)-1];},Lh=dz&&sp('L')?stg(sp('L')):Lt,Rh=dz&&sp('R')?stg(sp('R')):Rt;q._nst=nst;
    const onlyQ=h=>h.replace(/<[^>]*>/g,'').trim()==='?',markQ=h=>h.replace(/\?/,'<span class="qm">?</span>');
    const gl=v==null&&Lh.includes('?')&&onlyQ(Lh),gr=v==null&&Rh.includes('?')&&onlyQ(Rh);   /* dashed outline only when the “?” is the whole pan; a “?” inside an index gets its own little box */   /* dashed outline on the pan that still holds the “?” */
    const chip=(x,g,c)=>`<div class="t chip ${g?'q':c||'tn'} big">${`<span>${x}</span>`}</div>`;
    const dmk=sd=>{if(o.build)return '';const base=sd==='L'?Lt:Rt;if(f.conv===sd&&q.forms.length>1&&!answered)return ' cvb';return sp(sd)&&!base.includes('?')&&!answered?(dz?' dsv':' dsb'):'';};   /* cvb: tap converts log ↔ index form; dsb/dsv: tap dissolves into blocks / folds back */
    const tg=h=>h.replace('<div class="t chip',`<div data-st="${q.dis|0}/${nst}" class="t chip`);const left=tg(chip(v==null&&!gl&&Lh.includes('?')?markQ(Lh):Lh,gl,o.build?bcls(bs):'tn')).replace('t chip',`t chip${dmk('L')}`),right=o.build?Rh:tg(chip(v==null&&!gr&&Rh.includes('?')?markQ(Rh):Rh,gr,'tn')).replace('t chip',`t chip${dmk('R')}`);
    const ev=o.build?evalSt(q.st):null;
    let top;
    if(o.build){
      const lines=q.hist.map((x,i)=>{const h=hline(x);return `<div class="el ${i===q.hist.length-1&&!level?'last':'old'}"><span class="otg ${h.cls}">${h.tag}</span>${h.t}</div>`;}).join('');
      top=`<div class="sc-top"><div class="sc-box"><div class="sc-lab">Blocks</div><div class="sc-wts"><div class="wt ${bcls(bs)==='tx'?'xw':'uw'} src" data-d="1">${bs}</div>${o.neg?`<div class="wt ng src" data-d="-1">÷${bs}</div>`:''}</div></div>
        <div class="sc-eq" id="bklog"><div class="el orig">${Lh} <b class="eqn">≠</b> ${eh(q.start)}</div>${lines}${level?`<div class="el fin">✅ ${Lh} = ${eh(v)}</div>`:''}</div></div>`;
    }else top=`<div class="sc-top"><div class="sc-eq one"><div class="el orig">${Lt} <b class="${level?'eqb':'eqn'}">=</b> ${Rt}</div>${level?'<div class="el fin">✅ level</div>':''}</div></div>`;
    const PL=0;const mh=PL?`<div class="mth">${q.proc.slice(0,q.ms).map((x,i)=>`<div class="ms"><span class="mn1">${i+1}</span><div><b>${x[0]}</b>${x[1]}</div></div>`).join('')}<button class="lv go mbtn" id="mbtn">${q.ms===0?'🧭 Show the method':q.ms<PL?`Next: ${q.proc[q.ms][0]} ▶`:'✕ Hide the method'}</button></div>`:'';
    let ctl;
    if(o.build)ctl=answered?'':`<div class="opr">${(o.ops||[]).map(k=>`<button class="lv go op" data-op="${k}">${OPS[k][2]}</button>`).join('')}</div><div class="opr"><button class="lv go ml" id="bkmul">×${bs}</button>${o.neg?`<button class="lv go dv" id="bkdiv">÷${bs}</button>`:''}<button class="lv go" id="bkun" style="background:#868e96">↶</button><button class="lv go" id="chk" style="background:#2f9e44">Check ✓</button></div>`;
    else ctl=q.forms.length>1?`<button class="lv go dv" id="ftg">↔ ${f.btn}</button>`:'';
    return `${o.ladder?`<div class="pw-ladder">${o.ladder}</div>`:''}<div class="px ${level?'lv':''} ${answered?'done':''} ${o.ops&&o.ops.length&&!answered?'ops2':''}">${top}
     <div class="sc-scene" data-a="${ang}" data-p="${prev}"><svg class="sc-svg"></svg><div class="sc-beam"><i></i></div>
      <div class="sc-pan" data-p="L"><div class="sc-tiles">${left}</div><div class="sc-dish"></div></div><div class="sc-pan" data-p="R"><div class="sc-tiles">${right}</div><div class="sc-dish"></div></div>
      <div class="sc-post"></div><div class="sc-base">${ctl}</div></div></div>${TUTMAP[o.k]!=null?'<button class="tutb" id="tutb">🎓 Show me how</button>':''}`;
  };
  q.after=(root,api)=>{const sc=root.querySelector('.sc-scene');if(!sc)return;cancelAnimationFrame(q._raf);
    const beam=sc.querySelector('.sc-beam'),svg=sc.querySelector('.sc-svg'),pans=[...sc.querySelectorAll('.sc-pan')];
    const tgt=+sc.dataset.a;let ang=+sc.dataset.p,vel=0;
    const place=()=>{const w=sc.clientWidth||320,pw=Math.round(w*.42),h=(w-pw)/2,cx=w/2,fy=34,r=ang*Math.PI/180,c=Math.cos(r),sn=Math.sin(r);
      const ex=[[cx-h*c,fy+h*sn],[cx+h*c,fy-h*sn]];
      beam.style.width=(2*h+24)+'px';beam.style.left=(cx-h-12)+'px';beam.style.top=(fy-6)+'px';beam.style.transform=`rotate(${-ang}deg)`;
      let sv='';pans.forEach((p,i)=>{const px=ex[i][0]-pw/2,py=ex[i][1]+30,ph=p.offsetHeight||70;p.style.width=pw+'px';p.style.left=px+'px';p.style.top=py+'px';
        sv+=`<line x1="${ex[i][0]}" y1="${ex[i][1]}" x2="${px+10}" y2="${py+ph-5}" class="sc-str"/><line x1="${ex[i][0]}" y1="${ex[i][1]}" x2="${px+pw-10}" y2="${py+ph-5}" class="sc-str"/><circle cx="${ex[i][0]}" cy="${ex[i][1]}" r="4" class="sc-pin"/>`;});
      svg.setAttribute('viewBox',`0 0 ${w} ${sc.clientHeight||260}`);svg.innerHTML=sv+`<circle cx="${cx}" cy="${fy}" r="9" class="sc-pin big"/>`;};
    const step=()=>{vel+=(tgt-ang)*.11;vel*=.84;ang+=vel;place();if(Math.abs(vel)>.01||Math.abs(tgt-ang)>.04)q._raf=requestAnimationFrame(step);else{ang=tgt;place();}};
    place();q._raf=requestAnimationFrame(step);
    {const tbn=root.querySelector('#tutb');if(tbn)tbn.onclick=()=>openTut(TUTMAP[o.k],null);}
    if(q.solve&&api){const lg=root.querySelector('#bklog');if(lg)lg.scrollTop=1e5;
      if(!api.done){const op=()=>openOps(q,api);['#bklog','#opsb'].forEach(i=>{const e=root.querySelector(i);if(e){e.style.cursor='pointer';e.onclick=op;}});root.querySelectorAll('.sc-pan .t.chip').forEach(e=>{e.style.cursor='pointer';e.onclick=op;});}
      const un=root.querySelector('#sun');if(un)un.onclick=()=>{const h=q.shist.pop();if(h){q.sv=h.snap;q.hint='';api.set(api.buf());}};}
    else if(q.build&&api)bindBuild(root,api,pans[1]);
    else if(api&&api.open){root.querySelectorAll('.t.dsb,.t.dsv').forEach(t=>{t.style.cursor='pointer';t.onclick=()=>{q.dis=((q.dis|0)+1)%((q._nst||1)+1);api.set(api.buf());};});root.querySelectorAll('.t.cvb').forEach(t=>{t.style.cursor='pointer';t.onclick=()=>{q.form=1-(q.form||0);q.dis=0;api.set(api.buf());};});root.querySelectorAll('.t.q').forEach(t=>{t.style.cursor='pointer';t.onclick=api.open;});}};
  /* build mode: every operation (×a, ÷a, raise the whole pan to a power, take a root) acts on the right pan and adds a line to the working */
  function bindBuild(root,api,pan){
    const lg=root.querySelector('#bklog');if(lg)lg.scrollTop=1e5;
    if(!root.querySelector('#chk'))return;
    const commit=(kind,k,mut)=>{const from=evalSt(q.st),snap=cloneSt(q.st);mut();const to=evalSt(q.st);q.hist.push({kind,k,from,to,snap});api.set(fmtV(to));};
    const add=d=>commit(d>0?'mul':'div',1,()=>{(d>0?q.st.num:q.st.den).push('a');});
    const wrap=(kind,k)=>{if(!q.st.num.length&&!q.st.den.length)return;   /* nothing on the pan to raise or root */
      commit(kind,k,()=>{q.st={num:[{g:kind==='pow'?'p':'r',k,inner:q.st}],den:[]};});};
    const over=(x,y)=>{const p=pan.getBoundingClientRect();return x>p.left-30&&x<p.right+30&&y>p.top-50&&y<p.bottom+30;};
    const drag=(el,onDrop,onTap)=>el.addEventListener('pointerdown',ev=>{ev.preventDefault();const sx=ev.clientX,sy=ev.clientY;let g=null,moved=false;
      const mv=e=>{if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)>8){moved=true;g=document.createElement('div');g.className='ghost '+(el.classList.contains('ng')?'ng ':'')+bcls(bs);g.textContent=el.textContent;document.body.appendChild(g);el.classList.add('lifted');}
        if(g){g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';pan.classList.toggle('hot',over(e.clientX,e.clientY));}};
      const up=e=>{window.removeEventListener('pointermove',mv);if(g)g.remove();el.classList.remove('lifted');pan.classList.remove('hot');if(!moved)onTap();else onDrop(over(e.clientX,e.clientY));};
      window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up,{once:true});window.addEventListener('pointercancel',up,{once:true});});
    root.querySelectorAll('.wt.src').forEach(el=>{const d=+el.dataset.d;drag(el,hit=>{if(hit)add(d);},()=>add(d));});
    /* a block that sits directly on the pan can be tapped (or dragged off) to take it away */
    pan.querySelectorAll('.t.pb').forEach(el=>{const rm=()=>{const side=el.dataset.side==='d'?'den':'num',i=+el.dataset.i;
        commit(side==='num'?'div':'mul',1,()=>{q.st[side].splice(i,1);});};drag(el,hit=>{if(!hit)rm();},rm);});
    const m=root.querySelector('#bkmul'),dv=root.querySelector('#bkdiv');if(m)m.onclick=()=>add(1);if(dv)dv.onclick=()=>add(-1);
    root.querySelectorAll('.op').forEach(b=>{const [kind,k]=OPS[b.dataset.op];b.onclick=()=>wrap(kind,k);});
    const un=root.querySelector('#bkun');if(un)un.onclick=()=>{const h=q.hist.pop();if(h){q.st=h.snap;api.set(fmtV(evalSt(q.st)));}};
    root.querySelector('#chk').onclick=()=>{if(api.buf()==='')api.set(String(q.start));api.submit();};
  }
  return q;
}
/* an index equation  b^x = N  and its log form  x = log_b N  (answer x = e) */
function cbase(b,e){const N=Math.pow(b,e);for(let c=2;c<=b;c++){const u=Math.round(Math.log(b)/Math.log(c)),v=Math.round(Math.log(N)/Math.log(c));if(u>=1&&Math.abs(Math.pow(c,u)-b)<1e-9&&Math.abs(Math.pow(c,v)-N)<1e-9*Math.max(1,N)&&Math.abs(v)<=9)return{c,u,v};}return null;}
function idx(b,e,Nh,first,o){
  /* integer answer: N breaks into e blocks of the base. Otherwise both sides are written in a common base c: b = c^u (x groups of u blocks) and N = c^v (v blocks), so x = v ÷ u */
  const cb=cbase(b,e),D=Number.isInteger(e)&&Math.abs(e)<=8?{side:'R',op:'blk',b,n:e}:cb?[{side:'L',op:'cbl',b:cb.c,u:cb.u},{side:'R',op:'blk',b:cb.c,n:cb.v}]:null;
  const iF={dis:D,L:T=>pw(b,T),R:()=>Nh,tl:v=>v-e,btn:'Show as a log equation'};
  const lF={conv:'R',L:T=>T,R:()=>lg(b,Nh),tl:v=>v-e,btn:'Show as an index equation'};
  const c0=cb?cb.c:b,u0=cb?cb.u:1,v0=cb?cb.v:e,Nn=Math.pow(b,e);
  const proc=D?[['Same base',mstep(u0===1&&!cb?`${Nh} = ${pw(b,fmtV(e))}`:`${b} = ${pw(c0,u0)} and ${frH(String(Nh))} = ${pw(c0,fmtV(v0))}`,`write both sides as powers of ${c0}`)],
    ['Visualise',mstep(dsH(Array.isArray(D)?D[0]:D)+(Array.isArray(D)?` <b>=</b> ${dsH(D[1])}`:''),u0===1&&!cb?`count the blocks of ${b}: ${fmtV(e)}`:`x groups of ${u0} block${u0>1?'s':''} = ${Math.abs(v0)} block${Math.abs(v0)>1?'s':''}${v0<0?' under 1':''}, so x = ${fmtV(v0)} ÷ ${u0} = ${fmtV(e)}`)],
    ['Convert',mstep(`${pw(b,'x')} = ${Nh} <b>⇄</b> x = ${lg(b,Nh)}`,`so x = ${fmtV(e)}`)]]:null;
  return Q(Object.assign({forms:first==='log'?[lF,iF]:[iF,lF],proc},o));
}
const valQ=(X,Lh,o,dis)=>Q(Object.assign({forms:[{dis,L:()=>Lh,R:T=>T,tl:v=>v>0?log2(X/v):8}]},o));
/* equation "b^(…x…) = N": the left pan is the power with the typed value put in for x ("?" until typed), the right pan is N, so the balance matches the question */
const nq=(k,expr,qt,ans,ex,o)=>{const ps=String(expr).split(' = '),sp=ps.length===2&&ps[0].includes('<var>x</var>')?ps:null;
  const sub=(h,T)=>h.replace(/(\d)?<var>x<\/var>/g,(m,d)=>d?(T==='?'?d+'?':`${d}(${xfr(T)})`):xfr(T));
  return Q({k,q:qt,ans,forms:[{L:o&&o.L?o.L:sp?T=>sub(sp[0],T):()=>expr,R:o&&o.R?o.R:sp?()=>frH(sp[1]):T=>T,tl:v=>Math.max(-8,Math.min(8,ans>0&&v>0?log2(ans/v):ans-v))}],ex});};
/* whole-answer question: the player types every part of the result (the number, then the power) */
const wq=(k,expr,parts,v,ex)=>{const q=nq(k,expr,`Simplify ${expr}. Type the whole answer: the number first, then the power of <var>${v}</var>.`,parts[0].ans,ex);
  q.parts=parts;q.pshow=sl=>`${sl[0]}<var>${v}</var><sup>${sl[1]}</sup>`;q.visf=()=>'<button class="tutb" id="tutb">🎓 Show me how</button>';return q;};
/* one-slot whole answer: the question asks 'What is …?' and the answer box shows the form to complete, e.g.  x^[ ] */
const wq1=(k,expr,v,ans,ex,note)=>{const q=nq(k,expr,`What is ${expr}?${note||' Write it as one power and type the index.'}`,ans,ex);
  q.parts=[{lab:'index',ans}];q.pshow=sl=>`<var>${v}</var><sup>${sl[0]}</sup>`;q.visf=()=>'<button class="tutb" id="tutb">🎓 Show me how</button>';return q;};
const BASES=[2,3,4,5,10];
const exp=(b,n)=>Math.pow(b,n);
const ladder=(b,from,to,last)=>{const a=[];for(let e=from;e>=to;e--){const v=Math.pow(b,e);a.push(`<span class="lp">${pw(b,e<0?'−'+(-e):e)} = ${e===to&&last?'<b>?</b>':H(v)}</span>`);if(e>to)a.push(`<span class="lp d">÷${b}</span>`);}return a.join('');};

/* ---- build mode: blocks on the right pan.  e = net index (a-block = ×a, ÷a-block = ÷a); 0 blocks = 1 ---- */
const eT=e=>{const r=Math.round(e);return Math.abs(e-r)<1e-9?(r<0?'−'+(-r):String(r)):H(e);};   /* an exponent, whole or fractional */
const bcls=b=>/^\d/.test(String(b))?'tn':'tx';              /* Balance Scale weights: purple italic for letters, yellow for numbers */
/* the right pan is a little expression:  {num:[items],den:[items]}  where an item is 'a' (one block) or a group {g:'p'|'r',k,inner} = (inner)^k or the k-th root of inner */
const mkSt=e=>e>=0?{num:Array(e).fill('a'),den:[]}:{num:[],den:Array(-e).fill('a')};
const evalIt=it=>it==='a'?1:it.g==='p'?it.k*evalSt(it.inner):evalSt(it.inner)/it.k;
const evalSt=st=>st.num.reduce((t,i)=>t+evalIt(i),0)-st.den.reduce((t,i)=>t+evalIt(i),0);
const cloneSt=st=>JSON.parse(JSON.stringify(st));
const blockH=(b,top,side,i)=>`<div class="t chip ${bcls(b)} ${top?'pb':'pbi'}" ${top?`data-side="${side}" data-i="${i}"`:''}>${b}</div>`;
const ONE='<div class="t chip tn one">1</div>';
/* tap-to-dissolve: an index-law expression becomes coloured blocks of the base (colour 1 / colour 2) */
const dbk=(b,n,c,x)=>Array.from({length:n},()=>`<i class="db c${c}${x?' cx':''}">${bv(b)}</i>`).join('');
const rs=k=>k===2?'√':k===3?'∛':`<sup>${k}</sup>√`;
const NOTE={mul:'multiply → push the blocks together: the indices add',div:'divide → cancel the same blocks top and bottom: the indices subtract',pow:'a power of a power → groups of groups: the indices multiply',mix1:'groups of groups, then more blocks: multiply, then add',mix2:'put the blocks together, then cancel',mix3:'cancel inside each bracket, then repeat the bracket',neg2:'a negative index flips the blocks under 1',neg3:'a negative index flips the blocks under 1',lgs:'a log counts the blocks of the base: + puts blocks together, − cancels them',fcan:'the same number on top and bottom cancels; the blocks of the base are left'};
/* the method: 1 write everything in the same base, 2 picture it as blocks (group / ungroup / cancel), 3 convert between the power and log (or root) forms */
const mstep=(h,n)=>`<div class="mh">${h}${n?`<div class="mn">${n}</div>`:''}</div>`;
const rootProc=(N,p,q,r,neg)=>[['Same base',mstep(`${N} = ${pw(r,q)}`,`write ${N} as a power of ${r} (${q} equal factors)`)],
  ['Visualise',mstep(dsH({op:'root',r,q,p,neg}),`${q} equal groups of ${p} block${p>1?'s':''}: one group is the answer`)],
  ['Convert',mstep(`${pw(N,frH(p+'/'+q))} <b>⇄</b> ${p>1?`(${rs(q)}${N})<sup>${p}</sup>`:`${rs(q)}${N}`} = ${neg?'1 ÷ ':''}${p>1?pw(r,p):r}`,'fractional index ⇄ root and power')]];
const dB=(b,c,x)=>`<i class="db c${c}${x?' cx':''}">${bv(b)}</i>`;
const dFr=(t,u)=>`<span class="dz dfr"><span class="dg">${t}</span><span class="dg">${u}</span></span>`;
const dGp=(b,m,n)=>Array.from({length:n},(_,i)=>`<span class="dg gg">${dbk(b,m,i%2?2:1)}</span>`).join('<span class="tmul">×</span>');
const dDiv=(b,m,n,c)=>{const c2=c===1?2:1;return dFr(dbk(b,m-n,c)+dbk(b,n,c2,1),dbk(b,n,c2,1));};   /* n blocks cancel top against bottom */
const ONEB='<i class="db one">1</i>';
const dsH=d=>{const{op,b,m,n,k}=d;
  if(op==='mul')return `<span class="dz"><span class="dg">${dbk(b,m,1)}</span><span class="dg">${dbk(b,n,2)}</span></span>`;
  if(op==='div')return `<span class="dz">${dDiv(b,m,n,1)}</span>`;
  if(op==='pow')return `<span class="dz">${dGp(b,m,n)}</span>`;
  if(op==='mix1')return `<span class="dz">${dGp(b,m,n)}<span class="tmul">×</span><span class="dg">${dbk(b,k,3)}</span></span>`;
  if(op==='mix2'){const cs=[...Array(m).fill(1),...Array(n).fill(2)],keep=cs.slice(0,m+n-k),gone=cs.slice(m+n-k);
    const h=a=>a.map(c=>`<i class="db c${c}">${bv(b)}</i>`).join(''),x=a=>a.map(c=>`<i class="db c${c} cx">${bv(b)}</i>`).join('');
    return `<span class="dz">${dFr(h(keep)+x(gone),x(gone))}</span>`;}
  if(op==='mix3')return `<span class="dz">${Array.from({length:k},(_,i)=>dDiv(b,m,n,i%2?2:1)).join('<span class="tmul">×</span>')}</span>`;
  if(op==='cbl')return `<span class="gp"><span class="br">(</span>${dbk(b,d.u,1)}<span class="br">)</span><sup>?</sup></span>`;
  if(op==='blk')return `<span class="dz">${n<0?dFr(ONEB,dbk(b,-n,1)):n===0?ONEB:`<span class="dg">${dbk(b,n,1)}</span>`}</span>`;
  if(op==='root'){const nb=(c)=>`<i class="db c${c}">${d.r}</i>`,gp=(i,x)=>`<span class="dg gg${x?'':' gx'}">${Array.from({length:d.p},()=>nb(i%3+1)).join('')}</span>`;
    /* N = r^q is p·q blocks of r, split into q equal groups of p blocks: one group is the answer */
    const all=Array.from({length:d.q},(_,i)=>gp(i,i===0)).join('');
    return `<span class="dz">${all}${d.neg?`<span class="tmul">→</span>${dFr(ONEB,gp(0,1))}`:''}</span>`;}
  if(op==='fcan')return `<span class="dz">${dFr(`<i class="db c3 cx">${d.c}</i>`+dbk(b,d.k,1),`<i class="db c3 cx">${d.c}</i>`)}</span>`;
  if(op==='lgs'){const seq=[],bounds=[];d.add.forEach((c,gi)=>{for(let i=0;i<c;i++)seq.push([gi%3+1,gi]);});const tot=seq.length,gone=d.sub||0;let html='',last=-1;
    seq.forEach((x,i)=>{if(x[1]!==last){if(last>=0)html+='<span class="tmul">+</span>';html+=last>=0?'':'';last=x[1];}html+=`<i class="db c${x[0]}${i>=tot-gone?' cx':''}">${bv(b)}</i>`;});
    return `<span class="dz">${html}</span>`;}
  if(op==='neg2')return `<span class="dz">${dFr(ONEB,dbk(b,m,1)+dbk(b,n,2))}</span>`;
  if(op==='neg3')return `<span class="dz">${dFr(ONEB,dGp(b,m,n))}</span>`;
  return '';};
/* tap-by-tap stages: each tap on the pan changes it a little — same base → blocks → group / cancel / regroup → result */
const rep=(c,n)=>Array(n).fill(c);
const mg=(b,cols,gone)=>`<span class="dz"><span class="dg gg">${cols.map((c,i)=>`<i class="db c${c}${gone&&i>=cols.length-gone?' cx':''}">${bv(b)}</i>`).join('')}</span></span>`;
const grpCols=(sz,cnt)=>Array.from({length:sz*cnt},(_,i)=>Math.floor(i/sz)%2?2:1);
const dsS=d=>{const{op,b,m,n,k}=d,P=e=>`<span class="dz">${pw(b,e)}</span>`;
  switch(op){
  case 'mul':return [dsH(d),mg(b,[...rep(1,m),...rep(2,n)]),P(m+n)];
  case 'div':return [`<span class="dz">${dFr(dbk(b,m-n,1)+dbk(b,n,2),dbk(b,n,2))}</span>`,dsH(d),mg(b,rep(1,m-n)),P(m-n)];
  case 'pow':return [dsH(d),mg(b,grpCols(m,n)),P(m*n)];
  case 'mix1':return [dsH(d),mg(b,[...grpCols(m,n),...rep(3,k)]),P(m*n+k)];
  case 'mix2':{const cs=[...rep(1,m),...rep(2,n)],h=a=>a.map(c=>`<i class="db c${c}">${bv(b)}</i>`).join('');
    return [`<span class="dz">${dFr(h(cs),h(cs.slice(m+n-k)))}</span>`,dsH(d),mg(b,cs.slice(0,m+n-k)),P(m+n-k)];}
  case 'mix3':{const pf=i=>{const c=i%2?2:1,c2=c===1?2:1;return dFr(dbk(b,m-n,c)+dbk(b,n,c2),dbk(b,n,c2));};
    return [`<span class="dz">${Array.from({length:k},(_,i)=>pf(i)).join('<span class="tmul">×</span>')}</span>`,dsH(d),`<span class="dz">${dGp(b,m-n,k)}</span>`,mg(b,grpCols(m-n,k)),P((m-n)*k)];}
  case 'neg2':return [dsH(d),P('−'+(m+n))];
  case 'neg3':return [dsH(d),`<span class="dz">${dFr(ONEB,mg(b,grpCols(m,n)))}</span>`,P('−'+m*n)];
  case 'blk':return [P(n<0?'−'+(-n):n),dsH(d)];
  case 'cbl':return [`<span class="dz"><span class="pwr">(${pw(b,d.u)})<sup>?</sup></span></span>`,dsH(d)];
  case 'lgs':{const cnt=d.add.reduce((a,x)=>a+x,0)-(d.sub||0);return [dsH(d),mg(b,rep(1,cnt)),P(cnt)];}
  case 'fcan':{const num=`<i class="db c3">${d.c}</i>`;return [`<span class="dz">${dFr(num+dbk(b,d.k,1),num)}</span>`,dsH(d),mg(b,rep(1,d.k)),P(d.k)];}
  case 'root':{const{r,q,p,neg}=d,nb=c=>`<i class="db c${c}">${r}</i>`,gp=(i,solid,cnt)=>`<span class="dg gg${solid?'':' gx'}">${Array.from({length:cnt},()=>nb(i%3+1)).join('')}</span>`;
    const st=[`<span class="dz"><span class="pwr">(${pw(r,q)})<sup class="sf">${xfr(frH((neg?'−':'')+p+'/'+q))}</sup></span></span>`,
      `<span class="dz">${Array.from({length:p},(_,i)=>`<span class="dg gg">${Array.from({length:q},()=>nb(i%3+1)).join('')}</span>`).join('<span class="tmul">×</span>')}</span>`,
      `<span class="dz">${Array.from({length:q},(_,i)=>gp(i,1,p)).join('')}</span>`,
      dsH({op:'root',r,q,p,neg:0})];
    if(neg)st.push(dsH(d));return st;}
  default:return [dsH(d)];}};
const stH=(b,st,top)=>{
  const items=(its,side)=>its.map((it,i)=>it==='a'?blockH(b,top,side,i):grpH(b,it)).join('');
  const n=items(st.num,'n'),d=items(st.den,'d');
  return st.den.length?`<span class="fr bf"><i>${n||ONE}</i><i class="bi">${d}</i></span>`:(n||ONE);};
const grpH=(b,it)=>it.g==='p'?`<span class="gp stk">${Array.from({length:it.k},()=>`<span class="gcp"><span class="br">(</span>${stH(b,it.inner,false)}<span class="br">)</span></span>`).join('')}</span>`   /* a power of a group is drawn as that many copies of the group, stacked */
  :`<span class="gr">${it.k>2?`<sup class="rk">${it.k}</sup>`:''}<span class="rad">√</span><span class="rin">${stH(b,it.inner,false)}</span></span>`;
const bq=(k,b,t,s,qt,ex,o)=>Q(Object.assign({k,q:qt,ans:t,start:s,build:b,ex,forms:[{L:()=>(o&&o.L)||pe(b,t),R:()=>'',tl:v=>t-v,blocks:true}]},o||{}));
const BK=()=>pick(['a','x','y','m','n','2','3','5']);

const QT={
/* ---- build the power from blocks ---- */
B1(){const b=BK(),n=R(2,5);return bq('B1',b,n,0,`Make ${pe(b,n)}: add ${b}-blocks to the right pan until the balance levels.`,`${tiles(b,n)} = ${pe(b,n)}. ${n} blocks multiplied together.`);},
B2(){const b=BK(),n=R(1,3),m=n+R(1,3);return bq('B2',b,n,m,`The right pan holds ${pe(b,m)}. Take blocks away so it equals ${pe(b,n)}.`,`${pe(b,m)} ÷ ${pe(b,m-n)} = ${pe(b,n)}. Each block you take away divides by ${b}.`);},
B3(){const b=BK(),p=R(1,3),q=R(1,3);return bq('B3',b,p+q,0,`Build ${pe(b,p)} × ${pe(b,q)} with ${b}-blocks. How many blocks does it need?`,`${pe(b,p)} × ${pe(b,q)} = ${pe(b,p+q)}: ${p} block${p>1?"s":""} and ${q} block${q>1?"s":""} make ${p+q}. Add the indices.`,{L:pe(b,p)+' × '+pe(b,q)});},
B4(){const b=BK(),m=R(2,4);return bq('B4',b,0,m,`The right pan holds ${pe(b,m)}. Take away every ${b}-block. What is ${pe(b,0)}?`,`${pe(b,m)} ÷ ${pe(b,m)} = ${pe(b,0)} = 1. No blocks left means 1 (not 0).`);},
B5(){const b=BK(),n=R(1,3);return bq('B5',b,-n,0,`Make ${pe(b,'−'+n)}. Use the ÷${b} block: each one divides by ${b}.`,`${pe(b,'−'+n)} = 1 ÷ ${pe(b,n)}: ${n} divide-block${n>1?'s':''}.`,{neg:true});},
B6(){const b=BK();let s=R(-2,3),t=R(-3,4);if(t===s)t=s+1;return bq('B6',b,t,s,`Change the right pan from ${pe(b,eT(s))} to ${pe(b,eT(t))}.`,`${b}-blocks multiply, ÷${b}-blocks divide. From ${pe(b,eT(s))} to ${pe(b,eT(t))} is a change of ${t-s>0?'+':'−'}${Math.abs(t-s)} in the index.`,{neg:true});},
B7(){const b=BK(),p=R(1,4),q=p+R(1,3);return bq('B7',b,p-q,0,`Build ${pe(b,p)} ÷ ${pe(b,q)}. Use ${b}-blocks to multiply and ÷${b}-blocks to divide.`,`${pe(b,p)} ÷ ${pe(b,q)} = ${pe(b,eT(p-q))}: the index is ${p} − ${q} = ${p-q}.`,{neg:true,L:pe(b,p)+' ÷ '+pe(b,q)});},
B8(){const b=BK(),p=R(2,3),k=R(2,3);return bq('B8',b,p*k,p,`The right pan holds ${pe(b,p)}. Raise the whole pan to the power ${k}: ( )${k===2?'²':'³'}.`,`(${pe(b,p)})<sup>${k}</sup> = ${pe(b,p*k)}: multiply the indices, ${p} × ${k} = ${p*k}.`,{ops:['p2','p3'],L:`(${pe(b,p)})<sup>${k}</sup>`});},
B9(){const b=BK(),k=pick([2,3]),n=R(1,k===2?3:2);return bq('B9',b,n,k*n,`The right pan holds ${pe(b,k*n)}. Take the ${k===2?'square':'cube'} root of the whole pan.`,`${k===2?'√':'∛'}(${pe(b,k*n)}) = ${pe(b,n)}: divide the index by ${k}.`,{ops:['r2','r3']});},
B10(){const b=BK(),k=pick([2,3]),p=pick([1,2,3].filter(x=>x!==k));return bq('B10',b,p/k,0,`Make ${pe(b,p/k)}. Put down ${b}-blocks, then use the root and power buttons.`,`${pe(b,p/k)} means the ${k===2?'square':'cube'} root of ${b}${p>1?`, raised to the power ${p}`:''}: the index ${p}/${k} = ${p} × (1/${k}).`,{ops:['r2','r3','p2','p3']});},

/* ---- repeated multiplication ---- */
 R1(){const b=pick([2,3,4,5,10]),n=R(2,6);return Q({k:'R1',q:`The right pan holds ${n} copies of ${b} multiplied together. Write that as a power: ${pw(b,'?')}.`,ans:n,
   forms:[{L:T=>pw(b,T),R:()=>tiles(b,n),tl:v=>v-n,btn:''}],ex:`${b} is multiplied ${n} times, so ${tiles(b,n).replace(/<[^>]+>/g,'')} = ${pw(b,n)}. The index counts how many times the base is multiplied.`});},
 R2(){const b=pick([2,3,4,5,6,10]),n=R(2,{2:8,3:5,4:4,5:4,6:3,10:5}[b]),X=exp(b,n);return valQ(X,`${pw(b,n)}<div class="pw-sub">${tiles(b,n)}</div>`,{k:'R2',q:`Work out ${pw(b,n)}.`,ans:X,ex:`${tiles(b,n).replace(/<[^>]+>/g,'')} = ${X}`});},
 R3(){const b=pick(BASES),n=R(2,b===10?5:b===2?7:4);return idx(b,n,exp(b,n),'idx',{k:'R3',q:`${pw(b,'x')} = ${exp(b,n)}. What is x?`,ans:n,ex:`${b} multiplied by itself ${n} times gives ${exp(b,n)}, so x = ${n}. In log form: x = log<sub>${b}</sub> ${exp(b,n)} = ${n}.`});},
 R4(){const n=pick([2,3,4]),b=R(2,n===2?12:n===3?6:4),N=exp(b,n);
  return Q({k:'R4',q:`?<sup>${n}</sup> = ${N}. What is the base?`,ans:b,forms:[
   {L:T=>pw(par(T),n),R:()=>N,tl:v=>v>0?n*log2(v/b):-8,btn:'Show as a log equation'},
   {L:T=>lg(T,N),R:()=>n,tl:v=>(v>0&&v!==1)?Math.log(N)/Math.log(v)-n:8,btn:'Show as an index equation'}],ex:`${b}<sup>${n}</sup> = ${N}, so the base is ${b}.`});},
/* ---- zero index ---- */
 Z1(){const b=pick([2,3,5,10]);return valQ(1,pw(b,0),{k:'Z1',ladder:ladder(b,3,0,true),q:`Keep dividing by ${b}. What is ${pw(b,0)}?`,ans:1,ex:`Each step down divides by ${b}: ${exp(b,3)}, ${exp(b,2)}, ${b}, then ${b} ÷ ${b} = 1. So ${pw(b,0)} = 1.`});},
 Z2(){const b=pick([3,4,5,6,7,8,9,10,12,15,20,25,50,100]);return valQ(1,pw(b,0),{k:'Z2',q:`What is ${pw(b,0)}?`,ans:1,ex:`Any number (except 0) to the power 0 is 1, because ${pw(b,1)} ÷ ${b} = 1.`});},
 Z3(){const b=pick([3,5,7,9,12]),c=pick([2,4,6,8,10]),k=R(3,9),t=R(0,3);let L,X,w;
  if(t===0){L=`${pw(b,0)} + ${pw(c,0)}`;X=2;w='1 + 1';}else if(t===1){L=`${k} × ${pw(b,0)}`;X=k;w=`${k} × 1`;}else if(t===2){L=`${k} + ${pw(b,0)}`;X=k+1;w=`${k} + 1`;}else{L=`${k} − ${pw(b,0)}`;X=k-1;w=`${k} − 1`;}
  return valQ(X,L,{k:'Z3',q:`Work out ${L}.`,ans:X,ex:`Every power 0 equals 1: ${w} = ${X}.`});},
/* ---- negative index ---- */
 N1(){const b=pick([2,3,4,5,10]);return valQ(1/b,pw(b,'−1'),{k:'N1',ladder:ladder(b,1,-1,true),q:`Keep dividing by ${b}. What is ${pw(b,'−1')}?`,ans:1/b,ex:`${b}, then 1, then 1 ÷ ${b} = 1/${b}. So ${pw(b,'−1')} = 1/${b}.`});},
 N2(){const n=pick([2,3]),b=n===2?R(2,10):pick([2,3,4,5]),X=1/exp(b,n);return valQ(X,pw(b,'−'+n),{k:'N2',q:`Write ${pw(b,'−'+n)} as a fraction.`,ans:X,ex:`${pw(b,'−'+n)} = 1 ÷ ${pw(b,n)} = 1/${exp(b,n)}. A negative index means “one over”.`});},
 N3(){const c=pick([[10,1],[10,2],[10,3],[2,1],[2,2],[5,1],[5,2],[4,1]]),[b,n]=c,X=1/exp(b,n);return valQ(X,pw(b,'−'+n),{k:'N3',q:`Write ${pw(b,'−'+n)} as a decimal.`,ans:X,ex:`${pw(b,'−'+n)} = 1/${exp(b,n)} = ${X}.`});},
 N4(){const b=pick([2,3,4,5,10]),n=R(1,b===10?4:b===2?6:3),N=exp(b,n);
  return Q({k:'N4',q:`1/${N} = ${pw(b,'?')}. Find the index.`,ans:-n,forms:[
   {L:()=>frH('1/'+N),R:T=>pw(b,T),tl:v=>-n-v,btn:'Show as a log equation'},
   {L:T=>T,R:()=>lg(b,frH('1/'+N)),tl:v=>v+n,btn:'Show as an index equation'}],ex:`1/${N} = 1/${pw(b,n)} = ${pw(b,'−'+n)}, so the index is −${n}.`});},
 N5(){const f=pick([[1,2],[2,3],[1,3],[3,4],[2,5]]),n=R(1,2),[a,c]=f,X=Math.pow(c/a,n);
  return valQ(X,`${par(frH(a+'/'+c))}<sup>−${n}</sup>`,{k:'N5',q:`Write ${par(frH(a+'/'+c))}<sup>−${n}</sup> as a fraction.`,ans:X,ex:`A negative index flips the fraction: ${par(a+'/'+c)}<sup>−${n}</sup> = ${a===1?c:par(c+'/'+a)}<sup>${n}</sup> = ${fmtV(X)}.`});},
/* ---- fractional index ---- */
 F1(){const r=R(2,13),N=r*r;return Q({k:'F1',q:`What is ${pw(N,frH('1/2'))}? (It is the number that multiplies by itself to make ${N}.)`,ans:r,proc:rootProc(N,1,2,r),forms:[
   {dis:{op:'root',r,q:2,p:1},L:()=>pw(N,frH('1/2')),R:T=>T,tl:v=>v>0?log2(r/v):8,btn:'Show what it means: ? × ?'},
   {L:T=>`${T}<span class="tmul">×</span>${T}`,R:()=>N,tl:v=>v>0?2*log2(v/r):-8,btn:'Show as a power'}],ex:`${r} × ${r} = ${N}, so ${pw(N,frH('1/2'))} = √${N} = ${r}.`});},
 F2(){const r=R(2,10),N=r*r*r;return Q({k:'F2',q:`What is ${pw(N,frH('1/3'))}? (The number that multiplies three times to make ${N}.)`,ans:r,proc:rootProc(N,1,3,r),forms:[
   {dis:{op:'root',r,q:3,p:1},L:()=>pw(N,frH('1/3')),R:T=>T,tl:v=>v>0?log2(r/v):8,btn:'Show what it means: ? × ? × ?'},
   {L:T=>`${T}<span class="tmul">×</span>${T}<span class="tmul">×</span>${T}`,R:()=>N,tl:v=>v>0?3*log2(v/r):-8,btn:'Show as a power'}],ex:`${r} × ${r} × ${r} = ${N}, so ${pw(N,frH('1/3'))} = ∛${N} = ${r}.`});},
 F3(){const c=pick([[16,4,2],[81,4,3],[625,4,5],[32,5,2],[243,5,3],[10000,4,10]]),[N,k,r]=c;return Q({k:'F3',q:`What is ${pw(N,frH('1/'+k))}?`,ans:r,proc:rootProc(N,1,k,r),forms:[
   {dis:{op:'root',r,q:k,p:1},L:()=>pw(N,frH('1/'+k)),R:T=>T,tl:v=>v>0?log2(r/v):8,btn:`Show what it means`},
   {L:T=>Array(k).fill(T).join('<span class="tmul">×</span>'),R:()=>N,tl:v=>v>0?k*log2(v/r):-8,btn:'Show as a power'}],ex:`${Array(k).fill(r).join(' × ')} = ${N}, so ${pw(N,frH('1/'+k))} = ${r}.`});},
 F4(){const c=pick([[4,3,2,2],[9,3,2,3],[25,3,2,5],[16,3,4,2],[8,2,3,2],[27,2,3,3],[16,3,4,2],[4,5,2,2],[64,2,3,4],[125,2,3,5],[32,3,5,2],[81,3,4,3]]),[N,p,q,r]=c,X=Math.pow(r,p);
  return valQ(X,pw(N,frH(p+'/'+q)),{k:'F4',q:`What is ${pw(N,frH(p+'/'+q))}?`,ans:X,proc:rootProc(N,p,q,r),ex:`Root first, then power: the ${q===2?'square':q===3?'cube':q+'th'} root of ${N} is ${r}, and ${r}<sup>${p}</sup> = ${X}.`},{op:'root',r,q,p});},
 F5(){const c=pick([[4,1,2,2],[9,1,2,3],[25,1,2,5],[8,1,3,2],[27,1,3,3],[27,2,3,3],[16,3,4,2],[4,3,2,2],[8,2,3,2],[9,3,2,3]]),[N,p,q,r]=c,X=1/Math.pow(r,p);
  return valQ(X,pw(N,'−'+frH(p+'/'+q)),{k:'F5',proc:rootProc(N,p,q,r,1),q:`Write ${pw(N,'−'+frH(p+'/'+q))} as a fraction.`,ans:X,ex:`Negative → flip: 1 ÷ ${pw(N,frH(p+'/'+q))}. The ${q===2?'square':q===3?'cube':q+'th'} root of ${N} is ${r}, and ${r}<sup>${p}</sup> = ${Math.pow(r,p)}. So the answer is 1/${Math.pow(r,p)}.`},{op:'root',r,q,p,neg:1});},
 F6(){const c=pick([[9,3,1/2],[8,2,1/3],[16,2,1/4],[125,5,1/3],[4,8,3/2],[9,27,3/2],[8,4,2/3],[4,0.5,-1/2],[25,5,1/2],[27,9,2/3],[16,8,3/4]]),[b,N,e]=c;
  return idx(b,e,N===0.5?frH('1/2'):String(N),'idx',{k:'F6',q:`${pw(b,'x')} = ${fmtV(N)}. Find x (a fraction).`,ans:e,ex:`${b}<sup>${fmtV(e)}</sup> = ${fmtV(N)}, so x = ${fmtV(e)}.`});},
/* ---- index laws (numbers) ---- */
 L1(){const b=pick([2,3,5,7,10]),m=R(2,6),n=R(2,6),s=m+n;return lawQ('L1',b,`${pw(b,m)} × ${pw(b,n)}`,s,`log<sub>${b}</sub> ${pw(b,m)} + log<sub>${b}</sub> ${pw(b,n)}`,`${m} + ${n}`,`When you multiply powers of the same base you add the indices: ${m} + ${n} = ${s}.`,{op:'mul',b,m,n});},
 L2(){const b=pick([2,3,5,7,10]),n=R(2,5),m=n+R(1,5),s=m-n;return lawQ('L2',b,`${pw(b,m)} ÷ ${pw(b,n)}`,s,`log<sub>${b}</sub> ${pw(b,m)} − log<sub>${b}</sub> ${pw(b,n)}`,`${m} − ${n}`,`When you divide powers of the same base you subtract the indices: ${m} − ${n} = ${s}.`,{op:'div',b,m,n});},
 L3(){const b=pick([2,3,5,10]),m=R(2,5),n=R(2,4),s=m*n;return lawQ('L3',b,`${par(pw(b,m))}<sup>${n}</sup>`,s,`${n} × log<sub>${b}</sub> ${pw(b,m)}`,`${n} × ${m}`,`A power of a power: multiply the indices: ${m} × ${n} = ${s}.`,{op:'pow',b,m,n});},
 L4(){const b=pick([2,3,5]),t=R(0,2);let L,s,w,M4,k4;
  if(t===0){const m=R(3,7),n=R(1,m-1)+0,k=n;M4=m;k4=k;L=`${pw(b,m)} × ${pw(b,'−'+k)}`;s=m-k;w=`${m} + (−${k}) = ${s}`;}
  else if(t===1){const m=R(1,4),n=R(2,6);M4=m;k4=n;L=`${pw(b,'−'+m)} ÷ ${pw(b,n)}`;s=-m-n;w=`−${m} − ${n} = ${s}`;}
  else{const m=R(1,4),n=R(2,3);M4=m;k4=n;L=`${par(pw(b,'−'+m))}<sup>${n}</sup>`;s=-m*n;w=`−${m} × ${n} = ${s}`;}
  return lawQ('L4',b,L,s,null,null,`Use the index laws with the negative sign: ${w}.`,t===0?{op:'div',b,m:M4,n:k4}:t===1?{op:'neg2',b,m:M4,n:k4}:{op:'neg3',b,m:M4,n:k4});},
 L5(){const v=pick(['x','y','a','p','t']),t=R(0,2);let L,s,w,DS5;
  if(t===0){const m=R(2,9),n=R(2,9);L=`${pw(v,m)} × ${pw(v,n)}`;DS5={op:'mul',b:v,m,n};s=m+n;w=`${m} + ${n}`;}
  else if(t===1){const n=R(2,6),m=n+R(1,6);L=`${pw(v,m)} ÷ ${pw(v,n)}`;DS5={op:'div',b:v,m,n};s=m-n;w=`${m} − ${n}`;}
  else{const m=R(2,6),n=R(2,5);L=`${par(pw(v,m))}<sup>${n}</sup>`;DS5={op:'pow',b:v,m,n};s=m*n;w=`${m} × ${n}`;}
  return Q({k:'L5',proc:[['Same base',mstep(L,`every power has the letter ${bv(v)} as its base ✓`)],['Visualise',mstep(dsH(DS5),NOTE[DS5.op])],['Convert',mstep(`${pw(v,s)} <b>⇄</b> ${lg(v,pw(v,s))} = ${s}`,'index form ⇄ log form')]],q:`${L} = ${pw(v,'?')}. Find the missing index.`,ans:s,forms:[{dis:DS5,L:()=>L,R:T=>pw(v,T),tl:x=>s-x,btn:''}],ex:`Same letter, so use the index law: ${w} = ${s}.`});},
 L6(){const b=pick([2,3,5,10]),t=R(0,2);let L,e,N,s;
  if(t===0){const n=R(2,5),N0=n+R(2,5);L=T=>`${pw(b,T)} × ${pw(b,n)}`;N=N0;s=N0-n;e=x=>x+n;}
  else if(t===1){const m=R(6,10),N0=R(2,m-2);L=T=>`${pw(b,m)} ÷ ${pw(b,T)}`;N=N0;s=m-N0;e=x=>m-x;}
  else{const n=R(2,4),k=R(2,5);L=T=>`${par(pw(b,T))}<sup>${n}</sup>`;N=n*k;s=k;e=x=>x*n;}
  return Q({k:'L6',q:`${L('?')} = ${pw(b,N)}. Find the missing index.`,ans:s,forms:[{L:T=>L(T),R:()=>pw(b,N),tl:x=>e(x)-N,btn:''}],ex:`Use the index law backwards: the missing index is ${s}.`});},
 L7(){const b=pick([2,3,5]),t=R(0,2);let L,s,w,D7;
  if(t===0){const m=R(2,3),n=R(2,3),k=R(1,4);L=`${par(pw(b,m))}<sup>${n}</sup> × ${pw(b,k)}`;D7={op:'mix1',b,m,n,k};s=m*n+k;w=`${m}×${n} + ${k}`;}
  else if(t===1){const m=R(3,6),n=R(2,5),k=R(1,m+n-1);L=`${pw(b,m)} × ${pw(b,n)} ÷ ${pw(b,k)}`;D7={op:'mix2',b,m,n,k};s=m+n-k;w=`${m} + ${n} − ${k}`;}
  else{const m=R(4,9),n=R(1,3),k=R(2,3);L=`${par(pw(b,m)+' ÷ '+pw(b,n))}<sup>${k}</sup>`;D7={op:'mix3',b,m,n,k};s=(m-n)*k;w=`(${m} − ${n}) × ${k}`;}
  return lawQ('L7',b,L,s,null,null,`Use the laws one at a time: ${w} = ${s}.`,D7);},
 L8(){const b=pick([2,3,5]),n=R(2,4),m=n+R(1,3),X=exp(b,m-n);return valQ(X,`${pw(b,m)} ÷ ${pw(b,n)}`,{k:'L8',proc:[['Same base',mstep(`${pw(b,m)} ÷ ${pw(b,n)}`,`both powers have the base ${b} ✓`)],['Visualise',mstep(dsH({op:'div',b,m,n}),NOTE.div)],['Convert',mstep(`${pw(b,m-n)} <b>⇄</b> ${lg(b,pw(b,m-n))} = ${m-n}`,'index form ⇄ log form; then work out the value')]],q:`Work out ${pw(b,m)} ÷ ${pw(b,n)}.`,ans:X,ex:`Subtract the indices: ${pw(b,m-n)} = ${X}.`},{op:'div',b,m,n});},
/* ---- index ↔ log ---- */
 C1(){const b=pick(BASES),n=R(2,b===10?5:b===2?6:4),N=exp(b,n);return idx(b,n,N,'idx',{k:'C1',q:`${pw(b,'x')} = ${N}. Find x. (Tap the button to see it as a log equation.)`,ans:n,ex:`${pw(b,n)} = ${N}, so x = ${n}. In log form: x = log<sub>${b}</sub> ${N}.`});},
 C2(){const b=pick(BASES),n=R(1,b===10?5:b===2?7:4),N=exp(b,n);return idx(b,n,N,'log',{k:'C2',q:`Work out log<sub>${b}</sub> ${N}.`,ans:n,ex:`log<sub>${b}</sub> ${N} asks “${b} to the power what gives ${N}?”. ${pw(b,n)} = ${N}, so the answer is ${n}.`});},
 C3(){const n=R(-3,5),N=Math.pow(10,n),Nd=String(N);return idx(10,n,Nd,'log',{k:'C3',q:`Work out log<sub>10</sub> ${Nd}.`,ans:n,ex:`10<sup>${n}</sup> = ${Nd}, so log<sub>10</sub> ${Nd} = ${n}.`});},
 C4(){const b=pick([2,3,5,7,10]),t=R(0,2);let X,n;if(t===0){X='1';n=0;}else if(t===1){X=b;n=1;}else{n=R(2,4);X=pw(b,n);}
  return idx(b,n,X,'log',{k:'C4',q:`Work out log<sub>${b}</sub> ${X}.`,ans:n,ex:n===0?`${pw(b,0)} = 1, so log<sub>${b}</sub> 1 = 0 (for every base).`:n===1?`${pw(b,1)} = ${b}, so log<sub>${b}</sub> ${b} = 1.`:`log<sub>${b}</sub> ${pw(b,n)} = ${n}: the log undoes the power.`});},
 C5(){const c=pick([[2,-3,'1/8'],[3,-2,'1/9'],[5,-2,'1/25'],[2,-4,'1/16'],[10,-2,'1/100'],[9,0.5,3],[8,1/3,2],[4,1.5,8],[25,0.5,5],[27,1/3,3],[16,0.75,8],[16,0.25,2],[4,0.5,2]]),[b,e,N]=c;
  return idx(b,e,frH(String(N)),'log',{k:'C5',q:`Work out log<sub>${b}</sub> ${typeof N==='string'?frH(N):N}. (Negative or fraction answers are allowed.)`,ans:e,ex:`${b}<sup>${fmtV(e)}</sup> = ${N}, so log<sub>${b}</sub> ${N} = ${fmtV(e)}.`});},
 C6(){const n=pick([2,3,4]),b=R(2,n===2?10:n===3?5:3),N=exp(b,n);
  return Q({k:'C6',q:`log<sub>?</sub> ${N} = ${n}. What is the base?`,ans:b,forms:[
   {L:T=>lg(T,N),R:()=>n,tl:v=>(v>0&&v!==1)?Math.log(N)/Math.log(v)-n:8,btn:'Show as an index equation'},
   {L:T=>pw(par(T),n),R:()=>N,tl:v=>v>0?n*log2(v/b):-8,btn:'Show as a log equation'}],ex:`log in base ${b}: ${pw(b,n)} = ${N}, so the base is ${b}.`});},
 C8(){const c=pick([[5,3,125],[2,-4,'1/16'],[4,0.5,2],[9,-0.5,'1/3'],[8,2/3,4],[3,-3,'1/27'],[2,10,1024],[10,-1,'1/10'],[4,-1.5,'1/8'],[25,1.5,125]]),[b,e,N]=c;
  return idx(b,e,frH(String(N)),'idx',{k:'C8',q:`${pw(b,'x')} = ${typeof N==='string'?frH(N):N}. Find x.`,ans:e,ex:`Use logs: x = log<sub>${b}</sub> ${N} = ${fmtV(e)}.`});},
/* ---- log laws ---- */
 G1(){const b=pick([2,3,5,10]);let a,c,D=null;if(R(0,1)){const s1=R(1,3),t=R(1,3);a=exp(b,s1);c=exp(b,t);D={op:'lgs',b,add:[s1,t],sub:0};}else{a=R(2,9);c=R(2,9);}return logLaw('G1',b,`${lg(b,a)} + ${lg(b,c)}`,a*c,`${a} × ${c}`,`log<sub>${b}</sub> ? : add the logs → multiply inside. ${a} × ${c} = ${a*c}.`,D);},
 G2(){const b=pick([2,3,5,10]);let a,c,k,D=null;if(R(0,1)){const s1=R(2,4),t=R(1,s1-1);a=exp(b,s1);c=exp(b,t);k=a/c;D={op:'lgs',b,add:[s1],sub:t};}else{c=R(2,8);k=R(2,8);a=c*k;}return logLaw('G2',b,`${lg(b,a)} − ${lg(b,c)}`,k,`${a} ÷ ${c}`,`Subtract the logs → divide inside: ${a} ÷ ${c} = ${k}.`,D);},
 G3(){const b=pick([2,3,5,10]),n=pick([2,3]);let a,D=null;if(R(0,1)){const kk=R(1,2);a=exp(b,kk);D={op:'lgs',b,add:Array(n).fill(kk),sub:0};}else a=R(2,6);return logLaw('G3',b,`${n} × ${lg(b,a)}`,Math.pow(a,n),`${a}<sup>${n}</sup>`,`A number in front becomes a power: ${n} × log<sub>${b}</sub> ${a} = log<sub>${b}</sub> ${a}<sup>${n}</sup> = log<sub>${b}</sub> ${Math.pow(a,n)}.`,D);},
 G4(){const b=pick([2,3,5,10]);let A,C,d,X,D=null;if(R(0,1)){const s1=R(1,3),t=R(1,3),u=R(1,s1+t-1);A=exp(b,s1);C=exp(b,t);d=exp(b,u);X=exp(b,s1+t-u);D={op:'lgs',b,add:[s1,t],sub:u};}else{d=pick([2,3,4,6]);let g=0;do{A=R(2,9);C=R(2,9);g++;}while(((A*C)%d||A===d||C===d)&&g<500);X=A*C/d;}return logLaw('G4',b,`${lg(b,A)} + ${lg(b,C)} − ${lg(b,d)}`,X,`${A} × ${C} ÷ ${d}`,`Add → multiply, subtract → divide: ${A} × ${C} ÷ ${d} = ${X}.`,D);},
 G5(){const b=pick([2,3,5]),k=R(1,3),c=R(2,6),a=c*exp(b,k);return Q({k:'G5',proc:[['Same base',mstep(`${a} = ${c} × ${pw(b,k)}`,`write ${a} using ${b}s`)],['Visualise',mstep(dsH({op:'fcan',b,c,k}),NOTE.fcan)],['Convert',mstep(`${lg(b,a)} − ${lg(b,c)} <b>⇄</b> ${a} ÷ ${c}`,'log form ⇄ index form')]],q:`Work out ${lg(b,a)} − ${lg(b,c)}.`,ans:k,forms:[
   {conv:'L',L:()=>`${lg(b,a)} − ${lg(b,c)}`,R:T=>T,tl:v=>k-v,btn:'Show in index form'},
   {dis:{op:'fcan',b,c,k},L:()=>`${a} ÷ ${c}`,R:T=>pw(b,T),tl:v=>(k-v)*log2(b),btn:'Show in log form'}],ex:`Subtract logs → divide: ${a} ÷ ${c} = ${exp(b,k)} = ${pw(b,k)}, so the answer is ${k}.`});},
 G6(){const c=pick([[2,5,1],[4,25,2],[5,20,2],[2,50,2],[25,40,3],[8,125,3],[5,200,3],[20,50,3],[4,250,3]]),[a,d,k]=c;return Q({k:'G6',q:`Work out log ${a} + log ${d}. (log means log<sub>10</sub>)`,ans:k,forms:[
   {L:()=>`log ${a} + log ${d}`,R:T=>T,tl:v=>k-v,btn:'Show in index form'},
   {L:()=>`${a} × ${d}`,R:T=>pw(10,T),tl:v=>(k-v)*log2(10),btn:'Show in log form'}],ex:`Add logs → multiply: ${a} × ${d} = ${a*d} = ${pw(10,k)}, so the answer is ${k}.`});},
 G7(){const b=pick([2,3,5,10]);let c,m,D=null;if(R(0,1)){const t=R(1,2),u=R(1,2);c=exp(b,t);m=exp(b,u);D={op:'lgs',b,add:[2*t+u],sub:2*t};}else{c=R(2,4);m=R(2,5);}const a=c*c*m,X=m;return logLaw('G7',b,`${lg(b,a)} − 2 × ${lg(b,c)}`,X,`${a} ÷ ${c}<sup>2</sup>`,`2 × log<sub>${b}</sub> ${c} = log<sub>${b}</sub> ${c*c}. Then subtract → divide: ${a} ÷ ${c*c} = ${X}.`,D);},
 S1(){const c=pick([2,3,5]),u=pick([2,3]),k=c===2?R(1,3):R(1,2),b=exp(c,u),N=exp(c,u*k);return solveQ('S1',c,u,u*k,1,'pow',`${b} = ${pw(c,u)} and ${N} = ${pw(c,u*k)}: x groups of ${u} blocks = ${u*k} blocks.`);},
 S2(){const c=pick([2,3,5]),u=pick(c===5?[2]:[2,3]);let v;do{v=R(-3,5);}while(!v||v%u===0||Math.abs(v)>(c===2?5:3));return solveQ('S2',c,u,v,1,'pow',`${exp(c,u)} = ${pw(c,u)}, so x groups of ${u} blocks must equal ${Math.abs(v)} blocks${v<0?' under 1':''}: x = ${fmtV(v/u)}.`);},
 S3(){const c=pick([2,3]);let u,a,v,g=0;do{u=pick([1,2,3]);a=pick([2,3,0.5,2/3]);v=R(1,c===2?6:4);g++;}while(!(nice(v/(u*a)*6)!=null&&Math.abs(v/(u*a)*6-Math.round(v/(u*a)*6))<1e-9)&&g<500);return solveQ('S3',c,u,v,a,'pow',`Write both sides in base ${c}: ${pw(c,cX(a*u))} = ${pw(c,v)}, so ${cX(a*u)} = ${v} and x = ${fmtV(v/(u*a))}.`);},
 S4(){const c=pick([2,3,5]),u=pick([2,3]),a=pick([1,2,3,0.5]);let v;do{v=R(-3,5);}while(!v||Math.abs(v)>(c===2?5:3));return solveQ('S4',c,u,v,a,'log',`Turn it into a power: ${pw(exp(c,u),cX(a))} = ${fmtV(exp(c,v))}. Same base ${c}: ${pw(c,cX(a*u))} = ${pw(c,v)}, so x = ${fmtV(v/(u*a))}.`);},
 O4(){const ty=R(0,2);let a=1,k=0,x=R(2,12);
  if(ty===0)k=pick([1,-1,2,-2,3,-3,5,-5,7,-7]);else if(ty===1)a=pick([2,3,4,5,6,8,9]);else{const d=pick([2,3,4,5]);a=1/d;x=d*R(1,6);}
  return linG('O4',a,k,x);},
 O5(){const a=pick([2,3,4,5,0.5,1/3]);let x=R(-4,8);if(a<1)x=Math.round(1/a)*R(-3,6)||Math.round(1/a);return linG('O5',a,pick([1,-1,2,-2,3,-3,4,-4,5,-5]),x);},
 SB1(){const c=pick([2,3,5]),P=c===2?[2,3,4,5,6]:c===3?[2,3,4]:[2,3],p=pick(P),q=pick(P.filter(x=>x!==p)),A=exp(c,p),B=exp(c,q);
  const both=d=>pwrOf(A,d)!=null&&pwrOf(B,d)!=null&&pwrOf(A,d)>0&&pwrOf(B,d)>0;
  const bad=[c+1,c+2,A,B,c*c+1,6,7].filter(d=>d!==c&&!both(d)).slice(0,3);
  return drillQ('SB1',`${A} and ${B}`,[
   {q:`Write ${A} and ${B} as powers of the <b>same</b> base. Which whole-number base works for both? (the smallest one)`,opts:chs(`${c}`,bad.map(String)),line:`base ${c}`,hint:`Look for a small number that you can multiply by itself to make ${A}, and again to make ${B}.`},
   {q:`${A} = ${c}<sup>?</sup>. What is the index?`,opts:nOpts(p),line:`${A} = ${pw(c,p)}`,hint:`How many ${c}s multiplied together make ${A}?`},
   {q:`${B} = ${c}<sup>?</sup>. What is the index?`,opts:nOpts(q),line:`${B} = ${pw(c,q)}`,hint:`How many ${c}s multiplied together make ${B}?`}],
   `${A} = ${pw(c,p)} and ${B} = ${pw(c,q)}: both are powers of ${c}, so now they can be compared.`);},
 SB2(){const c=pick([2,3,5]),u=pick(c===5?[2]:[2,3]),b=exp(c,u),a=pick([1,2,3]),k=pick([0,1,-1,2,-2,3]),idx=cX(a)+kT(k),nidx=cX(u*a)+kT(u*k);
  const wrong=[cX(u*a)+kT(k),cX(a+u)+kT(k+u),cX(u*a)+kT(u+k),cX(a)+kT(u*k),cX(a+u)+kT(k)].filter(t=>t!==nidx);
  return drillQ('SB2',`Rewrite ${pw(b,idx)} with base ${c}`,[
   {q:`${b} = ${c}<sup>?</sup>. What is the index?`,opts:nOpts(u),line:`${b} = ${pw(c,u)}`,hint:`How many ${c}s multiplied together make ${b}?`},
   {q:`Now it is (${pw(c,u)})<sup>${idx}</sup>. A power of a power: what do we do to the two indices?`,opts:chs('multiply them',['add them','subtract them','divide them']),line:`power of a power: multiply the indices`,hint:`(a<sup>m</sup>)<sup>n</sup> = a<sup>m×n</sup>.`},
   {q:`${u} × (${idx}) = ? That is the new index.`,opts:chs(nidx,[...new Set(wrong)]),line:`${pw(b,idx)} = ${pw(c,nidx)}`,hint:`Multiply the whole index by ${u}: every part of it, including the number on its own.`}],
   `${b} = ${pw(c,u)}, so ${pw(b,idx)} = (${pw(c,u)})<sup>${idx}</sup> = ${pw(c,nidx)}.`);},
 LC1(){const c=pick([2,3,5,10]),y=pick([2,3,4].filter(t=>t!==c)),N=exp(c,y),toLog=R(0,1)===1,L=(b,n,r)=>`log<sub>${b}</sub> ${n} = ${r}`,Pw=(b,e,r)=>`${pw(b,e)} = ${r}`;
  const opts=toLog?chs(L(c,N,y),[L(y,N,c),L(N,c,y),L(c,y,N)]):chs(Pw(c,y,N),[Pw(y,c,N),Pw(N,y,c),Pw(c,N,y)]);
  return drillQ('LC1',toLog?Pw(c,y,N):L(c,N,y),[
   {q:toLog?'Which log statement says the same thing?':'Which power statement says the same thing?',opts,line:toLog?L(c,N,y):Pw(c,y,N),hint:'The base of the log is the base of the power. The answer to the log is the index.'},
   {q:`In ${pw(c,y)} = ${N}, which number is the <b>base</b>?`,opts:nOpts(c,[y,N]),line:`the base is ${c}`,hint:'The base is the number that gets multiplied by itself.'}],
   `${pw(c,y)} = ${N} and log<sub>${c}</sub> ${N} = ${y} are the same fact: base ${c}, index ${y}, result ${N}.`);},
 LC2(){const t=R(0,2);let b,N,Ntxt,k,st,ex;
  if(t===0){b=pick([2,3,4,5,10]);k=R(2,4);N=Math.pow(b,k);k=Math.round(Math.log(N)/Math.log(b));Ntxt=String(N);
   return drillQ('LC2',`log<sub>${b}</sub> ${N}`,[{q:`${N} = ${b}<sup>?</sup>. What is the index?`,opts:nOpts(k),line:`${N} = ${pw(b,k)}`,hint:`How many ${b}s multiplied together make ${N}?`},{q:`So log<sub>${b}</sub> ${N} = ?`,opts:nOpts(k,[b,N]),line:`log<sub>${b}</sub> ${N} = ${k}`,hint:'The log is the index you just found.'}],`log<sub>${b}</sub> ${N} asks: ${b} to what power makes ${N}? ${pw(b,k)} = ${N}, so it is ${k}.`);}
  if(t===1){b=pick([2,3,5,10]);k=R(1,3);N=Math.pow(b,k);const fr=`<span class="fr"><i>1</i><i>${N}</i></span>`;
   return drillQ('LC2',`log<sub>${b}</sub> ${fr}`,[{q:`${fr} = ${b}<sup>?</sup>. A negative index flips to 1 over… What is the index?`,opts:nOpts(-k,[k]),line:`${fr} = ${pw(b,-k)}`,hint:`${pw(b,-k)} = 1 over ${pw(b,k)}.`},{q:`So log<sub>${b}</sub> ${fr} = ?`,opts:nOpts(-k,[k,N]),line:`log<sub>${b}</sub> ${fr} = ${-k}`,hint:'The log is the index.'}],`${fr} = ${pw(b,-k)}, so log<sub>${b}</sub> ${fr} = ${-k}.`);}
  const c=pick([2,3]),u=pick([2,3]);b=Math.pow(c,u);
   return drillQ('LC2',`log<sub>${b}</sub> ${c}`,[{q:`${b} = ${c}<sup>?</sup>. What is the index?`,opts:nOpts(u),line:`${b} = ${pw(c,u)}`,hint:`How many ${c}s multiplied together make ${b}?`},{q:`So ${c} is a ${u===2?'square':'cube'} root of ${b}: ${c} = ${b}<sup>?</sup>. What is the index?`,opts:chs(H(1/u),[H(u),H(-u),H(1/(u+1))]),line:`log<sub>${b}</sub> ${c} = ${H(1/u)}`,hint:'A root is a fractional index: 1 over the root number.'}],`${b} = ${pw(c,u)}, so ${c} = ${b}<sup>1/${u}</sup> and log<sub>${b}</sub> ${c} = ${H(1/u)}.`);},
 IL1(){const c=pick([2,3,5,10,'a','x']),t=pick(['mul','div','pow']);let m=R(2,6),n=R(2,5);
  if(t==='div'&&n>=m)[m,n]=[n+1,m];
  const E=t==='mul'?`${pw(c,m)} × ${pw(c,n)}`:t==='div'?`${pw(c,m)} ÷ ${pw(c,n)}`:`(${pw(c,m)})<sup>${n}</sup>`,op=t==='mul'?'add':t==='div'?'subtract':'multiply',r=t==='mul'?m+n:t==='div'?m-n:m*n;
  const alts=t==='mul'?[m*n,m-n]:t==='div'?[m+n,m*n]:[m+n,Math.pow(m,n)>200?m+n+1:Math.pow(m,n)];
  return drillQ('IL1',E,[
   {q:'The base stays the same. What do we do to the indices?',opts:chs(`${op} them`,['add them','subtract them','multiply them','divide them'].filter(x=>x!==op+' them')),line:`${op} the indices`,hint:t==='mul'?'Multiplying powers: a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup>.':t==='div'?'Dividing powers: a<sup>m</sup> ÷ a<sup>n</sup> = a<sup>m−n</sup>.':'A power of a power: (a<sup>m</sup>)<sup>n</sup> = a<sup>m×n</sup>.'},
   {q:`${E} = ${bv(c)}<sup>?</sup>. What is the new index?`,opts:nOpts(r,alts),line:`${E} = ${pw(c,r)}`,hint:`${m} ${t==='mul'?'+':t==='div'?'−':'×'} ${n}`}],
   `${E} = ${pw(c,r)}: ${op} the indices, ${m} ${t==='mul'?'+':t==='div'?'−':'×'} ${n} = ${r}.`);},
 IL2(){const c=pick([2,3,5,'a','x']),m=R(2,3),n=R(2,3),p=R(1,4),q=R(1,m*n+p+2),r1=m*n,r2=r1+p,r3=r2-q,E=`(${pw(c,m)})<sup>${n}</sup> × ${pw(c,p)} ÷ ${pw(c,q)}`;
  return drillQ('IL2',E,[
   {q:`Brackets first. (${pw(c,m)})<sup>${n}</sup> = ${bv(c)}<sup>?</sup>`,opts:nOpts(r1,[m+n,Math.pow(m,n)]),line:`(${pw(c,m)})<sup>${n}</sup> = ${pw(c,r1)}`,hint:`A power of a power: multiply ${m} × ${n}.`},
   {q:`Now ${pw(c,r1)} × ${pw(c,p)} = ${bv(c)}<sup>?</sup>`,opts:nOpts(r2,[r1*p,r1-p]),line:`${pw(c,r1)} × ${pw(c,p)} = ${pw(c,r2)}`,hint:'Multiplying powers of the same base: add the indices.'},
   {q:`Last: ${pw(c,r2)} ÷ ${pw(c,q)} = ${bv(c)}<sup>?</sup>`,opts:nOpts(r3,[r2+q,r2*q]),line:`${pw(c,r2)} ÷ ${pw(c,q)} = ${pw(c,r3)}`,hint:'Dividing powers of the same base: subtract the indices.'}],
   `(${m}×${n}) + ${p} − ${q} = ${r3}, so the whole expression is ${pw(c,r3)}.`);},
 IL3(){const c=pick([2,3,5]),u=pick(c===5?[2]:[2,3]),b=exp(c,u),m=R(2,3),n=R(1,4),mul=R(0,1)===1,E=`${pw(b,m)} ${mul?'×':'÷'} ${pw(c,n)}`,r1=u*m,r=mul?r1+n:r1-n;
  return drillQ('IL3',E,[
   {q:`The bases are different. Write ${b} as a power of ${c}: ${b} = ${c}<sup>?</sup>`,opts:nOpts(u),line:`${b} = ${pw(c,u)}`,hint:`How many ${c}s multiplied together make ${b}?`},
   {q:`(${pw(c,u)})<sup>${m}</sup> = ${c}<sup>?</sup>`,opts:nOpts(r1,[u+m,Math.pow(u,m)]),line:`${pw(b,m)} = ${pw(c,r1)}`,hint:`A power of a power: multiply ${u} × ${m}.`},
   {q:`${pw(c,r1)} ${mul?'×':'÷'} ${pw(c,n)} = ${c}<sup>?</sup>`,opts:nOpts(r,[mul?r1-n:r1+n,r1*n]),line:`${E} = ${pw(c,r)}`,hint:mul?'Same base now: add the indices.':'Same base now: subtract the indices.'}],
   `${b} = ${pw(c,u)}, so ${pw(b,m)} = ${pw(c,r1)}, and ${E} = ${pw(c,r)}.`);},
 IL4(){const c=pick([2,3,5,'a','x']),t=R(0,1);
  if(t===0){const nn=pick([2,3]),m=R(1,4),e=nn*m,rt=nn===2?'√':'∛',E=`${rt}(${pw(c,e)})`;
   return drillQ('IL4',E,[
    {q:`A ${nn===2?'square':'cube'} root is the same as an index of…`,opts:chs(H(1/nn),[H(nn),H(-nn),H(1/(nn+1))]),line:`${rt} = index ${H(1/nn)}`,hint:'The root number goes underneath, as 1 over n.'},
    {q:`${E} = (${pw(c,e)})<sup>${H(1/nn)}</sup> = ${bv(c)}<sup>?</sup>. Multiply the indices.`,opts:nOpts(m,[e+nn,e-nn]),line:`${E} = ${pw(c,m)}`,hint:`${e} × ${H(1/nn)} = ${m}`}],
    `${E} = ${pw(c,e)} to the power ${H(1/nn)}, and ${e} × ${H(1/nn)} = ${m}, so it is ${pw(c,m)}.`);}
  const q=pick([2,3]),pn=pick([1,2,3,4].filter(x=>x!==q)),E=pw(c,H(pn/q).replace(/<[^>]*>/g,'')===String(pn/q)?String(pn/q):`<span class="fr"><i>${pn}</i><i>${q}</i></span>`);
  return drillQ('IL4',`${bv(c)}<sup>${pn}/${q}</sup>`,[
   {q:`In ${bv(c)}<sup>${pn}/${q}</sup>, the denominator ${q} means which root?`,opts:chs(q===2?'square root':'cube root',['square root','cube root','fourth root','no root'].filter(x=>x!==(q===2?'square root':'cube root'))),line:`denominator ${q}: take the ${q===2?'square':'cube'} root`,hint:'The denominator is the root number.'},
   {q:`…and the numerator ${pn} means what?`,opts:chs(`raise to the power ${pn}`,[`add ${pn}`,`multiply by ${pn}`,`take the ${pn}th root`]),line:`numerator ${pn}: raise to the power ${pn}`,hint:'The numerator is the power.'}],
   `${bv(c)}<sup>${pn}/${q}</sup> means: take the ${q===2?'square':'cube'} root, then raise to the power ${pn}.`);},

 /* ===== GCSE bank: powers, algebraic indices, index equations, logs, real-life powers ===== */
 P1(){const cube=R(0,3)===0,n=cube?R(2,6):R(2,15),X=cube?n*n*n:n*n;return nq('P1',pw(n,cube?3:2),`Work out ${pw(n,cube?3:2)}.`,X,`${n} ${cube?'× '+n+' × '+n:'× '+n} = ${X}.`);},
 P2(){const n=R(2,6),X=exp(10,n);return nq('P2',pw(10,n),`Work out ${pw(10,n)}.`,X,`${pw(10,n)} is 1 followed by ${n} zeros: ${X}.`);},
 P3(){const t=R(0,5),a=R(2,9),b=R(2,5),c=R(2,4);let L,X,w;
  if(t===0){L=`${a} + ${pw(b,2)}`;X=a+b*b;w=`${b}² = ${b*b} first, then add ${a}`;}
  else if(t===1){L=`${a} × ${pw(b,2)}`;X=a*b*b;w=`powers first: ${b}² = ${b*b}, then × ${a}`;}
  else if(t===2){L=`${pw(a+b,2)}`.replace(/^/,'(')+'';L=`(${a} + ${b})<sup>2</sup>`;X=(a+b)*(a+b);w=`brackets first: ${a} + ${b} = ${a+b}, then square it`;}
  else if(t===3){const A=R(4,9),B=R(2,3);L=`${pw(A,2)} − ${pw(B,3)}`;X=A*A-B*B*B;w=`${A*A} − ${B*B*B}`;}
  else if(t===4){L=`${pw(a,2)} + ${pw(b,2)}`;X=a*a+b*b;w=`${a*a} + ${b*b}`;}
  else{L=`${pw(c,3)} × ${b}`;X=c*c*c*b;w=`${c*c*c} × ${b}`;}
  return nq('P3',L,`Work out ${L}.`,X,`Do the power before the rest (BIDMAS): ${w} = ${X}.`);},
 P4(){const cube=R(0,2)===0,n=cube?R(2,10):R(4,15),X=n,Lh=cube?`<span class="rt"><sup>3</sup>√${n*n*n}</span>`:`√${n*n}`;
  return nq('P4',Lh,`Work out ${Lh}.`,X,`${n}${cube?'× '+n+' × '+n+' = '+n*n*n:' × '+n+' = '+n*n}, so the ${cube?'cube':'square'} root is ${n}.`);},
 P5(){const c=pick([[2,3],[2,5],[3,4],[2,6],[3,5],[4,3],[5,2],[2,7],[3,2],[4,2]]),[a,b]=c,X=Math.pow(a,b)-Math.pow(b,a);
  return nq('P5',`${pw(a,b)} − ${pw(b,a)}`,`Work out ${pw(a,b)} − ${pw(b,a)}.`,X,`${pw(a,b)} = ${Math.pow(a,b)} and ${pw(b,a)} = ${Math.pow(b,a)}. The difference is ${X}.`);},
 P7(){const t=R(0,3),n=R(2,5);let L,X,w;
  if(t===0){const m=pick([3,5]);L=`(−${n})<sup>${m}</sup>`;X=-Math.pow(n,m);w=`an odd number of negatives gives a negative`;}
  else if(t===1){const m=pick([2,4]);L=`(−${n})<sup>${m}</sup>`;X=Math.pow(n,m);w=`an even number of negatives gives a positive`;}
  else if(t===2){L=`−${n}<sup>2</sup>`;X=-n*n;w=`the power only acts on ${n}, then the minus: −(${n*n})`;}
  else{L=`(−${n})<sup>2</sup>`;X=n*n;w=`the bracket squares the minus too`;}
  return nq('P7',L,`Work out ${L}.`,X,`${w}: ${X}.`);},
 P9(){const a=R(1,4),b=R(1,3),c=R(0,1),N=exp(2,a)*exp(3,b)*(c?5:1),which=R(0,1),ans=which?b:a;
  const L=`${N} = ${which?pw(2,a):pw(2,'?')} × ${which?pw(3,'?'):pw(3,b)}${c?' × 5':''}`;
  return nq('P9',`${N}`,`${L}. Find the missing index.`,ans,`${N} = ${pw(2,a)} × ${pw(3,b)}${c?' × 5':''}, so the missing index is ${ans}.`,{R:T=>`${which?pw(2,a):pw(2,T)} × ${which?pw(3,T):pw(3,b)}${c?' × 5':''}`});},
 Z4(){const t=R(0,4),a=R(2,9),b=R(2,9),c=R(2,6);let L,X,w;
  if(t===0){L=`${pw(a,0)} + ${pw(b,0)}`;X=2;w='anything to the power 0 is 1';}
  else if(t===1){L=`${c} × ${pw(a,0)}`;X=c;w=`${a}⁰ = 1`;}
  else if(t===2){L=`${pw(a,0)} + ${pw(c,2)}`;X=1+c*c;w=`1 + ${c*c}`;}
  else if(t===3){L=`${c}<var>x</var><sup>0</sup>`;X=c;w='x⁰ = 1, so only the coefficient is left';}
  else{L=`(${c}<var>a</var>)<sup>0</sup> + ${pw(b,0)}`;X=2;w='each bracket or power with index 0 is 1';}
  return nq('Z4',L,`Work out ${L}.`,X,`${w}: ${X}.`);},
 N6(){const c=pick([[1,2],[2,3],[3,4],[2,5],[1,3],[3,5],[1,4]]),[a,b]=c,n=pick([2,2,3]),X=Math.pow(b,n)/Math.pow(a,n),F=`<span class="fr"><i>${a}</i><i>${b}</i></span>`;
  return nq('N6',`(${F})<sup>−${n}</sup>`,`Work out (${F})<sup>−${n}</sup>. Give a number or a fraction.`,X,`Flip the fraction, then use the positive index: (${b}/${a})<sup>${n}</sup> = ${H(X)}.`);},
 N9(){const n=R(1,5),dec=n===1?'0.1':'0.'+'0'.repeat(n-1)+'1';return nq('N9',dec,`${dec} = ${pw(10,'?')}. Find the index.`,-n,`${dec} = 1/${exp(10,n)} = ${pw(10,'−'+n)}.`,{R:T=>pw(10,T)});},
 F7(){const c=pick([['√<var>x</var>',0.5,'The square root is the power 1/2.'],['<span class="rt"><sup>3</sup>√<var>x</var></span>',1/3,'The cube root is the power 1/3.'],['<span class="fr"><i>1</i><i>√<var>x</var></i></span>',-0.5,'1 over the square root: power −1/2.'],['<var>x</var>√<var>x</var>',1.5,'x × x^(1/2): add the indices, 1 + 1/2 = 3/2.'],['<span class="fr"><i>1</i><i><span class="rt"><sup>3</sup>√<var>x</var></span></i></span>',-1/3,'1 over the cube root: power −1/3.']]),[Lh,X,w]=c;
  return wq1('F7',Lh,'x',X,`${w} So the index is ${H(X)}.`);},
 F9(){const c=pick([[4,9,2,1],[9,16,2,1],[25,36,2,1],[1,8,3,1],[27,8,3,1],[8,27,3,1],[16,81,4,1],[4,9,2,-1],[9,25,2,-1],[1,4,2,-1],[8,27,3,-1],[27,64,3,-1]]),[a,b,q,sg]=c,r=(x,y)=>Math.round(Math.pow(x,1/y)),X=sg>0?r(a,q)/r(b,q):r(b,q)/r(a,q),F=`<span class="fr"><i>${a}</i><i>${b}</i></span>`;
  return nq('F9',`(${F})<sup>${sg<0?'−':''}1/${q}</sup>`,`Work out (${F})<sup>${sg<0?'−':''}1/${q}</sup>. Give a fraction.`,X,`${q===2?'Square':'Cube'} root of the top and bottom${sg<0?', then flip':''}: ${H(X)}.`);},
 F10(){const q=pick([2,3]),pp=R(1,3),t=R(1,3),n=q*t,X=pp*t;return wq1('F10',`(${pw('x',frH(pp+'/'+q))})<sup>${n}</sup>`,'x',X,`Multiply the indices: ${pp}/${q} × ${n} = ${X}.`);},
 F11(){const q=pick([2,3,4]),a=R(1,5),b=R(1,5),X=(a+b)/q;return wq1('F11',`${pw('x',frH(a+'/'+q))} × ${pw('x',frH(b+'/'+q))}`,'x',X,`Add the indices: ${a}/${q} + ${b}/${q} = ${H(X)}.`);},
 F12(){const q=pick([2,3]),k=R(2,6),m=q*k,Lh=q===2?`√(${pw('a',m)})`:`<span class="rt"><sup>3</sup>√</span>(${pw('a',m)})`;
  return wq1('F12',Lh,'a',k,`The ${q===2?'square':'cube'} root halves/thirds the index: ${m} ÷ ${q} = ${k}.`);},
 A1(){const c1=R(2,6),c2=R(2,6),m=R(2,6),n=R(2,6),v=pick(['x','y','a','t']);
  return wq('A1',`${c1}${pw(v,m)} × ${c2}${pw(v,n)}`,[{lab:'number',ans:c1*c2},{lab:'power',ans:m+n}],v,`Multiply the numbers: ${c1} × ${c2} = ${c1*c2}. Add the powers: ${m} + ${n} = ${m+n}. So the answer is ${c1*c2}${pw(v,m+n)}.`);},
 A2(){return QT.A1();},
 A3(){const c2=R(2,5),r=R(2,5),n=R(2,5),m=n+R(1,5),v=pick(['x','y','a','t']);
  return wq('A3',`${c2*r}${pw(v,m)} ÷ ${c2}${pw(v,n)}`,[{lab:'number',ans:r},{lab:'power',ans:m-n}],v,`Divide the numbers: ${c2*r} ÷ ${c2} = ${r}. Subtract the powers: ${m} − ${n} = ${m-n}. So the answer is ${r}${pw(v,m-n)}.`);},
 A4(){return QT.A3();},
 A5(){const c=R(2,4),m=R(2,5),n=R(2,3),v=pick(['x','y','a','t']);
  return wq('A5',`(${c}${pw(v,m)})<sup>${n}</sup>`,[{lab:'number',ans:Math.pow(c,n)},{lab:'power',ans:m*n}],v,`The power ${n} applies to both parts. Number: ${c}<sup>${n}</sup> = ${Math.pow(c,n)}. Power: ${m} × ${n} = ${m*n}. So the answer is ${Math.pow(c,n)}${pw(v,m*n)}.`);},
 A6(){return QT.A5();},
 A7(){const a=R(2,4),b=R(2,4),c=R(1,6),v=pick(['x','y','a','t']);return wq1('A7',`(${pw(v,a)})<sup>${b}</sup> × ${pe(v,c)}`,v,a*b+c,`Brackets first: ${a} × ${b} = ${a*b}. Then add ${c}: ${a*b+c}.`);},
 A8(){const b=R(2,5),a=b+R(1,5),c=R(1,5),v=pick(['x','y','a','t']);return wq1('A8',`${pw(v,a)} ÷ ${pw(v,b)} × ${pw(v,c)}`,v,a-b+c,`${a} − ${b} + ${c} = ${a-b+c}.`);},
 A9(){const t=R(0,2),v=pick(['x','y','a','t']);let L,X,w;
  if(t===0){const a=R(2,6),b=R(1,a-1);L=`${pw(v,a)} × ${pw(v,'−'+b)}`;X=a-b;w=`${a} + (−${b}) = ${X}`;}
  else if(t===1){const a=R(1,4),b=a+R(1,4);L=`${pw(v,a)} ÷ ${pw(v,b)}`;X=a-b;w=`${a} − ${b} = ${X}`;}
  else{const a=R(2,5),b=R(2,5);L=`${pw(v,'−'+a)} × ${pw(v,'−'+b)}`;X=-(a+b);w=`−${a} + (−${b}) = ${X}`;}
  return wq1('A9',L,v,X,`Use the index laws: ${w}.`);},
 A12(){const c=R(2,3),p=R(2,5),n=R(2,3),v=pick(['x','y','a','t']);return nq('A12',`(${c}${pw(v,'?')})<sup>${n}</sup>`,`(${c}${pw(v,'?')})<sup>${n}</sup> = ${Math.pow(c,n)}${pw(v,p*n)}. Find the missing index.`,p,`The index inside the bracket times ${n} is ${p*n}, so ${p*n} ÷ ${n} = ${p}.`,{L:T=>`(${c}${pw(v,T)})<sup>${n}</sup>`,R:()=>`${Math.pow(c,n)}${pw(v,p*n)}`});},
 E2(){const c=pick([2,3,5]),x=R(2,4),k=R(1,3),N=exp(c,x+k);return nq('E2',`${pw(c,`<var>x</var> + ${k}`)} = ${N}`,`${pw(c,`<var>x</var> + ${k}`)} = ${N}. Find x.`,x,`${N} = ${pw(c,x+k)}, so x + ${k} = ${x+k} and x = ${x}.`);},
 E3(){const c=pick([2,3,5]),a=pick([2,3]),x=R(1,3),N=exp(c,a*x);return nq('E3',`${pw(c,a+'<var>x</var>')} = ${N}`,`${pw(c,a+'<var>x</var>')} = ${N}. Find x.`,x,`${N} = ${pw(c,a*x)}, so ${a}x = ${a*x} and x = ${x}.`);},
 E4(){const c=pick([2,3,5]),x=R(3,6),k=R(1,3),N=exp(c,x-k);return nq('E4',`${pw(c,`<var>x</var> − ${k}`)} = ${N}`,`${pw(c,`<var>x</var> − ${k}`)} = ${N}. Find x.`,x,`${N} = ${pw(c,x-k)}, so x − ${k} = ${x-k} and x = ${x}.`);},
 E5(){const c=pick([[2,3,2],[2,3,3],[2,3,4],[2,3,5],[3,2,3],[3,2,2],[3,3,2],[3,3,4]]),[bb,u,v]=[c[0],c[1],c[2]];if(u===v)return QT.E5();const b=exp(bb,u),N=exp(bb,v),X=v/u;
  return nq('E5',`${pw(b,'<var>x</var>')} = ${N}`,`${pw(b,'<var>x</var>')} = ${N}. Find x (a fraction is fine).`,X,`${b} = ${pw(bb,u)} and ${N} = ${pw(bb,v)}, so ${u}x = ${v} and x = ${H(X)}.`);},
 E6(){const bb=pick([2,3]),c=pick([[2,3],[3,2],[3,4],[2,5],[2,1],[3,1]]),[u,v]=c,b=exp(bb,u),N=exp(bb,v),X=-v/u;
  return nq('E6',`${pw(b,'<var>x</var>')} = 1/${N}`,`${pw(b,'<var>x</var>')} = <span class="fr"><i>1</i><i>${N}</i></span>. Find x.`,X,`${b} = ${pw(bb,u)} and 1/${N} = ${pw(bb,'−'+v)}, so ${u}x = −${v} and x = ${H(X)}.`);},
 E7(){const c=pick([2,3,5]),a=pick([2,3]),k=pick([-1,1,2,-2]),x=R(1,3),n=a*x+k;if(n<1)return QT.E7();const N=exp(c,n),ix=`${a}<var>x</var> ${k<0?'−':'+'} ${Math.abs(k)}`;
  return nq('E7',`${pw(c,ix)} = ${N}`,`${pw(c,ix)} = ${N}. Find x.`,x,`${N} = ${pw(c,n)}, so ${a}x ${k<0?'−':'+'} ${Math.abs(k)} = ${n}. ${a}x = ${a*x}, x = ${x}.`);},
 E10(){const c=pick([2,3,5,10]),n=R(1,4),N=exp(c,n);return nq('E10',`${pw(c,'<var>x</var>')} = 1/${N}`,`${pw(c,'<var>x</var>')} = <span class="fr"><i>1</i><i>${N}</i></span>. Find x.`,-n,`1/${N} = ${pw(c,'−'+n)}, so x = −${n}.`);},
 LG4(){const t=R(0,3);let b,n,X;if(t===0){b=pick([2,3,5,10]);n=R(2,4);X=exp(b,n);}else if(t===1){b=pick([2,3,5]);n=-R(1,3);X=exp(b,n);}else if(t===2){b=pick([4,9,16,25]);n=0.5;X=Math.sqrt(b);}else{b=pick([8,27]);n=1/3;X=Math.round(Math.cbrt(b));}
  return nq('LG4',`${lg(b,'<var>x</var>')} = ${H(n)}`,`${lg(b,'<var>x</var>')} = ${H(n)}. Find x.`,X,`Turn it into a power: x = ${pw(b,H(n))} = ${H(X)}.`);},
 LG6(){const c=pick([[8,2,1/3],[9,3,1/2],[25,5,1/2],[27,3,1/3],[16,2,1/4],[4,2,1/2],[64,2,1/6],[8,4,2/3],[4,8,3/2],[9,27,3/2],[16,8,3/4],[32,2,1/5]]),[b,N,X]=c;
  return nq('LG6',lg(b,N),`Work out ${lg(b,N)}. Give a fraction.`,X,`${b} to the power ${H(X)} is ${N}, so ${lg(b,N)} = ${H(X)}.`);},
 LG7(){const b=pick([2,3,5]),A=pick([2,3,4,5,6,7].filter(a=>a!==b)),n=R(1,3),T=exp(b,n),F=`<span class="fr"><i>${T}</i><i>${A}</i></span>`;
  return nq('LG7',`${lg(b,A)} + ${lg(b,F)}`,`Work out ${lg(b,A)} + ${lg(b,F)}.`,n,`Adding logs multiplies: ${A} × ${T}/${A} = ${T}. ${lg(b,T)} = ${n}.`);},
 LG8(){const n=R(1,3),T=exp(10,n),d=[];for(let k=2;k<T;k++)if(T%k===0)d.push(k);const A=pick(d),C=T/A;
  return nq('LG8',`${lg(10,A)} + ${lg(10,C)}`,`Work out ${lg(10,A)} + ${lg(10,C)}.`,n,`${A} × ${C} = ${T}, and ${lg(10,T)} = ${n}.`);},
 LG9(){const n=R(1,3),C=pick([2,4,5,25,8]),A=C*exp(10,n);return nq('LG9',`${lg(10,A)} − ${lg(10,C)}`,`Work out ${lg(10,A)} − ${lg(10,C)}.`,n,`Subtracting logs divides: ${A} ÷ ${C} = ${exp(10,n)}. ${lg(10,exp(10,n))} = ${n}.`);},
 LG10(){const c=pick([[2,6,2,9,2],[3,6,2,4,2],[2,10,2,25,2],[5,10,2,4,2],[2,12,2,9,4],[3,12,2,16,2],[10,20,2,4,2],[10,50,2,25,2]]),[b,a,n,d,m]=c;
  return nq('LG10',`${n} ${lg(b,a)} − ${lg(b,d)}`,`Work out ${n} ${lg(b,a)} − ${lg(b,d)}.`,m,`${n} ${lg(b,a)} = ${lg(b,exp(a,n))}. Then subtract: ${exp(a,n)} ÷ ${d} = ${exp(b,m)}. ${lg(b,exp(b,m))} = ${m}.`);},
 LG14(){const b=pick([2,3,5,10]),c=pick([2,3,4,5]),x=R(2,6),d=x*c;return nq('LG14',`${lg(b,'<var>x</var>')} + ${lg(b,c)} = ${lg(b,d)}`,`${lg(b,'<var>x</var>')} + ${lg(b,c)} = ${lg(b,d)}. Find x.`,x,`Adding logs multiplies: x × ${c} = ${d}, so x = ${x}.`);},
 LG15(){const b=pick([2,3,5]),n=R(1,3),m=R(1,6),X=exp(b,n)+m;return nq('LG15',`${lg(b,`(<var>x</var> − ${m})`)} = ${n}`,`${lg(b,`(<var>x</var> − ${m})`)} = ${n}. Find x.`,X,`x − ${m} = ${pw(b,n)} = ${exp(b,n)}, so x = ${X}.`);},
 LG16(){const c=pick([[2,2,1,1],[3,3,2,1],[2,4,2,3],[2,8,4,5],[3,9,6,3],[5,5,4,1]]),[b,x,d,n]=c;
  return nq('LG16',`${lg(b,'<var>x</var>')} + ${lg(b,`(<var>x</var> − ${d})`)} = ${n}`,`${lg(b,'<var>x</var>')} + ${lg(b,`(<var>x</var> − ${d})`)} = ${n}. Find x (x must be bigger than ${d}).`,x,`Add logs: x(x − ${d}) = ${pw(b,n)} = ${exp(b,n)}. That gives x = ${x} (the other solution is not allowed, as it makes a log of a negative number).`);},
 LG17(){const c=pick([[2,2,3],[2,3,2],[3,2,3],[3,3,2],[2,4,3],[2,4,1],[5,2,3],[2,3,4]]),[bb,u,v]=c;if(u===v||v%u===0&&u===1)return QT.LG17();const b=exp(bb,u),N=exp(bb,v),X=v/u;
  return nq('LG17',lg(b,N),`Work out ${lg(b,N)}. Give a fraction. (Hint: write both numbers as powers of ${bb}.)`,X,`${b} = ${pw(bb,u)} and ${N} = ${pw(bb,v)}, so ${lg(b,N)} = ${v}/${u} = ${H(X)}.`);},
 M1(){const c=pick([[2000,10,2],[500,10,3],[1000,5,2],[400,5,2],[800,10,2],[100,20,3],[250,20,2]]),[P,r,n]=c,X=Math.round(P*Math.pow(1+r/100,n)*100)/100;
  return nq('M1',`${P} × ${(1+r/100).toFixed(2).replace(/0$/,'')}<sup>${n}</sup>`,`£${P} is invested at ${r}% compound interest for ${n} years. How much is it worth? (£${P} × ${(1+r/100).toFixed(2).replace(/0$/,'')}<sup>${n}</sup>)`,X,`${(1+r/100).toFixed(2).replace(/0$/,'')}<sup>${n}</sup> = ${Math.pow(1+r/100,n).toFixed(4).replace(/0+$/,'')}, so £${P} × that = £${X}.`);},
 M2(){const s=R(2,9),n=R(3,6);return nq('M2',`${s} × ${pw(2,n)}`,`A colony starts with ${s} cells and doubles every hour. How many cells after ${n} hours?`,s*exp(2,n),`${s} × ${pw(2,n)} = ${s} × ${exp(2,n)} = ${s*exp(2,n)}.`);},
 M3(){const s=R(2,5),n=R(2,4);return nq('M3',`${s} × ${pw(3,n)}`,`A rumour starts with ${s} people and the number triples every day. How many know it after ${n} days?`,s*exp(3,n),`${s} × ${pw(3,n)} = ${s} × ${exp(3,n)} = ${s*exp(3,n)}.`);},
 M4(){const k=pick([5,10,15,20,25]),n=R(2,4),A=k*exp(2,n);return nq('M4',`${A} ÷ ${pw(2,n)}`,`${A} g of a substance halves every day. How many grams are left after ${n} days?`,k,`It is halved ${n} times: ${A} ÷ ${pw(2,n)} = ${A} ÷ ${exp(2,n)} = ${k}.`);},
 M5(){const neg=R(0,2)===0,a=pick([1.5,2,2.5,3,3.2,4,4.5,5,6.4,7]),m=neg?R(2,4):R(2,5),X=neg?a/exp(10,m):a*exp(10,m);
  return nq('M5',`${a} × ${pw(10,neg?'−'+m:m)}`,`Write ${a} × ${pw(10,neg?'−'+m:m)} as an ordinary number.`,Math.round(X*1e9)/1e9,`Move the decimal point ${m} places ${neg?'left':'right'}: ${Math.round(X*1e9)/1e9}.`);},
 M7(){const a=pick([1.2,2,3.5,4.5,5,6.4,7.8,9]),m=R(2,6),N=Math.round(a*exp(10,m));return nq('M7',`${N}`,`${N} = ${a} × ${pw(10,'?')}. Find the index.`,m,`Move the decimal point ${m} places to get ${a}, so the index is ${m}.`,{R:T=>`${a} × ${pw(10,T)}`});},
 M8(){const a=pick([1.2,2,3.5,4.5,5,6.4,7.8,9]),m=R(2,5),X=Math.round(a/exp(10,m)*1e9)/1e9;return nq('M8',`${X}`,`${X} = ${a} × ${pw(10,'?')}. Find the index.`,-m,`Move the decimal point ${m} places to the right to get ${a}, so the index is −${m}.`,{R:T=>`${a} × ${pw(10,T)}`});},
 M6(){const a=pick([1,2,3]),b=pick([2,3]),m=R(2,6),n=R(2,5);return nq('M6',`(${a} × ${pw(10,m)}) × (${b} × ${pw(10,n)})`,`(${a} × ${pw(10,m)}) × (${b} × ${pw(10,n)}) = ${a*b} × ${pw(10,'?')}. Find the index.`,m+n,`Multiply the numbers (${a} × ${b} = ${a*b}) and add the indices: ${m} + ${n} = ${m+n}.`,{R:T=>`${a*b} × ${pw(10,T)}`});},
 S5(){return solveK('S5',false);},
 S6(){return solveK('S6',true);},
 G8(){const b=pick([2,3,5]),k=R(1,3),n=R(2,4),a=exp(b,k);return Q({k:'G8',proc:[['Same base',mstep(`${a} = ${pw(b,k)}`,`write ${a} as a power of ${b}`)],['Visualise',mstep(dsH({op:'pow',b,m:k,n}),'a power of a power → groups of groups: multiply')],['Convert',mstep(`${lg(b,a+'<sup>'+n+'</sup>')} <b>⇄</b> ${pw(b,k*n)}`,'log form ⇄ index form')]],q:`Work out ${lg(b,a+'<sup>'+n+'</sup>')}.`,ans:k*n,forms:[
   {conv:'L',L:()=>lg(b,a+'<sup>'+n+'</sup>'),R:T=>T,tl:v=>k*n-v,btn:'Show in index form'},
   {dis:{side:'R',op:'pow',b,m:k,n},L:T=>pw(b,T),R:()=>`${a}<sup>${n}</sup>`,tl:v=>(v-k*n)*log2(b),btn:'Show in log form'}],ex:`${n} × log<sub>${b}</sub> ${a} = ${n} × ${k} = ${k*n}.`});}
};
/* an index-law question: balance of the numbers form, log version one tap away */
/* skill drills: no equation, no keypad. The player makes each small decision by tapping a choice; the working builds up line by line */
const nOpts=(v,alts=[])=>{const c=[v];[...alts,v+1,v-1,v+2,v-2,2*v].forEach(x=>{if(Number.isFinite(x)&&!c.some(y=>Math.abs(y-x)<1e-9))c.push(x);});return shuffle(c.slice(0,4)).map(x=>({t:H(x),ok:Math.abs(x-v)<1e-9}));};
const chs=(ok,wrongs)=>{const w=[];wrongs.forEach(t=>{if(t!==ok&&!w.includes(t))w.push(t);});return shuffle([{t:ok,ok:true},...w.slice(0,3).map(t=>({t,ok:false}))]);};
function drillQ(k,title,stages,ex){
  const q={k,q:plain(title),ex,ans:1,start:1,nopad:true,hist:[],form:0,shist:[],ms:0,solve:false,i:0,slips:0,lines:[],hint:''};
  q.visf=(buf,answered)=>{const ls=q.lines.map(l=>`<div class="wk-l">✓ ${l}</div>`).join(''),s=stages[q.i];
    return `<div class="px wk"><div class="wk-top">${title}</div><div class="wk-ls">${ls}</div>${answered||!s?'':`<div class="wk-q">${s.q}</div><div class="wk-opts">${s.opts.map((o,j)=>`<button class="wk-o" data-j="${j}">${o.t}</button>`).join('')}</div>${q.hint?`<div class="wk-h">💡 ${q.hint}</div>`:''}`}</div>`;};
  q.after=(root,api)=>{root.querySelectorAll('.wk-o').forEach(b=>b.onclick=()=>{const s=stages[q.i],o=s.opts[+b.dataset.j];
    if(o.ok){q.lines.push(s.line);q.hint='';q.i++;if(q.i>=stages.length){api.set(q.slips?'0':'1');api.submit();}else api.set(api.buf());}
    else{q.slips++;q.hint=s.hint||'Not that one. Think again.';api.set(api.buf());}});};
  q.qf=()=>'';q.stages=stages;return q;}
/* guided practice: the player operates on the equation (tap it, choose an operation, type what it asks) until the goal is reached; the checklist shows what is left */
function guideQ(k,st,goal,goalTxt,steps,ex){let q;
  const qf=()=>{const cur=steps.findIndex(x=>!x.ok(q.sv));return `<div class="gd"><div class="gdh">🎯 ${goalTxt}</div>${steps.map((x,i)=>{const d=x.ok(q.sv);return `<div class="gds ${d?'ok':i===cur?'now':''}">${d?'✓':'👆'} ${x.t}</div>`;}).join('')}</div>`;};
  q=Q({k,solve:st,goal,ans:1,q:goalTxt,qf,ex});return q;}
function linG(k,a,kk,x){const r=a*x+kk,steps=[];
  if(kk)steps.push({t:`Undo the ${kk>0?'+ '+kk:'− '+(-kk)} on the left: tap the equation and ${kk>0?'subtract it from':'add it to'} both sides.`,ok:s=>Math.abs(s.k)<1e-9});
  if(a!==1)steps.push({t:a>1?`x is multiplied by ${a}: divide both sides by ${a}.`:`x is divided by ${Math.round(1/a)}: multiply both sides by ${Math.round(1/a)}.`,ok:s=>Math.abs(s.a-1)<1e-9});
  return guideQ(k,{form:'lin',a,k:kk,r},s=>Math.abs(s.a-1)<1e-9&&Math.abs(s.k)<1e-9,'Get x on its own',steps,`Do the same to both sides until only x is left: x = ${H(x)}.`);}
/* offset equations: b^(ax+k) = N, or the log form; the student uses the + − × ÷ pad and then types x */
function solveK(key,asLog){let c,u,a,x,kk,idx,v,g=0;
  do{c=pick([2,3,5]);u=pick([1,2,3]);a=pick([1,2,3,0.5]);x=a===0.5?2*R(-1,3):R(-2,5);kk=pick([1,2,3,4,-1,-2,-3,-4]);idx=a*x+kk;v=u*idx;g++;}
  while((!x||!v||Math.abs(v)>(c===2?6:c===3?4:3)||(u===1&&c===5&&Math.abs(v)>2))&&g<2000);
  const b=exp(c,u),N=exp(c,v),st={form:asLog?'log':'pow',a,k:kk,b,N},e=sEq(st);
  return Q({k:key,solve:st,ans:x,q:`Solve for x: ${e.L} = ${e.R}. Tap the equation to operate until you reach x = …`,
   ex:`${b} = ${pw(c,u)} and ${N} = ${pw(c,v)}, so ${cX(a)}${kT(kk)} = ${H(idx)}. Take away ${kk}, then divide: x = ${H(x)}.`});}
function solveQ(k,c,u,v,a,form,ex){const b=exp(c,u),N=exp(c,v),e=sEq({form,a,b,N,nb:null});
  return Q({k,solve:{form,a,b,N},ans:v/(u*a),q:form==='pow'?`Solve for x: ${e.L} = ${e.R}. Tap the equation to operate until you reach x = …`:`Solve for x: ${e.L} = ${e.R}. Tap the equation to operate until you reach x = …`,ex});
}
function lawQ(k,b,L,s,logL,logW,ex,dis){
  const forms=[{dis,L:()=>L,R:T=>pw(b,T),tl:v=>s-v,btn:logL?'Show the log version of this law':''}];
  if(logL)forms.push({L:()=>`${logL}`,R:T=>T,tl:v=>s-v,btn:'Show the index version'});
  const proc=dis?[['Same base',mstep(L,`every power has the base ${bv(b)} ✓`)],['Visualise',mstep(dsH(dis),NOTE[dis.op])],['Convert',mstep(logL?`${L} <b>⇄</b> ${logL}`:`${pw(b,s)} <b>⇄</b> ${lg(b,pw(b,s))} = ${s}`,'index form ⇄ log form')]]:null;
  return Q({k,q:`${L} = ${pw(b,'?')}. Find the missing index.`,ans:s,forms,ex,proc});
}
/* a log-law question: log version, with an index version (raise the base to both sides) one tap away */
function logLaw(k,b,Lh,X,indexH,ex,dis){
  const proc=dis?[['Same base',mstep(Lh,`write every number as a power of ${b}: count the ${b}s`)],['Visualise',mstep(dsH(dis),NOTE[dis.op])],['Convert',mstep(`${Lh} <b>⇄</b> ${indexH}`,'log form ⇄ index form')]]:null;
  return Q({k,proc,q:`${Lh} = ${lg(b,'?')}. What goes in the box?`,ans:X,forms:[
   {conv:'L',L:()=>Lh,R:T=>lg(b,T),tl:v=>v>0?log2(X/v):8,btn:'Show in index form'},
   {dis,L:()=>indexH,R:T=>T,tl:v=>v>0?log2(X/v):8,btn:'Show in log form'}],ex});
}

/* ---- levels: name, question types, and difficulty / tags per question type ---- */

/* ---- Log Lab extra questions: one generator per base and skill (keys LB*), added as extra levels ---- */
const LBK=[],LBD={};
(()=>{const BS=[2,3,4,5,6,7,8,9,10,12],reg=(key,d,tags,fn)=>{QT[key]=fn;LBK.push(key);LBD[key]=[d,tags];};
 const dif=(b,base)=>base+(b>=10?1:b>=6?1:0),mx=b=>b===2?7:b===3||b===4?5:b===10?5:4;
 BS.forEach(b=>reg('LBV'+b,dif(b,2),['lg-value'],()=>{const n=R(1,mx(b)),N=exp(b,n);return nq('LBV'+b,lg(b,N),`Work out ${lg(b,N)}.`,n,`${pw(b,n)} = ${N}, so ${lg(b,N)} = ${n}.`);}));
 [2,3,4,5,6,8,9,10].forEach(b=>reg('LBN'+b,dif(b,4),['lg-neg'],()=>{const n=R(1,b>=8?2:3),N=`<span class="fr"><i>1</i><i>${exp(b,n)}</i></span>`;return nq('LBN'+b,lg(b,N),`Work out ${lg(b,N)}.`,-n,`1/${exp(b,n)} = ${pw(b,'−'+n)}, so ${lg(b,N)} = −${n}.`);}));
 BS.forEach(b=>reg('LBX'+b,dif(b,3),['lg-convert'],()=>{const n=R(2,b>=8?3:4);const X=exp(b,n);return nq('LBX'+b,`${lg(b,'<var>x</var>')} = ${n}`,`${lg(b,'<var>x</var>')} = ${n}. Find x.`,X,`Turn it into a power: x = ${pw(b,n)} = ${X}.`);}));
 [[2,2],[3,2],[2,3],[3,3],[4,2],[2,4]].forEach(([n,lo],i)=>reg('LBB'+i,3+(n>2?1:0),['lg-base'],()=>{const b=R(2,n===2?10:n===3?5:3),N=exp(b,n);return nq('LBB'+i,`${lg('<var>x</var>',N)} = ${n}`,`${lg('<var>x</var>',N)} = ${n}. Find the base x.`,b,`${n} times: x<sup>${n}</sup> = ${N}, so x = ${b}.`);}));
 const split=(b,n)=>{const T=exp(b,n),d=[];for(let k=2;k<T;k++)if(T%k===0)d.push(k);const A=pick(d);return[A,T/A,T];};
 [2,3,4,5,6,7,8,10].forEach(b=>{
  reg('LBA'+b,dif(b,4),['lg-add'],()=>{const n=R(2,b>=7?2:3),[A,C,T]=split(b,n);return nq('LBA'+b,`${lg(b,A)} + ${lg(b,C)}`,`Work out ${lg(b,A)} + ${lg(b,C)}.`,n,`Adding logs multiplies: ${A} × ${C} = ${T}. ${lg(b,T)} = ${n}.`);});
  reg('LBS'+b,dif(b,4),['lg-sub'],()=>{const n=R(1,2),C=pick([2,3,4,5].filter(c=>c!==b)),A=C*exp(b,n);return nq('LBS'+b,`${lg(b,A)} − ${lg(b,C)}`,`Work out ${lg(b,A)} − ${lg(b,C)}.`,n,`Subtracting logs divides: ${A} ÷ ${C} = ${exp(b,n)}. ${lg(b,exp(b,n))} = ${n}.`);});
  reg('LBP'+b,dif(b,5),['lg-pow'],()=>{const m=R(1,2),k=R(2,4),a=exp(b,m);return nq('LBP'+b,`${k} ${lg(b,a)}`,`Work out ${k} ${lg(b,a)}.`,k*m,`${lg(b,a)} = ${m}, so ${k} × ${m} = ${k*m}.`);});
  reg('LBE'+b,dif(b,5),['lg-convert','lg-add'],()=>{const c=pick([2,3,4,5]),x=R(2,6),d=x*c;return nq('LBE'+b,`${lg(b,'<var>x</var>')} + ${lg(b,c)} = ${lg(b,d)}`,`${lg(b,'<var>x</var>')} + ${lg(b,c)} = ${lg(b,d)}. Find x.`,x,`Adding logs multiplies: x × ${c} = ${d}, so x = ${x}.`);});
  reg('LBQ'+b,dif(b,5),['lg-convert'],()=>{const n=R(1,b>=8?1:3),m=R(1,Math.min(9,exp(b,n)-1)),X=exp(b,n)+m;return nq('LBQ'+b,`${lg(b,`(<var>x</var> + ${m})`)} = ${n}`,`${lg(b,`(<var>x</var> + ${m})`)} = ${n}. Find x.`,exp(b,n)-m,`x + ${m} = ${pw(b,n)} = ${exp(b,n)}, so x = ${exp(b,n)-m}.`);});
 });
 [[4,2,1/2],[9,3,1/2],[8,2,1/3],[27,3,1/3],[16,2,1/4],[25,5,1/2],[8,4,2/3],[9,27,3/2],[16,8,3/4],[32,2,1/5]].forEach(([b,N,X],i)=>reg('LBF'+i,6,['lg-frac'],()=>nq('LBF'+i,lg(b,N),`Work out ${lg(b,N)}. Give a fraction.`,X,`${b} to the power ${H(X)} is ${N}, so ${lg(b,N)} = ${H(X)}.`)));
})();
const D={P1:[1,['ix-square']],P2:[1,['ix-ten']],P3:[2,['ix-bidmas']],P4:[2,['ix-root']],P5:[3,['ix-eval']],P7:[3,['ix-negbase']],P9:[4,['ix-prime']],Z4:[2,['ix-zero']],N6:[4,['ix-neg-frac-base']],N9:[3,['ix-neg']],F7:[4,['ix-frac']],F9:[5,['ix-frac-pq']],F10:[5,['ix-frac-pq']],F11:[5,['ix-frac-pq']],F12:[4,['ix-frac']],A1:[2,['ix-coef']],A2:[2,['ix-coef']],A3:[3,['ix-coef']],A4:[3,['ix-coef']],A5:[4,['ix-coef']],A6:[4,['ix-coef']],A7:[4,['ix-law-pow']],A8:[4,['ix-law-div']],A9:[5,['ix-neg']],A12:[5,['ix-missing']],E2:[4,['ix-eqn']],E3:[4,['ix-eqn']],E4:[4,['ix-eqn']],E5:[6,['ix-eqn']],E6:[7,['ix-eqn']],E7:[6,['ix-eqn']],E10:[4,['ix-eqn']],LG4:[4,['lg-value']],LG6:[6,['lg-frac']],LG7:[5,['lg-add']],LG8:[4,['lg-add']],LG9:[5,['lg-sub']],LG10:[7,['lg-mix']],LG14:[6,['lg-add']],LG15:[6,['lg-value']],LG16:[8,['lg-mix']],LG17:[7,['lg-base']],M1:[5,['ix-apply']],M2:[3,['ix-apply']],M3:[3,['ix-apply']],M4:[4,['ix-apply']],M5:[3,['ix-std']],M6:[5,['ix-std']],M7:[4,['ix-std']],M8:[5,['ix-std']],B8:[3,['ix-law-pow']],B9:[5,['ix-frac']],B10:[6,['ix-frac','ix-frac-pq']],B1:[1,['ix-repeat']],B2:[2,['ix-law-div']],B3:[2,['ix-law-mul']],B4:[3,['ix-zero']],B5:[3,['ix-neg']],B6:[4,['ix-law-mul','ix-law-div','ix-neg']],B7:[4,['ix-law-div','ix-neg']],R1:[1,['ix-repeat']],R2:[1,['ix-eval']],R3:[2,['ix-find-index','lg-convert']],R4:[3,['ix-find-base']],
 Z1:[2,['ix-zero']],Z2:[2,['ix-zero']],Z3:[3,['ix-zero','ix-eval']],
 N1:[3,['ix-neg']],N2:[3,['ix-neg']],N3:[3,['ix-neg']],N4:[4,['ix-neg','ix-find-index']],N5:[5,['ix-neg','ix-neg-frac-base']],
 F1:[4,['ix-frac']],F2:[4,['ix-frac']],F3:[5,['ix-frac']],F4:[6,['ix-frac','ix-frac-pq']],F5:[7,['ix-frac','ix-frac-pq','ix-frac-neg']],F6:[7,['ix-frac','ix-find-index']],
 L1:[3,['ix-law-mul']],L2:[3,['ix-law-div']],L3:[4,['ix-law-pow']],L4:[5,['ix-law-neg']],L5:[4,['ix-letters']],L6:[5,['ix-missing']],L7:[6,['ix-combine']],L8:[3,['ix-law-div','ix-eval']],
 C1:[4,['lg-convert','ix-find-index']],C2:[5,['lg-convert','lg-value']],C3:[5,['lg-value','lg-neg']],C4:[5,['lg-special']],C5:[7,['lg-value','lg-neg','lg-frac']],C6:[7,['lg-base']],C8:[8,['lg-convert','lg-neg','lg-frac']],
 G1:[6,['lg-add']],G2:[6,['lg-sub']],G3:[7,['lg-pow']],G4:[8,['lg-mix']],G5:[7,['lg-simplify','lg-sub']],G6:[7,['lg-simplify','lg-add']],G7:[8,['lg-mix','lg-pow']],G8:[7,['lg-pow','lg-simplify']],S1:[3,['lg-convert','ix-find-index']],S2:[5,['ix-find-index','ix-frac','lg-frac']],S3:[7,['ix-find-index','lg-convert','ix-law-pow']],S4:[8,['lg-convert','lg-value','ix-find-index']],SB1:[2,['ix-find-base']],SB2:[3,['ix-find-base','ix-law-pow']],LC1:[3,['lg-convert']],LC2:[4,['lg-value']],IL1:[3,['ix-law-mul','ix-law-div','ix-law-pow']],IL2:[5,['ix-law-mul','ix-law-div','ix-law-pow']],IL3:[5,['ix-find-base','ix-law-pow','ix-law-mul']],IL4:[5,['ix-frac']],O4:[2,['ix-find-index']],O5:[4,['ix-find-index']],S5:[6,['ix-find-index','ix-find-base']],S6:[8,['lg-convert','ix-find-index','ix-find-base']]};
const clamp=d=>Math.max(1,Math.min(10,d));
/* one level = one question.  A level is named  “skill · easy|medium|hard”; the difficulty word is worked out from the question tags, the same way the player profile does it. */
Object.assign(D,LBD);
const LVS=[
 ['Repeated multiplication',['R1','R3']],
 ['Evaluate powers',['R2']],
 ['Find the missing base',['R4','R3']],
 ['Build a power',['B1','B2']],
 ['Squares and cubes',['P1']],
 ['Powers of 10',['P2']],
 ['Square and cube roots',['P4']],
 ['Powers in calculations',['P3']],
 ['Negative bases',['P7']],
 ['Compare powers',['P5']],
 ['Prime factors as powers',['P9']],
 ['Review powers and roots',['P1','P4','P3','P7']],
 ['Zero index',['Z1','Z2','Z3']],
 ['Build zero index',['B4']],
 ['Zero index in expressions',['Z4']],
 ['Negative index',['N1','N2','N3']],
 ['Negative index',['N4','N5','N2']],
 ['Build negative index',['B5']],
 ['Negative index of a fraction',['N6']],
 ['Powers of ten as decimals',['N9']],
 ['Review zero and negative indices',['Z4','N6','N9','N2']],
 ['Fractional index',['F1','F2','F3']],
 ['Fractional index',['F5','F4','F6']],
 ['Roots written as indices',['F7','F12']],
 ['Fractional index of a fraction',['F9']],
 ['Fractional index and powers',['F10','F11']],
 ['Review fractional indices',['F7','F9','F10','F11','F4']],
 ['Index law: multiply',['L1']],
 ['Index law: divide',['L2','L8']],
 ['Index law: power of a power',['L3']],
 ['Index laws with negative indices',['L4']],
 ['Index laws with letters',['L5']],
 ['Index laws with a missing index',['L6','L7']],
 ['Build multiplying powers',['B3']],
 ['Build dividing powers',['B7','B2']],
 ['Build change the power',['B6']],
 ['Build power of a power',['B8']],
 ['Build roots',['B9']],
 ['Build fractional index',['B10']],
 ['Simplify: multiply terms',['A1','A2']],
 ['Simplify: divide terms',['A3','A4']],
 ['Simplify: power of a product',['A5','A6']],
 ['Three-term index laws',['A7','A8']],
 ['Negative indices with letters',['A9']],
 ['Missing index in brackets',['A12']],
 ['Review algebraic indices',['A1','A4','A6','A7','A9']],
 ['Index equations: find x',['E10','R3']],
 ['Index equations: x + k',['E2','E4']],
 ['Index equations: 2x and 3x',['E3','E7']],
 ['Index equations: different bases',['E5']],
 ['Index equations: negative answers',['E6','E10']],
 ['Review index equations',['E2','E3','E5','E6','E7']],
 ['Index form and log form',['C1']],
 ['Log values',['C2','C3']],
 ['Special logs',['C4']],
 ['Negative and fractional logs',['C5']],
 ['Find the base',['C6','C2']],
 ['Solve index equations with logs',['C8','C1']],
 ['Solve log equations',['LG4']],
 ['Fractional log values',['LG6']],
 ['Log law: add',['G1']],
 ['Log law: subtract',['G2','G5']],
 ['Log law: powers',['G3','G8']],
 ['Log laws combined',['G4','G6','G7']],
 ['Log laws with numbers',['LG7','LG8']],
 ['Log laws: subtract numbers',['LG9']],
 ['Log laws with a coefficient',['LG10']],
 ['Log equations with laws',['LG14']],
 ['Log equations: x − k',['LG15']],
 ['Hard log equations',['LG16']],
 ['Change of base',['LG17']],
 ['Review logs',['LG4','LG6','LG7','LG10','LG14']],
 ['Powers of 10 and ordinary numbers',['M5']],
 ['Into standard form',['M7','M8']],
 ['Multiplying in standard form',['M6']],
 ['Doubling and tripling',['M2','M3']],
 ['Halving',['M4']],
 ['Compound interest',['M1']],
 ['Review real-life powers',['M1','M2','M4','M5']],
 ['Mixed indices',['R2','Z3','N2','F4','L1','L4','L7']],
 ['Mixed logs and laws',['C2','C5','G1','G2','G3','G4','G7']],
 ['Mixed algebraic indices',['A1','A3','A5','A7','A9','L1']],
 ['Mixed index equations',['E2','E3','E5','E6','E7','C8']],
 ['Mixed log equations',['LG4','LG14','LG15','LG16']],
 ['Challenge: indices',['F9','F10','A12','E5','P3','N6']],
 ['Final challenge',['LG10','LG16','LG17','E6','F10']],
 ...LBK.map(key=>{const t=key[2],r=key.slice(3),nm={V:'Log values',N:'Negative and fractional logs',X:'Solve log equations',B:'Find the base',A:'Log law: add',S:'Log law: subtract',P:'Log law: powers',E:'Log equations with laws',Q:'Log equations: x + k',F:'Fractional log values'}[t];return[nm+(t==='B'||t==='F'?' · set '+(+r+1):' · base '+r),[key]];})];

/* ---- animated tutorials: blocks slide, group, cancel and regroup on a small stage ---- */
const TOPY=40,GAP=31,tb=(id,t,c,x,y,o)=>Object.assign({id,k:'b',t,c,x,y},o||{}),tt=(id,h,x,y,o)=>Object.assign({id,k:'t',h,x,y},o||{}),
  tbar=(id,x,y,w,o)=>Object.assign({id,k:'bar',x,y,w},o||{}),tbox=(id,x,y,w,h,o)=>Object.assign({id,k:'box',x,y,w,h},o||{});
const TF=(cap,eq,items)=>({cap,eq,items}),BLK=(pre,b,n,c,x0,y,o)=>Array.from({length:n},(_,i)=>tb(pre+i,bv(b),typeof c==='function'?c(i):c,x0+i*GAP,y,o));
const pwc=(b,e,c)=>`<span class="pwr">${bv(b)}<sup class="ec${c}">${e}</sup></span>`;
const ctr=it=>Object.assign(it,{ctr:1}),e1=t=>`<span class="ec1">${t}</span>`,e2=t=>`<span class="ec2">${t}</span>`;
const rpt=(v,n)=>Array(n).fill(v).join(' × ');
const TUTS=[
{name:'make the same base',tags:['ix-find-base'],make(){const[b1,b2,c,u,v]=pick([[8,4,2,3,2],[9,27,3,2,3],[4,32,2,2,5],[25,125,5,2,3],[16,8,2,4,3],[27,9,3,3,2],[4,8,2,2,3]]);
  const big=(id,h,x,y)=>tt(id,h,x,y,{sz:26}),r1=BLK('a',c,u,1,92,28),r2=BLK('b',c,v,2,92,96);
  return{title:`Make the same base: ${b1} and ${b2}`,frames:[
   TF(`${b1} and ${b2} are different numbers. To compare them we need the same base.`,`${b1} &nbsp; ${b2}`,[big('n1',b1,90,70),big('n2',b2,210,70)]),
   TF(`Break ${b1} into ${c}s: ${rpt(c,u)}. That is ${u} blocks.`,`${b1} = ${rpt(c,u)}`,[big('n1',`${b1} =`,14,28),...r1,big('n2',b2,210,98)]),
   TF(`Break ${b2} into ${c}s too: ${rpt(c,v)}. That is ${v} blocks.`,`${b2} = ${rpt(c,v)}`,[big('n1',`${b1} =`,14,28),...r1,big('n2',`${b2} =`,14,96),...r2]),
   TF(`Count the blocks: the count is the index.`,`${b1} = ${pwc(c,u,1)} &nbsp; ${b2} = ${pwc(c,v,2)}`,[big('n1',`${b1} =`,14,28),...r1,big('p1',pwc(c,u,1),92+u*GAP+8,26),big('n2',`${b2} =`,14,96),...r2,big('p2',pwc(c,v,2),92+v*GAP+8,94)]),
   TF(`Now both are powers of ${c}. Same base!`,`${pw(b1,'x')} = ${b2} &nbsp;⇒&nbsp; (${pwc(c,u,1)})<sup>x</sup> = ${pwc(c,v,2)}`,[big('f1',`${pw(b1,'<var>x</var>')} = ${b2}`,80,40),big('f2','⬇',150,84),big('f3',`(${pwc(c,u,1)})<sup><var>x</var></sup> = ${pwc(c,v,2)}`,70,126)])],ifr:[
   TF(`Find the base that both numbers share: ${c}.`,`${pw(b1,'<var>x</var>')} = ${b2}`,[ctr(tt('a',`${b1} = ${pwc(c,u,1)}`,0,24,{sz:30})),ctr(tt('b',`${b2} = ${pwc(c,v,2)}`,0,84,{sz:30}))]),
   TF(`Swap them into the equation.`,`(${pwc(c,u,1)})<sup>x</sup> = ${pwc(c,v,2)}`,[ctr(tt('a',`(${pwc(c,u,1)})<sup><var>x</var></sup> = ${pwc(c,v,2)}`,0,54,{sz:32}))]),
   TF(`Power of a power: multiply the indices. ${u} times x.`,`${pw(c,e1(u)+'<var>x</var>')} = ${pwc(c,v,2)}`,[ctr(tt('a',`${pw(c,e1(u)+'<var>x</var>')} = ${pwc(c,v,2)}`,0,54,{sz:34}))])]};}},
{name:'multiply powers',tags:['ix-law-mul'],make(){const b=pick([2,3,5,'a','x']),m=R(2,4),n=R(2,4),s=m+n,A=y=>BLK('a',b,m,1,44,y),B=(x,y,o)=>BLK('b',b,n,2,x,y,o);
  return{title:`Multiply powers: ${pwc(b,m,1)} × ${pwc(b,n,2)}`,frames:[
   TF(`${pwc(b,m,1)} is ${m} blocks of ${bv(b)}. ${pwc(b,n,2)} is ${n} blocks of ${bv(b)}.`,`${pwc(b,m,1)} × ${pwc(b,n,2)}`,[...A(24),...B(44,96),tt('x','×',14,60,{sz:26})]),
   TF(`Multiplying means pushing all the blocks into one pile.`,`${pwc(b,m,1)} × ${pwc(b,n,2)}`,[...A(24),...B(44+m*GAP,24),tt('x','×',14,60,{sz:26,o:0})]),
   TF(`Count the blocks: ${m} + ${n} = ${s}.`,`${m} + ${n} = ${s}`,[...A(24),...B(44+m*GAP,24),tt('c',`${m} + ${n} = ${s}`,90,84,{sz:26})]),
   TF(`${pwc(b,m,1)} × ${pwc(b,n,2)} = ${pw(b,s)}. Same base: add the indices.`,`${pwc(b,m,1)} × ${pwc(b,n,2)} = ${pw(b,s)}`,[...A(24),...B(44+m*GAP,24),tt('c',`${m} + ${n} = ${s}`,90,84,{sz:20,o:.35}),tt('r',`= ${pw(b,s)}`,110,118,{sz:30})])],ifr:[
   TF(`Same base, so keep the base and add the indices.`,`${pwc(b,m,1)} × ${pwc(b,n,2)}`,[ctr(tt('a',`${pwc(b,m,1)} × ${pwc(b,n,2)}`,0,60,{sz:38}))]),
   TF(`Add the two indices: ${m} + ${n}.`,`${pw(b,e1(m)+'+'+e2(n))}`,[ctr(tt('a',pw(b,e1(m)+'+'+e2(n)),0,60,{sz:38}))]),
   TF(`${m} + ${n} = ${s}. The answer is ${pw(b,s)}.`,`${pwc(b,m,1)} × ${pwc(b,n,2)} = ${pw(b,s)}`,[ctr(tt('a',pw(b,s),0,60,{sz:40}))])]};}},
{name:'divide powers',tags:['ix-law-div'],make(){const b=pick([2,3,5,'a','x']),n=R(1,3),m=n+R(1,4),x0=44,mid=165-(m-n)*GAP/2;
  const top=(mode)=>Array.from({length:m},(_,i)=>{const gone=i>=m-n;return tb('t'+i,bv(b),gone?2:1,mode==='left'&&!gone?mid+i*GAP:x0+i*GAP,mode==='res'?40:mode==='left'?60:22,mode==='cancel'&&gone?{o:.35,cx:1}:(mode==='left'||mode==='res')&&gone?{o:0,cx:1}:{});});
  const bot=(mode)=>Array.from({length:n},(_,j)=>tb('u'+j,bv(b),2,x0+(m-n+j)*GAP,74,mode==='cancel'?{o:.35,cx:1}:mode==='full'?{}:{o:0,cx:1}));
  const bar=(on)=>tbar('bar',x0-6,58,m*GAP+6,on?{}:{o:0});
  return{title:`Divide powers: ${pwc(b,m,1)} ÷ ${pwc(b,n,2)}`,frames:[
   TF(`${pwc(b,m,1)} ÷ ${pwc(b,n,2)} is a fraction: ${m} blocks over ${n} blocks.`,`${pwc(b,m,1)} ÷ ${pwc(b,n,2)} = <span class="fr"><i>${pwc(b,m,1)}</i><i>${pwc(b,n,2)}</i></span>`,[...top('full'),bar(1),...bot('full')]),
   TF(`Each block on the bottom cancels one block on top.`,`cancel ${n} pair${n>1?'s':''}`,[...top('cancel'),bar(1),...bot('cancel')]),
   TF(`The cancelled blocks are gone. ${m-n} block${m-n>1?'s are':' is'} left.`,`${m} − ${n} = ${m-n}`,[...top('left'),bar(0),...bot('gone')]),
   TF(`${pwc(b,m,1)} ÷ ${pwc(b,n,2)} = ${pw(b,m-n)}. Same base: subtract the indices.`,`${pwc(b,m,1)} ÷ ${pwc(b,n,2)} = ${pw(b,m-n)}`,[...top('res'),bar(0),...bot('gone'),tt('r',`= ${pw(b,m-n)}`,125,92,{sz:30})])],ifr:[
   TF(`Same base, so keep the base and subtract the indices.`,`${pwc(b,m,1)} ÷ ${pwc(b,n,2)}`,[ctr(tt('a',`${pwc(b,m,1)} ÷ ${pwc(b,n,2)}`,0,60,{sz:38}))]),
   TF(`Subtract the indices: ${m} − ${n}.`,`${pw(b,e1(m)+'−'+e2(n))}`,[ctr(tt('a',pw(b,e1(m)+'−'+e2(n)),0,60,{sz:38}))]),
   TF(`${m} − ${n} = ${m-n}. The answer is ${pw(b,m-n)}.`,`${pwc(b,m,1)} ÷ ${pwc(b,n,2)} = ${pw(b,m-n)}`,[ctr(tt('a',pw(b,m-n),0,60,{sz:40}))])]};}},
{name:'power of a power',tags:['ix-law-pow'],make(){const b=pick([2,3,5,'a','x']);let m,n;do{m=R(2,4);n=R(2,3);}while(m*n>8);
  const blk=(f)=>Array.from({length:m*n},(_,i)=>{const g=Math.floor(i/m),k=i%m;return tb('k'+i,bv(b),g%2?2:1,...f(g,k,i));}),pos=(x,y)=>[x,y];
  const boxes=(o)=>Array.from({length:n},(_,g)=>tbox('g'+g,52,14+g*58-4,m*GAP+4,35,o));
  return{title:`Power of a power: (${pw(b,m)})<sup>${n}</sup>`,frames:[
   TF(`${pw(b,m)} is a group of ${m} blocks. The power ${n} means ${n} groups.`,`(${pw(b,m)})<sup>${n}</sup>`,[...boxes(),...blk((g,k)=>pos(56+k*GAP,14+g*58))]),
   TF(`Take the brackets away: it is just ${m*n} blocks multiplied.`,`(${pw(b,m)})<sup>${n}</sup>`,[...boxes({o:0}),...blk((g,k)=>pos(56+k*GAP,14+g*58))]),
   TF(`Line them all up in one row.`,`${n} × ${m} = ${m*n}`,[...boxes({o:0}),...blk((g,k,i)=>pos(34+i*GAP,40))]),
   TF(`${n} groups of ${m} = ${m*n} blocks. (${pw(b,m)})<sup>${n}</sup> = ${pw(b,m*n)}. Multiply the indices.`,`(${pw(b,m)})<sup>${n}</sup> = ${pw(b,m*n)}`,[...blk((g,k,i)=>pos(34+i*GAP,40)),tt('r',`= ${pw(b,m*n)}`,110,100,{sz:30}),tt('c',`${n} × ${m} = ${m*n}`,100,140,{sz:16,o:.6})])],ifr:[
   TF(`A power of a power: keep the base and multiply the indices.`,`(${pwc(b,m,1)})<sup>${e2(n)}</sup>`,[ctr(tt('a',`(${pwc(b,m,1)})<sup>${e2(n)}</sup>`,0,60,{sz:38}))]),
   TF(`Multiply the two indices: ${m} × ${n}.`,`${pw(b,e1(m)+'×'+e2(n))}`,[ctr(tt('a',pw(b,e1(m)+'×'+e2(n)),0,60,{sz:38}))]),
   TF(`${m} × ${n} = ${m*n}. The answer is ${pw(b,m*n)}.`,`(${pwc(b,m,1)})<sup>${e2(n)}</sup> = ${pw(b,m*n)}`,[ctr(tt('a',pw(b,m*n),0,60,{sz:40}))])]};}},
{name:'zero and negative index',tags:['ix-neg','ix-zero'],make(){const b=pick([2,3,5,'a']),k=i=>tb('k'+i,bv(b),1,124+i*GAP,64),keep=(a,z)=>[0,1,2].map(i=>Object.assign(k(i),i<a?{}:{o:0}));
  return{title:`Zero and negative indices for ${bv(b)}`,frames:[
   TF(`${pw(b,3)} is 3 blocks.`,`${pw(b,3)}`,keep(3)),
   TF(`Divide by ${bv(b)}: take one block away. ${pw(b,2)} left.`,`${pw(b,3)} ÷ ${bv(b)} = ${pw(b,2)}`,keep(2)),
   TF(`Divide again: ${bv(b)} is left.`,`${pw(b,2)} ÷ ${bv(b)} = ${bv(b)}`,keep(1)),
   TF(`Divide again: no blocks left, just 1. That is why ${pw(b,0)} = 1.`,`${bv(b)} ÷ ${bv(b)} = 1 = ${pw(b,0)}`,[...keep(0),tt('one','1',148,54,{sz:36})]),
   TF(`Divide by ${bv(b)} once more: the block goes UNDER the 1. ${pw(b,'−1')} = 1/${bv(b)}.`,`${pw(b,'−1')} = <span class="fr"><i>1</i><i>${bv(b)}</i></span>`,[...keep(0),tt('one','1',150,20,{sz:30}),tbar('bar',132,60,66),tb('n0',bv(b),1,150,68)]),
   TF(`And again: ${pw(b,'−2')} = 1/(${bv(b)} × ${bv(b)}). A negative index flips the blocks under 1.`,`${pw(b,'−2')} = <span class="fr"><i>1</i><i>${pw(b,2)}</i></span>`,[...keep(0),tt('one','1',150,20,{sz:30}),tbar('bar',118,60,94),tb('n0',bv(b),1,134,68),tb('n1',bv(b),1,166,68)])],ifr:[
   TF(`Dividing by ${bv(b)} takes 1 off the index: ${pw(b,3)} ÷ ${bv(b)} = ${pw(b,'3 − 1')} = ${pw(b,2)}.`,`${pw(b,3)} ÷ ${bv(b)} = ${pw(b,2)}`,[ctr(tt('a',`${pw(b,3)} ÷ ${bv(b)} = ${pw(b,'3 − 1')} = ${pw(b,2)}`,0,6,{sz:22}))]),
   TF(`Keep going: ${pw(b,1)} ÷ ${bv(b)} = ${pw(b,'1 − 1')} = ${pw(b,0)}, which is 1.`,`${pw(b,0)} = 1`,[ctr(tt('a',`${pw(b,3)} ÷ ${bv(b)} = ${pw(b,'3 − 1')} = ${pw(b,2)}`,0,6,{sz:22,o:.5})),ctr(tt('b',`${pw(b,1)} ÷ ${bv(b)} = ${pw(b,'1 − 1')} = ${pw(b,0)} = 1`,0,52,{sz:22}))]),
   TF(`And again: ${pw(b,0)} ÷ ${bv(b)} = ${pw(b,'0 − 1')} = ${pw(b,'−1')}, which is 1/${bv(b)}.`,`${pw(b,'−1')} = <span class="fr"><i>1</i><i>${bv(b)}</i></span>`,[ctr(tt('a',`${pw(b,3)} ÷ ${bv(b)} = ${pw(b,'3 − 1')} = ${pw(b,2)}`,0,6,{sz:22,o:.35})),ctr(tt('b',`${pw(b,1)} ÷ ${bv(b)} = ${pw(b,'1 − 1')} = ${pw(b,0)} = 1`,0,52,{sz:22,o:.5})),ctr(tt('c',`${pw(b,0)} ÷ ${bv(b)} = ${pw(b,'0 − 1')} = ${pw(b,'−1')} = <span class="fr"><i>1</i><i>${bv(b)}</i></span>`,0,98,{sz:22}))])]};}},
{name:'fractional index and roots',tags:['ix-frac','ix-frac-pq'],make(){const[r,q,p]=pick([[2,3,1],[2,3,2],[3,2,1],[2,2,3],[3,3,2],[2,4,3],[5,2,1],[2,4,1],[3,2,3]]),N=exp(r,q),nb=['b'],
  fr=frH(p+'/'+q),row=(i)=>[Math.floor(i/q),i%q],col=(i)=>[Math.floor(i/p),i%p],tot=p*q;
  const blk=(f,n)=>Array.from({length:n},(_,i)=>{const[x,y,c,o]=f(i);return tb('k'+i,r,c,x,y,o);});
  const F2=blk(i=>[92+i*GAP,44,1],q),F3=blk(i=>{const[g,k]=row(i);return[44+k*GAP,20+g*48,g%3+1];},tot),F4=blk(i=>{const[j,k]=col(i);return[48+j*66,24+k*31,j%3+1];},tot),
   F5=blk(i=>{const[j,k]=col(i);return[48+j*66,24+k*31,j%3+1,j===0?{}:{o:.18}];},tot);
  const boxR=(o)=>Array.from({length:p},(_,g)=>tbox('bx'+g,40,16+g*48,q*GAP+4,35,o)),boxC=(o5)=>Array.from({length:q},(_,j)=>tbox('bx'+j,44+j*66,20,35,p*31+4,j===0?(o5?{hi:1}:{}):(o5?{o:.25}:{})));
  return{title:`Fractional index: ${pw(N,fr)}`,frames:[
   TF(`${N} to the power ${p}/${q}. Start by writing ${N} with its base ${r}.`,`${pw(N,fr)}`,[tt('b',pw(N,fr),110,70,{sz:34})]),
   TF(`${N} = ${rpt(r,q)}: ${q} blocks of ${r}.`,`${pw(N,fr)} = (${pw(r,q)})<sup>${fr}</sup>`,[tt('n',`${N} =`,20,40,{sz:26}),...F2]),
   TF(`The top number ${p}: take ${p} group${p>1?'s':''} of these ${q} blocks.`,`(${pw(r,q)})<sup>${p}</sup> &nbsp;(${p} × ${q} = ${tot} blocks)`,[tt('n',`${N} =`,20,40,{sz:26,o:0}),...boxR(),...F3]),
   TF(`The bottom number ${q}: share all ${tot} blocks into ${q} equal groups of ${p}.`,`${tot} blocks ÷ ${q} groups = ${p} in each`,[...boxC(false),...F4]),
   TF(`The index 1/${q} says: keep just ONE group. ${r}${p>1?'<sup>'+p+'</sup>':''} = ${exp(r,p)}.`,`${pw(N,fr)} = ${pw(r,p)} = ${exp(r,p)}`,[...boxC(true),...F5,tt('r',`= ${exp(r,p)}`,60+q*66,60,{sz:30})])],ifr:[
   TF(`Write ${N} as a power of ${r}: ${N} = ${pwc(r,q,1)}.`,`${pw(N,fr)}`,[ctr(tt('a',`${N} = ${pwc(r,q,1)}`,0,60,{sz:36}))]),
   TF(`Put it into the power: the index ${fr} sits on top of the index ${q}.`,`(${pwc(r,q,1)})<sup>${fr}</sup>`,[ctr(tt('a',`${pw(N,fr)} = (${pwc(r,q,1)})<sup class="sf">${xfr(frH(p+'/'+q))}</sup>`,0,60,{sz:30}))]),
   TF(`Multiply the indices: ${q} × ${p}/${q} = ${p}.`,`${pw(r,e1(q)+'×'+frH(p+'/'+q))} = ${pw(r,p)}`,[ctr(tt('a',`${pw(r,e1(q)+'×'+frH(p+'/'+q))}`,0,60,{sz:34}))]),
   TF(`So ${pw(N,fr)} = ${pw(r,p)} = ${exp(r,p)}.`,`${pw(N,fr)} = ${pw(r,p)} = ${exp(r,p)}`,[ctr(tt('a',`${pw(N,fr)} = ${pw(r,p)} = ${exp(r,p)}`,0,60,{sz:32}))])]};}},
{name:'logs count blocks',tags:['lg-value','lg-convert'],make(){const b=pick([2,3,5,10]),n=R(2,4),N=exp(b,n),fr=[];
  const frames=[TF(`log asks: how many ${b}s multiply to make ${N}?`,`log<sub>${b}</sub> ${N} = ?`,[tt('l',`log<sub>${b}</sub> ${N}`,100,70,{sz:34})])];
  for(let k=1;k<=n;k++)frames.push(TF(`${k} block${k>1?'s':''} of ${b}${k<n?'… keep going':''}.`,`${rpt(b,k)}`,[tt('lab',`${N} =`,14,70,{sz:26,o:k>=0?1:0}),...BLK('k',b,k,1,100,66),...Array.from({length:k},(_,i)=>tt('c'+i,`${i+1}`,108+i*GAP,36,{sz:16,o:i===k-1?1:.4}))]));
  frames.push(TF(`${n} blocks of ${b} make ${N}, so log<sub>${b}</sub> ${N} = ${n}.`,`log<sub>${b}</sub> ${N} = ${n}`,[tt('lab',`${N} =`,14,70,{sz:26}),...BLK('k',b,n,1,100,66),tt('res',`log<sub>${b}</sub> ${N} = ${n}`,70,118,{sz:28})]));
  frames.push(TF(`Power form and log form say the same thing.`,`${pw(b,n)} = ${N} &nbsp;⇄&nbsp; log<sub>${b}</sub> ${N} = ${n}`,[tt('p',`${pw(b,n)} = ${N}`,100,30,{sz:30}),tt('a','⇄',150,76,{sz:34}),tt('res',`log<sub>${b}</sub> ${N} = ${n}`,70,126,{sz:30})]));
  return{title:`Logs count blocks: log<sub>${b}</sub> ${N}`,frames,ifr:[
   TF(`Write ${N} as a power of ${b}: ${N} = ${pwc(b,n,1)}.`,`log<sub>${b}</sub> ${N}`,[ctr(tt('a',`${N} = ${pwc(b,n,1)}`,0,60,{sz:36}))]),
   TF(`The log of a power just reads off the index.`,`log<sub>${b}</sub> ${pwc(b,n,1)} = ${e1(n)}`,[ctr(tt('a',`log<sub>${b}</sub> ${pwc(b,n,1)} = ${e1(n)}`,0,60,{sz:32}))]),
   TF(`Power form and log form say the same thing.`,`${pw(b,n)} = ${N} &nbsp;⇄&nbsp; log<sub>${b}</sub> ${N} = ${n}`,[ctr(tt('a',`${pw(b,n)} = ${N}`,0,24,{sz:30})),ctr(tt('b','⇄',0,66,{sz:30})),ctr(tt('c',`log<sub>${b}</sub> ${N} = ${n}`,0,106,{sz:30}))])]};}},
{name:'solve an index equation',tags:['ix-find-index','lg-convert'],make(){const[c,u,v]=pick([[2,3,2],[3,2,1],[2,2,5],[3,3,2],[5,2,3],[2,3,4]]),b=exp(c,u),N=exp(c,v);
  const L=BLK('l',c,u,1,28,58),R_=BLK('r',c,v,2,172,58);
  return{title:`Solve ${pw(b,'<var>x</var>')} = ${N}`,frames:[
   TF(`Different bases (${b} and ${N}), so first make them the same base.`,`${pw(b,'<var>x</var>')} = ${N}`,[tt('e',`${pw(b,'<var>x</var>')} = ${N}`,90,70,{sz:34})]),
   TF(`${b} = ${pw(c,u)} is a group of ${u} blocks. ${N} = ${pw(c,v)} is ${v} blocks.`,`(${pw(c,u)})<sup>x</sup> = ${pw(c,v)}`,[tbox('g',22,52,u*GAP+6,38),...L,tt('x','<var>x</var>',26+u*GAP+10,34,{sz:20}),tt('eq','=',134,60,{sz:30}),...R_]),
   TF(`<var>x</var> groups of ${u} blocks must equal ${v} blocks.`,`${pw(c,u+'<var>x</var>')} = ${pw(c,v)}`,[tt('e',`${pw(c,u+'<var>x</var>')} = ${pw(c,v)}`,70,70,{sz:34})]),
   TF(`Same base, so the indices must be equal: ${u}<var>x</var> = ${v}.`,`${u}<var>x</var> = ${v}`,[tt('e',`${u}<var>x</var> = ${v}`,110,70,{sz:36})]),
   TF(`Divide both sides by ${u}.`,`<var>x</var> = ${H(v/u)}`,[tt('e',`<var>x</var> = ${H(v/u)}`,110,64,{sz:36})])],ifr:[
   TF(`Write both numbers with the same base ${c}: ${b} = ${pwc(c,u,1)} and ${N} = ${pwc(c,v,2)}.`,`${pw(b,'<var>x</var>')} = ${N}`,[ctr(tt('a',`${b} = ${pwc(c,u,1)}`,0,24,{sz:30})),ctr(tt('b',`${N} = ${pwc(c,v,2)}`,0,84,{sz:30}))]),
   TF(`Swap them in and multiply the indices: ${u} × x.`,`${pw(c,e1(u)+'<var>x</var>')} = ${pwc(c,v,2)}`,[ctr(tt('a',`(${pwc(c,u,1)})<sup><var>x</var></sup> = ${pwc(c,v,2)}`,0,24,{sz:28})),ctr(tt('b',`${pw(c,e1(u)+'<var>x</var>')} = ${pwc(c,v,2)}`,0,84,{sz:34}))]),
   TF(`Same base, so the indices must be equal: ${u}x = ${v}.`,`${e1(u)}<var>x</var> = ${e2(v)}`,[ctr(tt('a',`${e1(u)}<var>x</var> = ${e2(v)}`,0,60,{sz:40}))]),
   TF(`Divide both sides by ${u}.`,`<var>x</var> = ${H(v/u)}`,[ctr(tt('a',`<var>x</var> = ${H(v/u)}`,0,56,{sz:40}))])]};}},
{name:'log laws',tags:['lg-add','lg-sub'],make(){const b=pick([2,3,5]),s1=R(1,3),t=R(1,3),A=exp(b,s1),C=exp(b,t);
  return{title:`Log law: log<sub>${b}</sub> ${A} + log<sub>${b}</sub> ${C}`,frames:[
   TF(`Each log counts blocks of ${b}.`,`log<sub>${b}</sub> ${A} + log<sub>${b}</sub> ${C}`,[tt('e',`log<sub>${b}</sub> ${A} + log<sub>${b}</sub> ${C}`,30,70,{sz:28})]),
   TF(`log<sub>${b}</sub> ${A} = ${s1} blocks. log<sub>${b}</sub> ${C} = ${t} blocks.`,`${s1} and ${t}`,[...BLK('a',b,s1,1,120,26),tt('la',`log<sub>${b}</sub> ${A} =`,8,26,{sz:16}),...BLK('b',b,t,2,120,92),tt('lb',`log<sub>${b}</sub> ${C} =`,8,92,{sz:16}),tt('p','+',70,60,{sz:30})]),
   TF(`Adding logs puts the blocks together.`,`${s1} + ${t} = ${s1+t}`,[...BLK('a',b,s1,1,120,26),tt('la',`log<sub>${b}</sub> ${A} =`,8,26,{sz:16}),...BLK('b',b,t,2,120+s1*GAP,26),tt('lb',`log<sub>${b}</sub> ${C} =`,8,92,{sz:16,o:0}),tt('p','+',70,60,{sz:30,o:0})]),
   TF(`${s1+t} blocks of ${b} make ${A*C}. Adding logs multiplies the numbers: ${A} × ${C} = ${A*C}.`,`log<sub>${b}</sub> ${A} + log<sub>${b}</sub> ${C} = log<sub>${b}</sub> ${A*C} = ${s1+t}`,[...BLK('a',b,s1,1,120,26),...BLK('b',b,t,2,120+s1*GAP,26),tt('r',`= log<sub>${b}</sub> ${A*C} = ${s1+t}`,50,92,{sz:26})])],ifr:[
   TF(`Write each number as a power of ${b}. A log reads off the index.`,`log<sub>${b}</sub> ${A} + log<sub>${b}</sub> ${C}`,[ctr(tt('a',`log<sub>${b}</sub> ${A} = ${e1(s1)}`,0,24,{sz:28})),ctr(tt('b',`log<sub>${b}</sub> ${C} = ${e2(t)}`,0,84,{sz:28}))]),
   TF(`Adding logs means adding the indices: ${s1} + ${t}.`,`${e1(s1)} + ${e2(t)} = ${s1+t}`,[ctr(tt('a',`${e1(s1)} + ${e2(t)} = ${s1+t}`,0,56,{sz:38}))]),
   TF(`So log<sub>${b}</sub> ${A} + log<sub>${b}</sub> ${C} = log<sub>${b}</sub> ${A*C} = ${s1+t}.`,`log<sub>${b}</sub> ${A*C} = ${s1+t}`,[ctr(tt('a',`log<sub>${b}</sub> ${A*C} = ${s1+t}`,0,56,{sz:34}))])]};}}
];

/* ---- voice guide: the caption of each step is read aloud (Web Speech) ---- */
const SPK=typeof speechSynthesis!=='undefined'&&typeof SpeechSynthesisUtterance!=='undefined';
const ixh=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}return h.toString(16).padStart(8,'0');};
const spokenT=h=>String(h).replace(/<span class="xf"><b>(.*?)<\/b><b>(.*?)<\/b><\/span>/g,' $1 over $2 ').replace(/<span class="fr"><i>(.*?)<\/i><i>(.*?)<\/i><\/span>/g,' $1 over $2 ').replace(/<sup[^>]*>(.*?)<\/sup>/g,' to the power $1 ').replace(/<sub>(.*?)<\/sub>/g,' base $1 ').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/−/g,' minus ').replace(/⇄/g,' is the same as ').replace(/=/g,' equals ').replace(/\+/g,' plus ').replace(/(\d)\/(\d)/g,'$1 over $2').replace(/\s+/g,' ').trim();
const TUTMAP={P1:0,P2:0,P3:0,P4:5,P5:0,P7:4,P9:0,Z4:4,N6:4,N9:4,F7:5,F9:5,F10:3,F11:1,F12:5,A1:1,A2:1,A3:2,A4:2,A5:3,A6:3,A7:3,A8:2,A9:4,A12:3,E2:7,E3:7,E4:7,E5:0,E6:7,E7:7,E10:7,LG4:7,LG6:6,LG7:8,LG8:8,LG9:8,LG10:8,LG14:8,LG15:7,LG16:8,LG17:6,L1:1,L2:2,L8:2,L3:3,L4:4,L5:1,L6:1,L7:1,Z1:4,Z2:4,Z3:4,N1:4,N2:4,N3:4,N4:4,N5:4,F1:5,F2:5,F3:5,F4:5,F5:5,F6:7,C1:6,C2:6,C3:6,C4:6,C5:6,C6:7,C8:7,G1:8,G2:8,G3:8,G4:8,G5:8,G6:8,G7:8,G8:8,S1:7,S2:7,S3:7,S4:7,S5:7,S6:7,SB1:0,SB2:0,LC1:6,LC2:6,IL1:1,IL2:1,IL3:3,IL4:5,R3:0,B3:1,B2:2,B7:2,B8:3,B9:5,B10:5,B4:4,B5:4};
function openTut(ti,ctx){document.querySelectorAll('.tutpop').forEach(o=>o.remove());
  const ov=document.createElement('div');ov.className='overlay tutpop';ov.innerHTML='<div class="tutcard"><button class="tutx" aria-label="Close">✕</button><div class="tutbody"></div></div>';document.body.appendChild(ov);
  let h=null;const close=()=>{try{h&&h.stop();}catch(e){}ov.remove();};ov.querySelector('.tutx').onclick=close;ov.addEventListener('click',e=>{if(e.target===ov)close();});
  if(ctx&&ctx.cleanups)ctx.cleanups.push(()=>{try{h&&h.stop();}catch(e){}});
  h=tutMount(ov.querySelector('.tutbody'),ti,{win:close,q:null,log(){}});}
function tutMount(root,ti,ctx){
  const T=TUTS[ti];let tut=T.make(),fi=0,playing=true,sp=1,timer=null,fb=null,els={},voiceOn=SPK||typeof IXA!=='undefined',tok=0,mode='b',AUD=null;
  const FR=()=>mode==='i'&&tut.ifr?tut.ifr:tut.frames;
  const stopT=()=>{clearTimeout(timer);clearTimeout(fb);timer=fb=null;};
  const hush=()=>{tok++;if(AUD){try{AUD.onended=AUD.onerror=null;AUD.pause();}catch(e){}}if(SPK)try{speechSynthesis.cancel();}catch(e){}};
  const stop=()=>{stopT();hush();clearInterval(wd);};const wd=setInterval(()=>{if(!root.isConnected)stop();},500);
  const voice=()=>{if(!SPK)return null;const vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));if(!vs.length)return null;
    const sc=v=>(/en-GB/i.test(v.lang)?4:/en-US|en-AU|en-IE|en-IN/i.test(v.lang)?2:0)+(/natural|neural|online|premium|enhanced|siri/i.test(v.name)?6:0)+(/google|samantha|serena|daniel|karen|libby|sonia|aria|jenny|ava|allison|moira|tessa|kate|stephanie/i.test(v.name)?3:0)-(/espeak|compact|novelty|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|pipe organ|trinoids|whisper|zarvox|albert|fred|junior|kathy|ralph/i.test(v.name)?8:0)+(v.localService===false?1:0);
    return vs.slice().sort((a,b)=>sc(b)-sc(a))[0];};
  /* the same recorded 'Heart' voice as every game intro; browser voice only if a clip is missing */
  const clip=(text,my,done)=>{if(typeof IXA==='undefined'||typeof ROOT==='undefined')return false;const h=ixh(text);if(!IXA.has(h))return false;
    try{if(!AUD)AUD=new Audio();AUD.onended=()=>done();AUD.onerror=()=>{if(my===tok)tts(text,my,done);};AUD.src=ROOT+'audio/indices/'+h+'.mp3';AUD.playbackRate=sp;AUD.preservesPitch=true;
      const pr=AUD.play();if(pr&&pr.catch)pr.catch(()=>{if(my===tok)tts(text,my,done);});return true;}catch(e){return false;}};
  const draw=()=>{stop();els={};root.innerHTML=`<div class="ch tutc"><div class="tut-title">${tut.title}</div>${tut.ifr?`<div class="tut-tabs"><button id="tmb" class="${mode==='b'?'on':''}">🧱 Blocks</button><button id="tmi" class="${mode==='i'?'on':''}">🔢 Index operations</button></div>`:''}<div class="tstage" id="tst"><div class="tut-eq" id="teq"></div></div><div class="tut-cap" id="tcap"></div><div class="tut-dots" id="tdots"></div>
    <div class="tut-ctl"><button id="tprev">◀</button><button id="tplay">⏸</button><button id="tnext">▶</button><button id="tspd" class="sm">1×</button>${(SPK||typeof IXA!=='undefined')?'<button id="tvox" class="sm">🔊</button>':''}</div>
    <div class="toolrow"><button class="btn" id="tdone" style="visibility:hidden">✅ I understand</button><button class="btn" id="tagain" style="background:#868e96">🔄 Another example</button></div></div>`;
    const sw=m=>()=>{mode=m;fi=0;playing=true;draw();};const tb1=root.querySelector('#tmb'),ti1=root.querySelector('#tmi');if(tb1){tb1.onclick=sw('b');ti1.onclick=sw('i');}
    root.querySelector('#tprev').onclick=()=>{playing=false;show(fi-1);};root.querySelector('#tnext').onclick=()=>{playing=false;show(fi+1);};
    root.querySelector('#tplay').onclick=()=>{if(playing){playing=false;stop();upd();}else{playing=true;if(fi>=FR().length-1)show(0);else show(fi);upd();}};
    root.querySelector('#tspd').onclick=e=>{sp=sp===1?.75:sp===.75?1.4:1;e.target.textContent=({1:'1×',.75:'¾×',1.4:'1.4×'})[sp];};
    const vx=root.querySelector('#tvox');if(vx)vx.onclick=()=>{voiceOn=!voiceOn;vx.textContent=voiceOn?'🔊':'🔇';if(voiceOn)show(fi);else{hush();stopT();sched(0);}};
    root.querySelector('#tagain').onclick=()=>{tut=T.make();fi=0;playing=true;draw();};
    root.querySelector('#tdone').onclick=()=>{stop();ctx.win('Lesson complete!',T.name,()=>{},'');};
    root.querySelector('#tdots').innerHTML=FR().map((_,i)=>`<i data-i="${i}"></i>`).join('');root.querySelectorAll('#tdots i').forEach(d=>d.onclick=()=>{playing=false;show(+d.dataset.i);});
    show(0);};
  const upd=()=>{const pb=root.querySelector('#tplay');if(pb)pb.textContent=playing?'⏸':'▶';};
  /* move on after the voice finishes (or after a fixed time when the voice is off / unavailable) */
  const next=()=>{if(!root.isConnected||!playing)return;if(fi<FR().length-1)show(fi+1);else if(mode==='b'&&tut.ifr){mode='i';fi=0;draw();}};
  const sched=(speechMs)=>{stopT();if(!playing||(fi>=FR().length-1&&!(mode==='b'&&tut.ifr)))return;timer=setTimeout(next,(speechMs?speechMs*2+3000:3200)/sp);};
  function tts(text,my,done){if(!SPK)return false;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);const v=voice();if(v){u.voice=v;u.lang=v.lang;}else u.lang='en-GB';u.rate=.95*sp;u.onend=done;u.onerror=done;speechSynthesis.speak(u);return true;}catch(e){return false;}}
  function speak(text,my){if(!voiceOn)return false;const done=()=>{if(my!==tok||!root.isConnected)return;clearTimeout(fb);if(playing){clearTimeout(timer);timer=setTimeout(next,900/sp);}};
    return clip(text,my,done)||tts(text,my,done);}
  function show(i){if(i<0||i>=FR().length){return;}fi=i;const f=FR()[i],st=root.querySelector('#tst');if(!st)return;const seen={};
    f.items.forEach(it=>{seen[it.id]=1;let el=els[it.id],fresh=false;if(!el){el=document.createElement('div');els[it.id]=el;st.appendChild(el);el.style.opacity='0';fresh=true;}
      el.className=`ti ti-${it.k}${it.c?' c'+it.c:''}${it.cx?' cx':''}${it.hi?' hi':''}`;if(it.k==='b'||it.k==='t')el.innerHTML=it.k==='b'?it.t:it.h;
      if(it.ctr){el.style.left='0px';el.style.width='100%';el.style.textAlign='center';}else{el.style.left=it.x+'px';el.style.textAlign='';if(it.w==null)el.style.width='';}el.style.top=(it.y+TOPY)+'px';if(it.w!=null)el.style.width=it.w+'px';if(it.h!=null&&it.k==='box')el.style.height=it.h+'px';if(it.sz)el.style.fontSize=it.sz+'px';
      const o=it.o==null?1:it.o;el._want=o;if(fresh)setTimeout(()=>{el.style.opacity=el._want;},30);else el.style.opacity=o;});
    Object.keys(els).forEach(id=>{if(!seen[id]){els[id]._want=0;els[id].style.opacity='0';}});
    const eq=root.querySelector('#teq');if(eq.innerHTML!==f.eq){eq.innerHTML=f.eq;eq.classList.remove('flash');void eq.offsetWidth;eq.classList.add('flash');}root.querySelector('#tcap').innerHTML=f.cap;
    root.querySelectorAll('#tdots i').forEach((d,k)=>d.className=k===i?'on':k<i?'dn':'');
    const last=i>=FR().length-1&&!(mode==='b'&&tut.ifr),dn=root.querySelector('#tdone');if(dn)dn.style.visibility=last?'visible':'hidden';
    upd();stopT();hush();const my=tok;const text=spokenT(f.cap);
    if(speak(text,my)){fb=setTimeout(()=>{if(my===tok&&playing)next();},Math.max(4000,text.length*130)/sp+2500);}else sched(0);
    if(last){ctx.q={v:1,tags:T.tags,diff:1,score:1,qt:'T',eq:T.name};}}
  draw();
  return{stop};
}
const LVS2=[['Operate: same base, spot it',['SB1']],['Operate: same base, rewrite a power',['SB2']],['Operate: log ⇄ power, translate',['LC1']],['Operate: log ⇄ power, find the value',['LC2']],['Operate: index laws, choose the law',['IL1']],['Operate: index laws, in a chain',['IL2']],['Operate: different bases, then laws',['IL3']],['Operate: roots and fractional indices',['IL4']],['Operate: + − × ÷ on both sides',['O4']],['Operate: two-step + − × ÷',['O5']],['Solve with operations',['S1']],['Solve with operations',['S2']],['Solve with operations',['S3','S4']],['Solve with operations',['S5','S6']]];
const stg2=([sk,pool])=>{const d=Math.round(clamp(pool.reduce((t,k)=>t+D[k][0],0)/pool.length));return[sk+' · '+(d<=3?'easy':d<=6?'medium':'hard'),pool];};
const LV=LVS.map(stg2).concat(LVS2.map(stg2));
const POOL=LV.map(l=>l[1]);
const plain=h=>String(h).replace(/<sup>/g,'^(').replace(/<\/sup>/g,')').replace(/<\/i><i>/g,'/').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const qq=(key,cur)=>{const m=D[cur.k||key];if(!m)return null;return{v:1,tags:[...m[1]].sort(),diff:m[0],score:m[0],qt:cur.k||key,eq:plain(cur.q)};};
const qmeta=lv=>{const pool=[...new Set(POOL[lv-1])],ms=pool.map(k=>D[k]),all=new Set(ms.flatMap(m=>m[1])),tags=[...all].filter(t=>ms.every(m=>m[1].includes(t))).sort(),
  sometimes=[...all].filter(t=>!tags.includes(t)).sort(),d=ms.reduce((a,m)=>a+m[0],0)/ms.length;
  return{tags,sometimes,types:pool,diff:Math.round(clamp(d)),score:Math.round(clamp(d)*10)/10};};
/* Power Balance is split into three games: Power Balance (powers and indices), Log Lab (logarithms) and Standard Form Sprint (standform.js).
   Growth and decay now live in Percent Shop.  Levels are picked by name. */
const IS_LOG=n=>/^(Index form and log form|Log |Logs|Special logs|Negative and fractional logs|Find the base|Solve index equations with logs|Solve log equations|Fractional log values|Change of base|Review logs|Mixed logs and laws|Mixed log equations|Hard log equations|Final challenge|Operate: log)/.test(n);
const IS_GONE=n=>/^(Powers of 10 and ordinary numbers|Into standard form|Multiplying in standard form|Doubling and tripling|Halving|Compound interest|Review real-life powers)/.test(n);
const splitLV=pred=>LV.map((l,i)=>i).filter(i=>!IS_GONE(LV[i][0])&&pred(LV[i][0]));
const dOf=i=>{const n=LV[i][0];return /easy$/.test(n)?0:/medium$/.test(n)?1:2;};
const IDX_I=splitLV(n=>!IS_LOG(n)),LOG_I=splitLV(IS_LOG).sort((a,b)=>dOf(a)-dOf(b)||a-b);
window.__ix={TUTS,QT,POOL,D,LV,IDX_I,LOG_I,solve:{sCan,sApply,sEq,sWhy},spokenT};
const HOW='Stuck? Tap “🎓 Show me how” under any question for a short animated lesson with a voice guide. Operate levels: practise one skill at a time by tapping the right choice at each step; the working builds up as you go. The last two Operate questions use the equation menu. Solve questions: tap the equation to open the operations menu (you type the base, power or number yourself), then type x. Index levels: type the missing number (− for negative, / for a fraction). Build questions: drag ×a or ÷a blocks onto the right pan (some questions also have ( )ⁿ and √ buttons that act on the whole pan), then press Check.';
const GAME=(id,name,emoji,color,idx,desc,skills,art,win)=>REG.push({id,name,emoji,color,cat:'Algebra',
 qmeta:lv=>qmeta(idx[lv-1]+1),desc,skills,levels:idx.map(i=>LV[i][0]),how:HOW,art,
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[idx[lv-1]],parse:num,slash:true,minus:true,dot:true,compact:true,winTitle:win});}});
GAME('indices','Power Balance','🔋','#0b7285',IDX_I,
 'Powers and indices on a balance. See why n⁰ = 1, why negative indices flip, what a fractional index means, and how the index laws work. Solve index equations step by step.',
 ['powers and roots','zero, negative and fractional indices','index laws','index equations'],'<div class="minibal">🔋</div>','Power player!');
GAME('logs','Log Lab','🪵','#862e9c',LOG_I,
 'Logarithms on a balance (extension beyond GCSE). Count blocks to find log values, swap between index form and log form, use the log laws, and solve log equations.',
 ['index form and log form','log values','log laws','log equations'],'<div class="minibal">🪵</div>','Log legend!');
})();
