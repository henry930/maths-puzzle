/* ---------- Daily Five: the engine (no screen code, so tools/test-daily5.js can run it in Node) ----------
   Ideas borrowed from Times Tables Rock Stars / Numbots: short daily sessions, speed + accuracy, spaced review, a rank.
   - Micro-steps: every skill is cut into steps of 4-18 facts. A fact has a fixed id (step id + number) and a fixed answer.
   - Each fact sits in a box 0-5 (Leitner). Right AND fast moves it up; right but slow keeps it; wrong sends it back to box 1.
   - Never stuck: new facts are shown WITH the answer first (copy it), a wrong answer shows the answer and the trick and comes
     back as a 3-choice question, then as a normal one. A step is passed on when 80% of its facts are learned (or after 4 days),
     the leftovers just become review. Several wrong answers in a row make the game serve easy facts and step back a little.
   - Skip-ahead: the first time a step comes up, 3 probe facts; if all are fast and right the whole step counts as known.
   Game state per player (small): {it:{factId:[box,lastDay,avgMs,wrongs,promoDay]}, sp:{stepIndex:{a,s,p,pd,m}}, se,sk,ls,t} */
const D5=(function(){
const MI='−';
const mb=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const hs=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const fmt=x=>String(parseFloat((+x).toFixed(6)));
const sgn=n=>n<0?MI+(-n):String(n);
const STR={ad:{n:'Addition',e:'➕',w:1},sb:{n:'Subtraction',e:'➖',w:1},mu:{n:'Multiplication',e:'✖️',w:1},dv:{n:'Division',e:'➗',w:1},oo:{n:'Order of operations',e:'🔢',w:1},br:{n:'Brackets',e:'🧩',w:1},ten:{n:'Decimals',e:'🔟',w:1},fra:{n:'Fractions',e:'🍕',w:1},pow:{n:'Powers and roots',e:'🔲',w:1},pct:{n:'Percentages',e:'％',w:1},rat:{n:'Ratio',e:'⚖️',w:1},ex:{n:'Extra practice',e:'🎯',w:1}};
const SO=['ad','sb','mu','dv','oo','br','ten','fra','pow','pct','rat','ex'];
const STEPS=[],BYS={};SO.forEach(k=>BYS[k]=[]);
function add(strand,id,name,tip,tgt,kp,qs,g){const i=STEPS.length,items=qs.map((q,j)=>({id:id+'.'+(j+1),sid:i,n:j+1,q:q[0],a:String(q[1]),tgt}));
  const st={i,id,strand,name,tip,tgt,kp,items,g:g||null};   /* g(r) = a generator of fresh numbers of the same type: [question, answer] or null */STEPS.push(st);(BYS[strand]=BYS[strand]||[]).push(st);}
function gen(seed,n,f){const r=mb(hs(seed)),out=[],seen=new Set();for(let t=0;t<600&&out.length<n;t++){const x=f(r);if(x&&!seen.has(x[0])){seen.add(x[0]);out.push(x);}}return out;}
/* ----- number bonds ----- */
const bd=(T,xs,both)=>xs.flatMap(x=>both?[[x+' + ? = '+T,T-x],['? + '+x+' = '+T,T-x]]:[[x+' + ? = '+T,T-x]]);
add('bond','b10a','Pairs to 10 · 1 to 5','Think of your fingers: 10 is two hands. 3 and 7 make 10, 4 and 6 make 10.',2500,'n-bonds',bd(10,[1,2,3,4,5],1));
add('bond','b10b','Pairs to 10 · 6 to 9','Use the pairs you know: 6 + 4 = 10, 7 + 3 = 10, 8 + 2 = 10, 9 + 1 = 10.',2500,'n-bonds',bd(10,[6,7,8,9],1));
add('bond','b10c','Take away from 10','10 − 3 is the other half of 3 + 7 = 10.',3000,'n-bonds',[1,2,3,4,5,6,7,8,9].map(x=>['10 '+MI+' '+x+' = ?',10-x]));
add('bond','b20a','Pairs to 20 · 11 to 15','Make 20 in two jumps: 13 + 7 = 20 because 3 + 7 = 10 and 10 + 10 = 20.',3500,'n-bonds',bd(20,[11,12,13,14,15],1));
add('bond','b20b','Pairs to 20 · 16 to 19','Look at the units: 17 + 3 = 20 because 7 + 3 = 10.',3500,'n-bonds',bd(20,[16,17,18,19],1));
add('bond','b20c','Take away from 20','20 − 6: the units need to make 10 with 6, so the answer ends in 4: 14.',4000,'n-bonds',[1,2,3,4,5,6,7,8,9].map(x=>['20 '+MI+' '+x+' = ?',20-x]));
add('bond','b100a','Pairs to 100 · tens','Think tens: 30 + 70 = 100 because 3 + 7 = 10.',3500,'n-bonds',bd(100,[10,20,30,40,50,60,70,80,90]));
add('bond','b100b','Pairs to 100 · ending in 5','Ending in 5: the other number also ends in 5. 35 + 65 = 100 (30 + 60 = 90, then 5 + 5 = 10).',4500,'n-bonds',bd(100,[5,15,25,35,45,55,65,75,85,95]));
add('bond','b100c','Pairs to 100 · any number','Make the units 10, then the tens 90: 37 + 63 → 7 + 3 = 10, 30 + 60 = 90.',5500,'n-bonds',bd(100,[37,64,48,81,19,52,73,26,91,44]),r=>{const x=ri(r,11,89);return x%10&&x%5?(r()<.5?[x+' + ? = 100',100-x]:['? + '+x+' = 100',100-x]):null;});
add('bond','b1000','Pairs to 1000 · hundreds','Same as to 10: 300 + 700 = 1000 because 3 + 7 = 10.',4000,'n-bonds',bd(1000,[100,200,300,400,500,600,700,800,900]));
/* ----- times tables ----- */
const TT={2:'Doubles! The units go 2, 4, 6, 8, 0.',10:'Just put a 0 on the end: 10 × 7 = 70.',5:'Half of ×10: 5 × 8 = half of 80 = 40. The units are 5 or 0.',3:'Double it, then add one more: 3 × 7 = 14 + 7 = 21.',4:'Double, then double again: 4 × 7 → 14 → 28.',9:'10 × n minus n: 9 × 7 = 70 − 7 = 63. The digits add up to 9.',6:'5 × n plus n: 6 × 7 = 35 + 7 = 42. Or 3 × n, then double.',8:'Double three times: 8 × 7 → 14 → 28 → 56.',7:'Use what you know: 5, 6, 7, 8 → 56 = 7 × 8. Flip it: 7 × 4 = 4 × 7 = 28.',11:'Up to 9 × 11, say the digit twice: 11 × 4 = 44. Then 110, 121, 132.',12:'10 × n plus 2 × n: 12 × 7 = 70 + 14 = 84.'};
const TORD=[2,10,5,3,4,9,6,8,7,11,12];
const rng2=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const rv=(id,name,ks,n,div)=>{const g=r=>{const k=ks[ri(r,0,ks.length-1)],m=ri(r,2,12),f=r()<.5;return div?[(k*m)+' ÷ '+(f?k:m)+' = ?',f?m:k]:[(f?k+' × '+m:m+' × '+k)+' = ?',k*m];};
  add('tab',id,name,'Think of the table you know and flip it: 7 × 8 = 8 × 7. Division is the same fact backwards.',3500,div?'n-mul-div':'n-tables',gen(id,n,g),g);};
TORD.forEach((k,idx)=>{
  const P='t'+k;
  add('tab',P+'a',k+'× table · 1 to 4',TT[k],3000,'n-tables',rng2(1,4).map(m=>[k+' × '+m+' = ?',k*m]));
  add('tab',P+'b',k+'× table · 5 to 8',TT[k],3000,'n-tables',rng2(5,8).map(m=>[k+' × '+m+' = ?',k*m]));
  add('tab',P+'c',k+'× table · 9 to 12',TT[k],3000,'n-tables',rng2(9,12).map(m=>[k+' × '+m+' = ?',k*m]));
  add('tab',P+'d',k+'× table · divide, first half',TT[k]+' Division is the same fact backwards.',3500,'n-mul-div',rng2(1,6).map(m=>[(k*m)+' ÷ '+k+' = ?',m]));
  add('tab',P+'e',k+'× table · divide, second half',TT[k]+' Division is the same fact backwards.',3500,'n-mul-div',rng2(7,12).map(m=>[(k*m)+' ÷ '+k+' = ?',m]));
  add('tab',P+'m',k+'× table · flipped and mixed','Flip it: '+k+' × 7 = 7 × '+k+'. Division: think "what times '+k+'?"',3500,'n-tables',
    gen(P+'m',10,r=>{const m=ri(r,2,12),t=ri(r,0,2);return t===0?[m+' × '+k+' = ?',k*m]:t===1?[(k*m)+' ÷ '+m+' = ?',k]:[(k*m)+' ÷ '+k+' = ?',m];}),r=>{const m=ri(r,2,12),t=ri(r,0,2);return t===0?[m+' × '+k+' = ?',k*m]:t===1?[(k*m)+' ÷ '+m+' = ?',k]:[(k*m)+' ÷ '+k+' = ?',m];});
  if(idx===4)rv('trv1','Review · tables 2, 10, 5, 3, 4',TORD.slice(0,5),12);
  if(idx===8)rv('trv2','Review · tables 2 to 9',TORD.slice(0,8),14);
});
rv('trv3','Review · all tables up to 12 × 12',TORD,16);
rv('trv4','Review · all divisions up to 144 ÷ 12',TORD,16,1);
/* ----- mental add and subtract ----- */
const A=(id,name,tip,tgt,n,f)=>add('add',id,name,tip,tgt,'n-add-sub',gen(id,n,f),f);
A('a1','Add single digits · past 10','Make 10 first: 8 + 5 → 8 + 2 = 10, then 3 more = 13.',2500,10,r=>{const x=ri(r,2,9),y=ri(r,2,9);return x+y>10?[x+' + '+y+' = ?',x+y]:null;});
A('s1','Take away · back past 10','Go back to 10 first: 14 − 6 → 14 − 4 = 10, then 2 more = 8.',3000,10,r=>{const x=ri(r,11,18),y=ri(r,2,9);return x-y<10?[x+' '+MI+' '+y+' = ?',x-y]:null;});
A('a4','Add tens','Just add the tens digits: 60 + 70 → 6 + 7 = 13 tens = 130.',3000,10,r=>{const x=ri(r,1,9)*10,y=ri(r,1,9)*10;return[x+' + '+y+' = ?',x+y];});
A('a2','Two-digit + one-digit · no bridging','Add the units: 34 + 5 → 4 + 5 = 9, so 39.',3500,10,r=>{const t=ri(r,2,8),a=ri(r,1,8),b=ri(r,1,9-a);return[(t*10+a)+' + '+b+' = ?',t*10+a+b];});
A('s2','Two-digit − one-digit · no bridging','Take from the units: 47 − 5 → 7 − 5 = 2, so 42.',3500,10,r=>{const t=ri(r,2,9),a=ri(r,2,9),b=ri(r,1,a-1);return[(t*10+a)+' '+MI+' '+b+' = ?',t*10+a-b];});
A('a3','Two-digit + one-digit · bridging','Make the next ten: 37 + 6 → 37 + 3 = 40, then 3 more = 43.',4000,10,r=>{const t=ri(r,2,8),a=ri(r,4,9),b=ri(r,10-a,9);return a+b>=10?[(t*10+a)+' + '+b+' = ?',t*10+a+b]:null;});
A('s3','Two-digit − one-digit · bridging','Go back to the ten: 43 − 6 → 43 − 3 = 40, then 3 more = 37.',4000,10,r=>{const t=ri(r,3,9),a=ri(r,0,5),b=ri(r,a+1,9);return[(t*10+a)+' '+MI+' '+b+' = ?',t*10+a-b];});
A('a5','Add a multiple of ten','Add to the tens digit: 34 + 20 → 3 tens + 2 tens = 5 tens → 54.',4000,10,r=>{const x=ri(r,11,89),y=ri(r,1,5)*10;return[x+' + '+y+' = ?',x+y];});
A('s4','Take away a multiple of ten','Take from the tens digit: 84 − 30 → 8 tens − 3 tens = 5 tens → 54.',4000,10,r=>{const x=ri(r,41,99),y=ri(r,1,4)*10;return[x+' '+MI+' '+y+' = ?',x-y];});
A('a6','Two-digit + two-digit · no bridging','Tens then units: 34 + 25 → 34 + 20 = 54, then + 5 = 59.',5000,10,r=>{const t=ri(r,1,6),u=ri(r,1,8),t2=ri(r,1,8-t+1),u2=ri(r,1,9-u);return[(t*10+u)+' + '+(t2*10+u2)+' = ?',t*10+u+t2*10+u2];});
A('s5','Two-digit − two-digit · no bridging','Tens then units: 78 − 35 → 78 − 30 = 48, then − 5 = 43.',5000,10,r=>{const t=ri(r,3,9),u=ri(r,2,9),t2=ri(r,1,t-1),u2=ri(r,1,u);return[(t*10+u)+' '+MI+' '+(t2*10+u2)+' = ?',t*10+u-t2*10-u2];});
A('a7','Two-digit + two-digit · bridging','Add the tens, then bridge: 38 + 27 → 38 + 20 = 58, 58 + 7 = 58 + 2 + 5 = 65.',6000,10,r=>{const t=ri(r,1,6),u=ri(r,3,9),t2=ri(r,1,7-t+1),u2=ri(r,10-u,9);return u+u2>=10&&t+t2<9?[(t*10+u)+' + '+(t2*10+u2)+' = ?',t*10+u+t2*10+u2]:null;});
A('s6','Two-digit − two-digit · bridging','Take the tens first: 83 − 47 → 83 − 40 = 43, then 43 − 7 = 36.',6000,10,r=>{const t=ri(r,4,9),u=ri(r,0,5),t2=ri(r,1,t-2),u2=ri(r,u+1,9);return[(t*10+u)+' '+MI+' '+(t2*10+u2)+' = ?',t*10+u-t2*10-u2];});
A('a8','Add 9, 11, 19 and 21','Round and adjust: 47 + 9 → 47 + 10 − 1 = 56. 38 + 21 → 38 + 20 + 1 = 59.',5000,10,r=>{const x=ri(r,12,78),y=[9,11,19,21,8,12][ri(r,0,5)];return[x+' + '+y+' = ?',x+y];});
A('s7','Take away from 100','Pairs to 100: 100 − 37 → the pair of 37 is 63.',5000,10,r=>{const x=ri(r,11,89);return[100+' '+MI+' '+x+' = ?',100-x];});
A('a9','Three-digit + tens and hundreds','Only one digit changes: 356 + 200 = 556. 356 + 40 = 396.',5000,10,r=>{const x=ri(r,101,799),y=r()<.5?ri(r,1,5)*100:ri(r,1,5)*10;return[x+' + '+y+' = ?',x+y];});
/* ----- ×10, ÷10 and decimals ----- */
const T=(id,name,tip,tgt,n,f,kp)=>add('ten',id,name,tip,tgt,kp||'n-dec-mul',gen(id,n,f),f);
T('x10a','× 10 · small whole numbers','× 10 moves every digit one place left: 7 × 10 = 70.',3000,8,r=>{const x=ri(r,2,19);return[x+' × 10 = ?',x*10];});
T('x10b','× 10 and × 100 · whole numbers','× 100 moves two places left: 36 × 100 = 3600.',3500,10,r=>{const x=ri(r,12,99),h=r()<.5;return[x+' × '+(h?100:10)+' = ?',x*(h?100:10)];});
T('d10a','÷ 10 · whole numbers','÷ 10 takes a 0 off: 360 ÷ 10 = 36.',3500,8,r=>{const x=ri(r,2,99)*10;return[x+' ÷ 10 = ?',x/10];},'n-dec-div');
T('d100a','÷ 100 · whole numbers','÷ 100 takes two 0s off: 4500 ÷ 100 = 45.',4000,8,r=>{const x=ri(r,2,99)*100;return[x+' ÷ 100 = ?',x/100];},'n-dec-div');
T('x10d','Decimals × 10','× 10 moves the digits left, so the point moves right: 3.4 × 10 = 34.',4000,10,r=>{const x=ri(r,11,99)/10;return[fmt(x)+' × 10 = ?',fmt(x*10)];});
T('x100d','Decimals × 100','× 100: move the digits two places left: 2.5 × 100 = 250.',4500,10,r=>{const x=ri(r,11,99)/10;const y=r()<.5?x/10:x;return[fmt(y)+' × 100 = ?',fmt(y*100)];});
T('d10d','Whole numbers ÷ 10','÷ 10 moves the digits one place right: 45 ÷ 10 = 4.5.',4500,10,r=>{const x=ri(r,2,99);return[x+' ÷ 10 = ?',fmt(x/10)];},'n-dec-div');
T('d100d','Whole numbers ÷ 100','÷ 100: two places right: 7 ÷ 100 = 0.07.',5000,10,r=>{const x=ri(r,2,99);return[x+' ÷ 100 = ?',fmt(x/100)];},'n-dec-div');
/* ----- doubles, squares, roots ----- */
const W=(id,name,tip,tgt,kp,qs,g)=>add('pow',id,name,tip,tgt,kp,qs,g);
W('dbl','Doubles up to 49','Split it: double 37 → double 30 = 60, double 7 = 14, 60 + 14 = 74.',3500,'n-mul-div',gen('dbl',10,r=>{const x=ri(r,6,49);return['double '+x+' = ?',2*x];}),r=>{const x=ri(r,6,99);return['double '+x+' = ?',2*x];});
W('half','Halves of even numbers','Halve the tens, then the units: half of 86 → 40 + 3 = 43.',3500,'n-mul-div',gen('half',10,r=>{const x=ri(r,3,50)*2;return['half of '+x+' = ?',x/2];}),r=>{const x=ri(r,3,99)*2;return['half of '+x+' = ?',x/2];});
W('sq1','Squares · 1 to 6','A square is n × n: 6² = 6 × 6 = 36.',3000,'n-squares',rng2(1,6).map(n=>[n+'² = ?',n*n]));
W('sq2','Squares · 7 to 12','7² = 49, 8² = 64, 9² = 81, 10² = 100, 11² = 121, 12² = 144.',3500,'n-squares',rng2(7,12).map(n=>[n+'² = ?',n*n]));
W('rt1','Square roots · 1 to 6','Which number times itself? √36 = 6 because 6 × 6 = 36.',3500,'n-squares',rng2(1,6).map(n=>['√'+n*n+' = ?',n]));
W('rt2','Square roots · 7 to 12','√81 = 9 because 9 × 9 = 81.',4000,'n-squares',rng2(7,12).map(n=>['√'+n*n+' = ?',n]));
W('cu','Cubes · 1 to 5 and 10','n³ = n × n × n: 3³ = 3 × 3 × 3 = 27.',4000,'n-cubes',[1,2,3,4,5,10].map(n=>[n+'³ = ?',n*n*n]));
W('cr','Cube roots','∛64 = 4 because 4 × 4 × 4 = 64.',4500,'n-cubes',[1,2,3,4,5,10].map(n=>['∛'+n*n*n+' = ?',n]));
/* ----- negative numbers ----- */
const N=(id,name,tip,tgt,kp,n,f)=>add('neg',id,name,tip,tgt,kp,gen(id,n,f),f);
N('n1','Negative + positive','Start at the negative number on a number line and move right: '+MI+'3 + 5 = 2.',4000,'n-neg-addsub',10,r=>{const a=ri(r,1,9),b=ri(r,1,12);return[MI+a+' + '+b+' = ?',b-a];});
N('n2','Take away to below zero','Count back past zero: 3 − 7 = '+MI+'4 (3 steps to zero, 4 more).',4000,'n-neg-addsub',10,r=>{const a=ri(r,1,9),b=ri(r,a+1,15);return[a+' '+MI+' '+b+' = ?',a-b];});
N('n3','Negative − positive','Go further left: '+MI+'3 − 5 = '+MI+'8.',4500,'n-neg-addsub',10,r=>{const a=ri(r,1,9),b=ri(r,1,9);return[MI+a+' '+MI+' '+b+' = ?',-a-b];});
N('n4','Take away a negative','Minus a negative is a plus: 4 − (' +MI+ '3) = 4 + 3 = 7.',5000,'n-neg-addsub',10,r=>{const a=ri(r,1,9),b=ri(r,1,9);return[a+' '+MI+' ('+MI+b+') = ?',a+b];});
N('n5','Multiply with negatives','Same signs → positive, different signs → negative.',4500,'n-neg-muldiv',10,r=>{const a=ri(r,2,9),b=ri(r,2,9),t=ri(r,0,2);return t===0?[MI+a+' × '+b+' = ?',-a*b]:t===1?[a+' × '+MI+b+' = ?',-a*b]:[MI+a+' × '+MI+b+' = ?',a*b];});
N('n6','Divide with negatives','Same rule as multiplying: '+MI+'24 ÷ 4 = '+MI+'6, '+MI+'24 ÷ '+MI+'4 = 6.',5000,'n-neg-muldiv',10,r=>{const a=ri(r,2,9),b=ri(r,2,9),t=ri(r,0,2);return t===0?[MI+(a*b)+' ÷ '+b+' = ?',-a]:t===1?[(a*b)+' ÷ '+MI+b+' = ?',-a]:[MI+(a*b)+' ÷ '+MI+b+' = ?',a];});
/* ----- fractions and percentages of an amount ----- */
const F=(id,name,tip,tgt,kp,n,f)=>add('fra',id,name,tip,tgt,kp,gen(id,n,f),f);
F('f1','Half of an amount','Halve it: half of 36 = 18.',3500,'n-frac-of',10,r=>{const x=ri(r,3,40)*2;return['½ of '+x+' = ?',x/2];});
F('f2','A quarter of an amount','Halve twice: ¼ of 48 → 24 → 12.',4000,'n-frac-of',10,r=>{const x=ri(r,2,25)*4;return['¼ of '+x+' = ?',x/4];});
F('f3','A third of an amount','Split into 3 equal parts: ⅓ of 27 = 9.',4500,'n-frac-of',10,r=>{const x=ri(r,2,20)*3;return['⅓ of '+x+' = ?',x/3];});
F('f4','A fifth and a tenth of an amount','÷ 5 is the same as double, then ÷ 10: ⅕ of 35 → 70 ÷ 10 = 7.',4500,'n-frac-of',10,r=>{const k=r()<.5?5:10,x=ri(r,2,15)*k;return['1/'+k+' of '+x+' = ?',x/k];});
F('p1','50% of an amount','50% is a half: 50% of 64 = 32.',3500,'n-pct-easy',10,r=>{const x=ri(r,3,50)*2;return['50% of '+x+' = ?',x/2];});
F('p2','10% of an amount','÷ 10: 10% of 350 = 35.',3500,'n-pct-easy',10,r=>{const x=ri(r,2,90)*10;return['10% of '+x+' = ?',x/10];});
F('p3','25% of an amount','25% is a quarter: halve twice. 25% of 80 → 40 → 20.',4500,'n-pct-easy',10,r=>{const x=ri(r,2,25)*4;return['25% of '+x+' = ?',x/4];});
F('p4','20% of an amount','20% is 10% × 2: 20% of 45 → 4.5 × 2 = 9. Or ÷ 5.',5000,'n-pct-easy',10,r=>{const x=ri(r,2,30)*5;return['20% of '+x+' = ?',x/5];});
F('p5','1% and 5% of an amount','1% is ÷ 100. 5% is half of 10%: 5% of 80 → 8 → 4.',5500,'n-pct-easy',10,r=>{const t=r()<.5;const x=t?ri(r,2,30)*100:ri(r,2,20)*20;return t?['1% of '+x+' = ?',x/100]:['5% of '+x+' = ?',x/20];});
F('f5','Three quarters of an amount','Find ¼, then × 3: ¾ of 24 → 6 × 3 = 18.',5500,'n-frac-of',10,r=>{const x=ri(r,2,20)*4;return['¾ of '+x+' = ?',x/4*3];});
F('f6','Two thirds of an amount','Find ⅓, then × 2: ⅔ of 18 → 6 × 2 = 12.',5500,'n-frac-of',10,r=>{const x=ri(r,2,20)*3;return['⅔ of '+x+' = ?',x/3*2];});
F('p6','75% of an amount','75% = 50% + 25%, or ¾: 75% of 40 → 20 + 10 = 30.',6000,'n-pct-easy',10,r=>{const x=ri(r,2,25)*4;return['75% of '+x+' = ?',x/4*3];});
/* ----- multiply and divide bigger numbers (mental) ----- */
const MU=(id,name,tip,tgt,kp,n,f)=>add('mul',id,name,tip,tgt,kp,gen(id,n,f),f);
const d1=r=>ri(r,2,9),dq=(r,lo,hi,d)=>ri(r,Math.max(lo,1),Math.min(hi,Math.floor(999/d)));
const gMulT=r=>{const x=ri(r,2,9)*10,m=d1(r);return r()<.5?[x+' × '+m+' = ?',x*m]:[m+' × '+x+' = ?',x*m];};
const gMulNC=r=>{const m=ri(r,2,4),u=ri(r,1,Math.floor(9/m)),t=ri(r,1,Math.floor(9/m));return[(t*10+u)+' × '+m+' = ?',(t*10+u)*m];};
const gMulC=r=>{const m=ri(r,2,9),u=ri(r,2,9),t=ri(r,1,9);return u*m>=10&&(t*10+u)*m<1000?[(t*10+u)+' × '+m+' = ?',(t*10+u)*m]:null;};
const gMul3=r=>{const a=ri(r,102,499),m=ri(r,2,9);return a%10&&[(a)+' × '+m+' = ?',a*m];};
const gDiv2=r=>{const d=d1(r),q=ri(r,11,Math.floor(99/d)),D=d*q;return D>=20&&D<=99?[D+' ÷ '+d+' = ?',q]:null;};
const gDiv3=r=>{const d=d1(r),q=ri(r,12,Math.floor(999/d)),D=d*q;return D>=100&&D<=999?[D+' ÷ '+d+' = ?',q]:null;};
MU('mm2','Multiples of ten × 1-digit','Do the 1-digit sum, then put the 0 back: 40 × 6 → 4 × 6 = 24 → 240.',3500,'n-mul-div',8,gMulT);
MU('mm1','2-digit × 1-digit · no carrying','Multiply the tens and the units separately: 32 × 3 → 30 × 3 = 90 and 2 × 3 = 6 → 96.',5000,'n-mul-div',8,gMulNC);
MU('md1','2-digit ÷ 1-digit · exact','Use the times table: 84 ÷ 4 → 80 ÷ 4 = 20 and 4 ÷ 4 = 1 → 21.',6500,'n-mul-div',8,gDiv2);
MU('mm3','2-digit × 1-digit · carrying','Split the tens and units: 47 × 6 → 40 × 6 = 240 and 7 × 6 = 42 → 282.',7500,'n-mul-div',10,gMulC);
MU('md2','Remainders','How many whole fours fit? 47 ÷ 4 → 4 × 11 = 44, left over 3. The remainder is 3.',6000,'n-mul-div',8,r=>{const d=ri(r,3,9),a=ri(r,13,99);return a%d?['Remainder when '+a+' is divided by '+d+' = ?',a%d]:null;});
MU('mm4','× 20, × 30 … ','Multiply by the tens digit, then put the 0 back: 12 × 30 → 12 × 3 = 36 → 360.',6000,'n-mul-div',8,r=>{const a=ri(r,3,25),t=ri(r,2,9)*10;return[a+' × '+t+' = ?',a*t];});
MU('mm5','2-digit × 11','× 11 = × 10 + × 1: 23 × 11 → 230 + 23 = 253.',7000,'n-mul-div',8,r=>{const a=ri(r,12,99);return[a+' × 11 = ?',a*11];});
MU('md3','3-digit ÷ 1-digit · exact','Go digit by digit: 372 ÷ 4 → 36 ÷ 4 = 9 … (or 400 ÷ 4 = 100, minus 28 ÷ 4 = 7 → 93).',9000,'n-mul-div',8,gDiv3);
MU('mm6','3-digit × 1-digit','Split into hundreds, tens and units: 214 × 3 → 600 + 30 + 12 = 642.',9000,'n-mul-div',8,gMul3);
MU('mm7','Teens × teens','13 × 12 → 13 × 10 = 130 and 13 × 2 = 26 → 156.',12000,'n-mul-div',8,r=>{const a=ri(r,11,19),b=ri(r,11,19);return[a+' × '+b+' = ?',a*b];});
MU('md4','Divide tens and hundreds','Divide the digits, keep the zeros: 3600 ÷ 9 → 36 ÷ 9 = 4 → 400.',6000,'n-mul-div',8,r=>{const d=d1(r),q=ri(r,2,9),z=r()<.5?10:100;return[d*q*z+' ÷ '+d+' = ?',q*z];});
/* ----- column method (直式): the screen shows the sum in columns and the player types the answer digit by digit ----- */
const CO=(id,name,tip,tgt,kp,n,f,op)=>{add('col',id,name,tip,tgt,kp,gen(id,n,f),f);STEPS[STEPS.length-1].col=op;};
const dgs=n=>String(n).split('').map(Number);
const carries=(a,b)=>{const x=dgs(a).reverse(),y=dgs(b).reverse();let c=0,any=0;for(let i=0;i<Math.max(x.length,y.length);i++){const t=(x[i]||0)+(y[i]||0)+c;c=t>=10?1:0;if(c)any=1;}return any;};
const borrows=(a,b)=>{const x=dgs(a).reverse(),y=dgs(b).reverse();let br=0,any=0;for(let i=0;i<x.length;i++){let t=x[i]-br-(y[i]||0);br=t<0?1:0;if(br)any=1;}return any;};
const gCA=(lo,hi,want)=>r=>{const a=ri(r,lo,hi),b=ri(r,lo,hi);return a+b<(hi>99?1000:100)&&carries(a,b)===want?[a+' + '+b+' = ?',a+b]:null;};
const gCS=(lo,hi,want)=>r=>{const a=ri(r,lo+10,hi),b=ri(r,lo,a-1);return borrows(a,b)===want&&b>=lo?[a+' '+MI+' '+b+' = ?',a-b]:null;};
CO('ca1','Column add · 2-digit, no carrying','Start at the ones (right-hand side). Add each column: 34 + 25 → 4 + 5 = 9, 3 + 2 = 5 → 59.',9000,'n-add-sub',8,gCA(11,88,0),'+');
CO('cs1','Column subtract · 2-digit, no borrowing','Start at the ones. Take each bottom digit from the top digit: 87 − 35 → 7 − 5 = 2, 8 − 3 = 5 → 52.',9000,'n-add-sub',8,gCS(11,99,0),'−');
CO('ca2','Column add · carrying','If a column makes 10 or more, write the units and carry 1 to the next column: 47 + 38 → 7 + 8 = 15, write 5, carry 1.',11000,'n-add-sub',8,gCA(11,88,1),'+');
CO('cs2','Column subtract · borrowing','If the top digit is too small, borrow 1 ten from the next column: 52 − 27 → 12 − 7 = 5, then 4 − 2 = 2.',11000,'n-add-sub',8,gCS(11,99,1),'−');
CO('cm1','Column multiply · 2-digit × 1-digit','Multiply each digit by the number, starting at the units: 23 × 3 → 3 × 3 = 9, 2 × 3 = 6 → 69.',10000,'n-mul-div',8,gMulNC,'×');
CO('ca3','Column add · 3-digit, no carrying','Same method, one more column: 214 + 325 → 4 + 5, 1 + 2, 2 + 3 → 539.',12000,'n-add-sub',8,gCA(101,899,0),'+');
CO('cs3','Column subtract · 3-digit, no borrowing','Same method, one more column: 758 − 324 → 8 − 4, 5 − 2, 7 − 3 → 434.',12000,'n-add-sub',8,gCS(101,999,0),'−');
CO('cm2','Column multiply · carrying','Write the units, carry the tens: 47 × 6 → 7 × 6 = 42, write 2 carry 4; 4 × 6 = 24 + 4 = 28 → 282.',13000,'n-mul-div',8,gMulC,'×');
CO('cd1','Column divide · 2-digit ÷ 1-digit','Work from the left. How many times does the divisor go into the first digits? Write it, then bring down the next digit.',15000,'n-mul-div',8,gDiv2,'÷');
CO('ca4','Column add · 3-digit, carrying','Carry whenever a column reaches 10: 478 + 256 → 8 + 6 = 14 (write 4, carry 1) …',14000,'n-add-sub',8,gCA(101,899,1),'+');
CO('cs4','Column subtract · 3-digit, borrowing','Borrow from the next column when the top digit is smaller: 623 − 357 → 13 − 7 = 6 …',14000,'n-add-sub',8,gCS(101,999,1),'−');
CO('cm3','Column multiply · 3-digit × 1-digit','Units first, carrying as you go: 214 × 3 → 4 × 3 = 12 (write 2, carry 1) …',15000,'n-mul-div',8,gMul3,'×');
CO('cd2','Column divide · 3-digit ÷ 1-digit','Left to right: divide, write the digit, find the remainder, bring down the next digit.',18000,'n-mul-div',8,gDiv3,'÷');
/* ----- decimals and place value ----- */
const dec=(n,d)=>String(+(n/10**d).toFixed(d)),SUPD='⁰¹²³⁴⁵⁶⁷⁸⁹',sup=n=>String(n).split('').map(d=>SUPD[d]).join('');
const G=(strand,id,name,tip,tgt,kp,n,f)=>add(strand,id,name,tip,tgt,kp,gen(id,n,f),f);
G('ten','pv1','Tenths and hundredths','1 tenth = 0.1 and 1 hundredth = 0.01: 3 tenths = 0.3, 45 hundredths = 0.45.',4000,'n-place-value',10,r=>{const t=ri(r,0,2);return t===0?[ri(r,1,9)+' tenths = ?',0]:t===1?[ri(r,11,99)+' hundredths = ?',0]:null;});
STEPS[STEPS.length-1].items.forEach(it=>{const m=/^(\d+) (tenths|hundredths) = \?$/.exec(it.q);if(m){it.a=dec(+m[1],m[2]==='tenths'?1:2);}});
STEPS[STEPS.length-1].g=r=>{const t=ri(r,0,2);return t===0?(x=>[x+' tenths = ?',dec(x,1)])(ri(r,1,9)):t===1?(x=>x%10?[x+' hundredths = ?',dec(x,2)]:null)(ri(r,11,99)):(x=>['0.'+x+' = ? tenths',x])(ri(r,1,9));};
G('ten','de1','Tenths · add and subtract','Think in tenths: 0.3 + 0.4 → 3 tenths + 4 tenths = 7 tenths = 0.7.',4000,'n-dec-addsub',10,r=>{const a=ri(r,1,8),b=ri(r,1,9-a),m=r()<.5;return m?[dec(a,1)+' + '+dec(b,1)+' = ?',dec(a+b,1)]:[dec(a+b,1)+' '+MI+' '+dec(b,1)+' = ?',dec(a,1)];});
G('ten','de2','Decimal pairs to 1','1 is 10 tenths: 1 − 0.3 = 0.7 because 3 + 7 = 10.',4000,'n-dec-addsub',9,r=>{const a=ri(r,1,9);return r()<.5?['1 '+MI+' '+dec(a,1)+' = ?',dec(10-a,1)]:[dec(a,1)+' + ? = 1',dec(10-a,1)];});
G('ten','de3','Decimals · 1 d.p. no bridging','Add the whole numbers and the tenths separately: 1.4 + 2.5 → 3 and 0.9 = 3.9.',5500,'n-dec-addsub',10,r=>{const w=ri(r,1,8),t=ri(r,1,7),w2=ri(r,1,8),t2=ri(r,1,9-t);return r()<.5?[dec(w*10+t,1)+' + '+dec(w2*10+t2,1)+' = ?',dec(w*10+t+w2*10+t2,1)]:(w>w2?[dec(w*10+t+t2,1)+' '+MI+' '+dec(w2*10+t2,1)+' = ?',dec(w*10+t-w2*10,1)]:null);});
G('ten','de4','Decimals · bridging a whole number','Go to the whole number first: 1.8 + 0.7 → 1.8 + 0.2 = 2, then 0.5 more = 2.5.',6500,'n-dec-addsub',10,r=>{const a=ri(r,11,59),b=ri(r,12-a%10+(a%10?0:0),9);return a%10>=3&&(a%10)+b>=10&&b<10?[dec(a,1)+' + '+dec(b,1)+' = ?',dec(a+b,1)]:null;});
G('ten','de5','Decimal × whole number','Do the digits, then place the point: 0.4 × 3 → 4 × 3 = 12 → 1.2.',6000,'n-dec-muldiv',10,r=>{const a=ri(r,2,9),m=ri(r,2,9);return[dec(a,1)+' × '+m+' = ?',dec(a*m,1)];});
G('ten','de6','Hundredths · add and subtract','Hundredths work like tens: 0.25 + 0.5 → 25 + 50 = 75 hundredths = 0.75.',6500,'n-dec-addsub',10,r=>{const a=ri(r,11,89),b=ri(r,1,9)*10;return r()<.5?[dec(a,2)+' + '+dec(b,2)+' = ?',dec(a+b,2)]:(a>b?[dec(a,2)+' '+MI+' '+dec(b,2)+' = ?',dec(a-b,2)]:null);});
/* ----- powers, indices and roots ----- */
G('pow','pw1','What a power means','A power counts the factors: 3 × 3 × 3 × 3 = 3⁴ because there are four 3s.',4000,'n-powers',9,r=>{const b=ri(r,2,9),k=ri(r,2,5);return[Array(k).fill(b).join(' × ')+' = '+b+'^?',k];});
G('pow','pw2','Powers of 2','2¹ = 2, 2² = 4, 2³ = 8, 2⁴ = 16 … each power doubles the last.',4000,'n-powers',9,r=>{const k=ri(r,1,10);return['2'+sup(k)+' = ?',2**k];});
G('pow','pw3','Powers of 10 and 3','10ⁿ is 1 followed by n zeros: 10⁴ = 10000. For 3: 3, 9, 27, 81.',4000,'n-powers',9,r=>{const b=r()<.5?10:3,k=b===10?ri(r,1,6):ri(r,1,5);return[b+sup(k)+' = ?',b**k];});
G('pow','pw4','Power of one and zero','Any number to the power 1 is itself. Any number to the power 0 is 1.',3500,'n-powers',10,r=>{const b=ri(r,2,15),k=ri(r,0,1);return[b+sup(k)+' = ?',k?b:1];});
G('pow','pw5','Index laws · multiply and divide','Multiplying adds the powers, dividing subtracts: 3² × 3⁴ = 3⁶ and 5⁶ ÷ 5² = 5⁴.',6000,'n-index-laws',10,r=>{const b=ri(r,2,9),x=ri(r,2,6),y=ri(r,2,5);return r()<.5?[b+sup(x)+' × '+b+sup(y)+' = '+b+'^?',x+y]:[b+sup(x+y)+' ÷ '+b+sup(y)+' = '+b+'^?',x];});
G('pow','rt3','Square roots · tens and hundreds','√400 = 20 because 20 × 20 = 400.',4500,'n-squares',9,r=>{const k=ri(r,2,10)*10;return['√'+k*k+' = ?',k];});
/* ----- percentages ----- */
G('pct','pc1','Fractions as percentages','Percent means out of 100: ½ = 50%, ¼ = 25%, 1/5 = 20%, 1/10 = 10%.',5000,'n-pct-meaning',10,r=>{const d=[2,4,5,10,20],b=d[ri(r,0,4)],a=ri(r,1,b-1);return 100*a%b===0?[a+'/'+b+' = ?%',100*a/b]:null;});
G('pct','pc2','Decimals as percentages','× 100: 0.35 = 35%, 0.4 = 40%.',4500,'n-pct-meaning',10,r=>{const x=r()<.5?ri(r,1,9)*10:ri(r,11,99);return['0.'+(x<10?'0'+x:String(x).replace(/0+$/,''))+' = ?%',x];});
G('pct','pc3','Percentages from 10% and 5%','Build it from 10%: 30% = 3 × 10%. 15% = 10% + 5%.',7000,'n-pct-of',10,r=>{const p=[30,40,60,70,90,15,35][ri(r,0,6)],x=ri(r,2,20)*20;return[p+'% of '+x+' = ?',p*x/100];});
G('pct','pc4','Increase and decrease by a percentage','Find the percentage, then add or take away: 80 increased by 10% → 80 + 8 = 88.',8000,'n-pct-change',10,r=>{const p=[10,20,25,50][ri(r,0,3)],x=ri(r,2,15)*20,up=r()<.5;return[x+' '+(up?'increased':'decreased')+' by '+p+'% = ?',x+(up?1:-1)*p*x/100];});
G('pct','pc5','One number as a percentage of another','Make the bottom 100: 12 out of 50 → × 2 → 24 out of 100 = 24%.',7000,'n-pct-of',10,r=>{const b=[4,5,10,20,25,50][ri(r,0,5)],a=ri(r,1,b-1);return 100*a%b===0?[a+' out of '+b+' = ?%',100*a/b]:null;});
/* ----- ratio ----- */
G('rat','ra1','Equivalent ratios · scale up','Multiply both parts by the same number: 2 : 3 = 8 : 12 (× 4).',6000,'n-ratio',10,r=>{const a=ri(r,1,6),b=ri(r,1,9),k=ri(r,2,6);return a!==b?[a+' : '+b+' = '+a*k+' : ?',b*k]:null;});
G('rat','ra2','Equivalent ratios · scale down','Divide both parts by the same number: 12 : 18 = 2 : 3 (÷ 6).',6500,'n-ratio',10,r=>{const a=ri(r,1,6),b=ri(r,1,9),k=ri(r,2,6);return a!==b?[a*k+' : '+b*k+' = '+a+' : ?',b]:null;});
G('rat','ra3','Missing first part','Both sides are the same ratio. ? : 3 = 8 : 12 → the bottom went × 4 (3 → 12), so the top is 8 ÷ 4 = 2.',7500,'n-ratio',10,r=>{const a=ri(r,1,6),b=ri(r,2,9),k=ri(r,2,6);return a!==b?['? : '+b+' = '+a*k+' : '+b*k,a]:null;});
G('rat','ra4','Simplify a ratio','Divide both by their biggest common factor: 12 : 8 → ÷ 4 → 3 : 2.',7000,'n-ratio',10,r=>{const a=ri(r,1,6),b=ri(r,1,6),k=ri(r,2,6);return a!==b&&(a>1||b>1)?['Simplify '+a*k+' : '+b*k+' = ? : '+b,a]:null;});
G('rat','ra5','Share in a ratio · one share','Add the parts, find one part, then multiply: share 20 in 1 : 4 → 5 parts, 4 each → 4 and 16.',9000,'n-ratio-share',10,r=>{const a=ri(r,1,5),b=ri(r,1,5),k=ri(r,2,9),big=r()<.5;return a!==b?['Share '+(a+b)*k+' in the ratio '+a+' : '+b+'. '+(big?'Larger':'Smaller')+' share = ?',Math.max(a,b)===a&&big||Math.min(a,b)===a&&!big?a*k:b*k]:null;});
G('rat','ra6','Ratio · find the other part','One part tells you the size of a share: ratio 2 : 3, the 2 share is 10 → each share 5 → 3 share = 15.',9000,'n-ratio-share',10,r=>{const a=ri(r,1,5),b=ri(r,1,6),k=ri(r,2,9);return a!==b?['Ratio '+a+' : '+b+'. The '+a+' share is '+a*k+', the '+b+' share = ?',b*k]:null;});
/* ----- fraction arithmetic (answers are whole numbers: the top, the bottom or the result) ----- */
G('frop','fo1','Equivalent fractions · find the top','Same multiplier top and bottom: ½ = ?/8 → 2 × 4 = 8, so 1 × 4 = 4.',6000,'n-frac-equiv',10,r=>{const b=ri(r,2,6),a=ri(r,1,b-1),k=ri(r,2,5);return[a+'/'+b+' = ?/'+b*k,a*k];});
G('frop','fo2','Equivalent fractions · find the bottom','The top went × 4, so the bottom does too: 2/3 = 8/? → 3 × 4 = 12.',6500,'n-frac-equiv',10,r=>{const b=ri(r,2,6),a=ri(r,1,b-1),k=ri(r,2,5);return[a+'/'+b+' = '+a*k+'/?',b*k];});
G('frop','fo3','Simplify fractions','Divide top and bottom by the same number: 6/8 = 3/4 (÷ 2).',7000,'n-frac-equiv',10,r=>{const b=ri(r,2,6),a=ri(r,1,b-1),k=ri(r,2,5);return a*k<b*k?[a*k+'/'+b*k+' = '+a+'/?',b]:null;});
G('frop','fo4','Add and subtract · same bottom','Bottoms match, so just add or take away the tops: 2/7 + 3/7 = 5/7.',6000,'n-frac-addsub',10,r=>{const b=ri(r,3,12),x=ri(r,1,b-2),y=ri(r,1,b-1-x);return r()<.6?[x+'/'+b+' + '+y+'/'+b+' = ?/'+b,x+y]:[(x+y)+'/'+b+' '+MI+' '+y+'/'+b+' = ?/'+b,x];});
G('frop','fo5','Add and subtract · different bottoms','Make the bottoms the same first: ½ + ¼ → 2/4 + 1/4 = 3/4.',9000,'n-frac-addsub',10,r=>{const d1=ri(r,2,5),k=ri(r,2,4),d2=d1*k,a=ri(r,1,d1-1),c=ri(r,1,d2-1),t=a*k;return r()<.6?[a+'/'+d1+' + '+c+'/'+d2+' = ?/'+d2,t+c]:(t>c?[a+'/'+d1+' '+MI+' '+c+'/'+d2+' = ?/'+d2,t-c]:null);});
G('frop','fo6','Improper fractions','A whole is d/d: 2 1/2 = 2/1 + 1/2 → 4/2 + 1/2 = 5/2.',7000,'n-frac-mixed',10,r=>{const b=ri(r,2,6),a=ri(r,1,b-1),w=ri(r,1,4);return[w+' '+a+'/'+b+' = ?/'+b,w*b+a];});
G('frop','fo7','Multiply fractions','Multiply the tops and the bottoms: 2/3 × 3/4 = 6/12.',9000,'n-frac-muldiv',10,r=>{const b=ri(r,2,5),d=ri(r,2,5),a=ri(r,1,b-1),c=ri(r,1,d-1);return[a+'/'+b+' × '+c+'/'+d+' = ?/'+b*d,a*c];});
G('frop','fo8','Divide by a fraction','How many fit? 3/4 ÷ 1/4 = 3 quarters ÷ 1 quarter = 3. And 2 ÷ ¼ = 8.',9000,'n-frac-muldiv',10,r=>{const d=ri(r,2,10),k=ri(r,2,6);return r()<.6?[k+'/'+d+' ÷ 1/'+d+' = ?',k]:[k+' ÷ 1/'+d+' = ?',k*d];});
/* ----- the simple ladder: addition table, subtraction table, order of operations, brackets ----- */
const ADT={1:'Adding 1 gives the next number.',2:'Adding 2 skips one number: 2 + 5 → 6, 7.',3:'Count on 3: 3 + 4 → 5, 6, 7.',4:'Count on, or double: 4 + 4 = 8, so 4 + 5 = 9.',5:'5 is half of 10: 5 + 5 = 10, so 5 + 6 = 11.',6:'Make 10 first: 6 + 7 → 6 + 4 = 10, then 3 more = 13.',7:'Make 10 first: 7 + 5 → 7 + 3 = 10, then 2 more = 12.',8:'Make 10 first: 8 + 5 → 8 + 2 = 10, then 3 more = 13.',9:'9 is one less than 10: 9 + 6 → 10 + 6 = 16, minus 1 = 15.'};
for(let x=1;x<=9;x++)add('ad','ad'+x,x+' + 1 … 9',ADT[x],2500,'n-add-sub',Array.from({length:9},(_,k)=>[x+' + '+(k+1)+' = ?',x+k+1]));
const SBT={1:'1 less: the number before.',2:'2 less: count back two.',3:'Count back 3, or think 3 + ? = the number.',4:'Think of the addition: 9 − 4 → 4 + 5 = 9.',5:'Think of the addition: 12 − 5 → 5 + 7 = 12.',6:'Think of the addition: 13 − 6 → 6 + 7 = 13.',7:'Take away to 10 first: 15 − 7 → 15 − 5 = 10, then 2 more = 8.',8:'Take away to 10 first: 14 − 8 → 14 − 4 = 10, then 4 more = 6.',9:'Take away 10 and give 1 back: 15 − 9 → 15 − 10 = 5, +1 = 6.'};
for(let b=1;b<=9;b++)add('sb','sb'+b,'Take away '+b+' · answers 1 … 9',SBT[b],3000,'n-add-sub',Array.from({length:9},(_,k)=>[(b+k+1)+' '+MI+' '+b+' = ?',k+1]));
G('sb','sn2','Two-digit − two-digit · negative answer','If the second number is bigger, swap them, subtract, then add a minus sign: 23 − 45 → 45 − 23 = 22, so '+MI+'22.',9000,'n-neg-addsub',10,r=>{const a=ri(r,11,60),b=ri(r,a+1,99);return[a+' '+MI+' '+b+' = ?',a-b];});
const q3=(r)=>[ri(r,1,9),ri(r,2,9),ri(r,2,9)];
G('oo','oo1','× and ÷ come before + and −','Multiply or divide first, then add or take away: 3 + 4 × 5 → 3 + 20 = 23.',7000,'n-order-ops',10,r=>{const t=ri(r,0,3);
  if(t===0){const[a,b,c]=q3(r);return[a+' + '+b+' × '+c+' = ?',a+b*c];}
  if(t===1){const[a,b,c]=q3(r);return[a+' × '+b+' + '+c+' = ?',a*b+c];}
  if(t===2){const b=ri(r,2,5),c=ri(r,2,5),a=ri(r,b*c+1,b*c+15);return[a+' '+MI+' '+b+' × '+c+' = ?',a-b*c];}
  const c=ri(r,2,9),q=ri(r,2,9),a=ri(r,1,9);return[a+' + '+c*q+' ÷ '+c+' = ?',a+q];});
G('oo','oo2','Same level: left to right','+ and − (or × and ÷) are done left to right: 10 − 4 + 2 → 6 + 2 = 8, and 24 ÷ 4 × 2 → 6 × 2 = 12.',7000,'n-order-ops',10,r=>{const t=ri(r,0,3);
  if(t===0){const b=ri(r,2,9),a=ri(r,b+1,20),c=ri(r,2,9);return[a+' '+MI+' '+b+' + '+c+' = ?',a-b+c];}
  if(t===1){const b=ri(r,2,9),q=ri(r,2,9),c=ri(r,2,9);return[b*q+' ÷ '+b+' × '+c+' = ?',q*c];}
  if(t===2){const a=ri(r,5,20),b=ri(r,2,9),c=ri(r,1,a+b-1);return[a+' + '+b+' '+MI+' '+c+' = ?',a+b-c];}
  const b=ri(r,2,6),c=ri(r,2,6),a=ri(r,b+c+1,30);return[a+' '+MI+' '+b+' '+MI+' '+c+' = ?',a-b-c];});
G('oo','oo3','Mixed: three operations','Do × and ÷ first, then work left to right: 20 − 12 ÷ 4 + 1 → 20 − 3 + 1 = 18.',9000,'n-order-ops',10,r=>{const t=ri(r,0,3);
  if(t===0){const a=ri(r,1,9),b=ri(r,2,9),c=ri(r,2,9),d=ri(r,1,a+b*c);return[a+' + '+b+' × '+c+' '+MI+' '+d+' = ?',a+b*c-d];}
  if(t===1){const c=ri(r,2,6),q=ri(r,2,6),a=ri(r,q+1,30),d=ri(r,1,9);return[a+' '+MI+' '+c*q+' ÷ '+c+' + '+d+' = ?',a-q+d];}
  if(t===2){const a=ri(r,2,9),b=ri(r,2,9),c=ri(r,2,9),d=ri(r,2,9);return[a+' × '+b+' + '+c+' × '+d+' = ?',a*b+c*d];}
  const b=ri(r,2,6),q=ri(r,2,9),c=ri(r,2,9),d=ri(r,2,9);return[b*q+' ÷ '+b+' + '+c+' × '+d+' = ?',q+c*d];});
G('br','br1','Brackets first','Work out the bracket first: (2 + 3) × 4 → 5 × 4 = 20.',7000,'n-brackets',10,r=>{const a=ri(r,1,9),b=ri(r,1,9),c=ri(r,2,9);return r()<.6?['('+a+' + '+b+') × '+c+' = ?',(a+b)*c]:(a>b?['('+a+' '+MI+' '+b+') × '+c+' = ?',(a-b)*c]:null);});
G('br','br2','Brackets in other places','Still the bracket first: 2 × (3 + 4) = 2 × 7 = 14. (10 − 4) ÷ 2 = 6 ÷ 2 = 3.',8000,'n-brackets',10,r=>{const t=ri(r,0,2);
  if(t===0){const a=ri(r,2,9),b=ri(r,1,9),c=ri(r,1,9);return[a+' × ('+b+' + '+c+') = ?',a*(b+c)];}
  if(t===1){const b=ri(r,1,6),c=ri(r,1,6),q=ri(r,2,9);return[(b+c)*q+' ÷ ('+b+' + '+c+') = ?',q];}
  const c=ri(r,2,9),q=ri(r,1,9),b=ri(r,1,9);return['('+(c*q+b)+' '+MI+' '+b+') ÷ '+c+' = ?',q];});
G('br','br3','Brackets and the order of operations','Bracket first, then × ÷, then + −: 3 + (8 − 2) × 2 → 3 + 6 × 2 = 15.',10000,'n-brackets',10,r=>{const t=ri(r,0,2);
  if(t===0){const a=ri(r,1,9),b=ri(r,3,12),c=ri(r,1,b-1),d=ri(r,2,6);return[a+' + ('+b+' '+MI+' '+c+') × '+d+' = ?',a+(b-c)*d];}
  if(t===1){const a=ri(r,1,9),b=ri(r,1,9),c=ri(r,2,6),d=ri(r,1,(a+b)*c);return['('+a+' + '+b+') × '+c+' '+MI+' '+d+' = ?',(a+b)*c-d];}
  const a=ri(r,2,6),b=ri(r,1,9),c=ri(r,1,9),d=ri(r,1,9);return[a+' × ('+b+' + '+c+') + '+d+' = ?',a*(b+c)+d];});
G('br','br4','Brackets inside brackets','Start with the inside bracket: 2 × (3 + (4 − 1)) → 2 × (3 + 3) = 12.',12000,'n-brackets',10,r=>{const a=ri(r,2,5),b=ri(r,1,9),d=ri(r,1,6),c=ri(r,d+1,d+9);return r()<.6?[a+' × ('+b+' + ('+c+' '+MI+' '+d+')) = ?',a*(b+c-d)]:['('+b+' + '+a+') × ('+c+' '+MI+' '+d+') = ?',(b+a)*(c-d)];});
/* ----- more decimals and fractions ----- */
G('ten','de7','Decimal ÷ whole number','Divide the digits and keep the point in place: 0.6 ÷ 2 → 6 ÷ 2 = 3 → 0.3.',6500,'n-dec-muldiv',10,r=>{const d=ri(r,2,9),q=ri(r,1,9);return[dec(d*q,1)+' ÷ '+d+' = ?',dec(q,1)];});
G('ten','de8','Decimal × decimal','Ignore the points: 0.2 × 0.3 → 2 × 3 = 6. Two decimal places in all, so 0.06.',8000,'n-dec-muldiv',10,r=>{const a=ri(r,2,9),b=ri(r,2,9);return[dec(a,1)+' × '+dec(b,1)+' = ?',dec(a*b,2)];});
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
G('fra','fc1','Common denominator','Find a number both bottoms go into: 4 and 6 → 12 (4, 8, 12 … and 6, 12 …).',8000,'n-frac-common',10,r=>{const d1=ri(r,2,9),d2=ri(r,2,9),a=ri(r,1,d1-1),c=ri(r,1,d2-1);return d1!==d2?['Common denominator of '+a+'/'+d1+' and '+c+'/'+d2+' = ?',lcm(d1,d2)]:null;});
G('fra','fc2','Add and subtract · different bottoms (unlike)','Change both to the common bottom: 1/2 + 1/3 → 3/6 + 2/6 = 5/6.',11000,'n-frac-addsub',10,r=>{const d1=ri(r,2,6),d2=ri(r,2,6);if(d1===d2||d2%d1===0||d1%d2===0)return null;const L=lcm(d1,d2),a=ri(r,1,d1-1),c=ri(r,1,d2-1),x=a*L/d1,y=c*L/d2;return r()<.6?[a+'/'+d1+' + '+c+'/'+d2+' = ?/'+L,x+y]:(x>y?[a+'/'+d1+' '+MI+' '+c+'/'+d2+' = ?/'+L,x-y]:null);});
G('fra','fm1','Improper fraction to mixed number','How many whole ones? 7/2 = 3 whole (6/2) and 1/2 left → 3 1/2.',8000,'n-frac-mixed',10,r=>{const b=ri(r,2,6),a=ri(r,1,b-1),w=ri(r,1,5);return[(w*b+a)+'/'+b+' = ? '+a+'/'+b,w];});
G('fra','fm2','Add mixed numbers · same bottom','Add the wholes, then add the fractions: 1 1/4 + 2 2/4 → 3 and 3/4.',9000,'n-frac-mixed',10,r=>{const b=ri(r,3,8),a=ri(r,1,b-2),c=ri(r,1,b-1-a),w1=ri(r,1,4),w2=ri(r,1,4);return[w1+' '+a+'/'+b+' + '+w2+' '+c+'/'+b+' = '+(w1+w2)+' ?/'+b,a+c];});
G('fra','fm3','Add mixed numbers · the fraction makes a whole','If the fractions make more than 1 whole, carry it: 1 3/4 + 2 3/4 → 3 and 6/4 = 4 and 2/4.',10000,'n-frac-mixed',10,r=>{const b=ri(r,3,8),a=ri(r,2,b-1),c=ri(r,b-a+1,b-1),w1=ri(r,1,4),w2=ri(r,1,4);return a+c>b?[w1+' '+a+'/'+b+' + '+w2+' '+c+'/'+b+' = '+(w1+w2+1)+' ?/'+b,a+c-b]:null;});
G('fra','fm4','Subtract mixed numbers · borrow a whole','Borrow 1 whole = b/b: 3 1/4 − 1 3/4 → 2 5/4 − 1 3/4 = 1 2/4.',11000,'n-frac-mixed',10,r=>{const b=ri(r,3,8),a=ri(r,1,b-2),c=ri(r,a+1,b-1),w2=ri(r,1,3),w1=ri(r,w2+2,w2+4);return[w1+' '+a+'/'+b+' '+MI+' '+w2+' '+c+'/'+b+' = '+(w1-w2-1)+' ?/'+b,a+b-c];});
/* ----- the curriculum: one ladder. Existing steps keep their index (saved progress); only their strand and order change. ----- */
{const TB=[2,10,5,3,4,9,6,8,7],tt=(c)=>TB.flatMap(k=>c.split('').map(x=>'t'+k+x));
 const LIST={
  ad:[...Array.from({length:9},(_,i)=>'ad'+(i+1)),'a2','a3','a5','a6','a7'],
  sb:[...Array.from({length:9},(_,i)=>'sb'+(i+1)),'s2','s3','s4','s5','s6','n2','sn2','n1','n3','n4'],
  mu:[...tt('abc'),'mm2','mm1','mm3','mm4','mm6'],
  dv:[...tt('de'),...tt('m'),'md1','md2','md3','n5','n6'],
  oo:['oo1','oo2','oo3'],br:['br1','br2','br3','br4'],
  ten:['pv1','x10a','x10b','d10a','d100a','x10d','x100d','d10d','d100d','de1','de2','de3','de4','de5','de6','de7','de8'],
  fra:['f1','f2','f3','f4','f5','f6','fo1','fo2','fo3','fc1','fo4','fo5','fc2','fo6','fm1','fm2','fm3','fm4','fo7','fo8'],
  pow:['pw1','sq1','sq2','pw2','pw3','pw4','pw5','rt1','rt2','rt3','cu','cr'],
  pct:['pc1','pc2','p1','p2','p3','p4','p5','p6','pc3','pc4','pc5'],
  rat:['ra1','ra2','ra3','ra4','ra5','ra6']};
 const byId={};STEPS.forEach(st=>byId[st.id]=st);const used=new Set();
 for(const k in LIST)LIST[k].forEach(id=>{if(!byId[id])throw new Error('unknown step '+id);if(used.has(id))throw new Error('step twice '+id);used.add(id);byId[id].strand=k;});
 STEPS.forEach(st=>{if(!used.has(st.id))st.strand='ex';});   /* what is left (bonds, the 11 and 12 tables, column drills …) becomes extra practice at the end */
 Object.keys(BYS).forEach(k=>delete BYS[k]);SO.forEach(k=>BYS[k]=[]);
 for(const k in LIST)LIST[k].forEach(id=>BYS[k].push(byId[id]));STEPS.forEach(st=>{if(st.strand==='ex')BYS.ex.push(st);});}
const STAGES=SO.map(k=>({n:STR[k].n,e:STR[k].e,s:[k]}));
const stageOf={};STAGES.forEach((g,i)=>g.s.forEach(k=>stageOf[k]=i));
const stageSteps=g=>STAGES[g].s.flatMap(k=>BYS[k]);
/* ----- items and options ----- */
const ITEM={};STEPS.forEach(s=>s.items.forEach(it=>ITEM[it.id]=it));
const INT=[0,1,2,4,8,16];
function options(it){const a=+it.a,r=mb(hs(it.id+(it.fk?'#'+it.fk:'')));const c=[a+1,a-1,a+10,a-10,a+2,a-2,a*2,Math.round(a/2),+(String(Math.abs(a)).split('').reverse().join('')||0)*(a<0?-1:1)].filter(x=>x!==a&&Number.isFinite(x)&&(a<0||x>=0)).map(fmt);
  const u=[...new Set(c)];const pick=[];while(pick.length<2&&u.length){pick.push(u.splice(Math.floor(r()*u.length),1)[0]);}
  while(pick.length<2)pick.push(fmt(a+pick.length+3));const o=[it.a,...pick];for(let i=2;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]];}return o;}

