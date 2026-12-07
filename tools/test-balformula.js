// node tools/test-balformula.js — checks the Balance Scale "Formulae" engine: every question can be solved, answers are right, and random moves never break the equation
const fs=require('fs'),vm=require('vm'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'..','src','balformula.js'),'utf8');
const BF=vm.runInNewContext(src+';BF',{Math,String,Array,Object,Set,JSON,Error});
const exp={ // expected answer for each question, as a function of the other letters
 f:e=>e.g/5, p:e=>e.m-4, x:null, Q:e=>3*e.T, B:e=>2*e.F, r:null, h:e=>4*e.g-11, V:e=>28-e.W, y:e=>Math.sqrt(e.x*e.x-e.h*e.h)};
const per=[ // [expected function, letters to randomise]
 e=>e.g/5, e=>e.m-4, e=>e.y+8, e=>3*e.T, e=>2*e.F, e=>(e.y+7)/3, e=>(9-e.q)/5, e=>(e.y-e.c)/e.m, e=>7*(e.H+4), e=>e.C/(2*Math.PI), e=>4*e.g-11, e=>Math.sqrt(e.y), e=>28-e.W, e=>Math.sqrt(e.A/Math.PI), e=>Math.sqrt(e.x*e.x-e.h*e.h)];
let bad=0;const fail=(...a)=>{bad++;console.log('FAIL',...a);};
const rnd=(a,b)=>a+Math.random()*(b-a);
if(BF.NQ!==15)fail('expected 15 questions, got',BF.NQ);
BF.QS.forEach((q,i)=>{
  const P=BF.planOf(q.E,q.s);
  if(!P){fail(i+1,q.eq,'no plan');return;}
  let E=q.E;const labs=[];
  for(const m of P){E=BF.applyMove(E,m);labs.push(BF.text(E.L)+' = '+BF.text(E.R));}
  const sd=BF.solvedBy(E,q.s);if(!sd){fail(i+1,q.eq,'not solved');return;}
  const ans=sd==='L'?E.R:E.L;
  const letters=[...new Set([...BF.lettersOf(q.E.L),...BF.lettersOf(q.E.R)])].filter(c=>c!==q.s);
  for(let n=0;n<50;n++){const env={};letters.forEach(c=>env[c]=rnd(3,9));env.x=env.x||rnd(5,9);if(q.eq.includes('x² − h²'))env.x=rnd(8,12),env.h=rnd(1,5);
    const want=per[i](env);const got=BF.evalE(ans,env);if(Math.abs(want-got)>1e-9*Math.max(1,Math.abs(want))){fail(i+1,q.eq,'answer',BF.text(ans),'got',got,'want',want);break;}
    env[q.s]=want;const l=BF.evalE(q.E.L,env),r=BF.evalE(q.E.R,env);if(Math.abs(l-r)>1e-9*Math.max(1,Math.abs(l))){fail(i+1,q.eq,'start equation not true at the answer',l,r);break;}}
  console.log(String(i+1).padStart(2),q.eq.padEnd(18),'steps',P.length,' → ',q.s+' = '+BF.text(ans));
  console.log('     tags',BF.analyse(i).tags.join(' '),' diff',BF.analyse(i).diff);
  // fuzz: random legal moves keep both pans equal when evaluated at a true point
  for(let n=0;n<300;n++){
    const env={};letters.forEach(c=>env[c]=rnd(3,9));if(q.eq.includes('x² − h²'))env.x=rnd(8,12),env.h=rnd(1,5);env[q.s]=per[i](env);
    let F=q.E;const used=[...BF.lettersOf(q.E.L),...BF.lettersOf(q.E.R)];
    for(let k=0;k<5;k++){
      const kind=['add','sub','mul','div','sq','rt'][Math.floor(Math.random()*6)];
      const ops=[String(Math.floor(rnd(2,9))),used[Math.floor(Math.random()*used.length)],(usePi(q)?'π':'2'),'2'+used[0]];
      const mv=(kind==='sq'||kind==='rt')?{k:kind}:{k:kind,X:BF.parse(ops[Math.floor(Math.random()*ops.length)])};
      if(kind==='rt'&&(BF.evalE(F.L,env)<0||BF.evalE(F.R,env)<0))continue;
      const G=BF.applyMove(F,mv),l=BF.evalE(G.L,env),r=BF.evalE(G.R,env);
      if(!isFinite(l)||!isFinite(r))break;
      if(kind==='rt'){const ok=(a,b)=>Math.abs(a-b)<1e-6*Math.max(1,Math.abs(a));   // a root keeps the positive value; the other root (±) is deliberately not tracked
        if(!ok(l*l,BF.evalE(F.L,env))||!ok(r*r,BF.evalE(F.R,env))){fail(i+1,q.eq,'root wrong',BF.text(F.L)+' = '+BF.text(F.R),'->',BF.text(G.L)+' = '+BF.text(G.R));n=1e9;break;}
        if(Math.abs(l-r)>1e-6*Math.max(1,Math.abs(l)))break;F=G;continue;}
      if(Math.abs(l-r)>1e-6*Math.max(1,Math.abs(l))){fail(i+1,q.eq,'move broke the balance',JSON.stringify(mv.k),BF.text(F.L)+' = '+BF.text(F.R),'->',BF.text(G.L)+' = '+BF.text(G.R));n=1e9;break;}
      F=G;
    }
  }
});
function usePi(q){return /π/.test(q.eq);}
// the alternative orders a student might try must also reach the answer
const alt=(eq,s,moves,want)=>{const[l,r]=eq.split('=');let E={L:BF.parse(l),R:BF.parse(r)};for(const[k,x]of moves)E=BF.applyMove(E,x?{k,X:BF.parse(x)}:{k});const sd=BF.solvedBy(E,s);const got=sd?s+' = '+BF.text(sd==='L'?E.R:E.L):BF.text(E.L)+' = '+BF.text(E.R);if(got!==want)fail('alt',eq,moves.join(),'got',got,'want',want);else console.log('alt ok',eq,'→',got);};
alt('y = mx + c','x',[['div','m'],['sub','c/m']],'x = y/m − c/m');
alt('H = x/7 − 4','x',[['mul','7'],['add','28']],'x = 7H + 28');
alt('W = 28 − V','V',[['add','V'],['sub','W']],'V = 28 − W');
alt('W = 28 − V','V',[['sub','28'],['mul','-1']],'V = 28 − W');
alt('g = (h + 11)/4','h',[['sub','11/4'],['mul','4']],'h = 4g − 11');
alt('A = πr²','r',[['rt'],['div','√π']],'r = √(A)/(√(π))');
if(bad){console.log(bad,'PROBLEMS');process.exit(1);}console.log('all good');
