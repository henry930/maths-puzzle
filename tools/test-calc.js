// node tools/test-calc.js — tests the shared calculator library (src/calc.js): evaluator vs an independent reference, and the pad's key logic
const fs=require('fs'),vm=require('vm'),path=require('path');
const sandbox={Math,String,Array,Object,document:{createElement:()=>({})}};
const Calc=vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','src','calc.js'),'utf8')+';Calc',sandbox);
let bad=0,n=0;
const eq=(a,b,m)=>{n++;if(!(Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(b)))){bad++;if(bad<25)console.log('FAIL',m,a,'expected',b);}};
const err=(s,m)=>{n++;let t=false;try{Calc.evaluate(s);}catch(e){t=!!e.calc;}if(!t){bad++;console.log('FAIL should error:',s);}};
const D=Math.PI/180;
// ---- fixed cases (expected values worked out by hand / with Math directly)
eq(Calc.evaluate('2+3×4'),14,'precedence');eq(Calc.evaluate('(2+3)×4'),20,'brackets');eq(Calc.evaluate('10−4−3'),3,'left assoc');
eq(Calc.evaluate('100÷4÷5'),5,'div assoc');eq(Calc.evaluate('2^3^2'),Math.pow(2,Math.pow(3,2)),'pow right assoc'.slice(0,12));
eq(Calc.evaluate('−2^2'),-4,'neg pow');eq(Calc.evaluate('2(3+4)'),14,'implicit mul');eq(Calc.evaluate('3sin(30)'),1.5,'3sin30');
eq(Calc.evaluate('12×sin35'),12*Math.sin(35*D),'12 sin 35');eq(Calc.evaluate('sin⁻¹(0.5)'),30,'asin');eq(Calc.evaluate('cos⁻¹(0.5)'),60,'acos');
eq(Calc.evaluate('tan⁻¹(1)'),45,'atan');eq(Calc.evaluate('tan(45)'),1,'tan45');eq(Calc.evaluate('sin(180)'),0,'sin180 clean');eq(Calc.evaluate('cos(90)'),0,'cos90 clean');
eq(Calc.evaluate('sin(30)²'),0.25,'sin²');eq(Calc.evaluate('√(16)'),4,'sqrt');eq(Calc.evaluate('√(3²+4²)'),5,'pythag');eq(Calc.evaluate('sin(30'),0.5,'auto close');eq(Calc.evaluate('sin30'),0.5,'sin no bracket');eq(Calc.evaluate('12×sin35'),12*Math.sin(35*D),'12 sin35 no bracket');eq(Calc.evaluate('sin⁻¹0.5'),30,'asin no bracket');eq(Calc.evaluate('√16+9'),13,'sqrt no bracket');eq(Calc.evaluate('8sin25÷sin65'),8*Math.sin(25*D)/Math.sin(65*D),'sine rule no bracket');eq(Calc.evaluate('sin−30'),-0.5,'sin neg');eq(Calc.evaluate('sin30²'),0.25,'sin30 squared');eq(Calc.evaluate('2sin30'),1,'2sin30');eq(Calc.evaluate('tan⁻¹3.5÷9'),Math.atan(3.5)/D/9,'atan binds the number only');eq(Calc.evaluate('tan⁻¹(3.5÷9)'),Math.atan(3.5/9)/D,'atan bracket');
eq(Calc.evaluate('2π'),2*Math.PI,'2pi');eq(Calc.evaluate('Ans×2',{ans:7}),14,'Ans');eq(Calc.evaluate('5×−2'),-10,'unary after op');eq(Calc.evaluate('.5+.25'),0.75,'leading dot');
eq(Calc.evaluate('8sin(25)÷sin(65)'),8*Math.sin(25*D)/Math.sin(65*D),'law of sines');eq(Calc.evaluate('tan⁻¹(3.5÷9)'),Math.atan(3.5/9)/D,'atan frac');
eq(Calc.evaluate('sin(0.5)',{deg:false}),Math.sin(0.5),'radians');
['1÷0','tan90','tan(90)','sin⁻¹2','√(−4)','2+','(','×3','3 +× 4','sin⁻¹()','sin','sin×3'].forEach(s=>err(s));
// ---- random expressions against an independent reference (JS evaluation of a translated string; no unary minus so JS and calculator agree)
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function gen(d){if(d===0||Math.random()<.25)return String(R(1,50)+(Math.random()<.4?Math.round(Math.random()*100)/100:0));
  const t=R(0,6);
  if(t<=3)return gen(d-1)+['+','−','×','÷'][t]+gen(d-1);
  if(t===4)return '('+gen(d-1)+')';
  if(t===5)return Math.random()<.5?'sin('+R(0,89)+')':'sin'+R(0,89);
  return gen(d-1)+'²';}