/* ----- question forms: the same fact seen in different ways (variety, and a gentle rise in difficulty).
   t0 = the plain question · t1 = swapped / inverse · t2 = a missing number.  A fact only gets harder forms once the player has it. ----- */
const NUMR='(−?\\d+(?:\\.\\d+)?)',OPR='(\\+|−|×|÷)';
const RE1=new RegExp('^'+NUMR+' '+OPR+' '+NUMR+' = \\?$'),RE2=new RegExp('^'+NUMR+' '+OPR+' \\? = '+NUMR+'$'),RE3=new RegExp('^\\? '+OPR+' '+NUMR+' = '+NUMR+'$');
const pnum=t=>parseFloat(String(t).replace(MI,'-')),P2=v=>v<0?'('+sgn(v)+')':sgn(v);
const FMULT=[1,1.2,1.45];
function formsOf(it){
  if(it.F)return it.F;
  const F=[{k:0,t:0,q:it.q,a:it.a}],seen=new Set([it.q]),A=+it.a,q=it.q;
  const put=(t,qq,a)=>{if(!seen.has(qq)){seen.add(qq);F.push({k:F.length,t,q:qq,a:String(a)});}};
  let m,x,op,y,c;
  if((m=RE1.exec(q))){x=pnum(m[1]);op=m[2];y=pnum(m[3]);c=A;}
  else if((m=RE2.exec(q))){x=pnum(m[1]);op=m[2];c=pnum(m[3]);y=A;}
  else if((m=RE3.exec(q))){op=m[1];y=pnum(m[2]);c=pnum(m[3]);x=A;}
  if(op!==undefined&&[x,y,c].every(Number.isInteger)){
    const pos=x>=0&&y>=0&&c>=0;
    if(op==='+'){put(0,P2(y)+' + '+P2(x)+' = ?',c);if(pos){put(1,c+' − '+x+' = ?',y);put(1,c+' − '+y+' = ?',x);put(2,x+' + ? = '+c,y);put(2,'? + '+y+' = '+c,x);}}
    if(op==='−'&&pos){put(1,c+' + '+y+' = ?',x);put(1,x+' − '+c+' = ?',y);put(2,x+' − ? = '+c,y);put(2,'? − '+y+' = '+c,x);}
    if(op==='×'){put(0,P2(y)+' × '+P2(x)+' = ?',c);if(pos&&x&&y){put(1,c+' ÷ '+x+' = ?',y);put(1,c+' ÷ '+y+' = ?',x);put(2,x+' × ? = '+c,y);put(2,'? × '+y+' = '+c,x);}}
    if(op==='÷'&&pos&&y>0&&c>0){put(1,y+' × '+c+' = ?',x);put(1,x+' ÷ '+c+' = ?',y);put(2,x+' ÷ ? = '+c,y);put(2,'? ÷ '+y+' = '+c,x);}
  }
  if((m=/^(\d+)² = \?$/.exec(q)))put(0,m[1]+' × '+m[1]+' = ?',A);
  if((m=/^(\d+)³ = \?$/.exec(q)))put(2,m[1]+' × '+m[1]+' × '+m[1]+' = ?',A);
  if((m=/^double (\d+) = \?$/.exec(q)))put(1,m[1]+' + '+m[1]+' = ?',A);
  if((m=/^half of (\d+) = \?$/.exec(q)))put(1,m[1]+' ÷ 2 = ?',A);
  if((m=/^(½|¼|⅓) of (\d+) = \?$/.exec(q)))put(1,m[2]+' ÷ '+{'½':2,'¼':4,'⅓':3}[m[1]]+' = ?',A);
  if((m=/^(\d+)% of (\d+) = \?$/.exec(q))){const d={10:10,50:2,25:4,20:5,1:100,5:20}[m[1]];if(d&&Number.isInteger(A))put(1,m[2]+' ÷ '+d+' = ?',A);}
  it.F=F;return F;
}
/* ----- player state ----- */
const dayOf=ms=>{const d=new Date(ms);return Math.floor((ms-d.getTimezoneOffset()*60000)/864e5);};
const LADDER=2;const fresh=()=>({it:{},sp:{},se:0,sk:0,ls:-99,t:0,lv:LADDER});
const Z={a:0,s:0,p:null,pd:0,m:0};
const spr=(S,i)=>S.sp[i]||Z,spw=(S,i)=>S.sp[i]||(S.sp[i]={a:0,s:0,p:null,pd:0,m:0});
const box=(S,id)=>S.it[id]?S.it[id][0]:-1;
function info(S,i){const st=STEPS[i];let seen=0,l2=0,l3=0;for(const it of st.items){const e=S.it[it.id];if(e){seen++;if(e[2]>0)l2++;if(e[0]>=3)l3++;}}return{n:st.items.length,seen,l2,l3};}   /* l2 = recalled on its own at least once (speed comes later, from review) */
const advN=(S,k)=>BYS[k].filter(st=>spr(S,st.i).a).length;
/* the column method is only many one-digit sums in a row: it opens once the one-digit facts it uses are passed */
const colReady=(S,st)=>true||(st.col==='+'?advN(S,'add')>=4&&advN(S,'bond')>=3:st.col==='−'?advN(S,'add')>=6&&advN(S,'bond')>=3:st.col==='×'?advN(S,'tab')>=8&&advN(S,'add')>=4:advN(S,'tab')>=12&&advN(S,'add')>=4);
const stageDone=(S,g)=>{const L=stageSteps(g);return L.every(st=>spr(S,st.i).a);};   /* a stage is complete when all its steps are passed */
const curStage=S=>{let g=0;while(g<STAGES.length-1&&stageDone(S,g))g++;return g;};
const frontier=(S,strand)=>{const st=BYS[strand].find(st=>!spr(S,st.i).a)||null;return st&&colReady(S,st)?st:null;};
function chk(S,i,se){const f=info(S,i),p=spr(S,i);
  if(!p.sec&&STEPS[i].items.filter(x=>S.it[x.id]&&S.it[x.id][0]>=2).length>=Math.ceil(.6*STEPS[i].items.length))spw(S,i).sec=1;   /* the player really had this type (most facts at box 2+) */
  if(!p.a&&(f.l2>=Math.ceil(.8*f.n)||p.s>=4)){const q=spw(S,i);q.a=1;q.w=[];}
  if(!p.m&&f.l3>=f.n){const q=spw(S,i);q.m=1;q.a=1;q.dc=0;if(se)se.mast.push(i);}}
