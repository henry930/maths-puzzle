(function(){
const SETS1=['x','y','a','n','m','t'],SETS2=[['x','y'],['a','b'],['m','n'],['p','q'],['x','z'],['c','d'],['s','t'],['u','v']],SETS3=[['x','y','z'],['a','b','c'],['p','q','r'],['l','m','n']];
const r=(a,b)=>R(a,b),gcd=(a,b)=>b?gcd(b,a%b):a,gcdAll=a=>a.reduce(gcd);
const facs=n=>{const o=[];for(let i=1;i<=n;i++)if(n%i===0)o.push(i);return o;};
const SUP={2:'²',3:'³'},sup=e=>e===1?'':(SUP[e]||'^'+e);
const vs=p=>Object.keys(p).sort().map(k=>k+sup(p[k])).join('');
function fmtT(t,first,spaced){const neg=t.c<0,ac=Math.abs(t.c),v=vs(t.p),body=v?(ac===1?'':ac)+v:String(ac);
  if(first||!spaced)return(neg?'−':(first?'':'+'))+body;return(neg?' − ':' + ')+body;}
const fmtExpr=ts=>ts.map((t,i)=>fmtT(t,i===0,true)).join('');
const divT=(a,b)=>{const p={};for(const k in a.p){const e=a.p[k]-(b.p[k]||0);if(e>0)p[k]=e;}return{c:a.c/b.c,p};};
function parseMono(s,L){
  s=s.replace(/[−–]/g,'-').replace(/\s/g,'').replace(/²/g,'^2').replace(/³/g,'^3').replace(/^\+/,'');
  const lc=L.join('');const m=s.match(new RegExp('^(-?)(\\d*)((?:['+lc+'](?:\\^[2-9])?)*)$'));
  if(!m||(m[2]===''&&!m[3]))return null;
  const p={};const re=new RegExp('(['+lc+'])(\\^([2-9]))?','g');let x;
  while((x=re.exec(m[3])))p[x[1]]=(p[x[1]]||0)+(x[3]?+x[3]:1);
  return{c:(m[2]===''?1:+m[2])*(m[1]?-1:1),p};
}
const sameT=(a,b)=>{if(!a||a.c!==b.c)return false;const ka=Object.keys(a.p),kb=Object.keys(b.p);return ka.length===kb.length&&ka.every(k=>a.p[k]===b.p[k]);};
/* ---------- levels ---------- */
const LV=[
 {n:'Numbers only: 6x + 9',nT:2,H:[2,5],cv:[''],pool:['x',''],neg:0,L:1},
 {n:'Numbers only · with minus',nT:2,H:[2,6],cv:[''],pool:['x',''],neg:1,L:1},
 {n:'Numbers only · bigger numbers',nT:2,H:[6,12],cv:[''],pool:['x',''],neg:1,L:1},
 {n:'Numbers only · two letters',nT:2,H:[2,8],cv:[''],pool:['x','y'],neg:1,L:2},
 {n:'Take out the letter: x² + 3x',nT:2,H:[1,1],cv:['x'],pool:['x',''],neg:0,L:1},
 {n:'Number AND letter: 4x² + 6x',nT:2,H:[2,6],cv:['x'],pool:['x',''],neg:1,L:1},
 {n:'Two letters: 6xy + 9x',nT:2,H:[2,6],cv:['x'],pool:['y',''],neg:1,L:2},
 {n:'Three terms · numbers only',nT:3,H:[2,6],cv:[''],pool:['xx','x',''],neg:1,L:1},
 {n:'Three terms · with a letter',nT:3,H:[2,6],cv:['x'],pool:['xx','x',''],neg:1,L:1},
 {n:'A squared letter: x²',nT:2,H:[1,6],cv:['xx'],pool:['x','','y'],neg:1,L:2},
 {n:'Either letter can be taken out',nT:2,H:[2,8],cv:['x','y'],pool:['x','y','xy',''],neg:1,L:2},
 {n:'Take out xy',nT:2,H:[1,8],cv:['xy'],pool:['x','y','xy',''],neg:1,L:2},
 {n:'Three terms · two letters',nT:3,H:[2,6],cv:['x','y','xy'],pool:['x','y','xy',''],neg:1,L:2},
 {n:'Bigger numbers · up to 12',nT:3,H:[6,12],cv:['x','y','xy'],pool:['x','y','xy','xx',''],neg:1,L:2},
 {n:'Four terms',nT:4,H:[2,6],cv:['x'],pool:['xx','x','y',''],neg:1,L:2},
 {n:'Four terms · two letters',nT:4,H:[2,8],cv:['x','y','xy'],pool:['x','y','xy','xx','yy',''],neg:1,L:2},
 {n:'Squares and products',nT:3,H:[2,8],cv:['xx','xy','yy'],pool:['x','y','',],neg:1,L:2},
 {n:'Boss: anything goes!',nT:4,H:[2,12],cv:['x','y','xy','xx'],pool:['x','y','xy','xx','yy',''],neg:1,L:2},
 /* levels 19+: bigger numbers, mostly-negative terms, five terms, three letters */
 {n:'Bigger numbers · up to 20',nT:2,H:[12,20],cv:['x','y','xy',''],pool:['x','y','xy',''],neg:1,L:2},
 {n:'Bigger numbers · three terms',nT:3,H:[12,20],cv:['x','y','xy','xx'],pool:['x','y','xy','xx',''],neg:1,L:2},
 {n:'Mostly minus signs · three terms',nT:3,H:[2,9],cv:['x','y','xy',''],pool:['x','y','xy','xx',''],neg:2,L:2},
 {n:'Mostly minus signs · four terms',nT:4,H:[2,9],cv:['x','y','xy','xx'],pool:['x','y','xy','xx','yy',''],neg:2,L:2},
 {n:'Five terms',nT:5,H:[2,6],cv:['x','y','xy'],pool:['x','y','xy','xx','yy',''],neg:1,L:2},
 {n:'Cubes and squares',nT:4,H:[2,8],cv:[''],pool:['xxx','xx','x',''],neg:1,L:1},
 {n:'Challenge: three letters · 2 terms',nT:2,H:[2,6],cv:['x','y','z','xy','xz','yz','xyz'],pool:['x','y','z','xy','xz','yz',''],neg:1,L:3},
 {n:'Challenge: three letters · 3 terms',nT:3,H:[2,6],cv:['x','y','z','xy','xz','yz','xyz'],pool:['x','y','z','xy','xz','yz',''],neg:1,L:3},
 {n:'Challenge: three letters with squares',nT:3,H:[2,6],cv:['x','y','z','xy','xz','yz','xx'],pool:['x','y','z','xx','yy','zz','xy',''],neg:1,L:3},
 {n:'Boss 2: anything goes!',nT:[3,5],H:[2,20],cv:['x','y','xy','xx','yy',''],pool:['x','y','xy','xx','yy','xyy','xxy',''],neg:2,L:2}
];
/* ---- more questions: every common-factor question type (number / letter / both, squares, two and three letters, cubes, negative terms, 2 to 5 terms, bigger numbers).
   These are listed after the first 28 so saved progress keeps its meaning. Each is named “skill · easy|medium|hard” (the word is added from the question tags, see qtags.js). ---- */
LV.push(
 {n:"Common number factor",s:"Common number factor",nT:2,H:[2,5],cv:[''],pool:['x',''],neg:0,L:1},
 {n:"Common number factor",s:"Common number factor",nT:2,H:[6,12],cv:[''],pool:['x',''],neg:0,L:1},
 {n:"Common number factor",s:"Common number factor",nT:2,H:[12,20],cv:[''],pool:['x',''],neg:0,L:1},
 {n:"Common number factor",s:"Common number factor",nT:2,H:[12,20],cv:[''],pool:['x',''],neg:2,L:1},
 {n:"Common letter factor",s:"Common letter factor",nT:2,H:[1,1],cv:['x'],pool:['x',''],neg:0,L:2},
 {n:"Common number factor",s:"Common number factor",nT:3,H:[2,5],cv:[''],pool:['xx','x',''],neg:0,L:1},
 {n:"Common number factor",s:"Common number factor",nT:3,H:[6,12],cv:[''],pool:['xx','x',''],neg:0,L:1},
 {n:"Common number factor",s:"Common number factor",nT:3,H:[2,5],cv:[''],pool:['xx','x',''],neg:2,L:1},
 {n:"Common number factor",s:"Common number factor",nT:3,H:[6,12],cv:[''],pool:['xx','x',''],neg:2,L:1},
 {n:"Two-letter factor",s:"Two-letter factor",nT:2,H:[1,1],cv:['xy'],pool:['x','y','xy',''],neg:0,L:2},
 {n:"Common number factor",s:"Common number factor",nT:3,H:[12,20],cv:[''],pool:['xx','x',''],neg:2,L:1},
 {n:"Two-letter factor",s:"Two-letter factor",nT:2,H:[1,1],cv:['xy'],pool:['x','y','xy',''],neg:2,L:2},
 {n:"Common number factor",s:"Common number factor",nT:4,H:[6,12],cv:[''],pool:['xxx','xx','x',''],neg:0,L:1},
 {n:"Squared letter factor",s:"Squared letter factor",nT:2,H:[1,1],cv:['xx'],pool:['x','','y'],neg:0,L:2},
 {n:"Common number factor",s:"Common number factor",nT:4,H:[12,20],cv:[''],pool:['xxx','xx','x',''],neg:0,L:1},
 {n:"Common number factor",s:"Common number factor",nT:4,H:[2,5],cv:[''],pool:['xxx','xx','x',''],neg:2,L:1},
 {n:"Two-letter factor",s:"Two-letter factor",nT:2,H:[2,5],cv:['xy'],pool:['x','y','xy',''],neg:0,L:2},
 {n:"Either letter factor",s:"Either letter factor",nT:2,H:[2,5],cv:['x','y'],pool:['x','y','xy',''],neg:1,L:2},
 {n:"Common number factor",s:"Common number factor",nT:4,H:[6,12],cv:[''],pool:['xxx','xx','x',''],neg:2,L:1},
 {n:"Two-letter factor",s:"Two-letter factor",nT:3,H:[1,1],cv:['xy'],pool:['x','y','xy',''],neg:0,L:2},
 {n:"Squared letter factor",s:"Squared letter factor",nT:2,H:[1,1],cv:['xx'],pool:['x','','y'],neg:2,L:2},
 {n:"Cubes",s:"Cubes",nT:2,H:[1,1],cv:['xxx'],pool:['','y','yy'],neg:1,L:2},
 {n:"Either letter factor",s:"Either letter factor",nT:2,H:[2,5],cv:['x','y'],pool:['x','y','xy',''],neg:2,L:2},
 {n:"Either letter factor",s:"Either letter factor",nT:2,H:[12,20],cv:['x','y'],pool:['x','y','xy',''],neg:1,L:2},
 {n:"Number and letter factor",s:"Number and letter factor",nT:2,H:[6,12],cv:['x','y'],pool:['x','y','xy',''],neg:2,L:2},
 {n:"Squared letter factor",s:"Squared letter factor",nT:2,H:[2,5],cv:['xx'],pool:['x','','y'],neg:0,L:2},
 {n:"Two-letter factor",s:"Two-letter factor",nT:3,H:[1,1],cv:['xy'],pool:['x','y','xy',''],neg:2,L:2},
 {n:"Three letters",s:"Three letters",nT:2,H:[2,5],cv:['x','y','z','xy','xz','yz','xyz'],pool:['x','y','z','xy','xz','yz',''],neg:0,L:3},
 {n:"Two-letter factor",s:"Two-letter factor",nT:2,H:[6,12],cv:['xy'],pool:['x','y','xy',''],neg:2,L:2},
 {n:"Cubes",s:"Cubes",nT:2,H:[2,5],cv:['xxx'],pool:['','y','yy'],neg:0,L:2},
 {n:"Squared letter factor",s:"Squared letter factor",nT:2,H:[6,12],cv:['xx'],pool:['x','','y'],neg:0,L:2},
 {n:"Squared letter factor",s:"Squared letter factor",nT:2,H:[2,5],cv:['xx'],pool:['x','','y'],neg:2,L:2},
 {n:"Squared letter factor",s:"Squared letter factor",nT:3,H:[1,1],cv:['xx'],pool:['x','','y'],neg:0,L:2},
 {n:"Cubes",s:"Cubes",nT:3,H:[1,1],cv:['xxx'],pool:['','y','yy'],neg:0,L:2},
 {n:"Number and letter factor",s:"Number and letter factor",nT:3,H:[2,9],cv:['x','y'],pool:['x','y','xy','xx',''],neg:0,L:2},
 {n:"Cubes",s:"Cubes",nT:2,H:[2,5],cv:['xxx'],pool:['','y','yy'],neg:1,L:2},
 {n:"Two-letter factor",s:"Two-letter factor",nT:4,H:[1,1],cv:['xy'],pool:['x','y','xy',''],neg:0,L:2},
 {n:"Squared letter factor",s:"Squared letter factor",nT:2,H:[6,12],cv:['xx'],pool:['x','','y'],neg:2,L:2},
 {n:"Cubes",s:"Cubes",nT:3,H:[1,1],cv:['xxx'],pool:['','y','yy'],neg:1,L:2},
 {n:"Either letter factor",s:"Either letter factor",nT:3,H:[2,5],cv:['x','y'],pool:['x','y','xy','xx',''],neg:1,L:2},
 {n:"Two-letter factor",s:"Two-letter factor",nT:3,H:[6,12],cv:['xy'],pool:['x','y','xy',''],neg:0,L:2},
 {n:"Either letter factor",s:"Either letter factor",nT:3,H:[2,5],cv:['x','y'],pool:['x','y','xy','xx',''],neg:2,L:2},
 {n:"Number and letter factor",s:"Number and letter factor",nT:3,H:[2,9],cv:['x','y'],pool:['x','y','xy','xx',''],neg:2,L:2},
 {n:"Common letter factor",s:"Common letter factor",nT:4,H:[1,1],cv:['x'],pool:['xx','x','y',''],neg:2,L:2},
 {n:"Common number factor",s:"Common number factor",nT:5,H:[6,12],cv:[''],pool:['xxx','xx','x','','y'],neg:0,L:1},
 {n:"Either letter factor",s:"Either letter factor",nT:3,H:[12,20],cv:['x','y'],pool:['x','y','xy','xx',''],neg:1,L:2},
 {n:"Common number factor",s:"Common number factor",nT:5,H:[12,20],cv:[''],pool:['xxx','xx','x','','y'],neg:0,L:1},
 {n:"Common number factor",s:"Common number factor",nT:5,H:[2,5],cv:[''],pool:['xxx','xx','x','','y'],neg:2,L:1},
 {n:"Squared letter factor",s:"Squared letter factor",nT:3,H:[2,5],cv:['xx'],pool:['x','','y'],neg:0,L:2},
 {n:"Three letters",s:"Three letters",nT:3,H:[2,5],cv:['x','y','z','xy','xz','yz','xyz'],pool:['x','y','z','xy','xz','yz',''],neg:0,L:3},
 {n:"Either letter factor",s:"Either letter factor",nT:3,H:[12,20],cv:['x','y'],pool:['x','y','xy','xx',''],neg:2,L:2},
 {n:"Squared letter factor",s:"Squared letter factor",nT:4,H:[1,1],cv:['xx'],pool:['x','','y','xy'],neg:0,L:2},
 {n:"Three letters",s:"Three letters",nT:3,H:[2,9],cv:['x','y','z','xy','xz','yz','xyz'],pool:['x','y','z','xy','xz','yz',''],neg:0,L:3},
 {n:"Common letter factor",s:"Common letter factor",nT:5,H:[1,1],cv:['x'],pool:['xx','x','y','xy',''],neg:0,L:2},
 {n:"Cubes",s:"Cubes",nT:3,H:[2,5],cv:['xxx'],pool:['','y','yy'],neg:1,L:2},
 {n:"Squared letter factor",s:"Squared letter factor",nT:3,H:[6,12],cv:['xx'],pool:['x','','y'],neg:0,L:2},
 {n:"Common number factor",s:"Common number factor",nT:5,H:[12,20],cv:[''],pool:['xxx','xx','x','','y'],neg:2,L:1},
 {n:"Squared letter factor",s:"Squared letter factor",nT:3,H:[2,5],cv:['xx'],pool:['x','','y'],neg:2,L:2},
 {n:"Two-letter factor",s:"Two-letter factor",nT:4,H:[6,12],cv:['xy'],pool:['x','y','xy',''],neg:0,L:2},
 {n:"Either letter factor",s:"Either letter factor",nT:4,H:[2,5],cv:['x','y'],pool:['x','y','xy','xx','yy',''],neg:1,L:2},
 {n:"Three letters",s:"Three letters",nT:3,H:[2,9],cv:['x','y','z','xy','xz','yz','xyz'],pool:['x','y','z','xy','xz','yz',''],neg:2,L:3},
 {n:"Number and letter factor",s:"Number and letter factor",nT:4,H:[2,5],cv:['x','y'],pool:['x','y','xy','xx','yy',''],neg:2,L:2},
 {n:"Number and letter factor",s:"Number and letter factor",nT:4,H:[2,9],cv:['x','y'],pool:['x','y','xy','xx','yy',''],neg:2,L:2},
 {n:"Common letter factor",s:"Common letter factor",nT:5,H:[1,1],cv:['x'],pool:['xx','x','y','xy',''],neg:2,L:2},
 {n:"Two-letter factor",s:"Two-letter factor",nT:4,H:[6,12],cv:['xy'],pool:['x','y','xy',''],neg:2,L:2},
 {n:"Either letter factor",s:"Either letter factor",nT:4,H:[12,20],cv:['x','y'],pool:['x','y','xy','xx','yy',''],neg:1,L:2},
 {n:"Either letter factor",s:"Either letter factor",nT:4,H:[12,20],cv:['x','y'],pool:['x','y','xy','xx','yy',''],neg:2,L:2},
 {n:"Three letters",s:"Three letters",nT:4,H:[2,5],cv:['x','y','z','xy','xz','yz','xyz'],pool:['x','y','z','xy','xz','yz',''],neg:0,L:3},
 {n:"Squared letter factor",s:"Squared letter factor",nT:4,H:[6,12],cv:['xx'],pool:['x','','y','xy'],neg:0,L:2},
 {n:"Squared letter factor",s:"Squared letter factor",nT:4,H:[2,5],cv:['xx'],pool:['x','','y','xy'],neg:2,L:2},
 {n:"Three letters",s:"Three letters",nT:4,H:[2,9],cv:['x','y','z','xy','xz','yz','xyz'],pool:['x','y','z','xy','xz','yz',''],neg:2,L:3},
 {n:'Factorising by grouping',s:'Factorising by grouping',grp:'G1'},{n:'Factorising by grouping',s:'Factorising by grouping',grp:'G2'},{n:'Factorising by grouping',s:'Factorising by grouping',grp:'G3'},
 {n:'Factorising by grouping',s:'Factorising by grouping',grp:'G4'},{n:'Factorising by grouping',s:'Factorising by grouping',grp:'G5'},{n:'Factorising by grouping',s:'Factorising by grouping',grp:'G6'}
);
/* ---- factorising by grouping (H): four terms  AC·uv + AD·u + BC·v + BD  =  (A·u + B)(C·v + D); the player fills the two missing numbers ---- */
const gnum=t=>{const v=parseFloat(t);return isNaN(v)?null:{v,n:null,d:1};};
const GRP={ // key: [A range, C range, sign of B, sign of D]
 G1:[[1,1],[1,1],1,1],G2:[[1,1],[1,1],1,-1],G3:[[1,1],[1,1],-1,1],G4:[[2,4],[1,1],1,1],G5:[[2,3],[2,3],1,1],G6:[[2,4],[1,1],-1,1]};
const GQT={};
Object.keys(GRP).forEach(k=>{GQT[k]=()=>{
  const[ar,cr,sb,sd]=GRP[k],[u,v]=pick(SETS2);let A,B,C,D;
  do{A=r(ar[0],ar[1]);C=r(cr[0],cr[1]);B=r(1,6);D=r(1,6);}while(gcd(A,B)!==1||gcd(C,D)!==1||(A===C&&B===D&&k==='G5'));
  const bS=sb*B,dS=sd*D,terms=[{c:A*C,p:{[u]:1,[v]:1}},{c:A*dS,p:{[u]:1}},{c:bS*C,p:{[v]:1}},{c:bS*dS,p:{}}];
  const l1=A===1?u:A+u,l2=C===1?v:C+v,sg=x=>x<0?'−':'+';
  const pair1=fmtExpr([terms[0],terms[1]]),pair2=fmtExpr([terms[2],terms[3]]);
  const inner=fmtExpr([{c:C,p:{[v]:1}},{c:dS,p:{}}]);
  return{vis:`<div class="ch-big">🧩</div><div class="ch-cap">${fmtExpr(terms)}</div>`,
   q:`Factorise by grouping: <b>${fmtExpr(terms)}</b>`,
   parts:[{lab:'first number',ans:B},{lab:'second number',ans:D}],pshow:sl=>`(${l1} ${sg(bS)} ${sl[0]})(${l2} ${sg(dS)} ${sl[1]})`,
   ex:`Group in pairs: (${pair1}) + (${pair2}). Take out ${fmtT({c:A,p:{[u]:1}},true)} from the first pair and ${bS<0?'−':''}${B} from the second: ${fmtT({c:A,p:{[u]:1}},true)}(${inner}) ${sg(bS)} ${B}(${inner}). The bracket (${inner}) matches, so the answer is (${l1} ${sg(bS)} ${B})(${l2} ${sg(dS)} ${D}).`};};});
const cnt=s=>{const p={};for(const ch of s)p[ch]=(p[ch]||0)+1;return p;};
function gen(spec){
  for(let at=0;at<500;at++){
    const nT=Array.isArray(spec.nT)?r(spec.nT[0],spec.nT[1]):spec.nT;
    const H=r(spec.H[0],spec.H[1]),cvS=spec.cv[r(0,spec.cv.length-1)],cv=cnt(cvS);
    const pool=spec.pool.slice(),shapes=[];
    while(shapes.length<nT&&pool.length){shapes.push(pool.splice(r(0,pool.length-1),1)[0]);}
    if(shapes.length<nT)continue;
    const sh=shapes.map(cnt);
    let ok=true;for(const k in cv){if(!sh.some(s=>!s[k]))ok=false;} // keep the common power exactly what we chose
    // letters shared by every shape beyond cv would increase the common factor
    const all=new Set(shapes.join('').split(''));for(const k of all){if(sh.every(s=>s[k])&&!cv[k])ok=false;}
    if(!ok)continue;
    const ks=shapes.map(()=>r(1,7));if(gcdAll(ks)!==1)continue;
    const terms=shapes.map((s,i)=>{const p={};for(const k in cv)p[k]=(p[k]||0)+cv[k];for(const k in sh[i])p[k]=(p[k]||0)+sh[i][k];return{c:H*ks[i],p};});
    if(terms.some(t=>Object.values(t.p).some(e=>e>3)))continue;
    terms.sort((a,b)=>Object.values(b.p).reduce((x,y)=>x+y,0)-Object.values(a.p).reduce((x,y)=>x+y,0)||vs(a.p).localeCompare(vs(b.p)));
    terms.forEach((t,i)=>{if(i>0&&spec.neg&&Math.random()<(spec.neg===2?.85:.5))t.c=-t.c;});
    return{terms,H,cv};
  }
  return null;
}
window.__fx={LV,gen,fmtExpr,parseMono,GQT};
const mulT=(a,b)=>{const p=Object.assign({},a.p);for(const k in b.p)p[k]=(p[k]||0)+b.p[k];return{c:a.c*b.c,p};};
const blkT=s=>{if(/^\d+$/.test(s))return{c:+s,p:{}};const m=s.match(/^([a-z])([²³]?)$/);return{c:1,p:{[m[1]]:m[2]==='²'?2:m[2]==='³'?3:1}}};
const reqOf=t=>{const o=facs(Math.abs(t.c)).filter(n=>n>1).map(String);for(const k of Object.keys(t.p).sort())for(let e=1;e<=t.p[k];e++)o.push(k+sup(e));return o;};
const divides=(b,t)=>Math.abs(t.c)%b.c===0&&Object.keys(b.p).every(k=>(t.p[k]||0)>=b.p[k]);
const common=ts=>{const c=gcdAll(ts.map(t=>Math.abs(t.c))),p={};Object.keys(ts[0].p).forEach(k=>{const e=Math.min(...ts.map(t=>t.p[k]||0));if(e>0)p[k]=e;});return{c,p};};

function factAnim(box,api){
  box.innerHTML=`<div class="fi"><div class="fi-scene" id="fis"><div class="fi-l1"><span class="fi-t" id="fi1"></span><span class="fi-pl">+</span><span class="fi-t" id="fi2"></span></div><div class="fi-l2" id="fil2"></div>
   <div class="fi-padw" id="fip"><div class="fi-ttl">Factors of <b>30x</b> <span class="fi-ty" id="fity"></span></div><div class="fi-pad"><i>7</i><i>8</i><i>9</i><i>4</i><i>5</i><i>6</i><i>1</i><i>2</i><i>3</i><i>⌫</i><i>0</i><i>✓</i></div></div><span class="fi-hand" id="fih">👆</span>
   <div class="fi-start" id="fist" hidden><button id="fisb">🔊 Tap to start</button></div></div>
   <div class="fi-cap" id="fic"></div><div class="fi-dots" id="fid"></div>
   <div class="fi-end" id="fie" hidden><button class="fi-go" id="figo">▶ Let's play!</button><button class="fi-rp" id="firp">↻ Watch again</button></div></div>`;
  const q=id=>box.querySelector('#'+id),scene=q('fis'),t1=q('fi1'),t2=q('fi2'),l2=q('fil2'),pad=q('fip'),hand=q('fih'),cap=q('fic'),dots=q('fid'),end=q('fie'),st=q('fist'),vb=api.voiceBtn,ty=q('fity');
  let tm=[],stopped=false,gen=0;
  const SS=window.speechSynthesis,CAN=!!(SS&&window.SpeechSynthesisUtterance);
  let voiceOn=CAN;try{if(localStorage.getItem('pz-voice')==='0')voiceOn=false;}catch(e){}
  const AU=api.audio,dbg=m=>{try{api.onDebug&&api.onDebug(m);}catch(e){}};
  const SILENT='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABAAZGF0YQAAAAA=';
  const unlock=()=>{try{AU.src=SILENT;const p=AU.play();if(p&&p.catch)p.catch(()=>{});}catch(e){}};
  let blocked=false,curA=null;
  dots.innerHTML='<i></i><i></i><i></i><i></i><i></i><i></i><i></i>';
  const dot=n=>[...dots.children].forEach((d,i)=>d.classList.toggle('on',i<=n));
  const pop=e=>{e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop');};
  const go=(el,dx,dy)=>{const r=el.getBoundingClientRect(),c=scene.getBoundingClientRect();hand.style.left=(r.left-c.left+r.width/2-16+(dx||0))+'px';hand.style.top=(r.top-c.top+r.height*.6+(dy||0))+'px';};
  const tap=()=>{hand.classList.remove('tap');void hand.offsetWidth;hand.classList.add('tap');};
  const vbLabel=()=>{if(!CAN){vb.style.display='none';return;}vb.textContent=voiceOn?'🔊 Voice on':'🔇 Voice off';};
  function pickVoice(){const vs=SS.getVoices().filter(v=>/^en/i.test(v.lang));if(!vs.length)return null;
    const score=v=>(/en-GB/i.test(v.lang)?4:/en-US|en-AU|en-IE|en-IN/i.test(v.lang)?2:0)
      +(/natural|neural|online|premium|enhanced|siri/i.test(v.name)?6:0)
      +(/google|samantha|serena|daniel|karen|libby|sonia|aria|jenny|ava|allison|moira|tessa|kate|stephanie/i.test(v.name)?3:0)
      -(/espeak|compact|novelty|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|pipe organ|trinoids|whisper|zarvox|albert|fred|junior|kathy|ralph/i.test(v.name)?8:0)
      +(v.localService===false?1:0);
    return vs.slice().sort((a,b)=>score(b)-score(a))[0];}
  const at=(ms,fn)=>tm.push(setTimeout(()=>{if(!stopped)fn();},ms));
  const STEPS=[
   {say:"Hi there! Today, we're going to learn something super cool... how to factorise! Let's try thirty x plus twenty five.",cap:'Factorise 30x + 25',min:4200,d:0,do(){end.hidden=true;st.hidden=true;t1.className='fi-t';t2.className='fi-t';t1.innerHTML='30x';t2.innerHTML='25';l2.className='fi-l2';l2.innerHTML='';pad.className='fi-padw';ty.textContent='';hand.style.left='62%';hand.style.top='58%';hand.style.opacity=0;}},
   {say:"First, tap a term.",cap:'① Tap a term',min:3600,d:1,do(){hand.style.opacity=1;at(500,()=>go(t1));at(1800,()=>{tap();t1.classList.add('sel');});}},
   {say:"A number pad pops up! Now type one of its factors. Five divides thirty, so tap five.",cap:'② Type a factor: 5',min:6000,d:2,do(){at(300,()=>pad.classList.add('on'));at(2600,()=>go(q('fip').querySelectorAll('.fi-pad i')[4]));at(4000,()=>{tap();q('fip').querySelectorAll('.fi-pad i')[4].classList.add('hit');ty.textContent='5';});}},
   {say:"Then tap the tick... and look! Thirty x turns into five times six x! Wow!",cap:'30x = 5 × 6x',min:5000,d:3,do(){at(900,()=>go(q('fip').querySelectorAll('.fi-pad i')[11]));at(2000,()=>{tap();pad.className='fi-padw';t1.classList.remove('sel');t1.innerHTML='5 × 6x';pop(t1);hand.style.opacity=0;});}},
   {say:"Now, tap the other term.",cap:'③ Tap the other term',min:3400,d:3,do(){hand.style.opacity=1;at(400,()=>go(t2));at(1700,()=>tap());}},
   {say:"Five divides twenty five too, so it splits all by itself! You don't even need the number pad!",cap:'5 fits here too — it splits by itself!',min:5600,d:4,do(){t2.innerHTML='5 × 5';pop(t2);}},
   {say:"When every term has the same factor... that factor glows green!",cap:'④ The same factor in every term turns green',min:5000,d:5,do(){t1.innerHTML='<i class="fi-g">5</i> × 6x';t2.innerHTML='<i class="fi-g">5</i> × 5';}},
   {say:"Tap a green factor.",cap:'⑤ Tap the green factor',min:3600,d:5,do(){at(500,()=>go(t1.querySelector('.fi-g')));at(1900,()=>tap());}},
   {say:"And ta-da! The expression is factorised! Five times, six x plus five.",cap:'30x + 25 = 5(6x + 5)',min:5000,d:6,do(){l2.innerHTML='= <b>5</b>(6x + 5)';l2.classList.add('on');pop(l2);hand.style.opacity=0;}},
   {say:"That's it! Keep going until nothing more can be taken out. You can do it! Good luck!",cap:'Keep going until nothing more can be taken out',min:4200,d:6,do(){end.hidden=false;}}
  ];
  const stopAudio=()=>{if(curA){try{curA.onended=null;curA.onerror=null;curA.pause();}catch(e){}curA=null;}};
  function speak(text,onDone,idx){
    let done=false;const fin=()=>{if(!done){done=true;onDone();}};
    if(idx!=null&&AU){ // recorded (pre-generated) voice first, through ONE shared audio element (unlocked by a tap)
      try{const a=AU;curA=a;
        const fallback=why=>{if(done)return;dbg('clip '+idx+' failed ('+why+') -> browser voice');stopAudio();speak(text,onDone,null);};
        a.onended=()=>{dbg('clip '+idx+' ended');fin();};a.onerror=()=>fallback('load error');
        a.src=(window.PZ_AUDIO&&window.PZ_AUDIO[idx])||(ROOT+'audio/factorise/'+idx+'.mp3');a.currentTime=0;a.volume=1;a.muted=false;
        const pr=a.play();dbg('clip '+idx+' play()');
        if(pr&&pr.catch)pr.catch(err=>{dbg('play blocked: '+(err&&err.name));if(err&&err.name==='NotAllowedError'){blocked=true;fin();}else fallback(err&&err.name);});
        at(Math.max(9000,text.length*200),fin);return;
      }catch(e){dbg('audio exception '+e);}
    }
    try{SS.cancel();const u=new SpeechSynthesisUtterance(text);const v=pickVoice();if(v){u.voice=v;u.lang=v.lang;}else u.lang='en-GB';u.rate=.95;u.pitch=1.02;u.volume=1;
      let started=false;u.onstart=()=>{started=true;};u.onend=fin;u.onerror=()=>{if(!started){blocked=true;}fin();};
      SS.speak(u);
      at(1800,()=>{if(!started&&!done){blocked=true;try{SS.cancel();}catch(e){}fin();}});
      at(Math.max(7000,text.length*170),fin);
    }catch(e){blocked=true;fin();}
  }
  function runFrom(i,myGen){
    if(stopped||myGen!==gen)return;
    if(i>=STEPS.length)return;
    const s=STEPS[i];s.do();cap.textContent=s.cap;dot(s.d);
    let proceed=false;const useV=voiceOn&&CAN&&!blocked;
    const next=()=>{if(proceed||myGen!==gen)return;proceed=true;at(useV?900:0,()=>runFrom(i+1,myGen));};
    if(useV)speak(s.say,()=>{if(blocked){st.hidden=false;gen++;tm.forEach(clearTimeout);tm=[];return;}next();},i);else at(s.min,next);
  }
  function run(){gen++;tm.forEach(clearTimeout);tm=[];stopAudio();if(CAN){try{SS.cancel();}catch(e){}}vbLabel();q('fis').querySelectorAll('.fi-pad i').forEach(k=>k.classList.remove('hit'));runFrom(0,gen);}
  vb.onclick=()=>{unlock();voiceOn=!voiceOn;blocked=false;try{localStorage.setItem('pz-voice',voiceOn?'1':'0');}catch(e){}vbLabel();run();};
  q('fisb').onclick=()=>{unlock();blocked=false;st.hidden=true;voiceOn=true;vbLabel();run();};
  q('figo').onclick=()=>api.close();
  q('firp').onclick=()=>{unlock();blocked=false;run();};
  vbLabel();unlock();setTimeout(()=>{if(!stopped)run();},300);
  return()=>{stopped=true;gen++;tm.forEach(clearTimeout);stopAudio();if(CAN){try{SS.cancel();}catch(e){}}};
}
REG.push({id:'factorise',name:'Factorise It!',emoji:'🧩',color:'#7048e8',cat:'Algebra',
 desc:'Factorise expressions like 30x + 25. Tap a number or letter and break it into factors (30x → 5 × 6x → 5 × 2 × 3x…). When the same factor shows up in every term, press Factorise. Repeat until it cannot be simplified any more.',skills:['factorising','highest common factor','algebra','prime factors'],
 levels:LV.map(l=>l.n),
 how:'Tap a part of a term and enter one of its factors on the number pad — a number, a letter, or both together (for 9n² you can enter 9, n, n² or 9n). It splits into factor × something, e.g. 30x → 5 × 6x. If the next term you tap has that same factor, it splits automatically; otherwise you enter its factor yourself. Tap any part again to split it further (6x → 2 × 3x). Tap a × to join two parts back together. A split only lasts about 30 seconds. When the same factor appears in EVERY term, the common factor turns green — tap it and the factorised expression appears on the next line. Keep going until nothing more can be taken out.',
 art:'<div class="minibal tx">6(2x+3)</div>',anim:factAnim,
 mount(root,lv,ctx){ctx=replayCtx(ctx,root);
  const spec=LV[lv-1];
  if(spec.grp)return mountQuiz(root,ctx,{single:true,game:'factorise',QT:GQT,pool:[spec.grp],parse:gnum,compact:true,winTitle:'Grouping star!'});
  let terms,orig,L,CF,chains,tok,selI,selJ,buf,steps,ended,lastBlk,lastI;const timers=[];
  root.innerHTML=`<div class="fx" id="fxr"><div class="fx-top" id="fxt"></div><div class="fx-stage" id="fxs"></div><div class="msg" id="fxm">&nbsp;</div>
   <div class="toolrow"><button class="btn alt" id="fxh">💡 Hint</button><button class="btn alt" id="fxn">New question ⏭</button></div></div><div class="fxp" id="fxpad" style="display:none"></div>`;
  const msg=h=>{const a=$('#fxm'),b=$('#fxpm');if(a)a.innerHTML=h||'&nbsp;';if(b)b.innerHTML=h||'&nbsp;';};
  const cp=ts=>ts.map(t=>({c:t.c,p:Object.assign({},t.p)}));
  const clearTimers=()=>{timers.splice(0).forEach(clearTimeout);};
  const absT=t=>({c:Math.abs(t.c),p:Object.assign({},t.p)});
  function build(){return seedBlock(ctx,'',build_);}function build_(){
    let q;do{q=gen(spec);}while(!q);
    const set=spec.L===1?[pick(SETS1)]:spec.L===3?pick(SETS3):pick(SETS2),mp={x:set[0],y:set[1]||set[0],z:set[2]||set[0]};
    terms=q.terms.map(t=>{const p={};for(const k in t.p){const nk=mp[k]||k;p[nk]=(p[nk]||0)+t.p[k];}return{c:t.c,p};});
    L=[...new Set(terms.flatMap(t=>Object.keys(t.p)))].sort();
    orig=cp(terms);ctx.q=tagFactorise(q);ctx.q.eq=fmtExpr(terms);CF={c:1,p:{}};steps=[];ended=false;selI=-1;selJ=-1;msg('');startRound();
  }
  function startRound(){lastBlk=null;lastI=-1;clearTimers();chains=terms.map(t=>[absT(t)]);tok=terms.map(()=>0);selI=-1;selJ=-1;buf='';render();closePad();}
  const shownBuf=()=>buf.replace(/\^2/g,'²').replace(/\^3/g,'³');
  const tkTxt=tk=>fmtT(tk,true);
  const leadOf=(t,i)=>t.c<0?(i===0?'−':'− '):(i===0?'':'+ ');
  function commonD(){
    if(!chains)return null;const keyOf=tk=>tkTxt(tk);
    const cnts=chains.map(ch=>{const m={};ch.forEach(tk=>{const k=keyOf(tk);m[k]=(m[k]||0)+1;});return m;});
    let D={c:1,p:{}},any=false;
    Object.keys(cnts[0]).forEach(k=>{const n=Math.min(...cnts.map(m=>m[k]||0));if(n>0){const tk=chains[0].find(x=>keyOf(x)===k);for(let r=0;r<n;r++){D=mulT(D,tk);any=true;}}});
    return any?D:null;
  }
  const commonBlk=()=>{const d=commonD();return d?fmtT(d,true):null;};
  function comMap(){ // which tokens are the common factor
    const d=ended?null:commonD();const res=chains.map(ch=>ch.map(()=>false));if(!d)return res;
    const cnts=chains.map(ch=>{const m={};ch.forEach(tk=>{const k=tkTxt(tk);m[k]=(m[k]||0)+1;});return m;});
    const need={};Object.keys(cnts[0]).forEach(k=>{const n=Math.min(...cnts.map(m=>m[k]||0));if(n>0)need[k]=n;});
    chains.forEach((ch,i)=>{const left=Object.assign({},need);ch.forEach((tk,j)=>{const k=tkTxt(tk);if(left[k]>0){left[k]--;res[i][j]=true;}});});
    return res;
  }
  const pills=ts=>{const cm=comMap();return ts.map((t,i)=>`<span class="fx-tw">${leadOf(t,i)}${chains[i].map((tk,j)=>`<span class="fx-tk${!ended&&i===selI&&j===selJ?' cur':''}${cm[i][j]?' com':''}" data-i="${i}" data-j="${j}">${tkTxt(tk)}</span>`).join('<span class="fx-x"> × </span>')}</span>`).join(' ');};
  function topHtml(){
    const btn='';
    let h=`<div class="fx-expr">${steps.length?fmtExpr(orig):pills(terms)+btn}</div>`;
    steps.forEach((s,k)=>{const last=k===steps.length-1;
      h+=`<div class="fx-step${last?' last':''}">= <span class="fx-out">${fmtT(s.CF,true)}</span>(${last&&!ended?pills(s.terms):fmtExpr(s.terms)})${last&&!ended?btn:''}</div>`;});
    return h;
  }
  function render(){
    $('#fxt').innerHTML=topHtml();updV();
    $('#fxt').querySelectorAll('.fx-tk').forEach(e=>e.onclick=()=>{if(e.classList.contains('com'))doFactorise();else tapToken(+e.dataset.i,+e.dataset.j);});
    $('#fxt').querySelectorAll('.fx-tw').forEach(w=>{const i=[...$('#fxt').querySelectorAll('.fx-tw')].indexOf(w);w.querySelectorAll('.fx-x').forEach((x,j)=>x.onclick=()=>merge(i,j));});
    $('#fxs').innerHTML=ended?`<div class="ex-res"><span class="ex-eq">Fully factorised! Nothing more can be taken out.</span></div>`:'';
  }
  function tapToken(i,j){
    if(ended)return;
    if(lastBlk&&i!==lastI){
      const tk=chains[i][j],key=fmtT(lastBlk,true),rest=divT(tk,lastBlk);
      if(!chains[i].some(x=>tkTxt(x)===key)&&divides(lastBlk,tk)&&!(rest.c===1&&!Object.keys(rest.p).length)){
        chains[i].splice(j,1,lastBlk,rest);touch(i);selI=-1;selJ=-1;buf='';closePad();render();
        const d=commonD();msg(d?`✅ ${fmtT(d,true)} is in every term — tap the green factor!`:`✅ ${key} is a factor of this term too: ${tkTxt(tk)} = ${key} × ${fmtT(rest,true)}`);return;}
    }
    openPad(i,j);
  }
  function openPad(i,j){
    if(ended)return;selI=i;selJ=j;buf='';const pad=$('#fxpad');
    pad.style.display='';$('#fxr').classList.add('padopen');
    pad.innerHTML=`<div class="fxp-h"><span class="fxp-t">Factors of <b>${tkTxt(chains[i][j])}</b></span><span class="fxp-v" id="fxv"></span><button class="fxp-x" id="fxx">✕</button></div><div class="msg" id="fxpm">&nbsp;</div><div class="ex-pad" id="fxk"></div>`;
    $('#fxx').onclick=closePad;
    ['7','8','9','del','4','5','6','sq2','1','2','3','sq3','0',...L].forEach(k=>{const b=el('button','key'+(k==='del'?' del':'')+(L.includes(k)?' var':''),k==='del'?'⌫':k==='sq2'?'²':k==='sq3'?'³':k);b.onclick=()=>press(k);$('#fxk').appendChild(b);});
    const ok=el('button','key ok','Add ✓');ok.style.gridColumn='1 / -1';ok.onclick=()=>press('ok');$('#fxk').appendChild(ok);
    render();
    setTimeout(()=>{const t=document.getElementById('fxt');if(t)window.scrollBy(0,t.getBoundingClientRect().top-12);},30);
  }
  function closePad(){const pad=$('#fxpad');if(!pad)return;pad.style.display='none';pad.innerHTML='';const r=$('#fxr');if(r)r.classList.remove('padopen');if(selI!==-1){selI=-1;selJ=-1;buf='';if(terms&&chains)render();}}
  function updV(){const v=document.getElementById('fxv');if(v)v.textContent=shownBuf();}
  function press(k){
    if(ended||selI<0||document.querySelector('.overlay'))return;
    if(k==='del')buf=/\^[23]$/.test(buf)?buf.slice(0,-2):buf.slice(0,-1);
    else if(k==='sq2'||k==='sq3'){if(/[a-z]$/.test(buf))buf+='^'+k[2];}
    else if(L.includes(k)){if(!buf.includes(k))buf+=k;}
    else if(k==='ok')return add();
    else if(/^\d$/.test(k)){if(!/[a-z]/.test(buf)&&buf.length<3)buf+=k;}
    updV();
  }
  function touch(i){const my=++tok[i];timers.push(setTimeout(()=>{if(tok[i]===my&&chains[i].length>1){chains[i]=[absT(terms[i])];render();}},30000));}
  function add(){
    const i=selI,j=selJ,tk=chains[i][j];
    const m=buf?parseMono(buf,L):null;
    if(!m||m.c<1){msg('Enter a number, letters, or both (like 9, n or 9n). Use ² for a square.');return;}
    const blk={c:m.c,p:m.p},canon=fmtT(blk,true);
    if(blk.c===1&&!Object.keys(blk.p).length){msg('1 divides everything, so it is no use here.');buf='';return updV();}
    if(!divides(blk,tk)){
      const bad=Math.abs(tk.c)%blk.c!==0?`${blk.c} does not divide ${tk.c} exactly.`:`${canon} is not part of ${tkTxt(tk)}.`;
      msg('❌ '+bad);ctx.log('wrong',{stage:'split',term:fmtT(terms[i],true),part:tkTxt(tk),typed:canon,type:'not_a_factor'});buf='';return updV();}
    const rest=divT(tk,blk);
    if(rest.c===1&&!Object.keys(rest.p).length){msg(`${canon} is the whole thing — enter a smaller factor.`);buf='';return updV();}
    chains[i].splice(j,1,blk,rest);lastBlk=blk;lastI=i;touch(i);buf='';selI=-1;selJ=-1;closePad();render();
    const d=commonD();msg(d?`✅ ${fmtT(d,true)} is in every term — tap the green factor!`:`✅ ${tkTxt(tk)} = ${canon} × ${fmtT(rest,true)}`);
  }
  function merge(i,j){
    if(ended)return;const a=chains[i][j],b=chains[i][j+1];if(!a||!b)return;
    chains[i].splice(j,2,mulT(a,b));if(chains[i].length>1)touch(i);selI=-1;selJ=-1;if(document.getElementById('fxpad').style.display!=='none')closePad();render();msg('');
  }
  function doFactorise(){
    const blk=commonD();if(!blk||ended)return;const cb=fmtT(blk,true);
    CF=mulT(CF,blk);terms=terms.map(t=>divT(t,blk));
    steps.push({CF:{c:CF.c,p:Object.assign({},CF.p)},terms:cp(terms)});clearTimers();
    const cm=common(terms);
    if(cm.c===1&&!Object.keys(cm.p).length){ended=true;selI=-1;closePad();render();msg(`✅ Factorised by ${cb} — nothing more to take out!`);return finish();}
    startRound();msg(`✅ Factorised by ${cb}. Is there more to take out?`);
  }
  function finish(){const res=`${fmtT(CF,true)}(${fmtExpr(terms)})`;
    ctx.timeout(()=>ctx.win('Factorised!',`${fmtExpr(orig)} = ${res}`,build,'New question'),1000);}
  $('#fxh').onclick=()=>msg('💡 Tap a part of a term and enter one of its factors (a number like 3, a letter like n, or both like 3n). Keep splitting until the SAME factor shows up in every term, then tap the green factor.');
  $('#fxn').onclick=build;
  ctx.cleanups&&ctx.cleanups.push(()=>{clearTimers();const p=document.getElementById('fxpad');if(p)p.remove();});
  ctx.keys=e=>{const k=e.key.toLowerCase();if(k==='escape')return closePad();if(/^[0-9]$/.test(k))press(k);else if(L&&L.includes(k))press(k);else if(k==='^')press('sq2');else if(k==='backspace')press('del');else if(k==='enter')press('ok');};
  window.__fxq=()=>({get terms(){return terms},get chains(){return chains},get ended(){return ended},get steps(){return steps},get CF(){return CF},press,select:openPad,tap:tapToken,close:closePad,common,commonBlk,factorise:doFactorise,merge,reqTok:(i,j)=>reqOf(chains[i][j]),expire:i=>{chains[i]=[absT(terms[i])];render();}});
  build();
 }});
})();