const toJS=s=>{let j=s.replace(/−/g,'-').replace(/×/g,'*').replace(/÷/g,'/').replace(/sin\(?([0-9]+)\)?/g,(m,a)=>`Math.sin(${a}*Math.PI/180)`);
  j=j.replace(/(\d+(?:\.\d+)?|\([^()]*\)|Math\.sin\([^()]*\))²/g,'($1*$1)');return j;};
let fz=0;
for(let i=0;i<4000;i++){const s=gen(3);const j=toJS(s);if(/²/.test(j)||/\(\s*\)/.test(j))continue;let ref;try{ref=Function('"use strict";return ('+j+')')();}catch(e){continue;}
  if(!isFinite(ref))continue;let got;try{got=Calc.evaluate(s);}catch(e){if(Math.abs(ref)>1e300)continue;bad++;console.log('FAIL threw',s,e.message);continue;}
  eq(got,Math.abs(ref)<1e-12?0:+ref.toPrecision(12),s);fz++;}
// ---- the pad's key logic: type like a student
const press=(keys,st)=>{st=st||Calc.fresh();let last;for(const k of keys)last=Calc.key(st,k);return [st,last];};
let [st,r]=press(['1','2','×','sin','3','5','=']);eq(+st.buf,12*Math.sin(35*D),'keys: 12 sin 35');n++;if(!st.fresh||st.hist!=='12×sin35'){bad++;console.log('FAIL hist/fresh',st);}
[st,r]=press(['6','.','9','ok']);n++;if(r!=='submit'||st.buf!=='6.9'){bad++;console.log('FAIL plain submit',st,r);}
[st,r]=press(['1','2','×','sin','3','5','=','6','.','9']);n++;if(st.buf!=='6.9'){bad++;console.log('FAIL new entry after result replaces',st);}
[st,r]=press(['2','+','3','=','×','4','=']);eq(+st.buf,20,'carry on from result');
[st,r]=press(['×','3'],Object.assign(Calc.fresh(),{ans:5}));n++;if(st.buf!=='Ans×3'){bad++;console.log('FAIL op on empty uses Ans',st);}
[st,r]=press(['1','÷','0','=']);n++;if(!st.err||st.buf!=='1÷0'){bad++;console.log('FAIL error state',st);}
[st,r]=press(['sin','3','0','del','del','del']);n++;if(st.buf!==''){bad++;console.log('FAIL delete whole function key',JSON.stringify(st.buf));}
[st,r]=press(['3','.','.','5']);n++;if(st.buf!=='3.5'){bad++;console.log('FAIL double dot',st.buf);}
[st,r]=press(['.','5']);n++;if(st.buf!=='0.5'){bad++;console.log('FAIL leading dot',st.buf);}
[st,r]=press([')','(' ,'1',')',')']);n++;if(st.buf!=='(1)'){bad++;console.log('FAIL bracket matching',st.buf);}
[st,r]=press(['3','+','×','4']);n++;if(st.buf!=='3×4'){bad++;console.log('FAIL operator replace',st.buf);}
[st,r]=press(['3','−','−','4']);n++;if(st.buf!=='3−−4'){bad++;console.log('FAIL minus after minus kept as unary',st.buf);}
[st,r]=press(['2','+','3','ok']);n++;if(r!=='eval'||st.buf!=='5'||!st.fresh){bad++;console.log('FAIL ok on expression evaluates',st,r);}
[st,r]=press(['1','2','×','sin','3','5','=','asin']);n++;if(st.buf!=='sin⁻¹'+Calc.fmt(12*Math.sin(35*D))||st.fresh||st.hist!==''){bad++;console.log('FAIL function takes the result as input',st);}
[st,r]=press(['1','÷','2','=','asin','=']);eq(+st.buf,30,'result 0.5 into sin⁻¹ then =');
[st,r]=press(['1','2','×','sin','3','5','=','asin','=']);n++;if(!st.err){bad++;console.log('FAIL asin of 6.88 should be a math error',st);}
[st,r]=press(['0','.','5','asin','=']);eq(+st.buf,30,'typed number becomes the input of sin⁻¹');
[st,r]=press(['0','.','5','asin']);n++;if(st.buf!=='sin⁻¹0.5'){bad++;console.log('FAIL wrap typed number',st.buf);}
[st,r]=press(['2','+','3','sin']);n++;if(st.buf!=='2+3sin'){bad++;console.log('FAIL function after an expression just appends',st.buf);}
[st,r]=press(['3','−','5','=','sin']);n++;if(st.buf!=='sin−2'){bad++;console.log('FAIL negative result into function',st.buf);}
[st,r]=press(['3','0','sin','=']);eq(+st.buf,0.5,'30 then sin');
n++;if(!Calc.plain('−3.5')||Calc.plain('3+4')||Calc.canon('−3.5')!=='-3.5'){bad++;console.log('FAIL plain/canon');}
console.log(`calculator checks: ${n} · random expressions compared: ${fz} · problems: ${bad}`);process.exit(bad?1:0);