const CORE=SO;      /* the "normal level": the basics every GCSE student needs at speed. pow / neg / fp are the extra strands */
const fluent=(e,it)=>!!e&&e[0]>=2&&e[2]>0&&e[2]<=it.tgt*1.15;   /* right AND fast on the last try */
const knownCount=S=>{let k=0;for(const id in S.it){const e=S.it[id];if(e&&e[2]>0)k++;}return k;};   /* facts recalled correctly on their own at least once: the number that always grows */
function progress(S){const by={};let fl=0,tot=0,cf=0,cn=0,sec=0;SO.forEach(k=>{let f=0,n=0;BYS[k].forEach(st=>st.items.forEach(it=>{n++;const e=S.it[it.id];if(fluent(e,it))f++;if(e&&e[0]>=3)sec++;}));by[k]={fl:f,n,p:f/n};fl+=f;tot+=n;if(CORE.includes(k)){cf+=f;cn+=n;}});const stg=STAGES.map((g,i)=>{let f=0,n=0;g.s.forEach(k=>{f+=by[k].fl;n+=by[k].n;});return{n:g.n,e:g.e,p:f/n,done:stageDone(S,i)};});
  return{known:knownCount(S),stg,cur:curStage(S),by,fl,n:tot,p:cf/cn,core:cf/cn,cf,cn,all:fl/tot,sec};}
const RANKS=[[0,'🌱','Starter'],[.1,'🥉','Bronze'],[.3,'🥈','Silver'],[.5,'🥇','Gold'],[.75,'💎','Platinum'],[.97,'🏆','GCSE Ready']];
const rank=p=>{let r=RANKS[0];for(const x of RANKS)if(p>=x[0])r=x;const i=RANKS.indexOf(r),nx=RANKS[i+1];return{e:r[1],n:r[2],next:nx?nx[2]:null,need:nx?nx[0]:1};};
/* ----- a session = one sitting of about five minutes ----- */
function sess(S,now,o){o=o||{};const cal=dayOf(now),vd=Math.max((S.vd||0)+1,cal);S.vd=vd;   /* every new sitting counts as a new practice day for review timing, so several sittings in one calendar day keep moving (a daily player is unaffected) */
  const se={S,now,day:vd,cal,q:0,win:[],rq:[],recent:[],tch:{},rng:mb(o.seed!=null?o.seed:hs(String(now))),cor:0,n:0,mast:[],dem:-99,focus:o.focus!=null?o.focus:null,wrong:{},fl0:progress(S).cf,mode:'norm',nd:0,ez:0,lastWrong:null,ls:[],cnt:{},dm:[]};return se;}
function pickLow(se,items){const S=se.S,r=se.rng;const sc=it=>{const e=S.it[it.id];return(e?e[0]:-1)*10+(e?e[1]-se.day:0)*.01+r()*.5+(se.recent.includes(it.id)?50:0)+(se.cnt[it.id]||0)*2;};return items.slice().sort((a,b)=>sc(a)-sc(b))[0];}
function probeNext(se,st,p){const it=ITEM[p.ids[p.n]];return{item:it,mode:'free',kind:'P'};}
function pickLearn(se,mode){
  const S=se.S,r=se.rng;
  if(se.focus!=null){const st=STEPS[se.focus],un=st.items.filter(it=>!S.it[it.id]),ac=st.items.filter(it=>S.it[it.id]);
    if(un.length&&(!ac.some(it=>box(S,it.id)<2)||ac.length<3))return{item:un[0],mode:'choice',kind:'L'};
    return{item:pickLow(se,st.items),mode:'free',kind:'L'};}
  const cur=curStage(S),cs=SO.map(k=>({k,f:frontier(S,k)})).filter(c=>c.f&&stageOf[c.k]<=cur);if(!cs.length)return null;
  const P=progress(S);let tot=0;const adv=k=>advN(S,k),open={};SO.forEach(k=>{open[k]=1;});   /* later stages stay closed until the stage before is passed */
  const ws=cs.map(c=>{const w=(open[c.k]?1:0)*STR[c.k].w*(1.15-P.by[c.k].p)*(se.ls.slice(-2).includes(c.k)?.3:1);tot+=w;return w;});if(tot<=0){tot=0;cs.forEach((c,i)=>{ws[i]=STR[c.k].w;tot+=ws[i];});}let u=r()*tot,ci=0;while(ci<cs.length-1&&u>ws[ci]){u-=ws[ci];ci++;}se.ls.push(cs[ci].k);
  for(let g=0;g<8;g++){
    const f=frontier(S,cs[ci].k);if(!f)return null;const p=spr(S,f.i),inf=info(S,f.i);
    if(p.p&&mode!=='ease')return probeNext(se,f,p.p);
    if(!p.pd&&!p.p&&inf.seen===0&&mode!=='ease'&&f.items.length>=4){const ids=[],pool=f.items.slice();for(let k=0;k<3;k++)ids.push(pool.splice(Math.floor(r()*pool.length),1)[0].id);const q=spw(S,f.i);q.p={ids,n:0,ok:0,fast:0};return probeNext(se,f,q.p);}
    const act=f.items.filter(it=>S.it[it.id]&&S.it[it.id][0]<2),un=f.items.filter(it=>!S.it[it.id]);
    const batch=mode==='ease'?3:mode==='stretch'?8:6;
    if(un.length&&act.length<batch)return{item:un[0],mode:'choice',kind:'L'};
    if(act.length)return{item:pickLow(se,act),mode:'free',kind:'L'};
    if(un.length)return{item:un[0],mode:'choice',kind:'L'};
    spw(S,f.i).a=1;spw(S,f.i).m=1;se.mast.push(f.i);
  }
  return null;
}
function pickReview(se){const S=se.S;let best=null,bs=-1e9;for(const id in S.it){const e=S.it[id];if(e[0]<1||e[0]>4)continue;const late=se.day-(e[1]+INT[e[0]]);if(late<0||se.recent.includes(id))continue;const sc=late+se.rng()*.9-e[0]*.1;if(sc>bs){bs=sc;best=ITEM[id];}}return best?{item:best,mode:'free',kind:'R'}:null;}
function pickConf(se,mode){const S=se.S,lo=mode==='ease'?2:3,ids=[];for(const id in S.it)if(S.it[id][0]>=lo&&!se.recent.includes(id))ids.push(id);if(!ids.length)return null;
  if(mode==='ease'){const f=SO.map(k=>frontier(S,k)).filter(Boolean).map(s=>s.i);const near=ids.filter(id=>f.some(i=>Math.abs(ITEM[id].sid-i)<=6));if(near.length)return{item:ITEM[near[Math.floor(se.rng()*near.length)]],mode:'free',kind:'C'};}
  return{item:ITEM[ids[Math.floor(se.rng()*ids.length)]],mode:'free',kind:'C'};}
/* fresh numbers of the same type: instance m (11..310) of a step is always the same question (fixed id stepId.m); the player's counter moves on */
function freshInst(S,st){const c=S.gc=S.gc||{},k=c[st.id]||0;c[st.id]=k+1;return instOf(st,11+(k%300));}
function instOf(st,m){const r=mb(hs(st.id+'#'+m));for(let t=0;t<60;t++){const x=st.g(r);if(x)return{n:m,q:x[0],a:String(x[1])};}return{n:m,q:st.items[0].q,a:st.items[0].a};}
function pickForm(se,it,mode,kind){
  const F=formsOf(it);if(STEPS[it.sid].col||F.length<2||mode==='show'||kind==='P'||kind==='E'||kind==='E2')return F[0];
  const e=se.S.it[it.id];if(!e)return F[0];
  const maxT=e[0]>=3?2:(e[0]>=2&&e[2]>0)?1:0;                  /* harder forms only once the fact is known */
  const ok=F.filter(f=>f.t<=maxT),c=ok.filter(f=>f.k!==e[5]),L=c.length?c:ok,f=L[Math.floor(se.rng()*L.length)];
  e[5]=f.k;return f;}
function out(se,item,mode,kind,keep){const e=se.S.it[item.id];if(e&&mode==='free'&&kind!=='P'&&kind!=='E2'&&e[0]<2&&e[3]>=3)mode='choice';   /* not yet recalled fast on its own: three choices first, so a new fact is never a guess */se.recent.push(item.id);if(se.recent.length>6)se.recent.shift();const st=STEPS[item.sid];
  if(kind==='E'&&mode==='free')mode='choice';                      /* a certain win: the plain question with three choices */
  let f,inst=null;
  if(keep){f={q:keep.q,a:keep.a,k:0,t:0};inst=keep;}              /* asked again after a miss: the very same question */
  else if(st.g&&mode!=='show'&&!['P','E','E2'].includes(kind)&&e&&e[0]>=1&&se.rng()<(kind==='Q'||kind==='X'?.8:e[0]>=2?.85:(se.fw&&se.fw.slice(-8).filter(Boolean).length>=5&&se.mode!=='ease')?.7:.45)){inst=freshInst(se.S,st);f={q:inst.q,a:inst.a,k:0,t:0};}   /* same type, new numbers */
  else f=pickForm(se,item,mode,kind);
  return{item,mode,kind:kind||'',step:st,tip:st.tip,txt:f.q,ans:f.a,fk:f.k,ft:f.t,inst,mult:FMULT[f.t],tgt:Math.round(item.tgt*FMULT[f.t]),opts:mode==='choice'?options(inst?{id:st.id+'.'+inst.n,fk:0,a:f.a}:{id:item.id,fk:f.k,a:f.a}):null,q:se.q};}
function next(se){
  se.tx=se.tx||{};let qd;
  const rw=se.win.slice(-8),ra=rw.length>=4?rw.reduce((a,b)=>a+b,0)/rw.length:1,fw=(se.fw||[]).slice(-8),fr=fw.length>=4?fw.reduce((a,b)=>a+b,0)/fw.length:0;
  se.rep=ra<.75?3:(ra>=.9&&fr>=.6)?1:2;   /* how often one question may come back in a sitting: more when the player is making mistakes, once at most when answers are quick and right */
  se.sn=se.sn||{};const cap=ra<.82?9:(ra>=.9&&fr>=.6)?4:6;   /* one type may fill only so much of a sitting; the rest goes to other types */
  for(let t=0;t<9;t++){qd=nextRaw(se);if(['Q','W','E','E2','X'].includes(qd.kind)||((se.tx[qd.txt]||0)<se.rep&&(se.sn[qd.item.sid]||0)<cap))break;}
  se.sn[qd.item.sid]=(se.sn[qd.item.sid]||0)+1;   /* the same question twice in one sitting only as a re-ask after a miss */
  se.tx[qd.txt]=(se.tx[qd.txt]||0)+1;return qd;}
function nextRaw(se){
  const S=se.S,rec=se.win.slice(-8),acc=rec.length>=3?rec.reduce((a,b)=>a+b,0)/rec.length:1;
  const mode=acc<.8?'ease':(se.win.length>=8&&acc>=.95?'stretch':'norm');se.mode=mode;
  if(se.ez>0){se.ez--;const c=pickConf(se,'ease')||(se.lastWrong?{item:se.lastWrong,mode:'show'}:null);if(c)return out(se,c.item,c.mode,'E');}
  if(se.q<3&&se.focus==null){const c=pickConf(se,'norm');if(c)return out(se,c.item,'free','E2');}   /* warm-up: start with questions the player knows */
  const rq=se.rq.find(x=>x.at<=se.q);if(rq){se.rq.splice(se.rq.indexOf(rq),1);return out(se,rq.item,rq.mode,'Q',rq.keep);}
  if(se.fix){const f=se.fix,st=STEPS[f.sid];if(f.n<10&&st)return out(se,pickLow(se,st.items),'free','X');se.fix=null;}   /* an old type went wrong: keep asking this type until three in a row are right */
  const u=se.rng(),w=mode==='ease'?[.25,.15]:mode==='stretch'?[.68,.2]:[.68,.2];   /* about 70% of questions are new material; about 30% revisit earlier types */
  const order=u<w[0]?['L','R','C']:u<w[0]+w[1]?['R','L','C']:['C','L','R'];
  for(const k of order){const c=k==='L'?pickLearn(se,mode):k==='R'?pickReview(se):pickConf(se,mode);if(c)return out(se,c.item,c.mode,c.kind);}
  const any=Object.keys(S.it).map(id=>ITEM[id]).filter(Boolean);return out(se,any.length?any[Math.floor(se.rng()*any.length)]:STEPS[0].items[0],'free','F');
}
/* A step the player had passed starts failing again: take it back (and, if that keeps happening, the step before it too).
   The facts go back to box 1 and must be recalled alone again; the strand's frontier returns here until they are secure. */
function demote(S,i,se,cap,casc){
  const q=spw(S,i);q.a=0;q.m=0;q.sec=0;q.w=[];q.s=0;q.pd=1;q.p=null;q.dc=(q.dc||0)+1;q.dd=se.day;q.fs=q.tm=q.na=q.nr=0;
  STEPS[i].items.forEach(x=>{const e=S.it[x.id];if(e&&e[0]>cap){e[0]=cap;e[2]=0;}});
  se.dm.push(i);
  if(casc&&q.dc>=2){const L=BYS[STEPS[i].strand],j=L.indexOf(STEPS[i]);if(j>0&&spr(S,L[j-1].i).a)demote(S,L[j-1].i,se,2,false);}
}
function answer(se,qd,ok,ms){
  const S=se.S,it=qd.item,mode=qd.mode,e=S.it[it.id]||(S.it[it.id]=[0,se.day,0,0,-1]),tgt=qd.tgt||it.tgt,fast=ok&&ms<=tgt,msn=ms/(qd.mult||1);
  S.t=Date.now();se.cnt[it.id]=(se.cnt[it.id]||0)+1;if(mode!=='show')(se.fw=se.fw||[]).push(fast?1:0);
  se.n++;if(ok)se.cor++;
  if(!se.tch[it.sid]){se.tch[it.sid]=1;if(!spr(S,it.sid).a)spw(S,it.sid).s++;}
  if(mode==='show'){if(e[0]<1)e[0]=1;}   /* a fact just shown comes back through the normal learning path, not as an extra re-ask */
  else if(!ok){e[0]=1;e[3]++;se.wrong[it.id]=(se.wrong[it.id]||0)+1;se.rq.push({item:it,at:se.q+3,mode:'choice',keep:qd.inst||null},{item:it,at:se.q+9,mode:'free',keep:qd.inst||null});}
  else if(mode==='choice'){if(e[0]<2)e[0]=2;if(!e[2])e[2]=Math.round(msn*1.3);}   /* a new fact is asked once, with three choices; right = done for now (review will test it on its own later) */
  else if(fast){if(e[0]<2)e[0]=2;else if(e[4]!==se.day){e[0]=Math.min(5,e[0]+1);e[4]=se.day;}}
  else if(e[0]<2)e[0]=2;   /* answered right once on its own: done, no need to ask again now */
  if(ok&&mode==='free')e[2]=e[2]?Math.round(.6*e[2]+.4*msn):Math.round(msn);
  e[1]=se.day;
  if(mode!=='show'||qd.kind==='E')se.win.push(ok?1:0);   /* copying the answer on an easy-win question counts as a win, so the easy streak ends */
  if(qd.kind==='P'){const p=spr(S,it.sid).p;if(p){p.n++;if(ok)p.ok++;if(fast)p.fast++;
    if(p.n>=3){const q=spw(S,it.sid);q.pd=1;q.p=null;if(p.ok===3&&p.fast>=2){q.a=1;q.m=1;se.mast.push(it.sid);STEPS[it.sid].items.forEach(x=>{const y=S.it[x.id]||(S.it[x.id]=[0,se.day,0,0,-1]);if(y[0]<3){y[0]=3;y[1]=se.day;y[4]=se.day;}if(!y[2])y[2]=Math.round(x.tgt*.8);});}}}}
  chk(S,it.sid,se);
  {const sp=spr(S,it.sid);   /* quick and right again and again, or plenty of time spent doing well: move on, no need to finish the list */
   if(!sp.a&&qd.kind!=='P'&&qd.kind!=='W'&&mode!=='show'&&se.mode!=='ease'){const q=spw(S,it.sid);
    q.fs=ok&&fast?(q.fs||0)+1:ok?q.fs||0:0;q.na=(q.na||0)+1;q.nr=(q.nr||0)+(ok?1:0);q.tm=(q.tm||0)+Math.min(ms,20000)/1000;
    if(q.fs>=5||(q.tm>=120&&q.na>=12&&q.nr/q.na>=.86)){q.a=1;q.w=[];q.fs=q.tm=q.na=q.nr=0;STEPS[it.sid].items.forEach(x=>{if(!S.it[x.id])S.it[x.id]=[1,se.day,0,0,-1];});(se.adv=se.adv||[]).push(it.sid);}}}
  {const sp0=spr(S,it.sid),sec=!!sp0.sec;   /* only a type the player really had can be taken back */
   if(sp0.a&&sec&&qd.kind!=='P'&&mode!=='show'){const q=spw(S,it.sid);q.w=q.w||[];q.w.push(ok?1:0);if(q.w.length>6)q.w.shift();
    if(q.w.length>=4&&q.w.filter(v=>!v).length>=3&&q.dd!==se.day)demote(S,it.sid,se,1,true);}}
  const w6=se.win.slice(-6);
  if(w6.length>=6&&w6.reduce((a,b)=>a+b,0)/6<.55&&se.q-se.dem>12){se.dem=se.q;const f=frontier(S,STEPS[it.sid].strand),prev=f?BYS[f.strand][BYS[f.strand].indexOf(f)-1]:null;if(prev&&spr(S,prev.i).a&&!spr(S,prev.i).m){spw(S,prev.i).a=0;se.nd++;}}
  if(!ok&&['R','C','E2','F'].includes(qd.kind)&&!se.fix)se.fix={sid:it.sid,run:0,n:0};
  else if(qd.kind==='X'&&se.fix){se.fix.n++;if(ok){if(++se.fix.run>=3)se.fix=null;}else se.fix.run=0;}
  if(!ok)se.lastWrong=it;
  if(!ok&&qd.kind==='L'&&!(se.ez>0))se.ez=1;   /* a miss on brand-new material: the next question is a certain win */
  {const w=se.win;if(w.length>=2&&w[w.length-1]===0&&w[w.length-2]===0&&!(se.ez>0))se.ez=2;}   /* two wrong in a row: the next two questions are certain wins */
  se.q++;
  return{fast,ok};
}
function finish(se){const S=se.S;S.se++;if(S.ls===se.cal-1)S.sk++;else if(S.ls!==se.cal)S.sk=1;S.ls=se.cal;S.t=Date.now();
  const P=progress(S);S.kmax=Math.max(S.kmax||0,P.known);(S.hist=S.hist||[]).push({d:se.cal,k:S.kmax,f:P.fl,c:P.cf,n:se.n,r:se.cor,m:se.mast.length});if(S.hist.length>800)S.hist.splice(0,S.hist.length-800);
  return{n:se.n,cor:se.cor,acc:se.n?se.cor/se.n:1,mast:[...new Set(se.mast)],dm:[...new Set(se.dm)],adv:[...new Set(se.adv||[])],gain:P.cf-se.fl0,P,sk:S.sk};}
return{LADDER,STAGES,curStage,stageDone,STEPS,STR,SO,BYS,ITEM,formsOf,instOf,fresh,sess,next,answer,finish,progress,rank,info,frontier,dayOf,options,spr,fmt,MI,RANKS};
})();
if(typeof module!=='undefined')module.exports=D5;
